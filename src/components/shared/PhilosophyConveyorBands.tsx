"use client";

import type { ReactNode } from "react";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AboutPageData } from "@/types/portfolio";
import { TapeStrip } from "@/components/primitives/TapeStrip";
import { TagChip } from "@/components/primitives/TagChip";
import { PortfolioImage } from "@/components/primitives/PortfolioImage";

gsap.registerPlugin(ScrollTrigger);

interface PhilosophyConveyorBandsProps {
  data: AboutPageData;
  /** Enables a lime->forest downward curve when placed after a lime section (e.g. homepage AboutTeaserCard). */
  topBiteFromLime?: boolean;
  /** Enables a lime->forest bottom arc-cut when followed by a forest-green section (e.g. /about Value Pillars). */
  bottomCutToForest?: boolean;
  /** Stacking z-index wrapper class when interleaving homepage sections. */
  zClassName?: string;
  /** Optional nested bottom block (e.g. homepage Contact CTA) sharing the continuous lime grain sheet. */
  children?: ReactNode;
}

export function PhilosophyConveyorBands({
  data,
  topBiteFromLime = false,
  bottomCutToForest = false,
  zClassName = "",
  children,
}: PhilosophyConveyorBandsProps) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.to(".js-conveyor-top", {
        xPercent: -16,
        ease: "none",
        scrollTrigger: {
          trigger: ".js-conveyor-section",
          start: "top bottom",
          end: "bottom top",
          scrub: 0.35,
        },
      });
      gsap.fromTo(
        ".js-conveyor-bot",
        { xPercent: -14 },
        {
          xPercent: 4,
          ease: "none",
          scrollTrigger: {
            trigger: ".js-conveyor-section",
            start: "top bottom",
            end: "bottom top",
            scrub: 0.35,
          },
        }
      );
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={rootRef}
      className={`relative w-full overflow-x-clip ${
        topBiteFromLime ? "bg-transparent" : "bg-[var(--color-dark)]"
      } ${zClassName}`}
    >
      {/* Dual-Track Conveyor Belt */}
      <section
        id="philosophy"
        className={`js-conveyor-section relative bg-[var(--color-dark)] overflow-hidden paper-grain ${
          topBiteFromLime
            ? "-mt-[var(--curve-depth)] pt-[calc(6vw+var(--curve-depth))] pb-[calc(6vw+var(--curve-depth))] max-[743px]:pt-[calc(10vw+var(--curve-depth))] max-[743px]:pb-[calc(12vw+var(--curve-depth))] section-bite"
            : "py-[7vw] max-[743px]:py-[14vw]"
        }`}
        aria-label="Design Tensions Reel"
      >
        <div className="flex flex-col gap-[1.4vw] max-[743px]:gap-[4vw]">
          {[data.conveyorRowTop, data.conveyorRowBottom].map((row, rIdx) => (
            <div
              key={rIdx}
              className={`flex items-center gap-[1.5vw] max-[743px]:gap-[4vw] w-max ${
                rIdx === 0 ? "js-conveyor-top" : "js-conveyor-bot"
              }`}
            >
              {[...row, ...row].map((card, cIdx) => {
                const isDuplicate = cIdx >= row.length;
                const sizeCls =
                  card.size === "sm"
                    ? "w-[13.5vw] max-[743px]:w-[42vw] rounded-full"
                    : card.size === "med"
                      ? "w-[34vw] max-[743px]:w-[82vw] rounded-[13.5vw]"
                      : card.size === "xl"
                        ? "w-[48vw] max-[743px]:w-[105vw] rounded-[13.5vw]"
                        : "w-[62vw] max-[743px]:w-[135vw] rounded-[13.5vw]";
                return (
                  <div
                    key={`${rIdx}-${cIdx}`}
                    aria-hidden={isDuplicate || undefined}
                    className={`relative h-[13.5vw] max-[743px]:h-[42vw] bg-[var(--color-dark-deep)] text-[var(--color-accent)] border border-[#26523C] overflow-hidden shrink-0 flex items-center justify-center ${sizeCls}`}
                  >
                    {card.image ? (
                      <PortfolioImage
                        image={card.image}
                        sizes="(max-width: 743px) 90vw, 48vw"
                        className="object-cover"
                      />
                    ) : (
                      <div className="px-[3.4vw] max-[743px]:px-[8vw] flex items-start gap-[0.8vw]">
                        {card.index && (
                          <span className="font-body font-bold text-[0.9vw] max-[743px]:text-[3vw] pt-1 text-[var(--color-bg-secondary)]/75">
                            {card.index}
                          </span>
                        )}
                        <div>
                          <p className="font-heading font-extrabold uppercase text-[2.7vw] max-[743px]:text-[8vw] leading-[0.88] tracking-[-0.02em]">
                            {card.headline}
                          </p>
                          {card.caption && (
                            <p className="font-note text-[1.1vw] max-[743px]:text-[3.5vw] text-[var(--color-bg-secondary)]/85 mt-1">
                              {card.caption}
                            </p>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </section>

      {/* Reason Curtain + Reimagine Collage */}
      <section
        className={`relative bg-[var(--color-bg-secondary)] text-[var(--color-dark)] px-[4vw] paper-grain overflow-x-clip ${
          topBiteFromLime
            ? `-mt-[var(--curve-depth)] pt-[calc(7vw+var(--curve-depth))] max-[743px]:pt-[calc(12vw+var(--curve-depth))] ${
                children ? "pb-0" : "pb-[7vw] max-[743px]:pb-[12vw]"
              } section-bite`
            : "py-[8vw] max-[743px]:py-[16vw] section-bite"
        } ${bottomCutToForest ? "arc-cut" : ""}`}
        aria-label="Design Belief and Statement"
      >
        <div className="max-w-[1200px] mx-auto text-center flex flex-col items-center">
          <TagChip bg="var(--color-dark)" ink="var(--color-accent)" tiltDeg={-2}>
            {data.reasonKicker}
          </TagChip>
          <h2 className="mt-[2vw] font-heading font-extrabold uppercase text-[10vw] max-[743px]:text-[18vw] leading-[0.78] tracking-[-0.03em]">
            {data.reasonHeadlineLines.map((l) => (
              <span key={l} className="block">
                {l}
              </span>
            ))}
          </h2>

          {/* Taped Paper Statement Card */}
          <div className="mt-[6vw] max-[743px]:mt-[12vw] w-full max-w-[980px] bg-[var(--color-bg-main)] text-[var(--color-dark)] border border-[var(--color-border)] rounded-[3vw] max-[743px]:rounded-[6vw] p-[5vw] max-[743px]:p-[7vw] max-[743px]:pt-[9vw] rotate-[-1.5deg] relative shadow-[0.6vw_0.9vw_0_rgba(23,59,42,0.16)]">
            <div className="w-[14vw] max-[743px]:w-[34vw] absolute -top-[2.2vw] max-[743px]:-top-[4.8vw] left-[12%] -rotate-[12deg]">
              <TapeStrip variant="masking" />
            </div>
            <div className="w-[14vw] max-[743px]:w-[34vw] absolute -bottom-[2.2vw] max-[743px]:-bottom-[4.8vw] right-[12%] -rotate-[10deg]">
              <TapeStrip variant="kraft" />
            </div>
            <p className="font-heading font-extrabold uppercase text-[4.5vw] max-[743px]:text-[9vw] leading-[0.86] tracking-[-0.02em] text-left">
              {data.reimagineStatement}
            </p>
          </div>
        </div>
        {children}
      </section>
    </div>
  );
}
