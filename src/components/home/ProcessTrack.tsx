"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { HomepageData } from "@/types/portfolio";
import { TagChip } from "@/components/primitives/TagChip";
import { TapeStrip } from "@/components/primitives/TapeStrip";
import { HandNote } from "@/components/primitives/HandNote";
import { PortfolioImage } from "@/components/primitives/PortfolioImage";

gsap.registerPlugin(ScrollTrigger);

interface ProcessTrackProps {
  data: HomepageData;
}

interface Point2D {
  x: number;
  y: number;
}

interface ArcSample extends Point2D {
  u: number;
}

// Centripetal Catmull-Rom prevents loops/cusps while preserving C1 velocity continuity across waypoints
function evalCatmullRomCentripetal(
  p0: Point2D,
  p1: Point2D,
  p2: Point2D,
  p3: Point2D,
  t: number
): Point2D {
  const segLen = (a: Point2D, b: Point2D) =>
    Math.max(1e-4, Math.hypot(b.x - a.x, b.y - a.y));
  const t0 = 0;
  const t1 = t0 + Math.sqrt(segLen(p0, p1));
  const t2 = t1 + Math.sqrt(segLen(p1, p2));
  const t3 = t2 + Math.sqrt(segLen(p2, p3));
  const u = t1 + t * (t2 - t1);

  const interp = (a: Point2D, b: Point2D, ta: number, tb: number, s: number) => {
    const f = (s - ta) / Math.max(1e-4, tb - ta);
    return { x: a.x + (b.x - a.x) * f, y: a.y + (b.y - a.y) * f };
  };

  const a1 = interp(p0, p1, t0, t1, u);
  const a2 = interp(p1, p2, t1, t2, u);
  const a3 = interp(p2, p3, t2, t3, u);
  const b1 = interp(a1, a2, t0, t2, u);
  const b2 = interp(a2, a3, t1, t3, u);
  return interp(b1, b2, t1, t2, u);
}

