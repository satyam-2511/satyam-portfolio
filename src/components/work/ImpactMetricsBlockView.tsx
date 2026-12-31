"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ImpactMetricsBlock, PaletteTheme } from "@/types/portfolio";
import { TagChip } from "@/components/primitives/TagChip";

gsap.registerPlugin(ScrollTrigger);

interface ImpactMetricsBlockViewProps {
  block: ImpactMetricsBlock;
  theme: PaletteTheme;
}

export function ImpactMetricsBlockView({
  block,
  theme,
}: ImpactMetricsBlockViewProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const numberRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>(".js-impact-card");
      if (cards.length > 0) {
        gsap.fromTo(
          cards,
          { y: 26, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            stagger: 0.1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: el,
              start: "top 80%",
              once: true,
              invalidateOnRefresh: true,
            },
          }
        );
      }

      block.metrics.forEach((metric, idx) => {
        const target = numberRefs.current[idx];
        if (!target) return;

        const prefix = metric.prefix ?? "";
        const suffix = metric.suffix ?? "";
        const counter = { val: 0 };

        target.textContent = `${prefix}0${suffix}`;

        gsap.to(counter, {
          val: metric.value,
          duration: 1.35,
          delay: idx * 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 80%",
            once: true,
            invalidateOnRefresh: true,
          },
          onUpdate: () => {
            target.textContent = `${prefix}${Math.round(counter.val)}${suffix}`;
          },
          onComplete: () => {
            target.textContent = `${prefix}${metric.value}${suffix}`;
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [block.metrics]);

  return (
    <section
      ref={sectionRef}
      className="relative -mt-[var(--curve-depth)] pt-[calc(6.5vw+var(--curve-depth))] pb-[calc(7.5vw+var(--curve-depth))] max-[743px]:pt-[calc(11vw+var(--curve-depth))] max-[743px]:pb-[calc(12vw+var(--curve-depth))] px-[3vw] max-[743px]:px-[5vw] bg-[var(--color-dark)] text-[var(--color-accent)] section-bite paper-grain overflow-x-clip"
      aria-label="Project Impact and Metrics"
    >
      <div className="max-w-[1260px] mx-auto relative z-10">
        {/* Editorial Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-[2vw] max-[743px]:gap-[4.5vw]">
          <div className="space-y-[1.2vw] max-[743px]:space-y-[3.5vw]">
            <div className="flex flex-wrap items-center gap-[1vw] max-[743px]:gap-[2.5vw]">
              <TagChip bg="var(--color-accent)" ink="var(--color-dark)" tiltDeg={-1.5}>
                {block.eyebrow || "PROJECT IMPACT & METRICS"}
              </TagChip>
              <span className="font-heading font-bold uppercase tracking-[0.06em] text-[1.05vw] max-[1279px]:text-[max(12px,1.05vw)] max-[743px]:text-[3.4vw] text-[var(--color-bg-secondary)]/85">
                {block.categoryLabel}
              </span>
            </div>

            <h2 className="font-heading font-extrabold uppercase text-[5.2vw] max-[743px]:text-[11vw] leading-[0.86] tracking-[-0.03em] text-[var(--color-accent)] max-w-[16ch]">
              {block.heading}
            </h2>
          </div>

          <p className="font-body font-medium text-[1.22vw] max-[1279px]:text-[max(15px,1.22vw)] max-[743px]:text-[4.1vw] leading-[1.48] text-[var(--color-bg-main)]/90 max-w-[38ch]">
            {block.supportingLabel}
          </p>
        </div>

        {/* 3-Column Metric Cards Grid */}
        <ul className="mt-[3.8vw] max-[743px]:mt-[8vw] grid grid-cols-3 max-[900px]:grid-cols-1 gap-[1.8vw] max-[743px]:gap-[5vw] list-none p-0 m-0">
          {block.metrics.map((metric, idx) => {
            const formattedFinal = `${metric.prefix ?? ""}${metric.value}${metric.suffix ?? ""}`;
            return (
              <li
                key={`${metric.description}-${idx}`}
                className="js-impact-card group bg-[var(--color-bg-main)] text-[var(--color-dark)] border border-[var(--color-border)] rounded-[2.6vw] max-[743px]:rounded-[6vw] p-[2.6vw] max-[743px]:p-[7vw] shadow-[0.4vw_0.6vw_0_rgba(17,44,31,0.34)] flex flex-col justify-between transition-all duration-300 ease-out hover:-translate-y-1.5 hover:shadow-[0.55vw_0.9vw_0_rgba(17,44,31,0.44)]"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-heading font-extrabold uppercase tracking-[0.06em] text-[0.95vw] max-[1279px]:text-[max(11px,0.95vw)] max-[743px]:text-[3.2vw] text-[var(--color-text-muted)]">
                    TARGET {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span
                    className="w-[0.75vw] h-[0.75vw] max-[1279px]:w-[10px] max-[1279px]:h-[10px] rounded-full transition-transform duration-300 group-hover:scale-125"
                    style={{ backgroundColor: theme.bg }}
                    aria-hidden="true"
                  />
                </div>

                <div className="mt-[1.6vw] max-[743px]:mt-[5vw]">
                  <span
                    ref={(node) => {
                      numberRefs.current[idx] = node;
                    }}
                    aria-label={formattedFinal}
                    className="block font-heading font-extrabold uppercase text-[6.4vw] max-[1279px]:text-[max(54px,6.4vw)] max-[743px]:text-[18vw] leading-[0.84] tracking-[-0.03em] text-[var(--color-dark)] tabular-nums"
                  >
                    {formattedFinal}
                  </span>
                </div>

                <div>
                  <hr className="border-0 border-t border-dashed border-[var(--color-border)] my-[1.5vw] max-[743px]:my-[4.5vw]" />
                  <p className="font-body font-semibold text-[1.12vw] max-[1279px]:text-[max(15px,1.12vw)] max-[743px]:text-[4vw] leading-[1.42] text-[var(--color-dark)]/85">
                    {metric.description}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>

        {/* Projected Target Disclaimer */}
        <p className="mt-[2.2vw] max-[743px]:mt-[6vw] font-body font-medium text-[0.98vw] max-[1279px]:text-[max(12px,0.98vw)] max-[743px]:text-[3.4vw] text-[var(--color-bg-secondary)]/75">
          {block.disclaimer}
        </p>
      </div>
    </section>
  );
}
