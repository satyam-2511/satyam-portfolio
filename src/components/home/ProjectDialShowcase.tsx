"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ChevronLeft, ChevronRight, Layers } from "lucide-react";
import { CreativeDiscipline, HomepageData } from "@/types/portfolio";
import { TagChip } from "@/components/primitives/TagChip";
import { TapeStrip } from "@/components/primitives/TapeStrip";
import { PortfolioImage } from "@/components/primitives/PortfolioImage";
import { useTactileAudio } from "@/hooks/useWebAudioTactile";

interface ProjectDialShowcaseProps {
  data: HomepageData;
  disciplines: CreativeDiscipline[];
}

/**
 * Interactive "What I Do" Studio Specimen Desk.
 * Replaces circular orbital controls with rectangular archival file tabs,
 * a mouse-tilted drafting mat, click-to-swap taped specimen cards,
 * and top-to-bottom theme curtain wipes.
 */
export function ProjectDialShowcase({
  data,
  disciplines,
}: ProjectDialShowcaseProps) {
  const { playPeel, playClick } = useTactileAudio();
  const [activeIndex, setActiveIndex] = useState(0);
  const [frontSlot, setFrontSlot] = useState<0 | 1>(0);
  const [bgState, setBgState] = useState<{
    baseBg: string;
    overlayBg: string;
    wipeKey: number;
  }>({
    baseBg: disciplines[0]?.theme.bg || "#E9EBDD",
    overlayBg: disciplines[0]?.theme.bg || "#E9EBDD",
    wipeKey: 0,
  });

  const stageRef = useRef<HTMLElement>(null);
  const wipeRef = useRef<HTMLDivElement>(null);
  const matRef = useRef<HTMLDivElement>(null);
  const deckWrapperRef = useRef<HTMLDivElement>(null);
  const frontCardRef = useRef<HTMLDivElement>(null);
  const backCardRef = useRef<HTMLDivElement>(null);
  const wipeKeyRef = useRef(0);

  const items = disciplines.slice(0, 6);
  const active = items[activeIndex] || items[0];
  const theme = active.theme;

  const lightGrounds = new Set([
    "#f5f4eb",
    "#e9ebdd",
    "#b7d77a",
    "#ded7c5",
    "#c7d6cc",
    "#b6fe00",
    "#f7d000",
  ]);
  const isLightGround = lightGrounds.has(theme.bg.toLowerCase());
  const readableInk = isLightGround ? "var(--color-dark)" : "var(--color-bg-main)";

  // Switch active creative discipline with top-to-bottom color curtain wipe
  const selectDiscipline = (nextIdx: number) => {
    const normalized = (nextIdx + items.length) % items.length;
    if (normalized === activeIndex) return;

    playPeel();
    const target = items[normalized];
    const nextBg = target.theme.bg;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    setFrontSlot(0);
    setActiveIndex(normalized);
    setBgState((prev) => {
      const nextKey = prev.wipeKey + 1;
      wipeKeyRef.current = nextKey;
      return {
        baseBg: prefersReduced ? nextBg : prev.overlayBg,
        overlayBg: nextBg,
        wipeKey: nextKey,
      };
    });
  };

  // Swap front and back taped visuals cleanly with spring motion
  const handleSwapSpecimen = () => {
    playClick(520);
    setFrontSlot((prev) => (prev === 0 ? 1 : 0));
  };

  // Top-to-bottom curtain wipe and specimen entrance on discipline change
  useEffect(() => {
    if (bgState.wipeKey === 0) return;
    const currentKey = bgState.wipeKey;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) {
      if (wipeRef.current) gsap.set(wipeRef.current, { yPercent: 0 });
      return;
    }

    const ctx = gsap.context(() => {
      if (wipeRef.current) {
        gsap.fromTo(
          wipeRef.current,
          { yPercent: -100 },
          {
            yPercent: 0,
            duration: 0.56,
            ease: "power3.inOut",
            onComplete: () => {
              if (wipeKeyRef.current === currentKey) {
                setBgState((prev) =>
                  prev.wipeKey === currentKey
                    ? { ...prev, baseBg: prev.overlayBg }
                    : prev
                );
              }
            },
          }
        );
      }

      const cards = [frontCardRef.current, backCardRef.current].filter(Boolean);
      if (cards.length > 0) {
        gsap.fromTo(
          cards,
          { y: 22, opacity: 0.4, scale: 0.94 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.48,
            stagger: 0.08,
            ease: "power3.out",
          }
        );
      }
    }, stageRef);

    return () => ctx.revert();
  }, [bgState.wipeKey]);

  // Tactile card-swap animation when user clicks the specimen stack
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const cards = [frontCardRef.current, backCardRef.current].filter(Boolean);
    if (cards.length === 0) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        cards,
        { scale: 0.95 },
        { scale: 1, duration: 0.36, ease: "back.out(1.4)" }
      );
    }, matRef);

    return () => ctx.revert();
  }, [frontSlot]);

  // Pointer-driven 3D tilt parallax inside the studio drafting mat
  useEffect(() => {
    const mat = matRef.current;
    const deck = deckWrapperRef.current;
    if (!mat || !deck) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.matchMedia("(hover: none)").matches) return;

    const rotXTo = gsap.quickTo(deck, "rotationX", {
      duration: 0.45,
      ease: "power2.out",
    });
    const rotYTo = gsap.quickTo(deck, "rotationY", {
      duration: 0.45,
      ease: "power2.out",
    });
    const xTo = gsap.quickTo(deck, "x", { duration: 0.45, ease: "power2.out" });
    const yTo = gsap.quickTo(deck, "y", { duration: 0.45, ease: "power2.out" });

    const onMove = (e: PointerEvent) => {
      const rect = mat.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      rotYTo(nx * 10);
      rotXTo(-ny * 8);
      xTo(nx * 10);
      yTo(ny * 8);
    };

    const onLeave = () => {
      rotXTo(0);
      rotYTo(0);
      xTo(0);
      yTo(0);
    };

    mat.addEventListener("pointermove", onMove);
    mat.addEventListener("pointerleave", onLeave);
    return () => {
      mat.removeEventListener("pointermove", onMove);
      mat.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  const primaryVisual = active.visuals[frontSlot];
  const secondaryVisual = active.visuals[frontSlot === 0 ? 1 : 0];

  const isWidePrimary = Boolean(
    primaryVisual.width &&
      primaryVisual.height &&
      primaryVisual.width / primaryVisual.height > 1.35
  );
  const isWideSecondary = Boolean(
    secondaryVisual.width &&
      secondaryVisual.height &&
      secondaryVisual.width / secondaryVisual.height > 1.35
  );

  return (
    <section
      ref={stageRef}
      className="relative z-20 w-full pt-[6vw] pb-[calc(8vw+var(--curve-depth))] max-[743px]:pt-[12vw] max-[743px]:pb-[calc(14vw+var(--curve-depth))] px-[3vw] max-[743px]:px-[4.5vw] overflow-clip paper-grain"
      style={{ backgroundColor: bgState.baseBg }}
      aria-label="What I Do Creative Practice Showcase"
    >
      {/* Top-to-Bottom Theme Color Wipe Curtain */}
      <div
        key={bgState.wipeKey}
        ref={wipeRef}
        className="absolute inset-0 z-0 pointer-events-none paper-grain"
        style={{ backgroundColor: bgState.overlayBg }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-[1400px] mx-auto">
        {/* Top Studio Banner Row */}
        <div
          className="pb-[2.4vw] max-[743px]:pb-[5.5vw] border-b transition-colors duration-300"
          style={{
            borderColor: isLightGround
              ? "rgba(23,59,42,0.16)"
              : "rgba(245,244,235,0.18)",
          }}
        >
          <TagChip bg={theme.tagBg} ink={theme.tagInk} tiltDeg={-1.5}>
            {data.selectedWorkChip}
          </TagChip>
          <h2
            className="mt-[1.1vw] max-[743px]:mt-[3.5vw] font-heading font-extrabold uppercase text-[6.4vw] max-[743px]:text-[13.5vw] leading-[0.82] tracking-[-0.03em] transition-colors duration-300"
            style={{ color: readableInk }}
          >
            {active.topHeadline} {active.bottomHeadline}
          </h2>
        </div>

        {/* Main Interactive Studio Split Workspace */}
        <div className="mt-[3.2vw] max-[743px]:mt-[6.5vw] grid grid-cols-1 lg:grid-cols-[0.95fr_1.15fr] gap-[3vw] max-[743px]:gap-[7vw] items-start">
          {/* Left: Interactive Archival File Folder Tabs (Keyboard + Click Navigable, Zero Circles) */}
          <div
            className="flex flex-col gap-[0.9vw] max-[743px]:gap-[3vw]"
            role="tablist"
            aria-label="Creative disciplines"
          >
            {items.map((disc, idx) => {
              const isActive = idx === activeIndex;
              return (
                <div
                  key={disc.id}
                  className={`border transition-all duration-300 rounded-[1.4vw] max-[743px]:rounded-[4vw] overflow-hidden ${
                    isActive
                      ? "bg-[var(--color-bg-main)] text-[var(--color-dark)] border-[var(--color-dark)]/25 shadow-[0.35vw_0.5vw_0_rgba(23,59,42,0.22)]"
                      : isLightGround
                        ? "bg-[var(--color-bg-main)]/55 text-[var(--color-dark)] border-[var(--color-dark)]/15 hover:bg-[var(--color-bg-main)]/85 hover:translate-x-[0.35vw]"
                        : "bg-white/6 text-[var(--color-bg-main)] border-white/15 hover:bg-white/12 hover:translate-x-[0.35vw]"
                  }`}
                >
                  <button
                    type="button"
                    role="tab"
                    id={`tab-${disc.id}`}
                    aria-selected={isActive}
                    aria-controls={`panel-${disc.id}`}
                    onClick={() => selectDiscipline(idx)}
                    onKeyDown={(e) => {
                      if (e.key === "ArrowDown" || e.key === "ArrowRight") {
                        e.preventDefault();
                        selectDiscipline(idx + 1);
                      } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
                        e.preventDefault();
                        selectDiscipline(idx - 1);
                      }
                    }}
                    className="w-full px-[1.5vw] py-[1.2vw] max-[1279px]:px-[18px] max-[1279px]:py-[14px] max-[743px]:px-[4.5vw] max-[743px]:py-[3.8vw] flex items-center justify-between gap-[1.2vw] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
                  >
                    <div className="flex items-center gap-[1.1vw] max-[743px]:gap-[3vw] min-w-0">
                      {/* Rectangular Archival Index Tag */}
                      <span
                        className={`px-[0.75vw] py-[0.3vw] max-[1279px]:px-[10px] max-[1279px]:py-[4px] max-[743px]:px-[2.6vw] max-[743px]:py-[1vw] rounded-[0.45vw] max-[743px]:rounded-[1.4vw] font-heading font-extrabold text-[1.05vw] max-[1279px]:text-[13px] max-[743px]:text-[3.5vw] shrink-0 transition-colors ${
                          isActive
                            ? "bg-[var(--color-accent)] text-[var(--color-dark)]"
                            : isLightGround
                              ? "bg-[var(--color-dark)]/10 text-[var(--color-dark)]"
                              : "bg-white/12 text-[var(--color-bg-main)]"
                        }`}
                      >
                        {disc.number}
                      </span>

                      <span className="font-heading font-extrabold uppercase text-[2vw] max-[1279px]:text-[max(19px,2vw)] max-[743px]:text-[5.5vw] leading-[0.92] tracking-[-0.02em] truncate">
                        {disc.title}
                      </span>
                    </div>

                    <span
                      className={`font-heading font-bold uppercase text-[0.92vw] max-[1279px]:text-[11px] max-[743px]:text-[3vw] px-[0.7vw] py-[0.25vw] max-[1279px]:px-[8px] max-[1279px]:py-[3px] rounded-[0.4vw] shrink-0 ${
                        isActive
                          ? "bg-[var(--color-dark)] text-[var(--color-accent)]"
                          : "opacity-60"
                      }`}
                    >
                      {isActive ? "ACTIVE" : disc.shortStickLabel}
                    </span>
                  </button>

                  {/* Expandable Capabilities & Focus Tags Drawer inside Active File */}
                  {isActive && (
                    <div
                      id={`panel-${disc.id}`}
                      role="tabpanel"
                      aria-labelledby={`tab-${disc.id}`}
                      className="px-[1.5vw] pb-[1.5vw] max-[1279px]:px-[18px] max-[1279px]:pb-[18px] max-[743px]:px-[4.5vw] max-[743px]:pb-[4.5vw] pt-[0.9vw] border-t border-dotted border-[var(--color-border)]"
                    >
                      <ul
                        className="flex flex-wrap gap-[0.55vw] max-[743px]:gap-[2vw] list-none p-0 m-0"
                        aria-label={`${disc.title} capabilities`}
                      >
                        {disc.capabilities.map((cap) => (
                          <li
                            key={cap}
                            className="rounded-[0.55vw] max-[743px]:rounded-[1.6vw] bg-[var(--color-bg-secondary)] text-[var(--color-dark)] border border-[var(--color-border)] px-[0.95vw] py-[0.42vw] max-[1279px]:px-[12px] max-[1279px]:py-[6px] max-[743px]:px-[3vw] max-[743px]:py-[1.6vw] font-body font-semibold text-[0.98vw] max-[1279px]:text-[max(13px,0.98vw)] max-[743px]:text-[3.5vw] leading-none"
                          >
                            {cap}
                          </li>
                        ))}
                      </ul>

                      <div className="mt-[1.15vw] max-[743px]:mt-[4vw] flex flex-wrap gap-[0.5vw] max-[743px]:gap-[1.8vw]">
                        {disc.floatingTags.map((tag) => (
                          <span
                            key={tag}
                            className="font-heading font-bold uppercase text-[0.88vw] max-[1279px]:text-[11px] max-[743px]:text-[3vw] tracking-wide text-[var(--color-text-muted)]"
                          >
                            · {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}

            {/* Rectangular Keyboard/Click Discipline Step Controls */}
            <div className="mt-[0.5vw] flex items-center justify-between gap-3">
              <span
                className="font-note text-[1.2vw] max-[1279px]:text-[max(13px,1.2vw)] max-[743px]:text-[4vw]"
                style={{ color: readableInk }}
              >
                select a discipline or click specimens to flip ↗
              </span>
              <div className="flex items-center gap-[0.55vw] max-[743px]:gap-[2vw]">
                <button
                  type="button"
                  aria-label="Previous discipline"
                  onClick={() => selectDiscipline(activeIndex - 1)}
                  className="grid place-items-center w-[2.6vw] h-[2.4vw] max-[1279px]:w-[38px] max-[1279px]:h-[34px] rounded-[0.65vw] bg-[var(--color-bg-main)] text-[var(--color-dark)] border border-[var(--color-border)] shadow-[0.2vw_0.3vw_0_rgba(23,59,42,0.2)] cursor-pointer hover:bg-[var(--color-accent)] transition-colors"
                >
                  <ChevronLeft className="w-4 h-4 stroke-[2.6]" />
                </button>
                <button
                  type="button"
                  aria-label="Next discipline"
                  onClick={() => selectDiscipline(activeIndex + 1)}
                  className="grid place-items-center w-[2.6vw] h-[2.4vw] max-[1279px]:w-[38px] max-[1279px]:h-[34px] rounded-[0.65vw] bg-[var(--color-bg-main)] text-[var(--color-dark)] border border-[var(--color-border)] shadow-[0.2vw_0.3vw_0_rgba(23,59,42,0.2)] cursor-pointer hover:bg-[var(--color-accent)] transition-colors"
                >
                  <ChevronRight className="w-4 h-4 stroke-[2.6]" />
                </button>
              </div>
            </div>
          </div>

          {/* Right: Interactive 3D Drafting Mat & Click-to-Swap Taped Specimen Deck */}
          <div
            ref={matRef}
            className={`relative rounded-[2.2vw] max-[743px]:rounded-[5.5vw] border p-[2.2vw] max-[743px]:p-[5vw] min-h-[38vw] max-[1023px]:min-h-[52vw] max-[743px]:min-h-[92vw] flex flex-col justify-between overflow-hidden shadow-[0.45vw_0.65vw_0_rgba(0,0,0,0.2)] transition-colors duration-300 [perspective:1100px] ${
              isLightGround
                ? "bg-[var(--color-bg-main)]/75 border-[var(--color-dark)]/15"
                : "bg-black/22 border-white/15"
            }`}
            style={{
              backgroundImage: isLightGround
                ? "radial-gradient(rgba(23,59,42,0.14) 1px, transparent 1px)"
                : "radial-gradient(rgba(245,244,235,0.14) 1px, transparent 1px)",
              backgroundSize: "18px 18px",
            }}
          >
            {/* Top Drafting Mat Header Controls */}
            <div className="relative z-20 flex items-center justify-between gap-2">
              <div className="flex items-center gap-[0.6vw] max-[743px]:gap-[2vw]">
                <span className="px-[0.75vw] py-[0.3vw] max-[1279px]:px-[10px] max-[1279px]:py-[4px] rounded-[0.45vw] bg-[var(--color-dark)] text-[var(--color-accent)] font-heading font-extrabold uppercase text-[0.9vw] max-[1279px]:text-[11px] max-[743px]:text-[3vw]">
                  SPECIMEN {active.number}
                </span>
                <span
                  className="font-heading font-bold uppercase text-[0.92vw] max-[1279px]:text-[11px] max-[743px]:text-[3vw] opacity-75"
                  style={{ color: readableInk }}
                >
                  VIEW {frontSlot + 1} OF 2
                </span>
              </div>

              <button
                type="button"
                onClick={handleSwapSpecimen}
                className="inline-flex items-center gap-[0.45vw] px-[1vw] py-[0.42vw] max-[1279px]:px-[12px] max-[1279px]:py-[6px] rounded-[0.6vw] bg-[var(--color-bg-main)] text-[var(--color-dark)] border border-[var(--color-border)] font-heading font-extrabold uppercase text-[0.9vw] max-[1279px]:text-[11px] max-[743px]:text-[3.1vw] cursor-pointer shadow-[0.2vw_0.3vw_0_rgba(23,59,42,0.18)] hover:bg-[var(--color-accent)] transition-colors focus-visible:outline-2 focus-visible:outline-[var(--color-dark)]"
              >
                <Layers className="w-3.5 h-3.5 stroke-[2.4]" />
                <span>Swap View</span>
              </button>
            </div>

            {/* Interactive Tilted & Click-to-Swap Visual Specimen Cards */}
            <div
              ref={deckWrapperRef}
              onClick={handleSwapSpecimen}
              role="button"
              tabIndex={0}
              aria-label={`Swap preview image for ${active.title}`}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  handleSwapSpecimen();
                }
              }}
              className="relative my-auto py-[2.8vw] max-[743px]:py-[7vw] flex items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-dark)] [transform-style:preserve-3d]"
            >
              {/* Back Specimen Card (peeking offset behind front card) */}
              <div
                ref={backCardRef}
                className="w-[62%] max-[743px]:w-[74%] aspect-square translate-x-[16%] translate-y-[-6%] rotate-[7.5deg] relative z-10 opacity-85 transition-transform duration-300"
              >
                <div className="w-[7vw] max-[743px]:w-[18vw] mx-auto -mb-[1.6vw] max-[743px]:-mb-[4vw] relative z-20">
                  <TapeStrip variant="kraft" />
                </div>
                <div
                  className={`relative w-full h-full rounded-[1.8vw] max-[743px]:rounded-[4.5vw] overflow-hidden border border-[var(--color-border)] shadow-[0.5vw_0.8vw_0_rgba(0,0,0,0.22)] ${
                    isWideSecondary ? "bg-[#FBF1EC]" : "bg-[var(--color-bg-main)]"
                  }`}
                >
                  <PortfolioImage
                    image={secondaryVisual}
                    sizes="(max-width: 743px) 74vw, 32vw"
                    className={isWideSecondary ? "object-contain" : "object-cover"}
                  />
                </div>
              </div>

              {/* Front Focused Specimen Card */}
              <div
                ref={frontCardRef}
                className="w-[68%] max-[743px]:w-[78%] aspect-square -ml-[52%] max-[743px]:-ml-[62%] translate-y-[4%] rotate-[-4.2deg] hover:rotate-[-1.5deg] relative z-20 transition-transform duration-300"
              >
                <div className="w-[8vw] max-[743px]:w-[20vw] mx-auto -mb-[1.8vw] max-[743px]:-mb-[4.2vw] relative z-20">
                  <TapeStrip variant="masking" />
                </div>
                <div
                  className={`relative w-full h-full rounded-[2vw] max-[743px]:rounded-[5vw] overflow-hidden border border-[var(--color-border)] shadow-[0.75vw_1.1vw_0_rgba(0,0,0,0.28)] ${
                    isWidePrimary ? "bg-[#FBF1EC]" : "bg-[var(--color-bg-main)]"
                  }`}
                >
                  <PortfolioImage
                    image={primaryVisual}
                    sizes="(max-width: 743px) 78vw, 36vw"
                    className={isWidePrimary ? "object-contain" : "object-cover"}
                    eager
                  />
                </div>
              </div>
            </div>

            {/* Bottom Caption Strip inside Drafting Mat */}
            <div className="relative z-20 flex flex-wrap items-center justify-between gap-2 pt-[1vw] border-t border-dashed border-current/20">
              <p
                className="font-body font-medium text-[0.95vw] max-[1279px]:text-[13px] max-[743px]:text-[3.4vw] truncate max-w-[72%]"
                style={{ color: readableInk }}
              >
                {primaryVisual.alt}
              </p>
              <span className="font-heading font-bold uppercase text-[0.88vw] max-[1279px]:text-[11px] max-[743px]:text-[3vw] px-[0.7vw] py-[0.25vw] rounded-[0.4vw] bg-[var(--color-accent)] text-[var(--color-dark)]">
                TAP DECK
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