export function ProcessTrack({ data }: ProcessTrackProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const pinWrapperRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLDivElement>(null);
  const introRef = useRef<HTMLDivElement>(null);
  const titleRefs = useRef<(HTMLHeadingElement | null)[]>([]);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const arrowRefs = useRef<(SVGSVGElement | null)[]>([]);

  useEffect(() => {
    const section = sectionRef.current;
    const pinEl = pinWrapperRef.current;
    const canvas = canvasRef.current;
    if (!section || !pinEl || !canvas) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    let cancelled = false;
    const mm = gsap.matchMedia();

    // Desktop & Tablet uniform arc-length 2D spline tracking along connecting arrows
    mm.add("(min-width: 744px)", () => {
      let lut: ArcSample[] = [{ x: 0, y: 0, u: 0 }];
      let totalPathLen = 4000;
      const proxy = { t: 0 };

      const setX = gsap.quickSetter(canvas, "x", "px");
      const setY = gsap.quickSetter(canvas, "y", "px");

      const getCenterTranslation = (
        targetEl: Element | null,
        pinRect: DOMRect,
        canvasRect: DOMRect,
        offsetYRatio = 0
      ): Point2D => {
        if (!targetEl) return { x: 0, y: 0 };
        const elRect = targetEl.getBoundingClientRect();
        const baseLeft = canvasRect.left - pinRect.left;
        const baseTop = canvasRect.top - pinRect.top;
        const cx = elRect.left - canvasRect.left + elRect.width / 2;
        const cy = elRect.top - canvasRect.top + elRect.height / 2;
        return {
          x: pinRect.width / 2 - (baseLeft + cx),
          y: pinRect.height / 2 + pinRect.height * offsetYRatio - (baseTop + cy),
        };
      };

      const sampleLut = (t: number): Point2D => {
        if (lut.length === 0) return { x: 0, y: 0 };
        const clamped = Math.max(0, Math.min(1, t));
        let lo = 0;
        let hi = lut.length - 1;
        while (lo < hi - 1) {
          const mid = (lo + hi) >> 1;
          if (lut[mid].u <= clamped) lo = mid;
          else hi = mid;
        }
        const a = lut[lo];
        const b = lut[hi];
        const span = Math.max(1e-6, b.u - a.u);
        const f = (clamped - a.u) / span;
        return {
          x: a.x + (b.x - a.x) * f,
          y: a.y + (b.y - a.y) * f,
        };
      };

      const rebuildPath = () => {
        // Temporarily reset transform to zero so measurements are independent of prior scroll state
        gsap.set(canvas, { x: 0, y: 0, force3D: true });
        const pinRect = pinEl.getBoundingClientRect();
        const canvasRect = canvas.getBoundingClientRect();

        const waypoints: Point2D[] = [];
        const count = data.processStages.length;

        for (let i = 0; i < count; i++) {
          if (i === 0) {
            waypoints.push(getCenterTranslation(titleRefs.current[0], pinRect, canvasRect, 0.14));
          } else {
            const prevCardPt = waypoints[waypoints.length - 1];
            const arrowPt = getCenterTranslation(arrowRefs.current[i - 1], pinRect, canvasRect);
            const titlePt = getCenterTranslation(titleRefs.current[i], pinRect, canvasRect);
            waypoints.push({
              x: arrowPt.x,
              y: prevCardPt.y + (titlePt.y - prevCardPt.y) * 0.34,
            });
            waypoints.push(titlePt);
          }
          waypoints.push(getCenterTranslation(cardRefs.current[i], pinRect, canvasRect));
        }

        if (waypoints.length < 2) return;

        // Extend phantom outer control points for smooth natural tangent at start & end
        const padded: Point2D[] = [
          {
            x: waypoints[0].x + (waypoints[0].x - waypoints[1].x),
            y: waypoints[0].y + (waypoints[0].y - waypoints[1].y),
          },
          ...waypoints,
          {
            x: waypoints[waypoints.length - 1].x + (waypoints[waypoints.length - 1].x - waypoints[waypoints.length - 2].x),
            y: waypoints[waypoints.length - 1].y + (waypoints[waypoints.length - 1].y - waypoints[waypoints.length - 2].y),
          },
        ];

        const densePts: Point2D[] = [];
        const cumDist: number[] = [0];
        const stepsPerSeg = 42;
        const segCount = waypoints.length - 1;

        for (let s = 0; s < segCount; s++) {
          const p0 = padded[s];
          const p1 = padded[s + 1];
          const p2 = padded[s + 2];
          const p3 = padded[s + 3];
          const startK = s === 0 ? 0 : 1;
          for (let k = startK; k <= stepsPerSeg; k++) {
            const pt = evalCatmullRomCentripetal(p0, p1, p2, p3, k / stepsPerSeg);
            if (densePts.length > 0) {
              const prev = densePts[densePts.length - 1];
              cumDist.push(cumDist[cumDist.length - 1] + Math.hypot(pt.x - prev.x, pt.y - prev.y));
            }
            densePts.push(pt);
          }
        }

        const total = Math.max(1, cumDist[cumDist.length - 1]);
        totalPathLen = total;
        lut = densePts.map((pt, idx) => ({
          x: pt.x,
          y: pt.y,
          u: cumDist[idx] / total,
        }));

        // Apply initial frame immediately so pinning starts cleanly with zero snap
        const initPt = sampleLut(proxy.t);
        setX(initPt.x);
        setY(initPt.y);
      };

      rebuildPath();

      const onRefreshInit = () => rebuildPath();
      ScrollTrigger.addEventListener("refreshInit", onRefreshInit);

      const tween = gsap.to(proxy, {
        t: 1,
        ease: "none",
        onUpdate: () => {
          const pt = sampleLut(proxy.t);
          setX(pt.x);
          setY(pt.y);
        },
        scrollTrigger: {
          trigger: pinEl,
          start: "top top",
          end: () => `+=${Math.max(3400, Math.round(totalPathLen * 0.88))}`,
          pin: true,
          scrub: 0.14,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      });

      document.fonts?.ready.then(() => {
        if (!cancelled) ScrollTrigger.refresh();
      });

      return () => {
        ScrollTrigger.removeEventListener("refreshInit", onRefreshInit);
        tween.kill();
      };
    });

    return () => {
      cancelled = true;
      mm.revert();
    };
  }, [data.processStages.length]);

  return (
    <section
      id="process"
      ref={sectionRef}
      className="relative z-[25] -mt-[var(--curve-depth)] pt-[var(--curve-depth)] bg-[var(--color-bg-main)] text-[var(--color-dark)] section-bite paper-grain overflow-x-clip"
      aria-label="Design Process: Research, Define, Design, Build"
    >
      {/* Desktop / Tablet Pinned 2D Arrow-Guided Horizontal Canvas */}
      <div className="hidden min-[744px]:block">
        <div
          ref={pinWrapperRef}
          className="relative h-[100svh] w-full overflow-hidden"
        >
          {/* Entire 2D Canvas moves across X & Y following every curved diagonal arrow */}
          <div
            ref={canvasRef}
            className="absolute top-0 left-0 flex items-center gap-[9vw] pl-[18vw] pr-[24vw] py-[24vw] w-max will-change-transform transform-gpu [backface-visibility:hidden]"
          >
            {data.processStages.map((stage, idx) => {
              const isLower = idx % 2 === 1;
              return (
                <div key={stage.stepNumber} className="flex items-center gap-[6vw]">
                  {/* Process Chapter Block (alternating high & low vertical elevation) */}
                  <div
                    className={`relative flex items-center gap-[2.8vw] ${
                      isLower ? "translate-y-[12vw]" : "-translate-y-[12vw]"
                    }`}
                  >
                    {/* Section Intro Header anchored directly above Stage 01 so it pans away cleanly on scroll */}
                    {idx === 0 && (
                      <div
                        ref={introRef}
                        className="absolute -top-[16.5vw] left-[2vw] w-[62vw] flex flex-col items-center text-center pointer-events-none"
                      >
                        <TagChip bg="var(--color-accent)" ink="var(--color-dark)" tiltDeg={-2}>
                          {data.processChip}
                        </TagChip>
                        <h2 className="mt-[0.9vw] font-heading font-extrabold uppercase text-[4.6vw] leading-[0.82] tracking-[-0.03em] text-[var(--color-dark)]">
                          {data.processIntroHeadline.map((line) => (
                            <span key={line} className="block">
                              {line}
                            </span>
                          ))}
                        </h2>
                      </div>
                    )}

                    {/* Circled Index Number */}
                    <div className="self-start mt-[1.5vw] w-[3.4vw] h-[3.4vw] rounded-full border-[2.5px] border-[var(--color-dark)] bg-[var(--color-bg-secondary)] flex items-center justify-center font-heading font-extrabold text-[1.8vw] text-[var(--color-dark)] shrink-0 rotate-[-6deg]">
                      {stage.stepNumber}
                    </div>

                    {/* Giant Step Heading (centered dead-on in viewport on scroll arrival) */}
                    <h3
                      ref={(el) => {
                        titleRefs.current[idx] = el;
                      }}
                      className="font-heading font-extrabold uppercase text-[21vw] leading-[0.8] tracking-[-0.02em] text-[var(--color-dark)] select-none whitespace-nowrap"
                    >
                      {stage.title}
                    </h3>

                    {/* Taped Photo + Editorial Card Focus Group */}
                    <div
                      ref={(el) => {
                        cardRefs.current[idx] = el;
                      }}
                      className="flex items-center gap-[2.8vw] shrink-0"
                    >
                      {/* Embedded Taped Squircle Photo Card */}
                      <div className="relative w-[20vw] aspect-square -ml-[4vw] rotate-[-3deg] z-10 shrink-0">
                        <div className="w-[9.5vw] mx-auto -mb-[2vw] relative z-20">
                          <TapeStrip variant={stage.tapeVariant} />
                        </div>
                        <div className="relative w-full h-full rounded-[4.2vw] overflow-hidden shadow-[-0.5vw_0.8vw_0_rgba(23,59,42,0.22)]">
                          <PortfolioImage
                            image={stage.cardImage}
                            sizes="22vw"
                            className="object-cover"
                          />
                        </div>
                      </div>

                      {/* Handwritten Annotation + Summary */}
                      <div className="flex flex-col gap-[1.5vw] max-w-[18vw] shrink-0">
                        <HandNote text={stage.noteText} inkColor="var(--color-dark)" width="14vw" />
                        <div className="bg-[var(--color-bg-secondary)] text-[var(--color-dark)] border border-[var(--color-border)] rounded-[1.5vw] p-[1.4vw] shadow-[0.4vw_0.6vw_0_rgba(23,59,42,0.14)] rotate-[1.8deg]">
                          <span className="font-heading font-extrabold uppercase text-[1.1vw] tracking-wide block mb-[0.3vw] text-[var(--color-text-muted)]">
                            {stage.stickerLabel}
                          </span>
                          <p className="font-body font-semibold text-[1.02vw] leading-[1.35]">
                            {stage.summary}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Diagonal Hand-Drawn SVG Arrow Connector matching the elevation change */}
                  {idx < data.processStages.length - 1 && (
                    <svg
                      ref={(el) => {
                        arrowRefs.current[idx] = el;
                      }}
                      viewBox="0 0 260 220"
                      className={`w-[18vw] h-[15.2vw] shrink-0 text-[var(--color-dark)]/70 ${
                        isLower ? "-scale-y-100" : ""
                      }`}
                      aria-hidden="true"
                    >
                      <path
                        d="M 14 24 Q 145 45 236 190"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.8"
                        strokeLinecap="round"
                      />
                      <path
                        d="M 212 184 L 240 194 L 234 166"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Mobile Reworked Vertical Sequence (zero cramped shrinking or scroll trap) */}
      <div className="min-[744px]:hidden px-[5vw] py-[14vw] relative z-10">
        <div className="flex flex-col items-center text-center mb-[11vw]">
          <TagChip bg="var(--color-accent)" ink="var(--color-dark)" tiltDeg={-2}>
            {data.processChip}
          </TagChip>
          <h2 className="mt-[4vw] font-heading font-extrabold uppercase text-[13vw] leading-[0.82] tracking-[-0.03em] text-[var(--color-dark)]">
            {data.processIntroHeadline.join(" ")}
          </h2>
        </div>

        <div className="flex flex-col gap-[12vw]">
          {data.processStages.map((stage) => (
            <article
              key={stage.stepNumber}
              className="relative flex flex-col items-start gap-[4vw]"
            >
              <div className="flex items-center gap-[3vw]">
                <span className="w-[10vw] h-[10vw] rounded-full border-2 border-[var(--color-dark)] bg-[var(--color-bg-secondary)] flex items-center justify-center font-heading font-extrabold text-[5vw]">
                  {stage.stepNumber}
                </span>
                <h3 className="font-heading font-extrabold uppercase text-[18vw] leading-[0.82] tracking-[-0.02em]">
                  {stage.title}
                </h3>
              </div>

              <div className="w-[84vw] mx-auto relative rotate-[-1.5deg]">
                <div className="w-[34vw] mx-auto -mb-[5vw] relative z-20">
                  <TapeStrip variant={stage.tapeVariant} />
                </div>
                <div className="relative w-full aspect-square rounded-[9vw] overflow-hidden shadow-[1.4vw_2vw_0_rgba(23,59,42,0.22)]">
                  <PortfolioImage
                    image={stage.cardImage}
                    sizes="84vw"
                    className="object-cover"
                  />
                </div>
              </div>

              <div className="w-full bg-[var(--color-bg-secondary)] text-[var(--color-dark)] border border-[var(--color-border)] rounded-[5vw] p-[5.5vw] shadow-[1vw_1.4vw_0_rgba(23,59,42,0.14)]">
                <p className="font-note text-[4.6vw] text-[var(--color-text-muted)] mb-[2vw]">
                  {stage.noteText}
                </p>
                <p className="font-body font-semibold text-[4vw] leading-[1.4]">
                  {stage.summary}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
