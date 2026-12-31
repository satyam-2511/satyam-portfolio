"use client";

import { BrandShowcaseChapterBlock } from "@/types/portfolio";
import { TagChip } from "@/components/primitives/TagChip";
import { PortfolioImage } from "@/components/primitives/PortfolioImage";

interface BrandShowcaseChapterBlockViewProps {
  block: BrandShowcaseChapterBlock;
  useBite: boolean;
  hasPrev: boolean;
  nextUsesBite: boolean;
}

/**
 * Art-directed chapter layout pairing sticky editorial narratives on desktop with
 * full-visibility, natural-aspect mockup frames and optional outcome hero statement.
 */
export function BrandShowcaseChapterBlockView({
  block,
  useBite,
  hasPrev,
  nextUsesBite,
}: BrandShowcaseChapterBlockViewProps) {
  const isDark = block.variant === "dark";

  const surfaceClasses = isDark
    ? "bg-[var(--color-dark)] text-[var(--color-accent)] section-bite"
    : `bg-[var(--color-bg-secondary)] text-[var(--color-dark)] ${
        useBite ? "section-bite" : hasPrev ? "-mt-[2px]" : ""
      }`;

  const topPad = useBite
    ? "pt-[calc(6.5vw+var(--curve-depth))] max-[743px]:pt-[calc(11vw+var(--curve-depth))]"
    : hasPrev
      ? "pt-[calc(6vw+2px)] max-[743px]:pt-[calc(10vw+2px)]"
      : "pt-[6vw] max-[743px]:pt-[10vw]";

  const bottomPad = nextUsesBite
    ? "pb-[calc(7.5vw+var(--curve-depth))] max-[743px]:pb-[calc(12vw+var(--curve-depth))]"
    : "pb-[6vw] max-[743px]:pb-[10vw]";

  return (
    <section
      className={`js-cs-block relative px-[2.5vw] max-[743px]:px-[4vw] paper-grain overflow-x-clip ${
        useBite ? "-mt-[var(--curve-depth)]" : ""
      } ${surfaceClasses} ${topPad} ${bottomPad}`}
      aria-label={block.heading}
    >
      <div className="max-w-[1400px] mx-auto relative z-10">
        {/* Section Intro */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-[3vw] max-[743px]:gap-[5vw] mb-[5vw] max-[743px]:mb-[9vw]">
          <div className="space-y-[1.4vw] max-[743px]:space-y-[3.5vw]">
            <TagChip
              bg={isDark ? "var(--color-accent)" : "var(--color-dark)"}
              ink={isDark ? "var(--color-dark)" : "var(--color-accent)"}
              tiltDeg={-1.5}
            >
              {block.eyebrow}
            </TagChip>
            <h2
              className={`font-heading font-extrabold uppercase text-[5.4vw] max-[743px]:text-[11vw] leading-[0.86] tracking-[-0.03em] max-w-[18ch] ${
                isDark ? "text-[var(--color-accent)]" : "text-[var(--color-dark)]"
              }`}
            >
              {block.heading}
            </h2>
          </div>

          <p
            className={`font-body font-medium text-[1.2vw] max-[1279px]:text-[max(15px,1.2vw)] max-[743px]:text-[4vw] leading-[1.55] max-w-[46ch] md:pr-[7vw] ${
              isDark ? "text-[var(--color-bg-main)]/88" : "text-[var(--color-dark)]/85"
            }`}
          >
            {block.intro}
          </p>
        </div>

        {/* Sticky Chapter Rows */}
        {block.chapters.length > 0 && (
          <div className="space-y-[6vw] max-[743px]:space-y-[11vw]">
            {block.chapters.map((chapter, idx) => {
              const hasImage = Boolean(chapter.image);
              const imgRatio =
                chapter.image?.width && chapter.image?.height
                  ? chapter.image.width / chapter.image.height
                  : 1.5;

              return (
                <article
                  key={chapter.code}
                  className={`pt-[4vw] max-[743px]:pt-[7vw] border-t ${
                    isDark ? "border-[var(--color-accent)]/20" : "border-[var(--color-border)]"
                  } ${
                    hasImage
                      ? "grid grid-cols-1 lg:grid-cols-[24vw_1fr] gap-[3vw] max-[743px]:gap-[6vw] items-start"
                      : "grid grid-cols-1 lg:grid-cols-[1fr_1.3fr] gap-[3vw] max-[743px]:gap-[5vw] items-start"
                  }`}
                >
                  {/* Sticky Chapter Heading & Description */}
                  <div className={hasImage ? "lg:sticky lg:top-[calc(var(--masthead)+2vw)]" : ""}>
                    <div className="flex items-center gap-[0.8vw] max-[743px]:gap-[2.5vw]">
                      <span
                        className={`px-[0.9vw] py-[0.3vw] max-[743px]:px-[2.8vw] max-[743px]:py-[1vw] rounded-full font-heading font-extrabold uppercase text-[1.05vw] max-[1279px]:text-[max(12px,1.05vw)] max-[743px]:text-[3.4vw] ${
                          isDark
                            ? "bg-[var(--color-accent)] text-[var(--color-dark)]"
                            : "bg-[var(--color-dark)] text-[var(--color-accent)]"
                        }`}
                      >
                        {chapter.code}
                      </span>
                      {chapter.subtitle && (
                        <span
                          className={`font-heading font-bold uppercase text-[0.98vw] max-[1279px]:text-[max(11px,0.98vw)] max-[743px]:text-[3.2vw] tracking-wide ${
                            isDark ? "text-[var(--color-bg-main)]/75" : "text-[var(--color-text-muted)]"
                          }`}
                        >
                          {chapter.subtitle}
                        </span>
                      )}
                    </div>

                    <h3
                      className={`mt-[1.1vw] max-[743px]:mt-[3.5vw] font-heading font-extrabold uppercase text-[3.1vw] max-[1279px]:text-[max(24px,3.1vw)] max-[743px]:text-[8vw] leading-[0.9] tracking-[-0.02em] ${
                        isDark ? "text-[var(--color-bg-main)]" : "text-[var(--color-dark)]"
                      }`}
                    >
                      {chapter.title}
                    </h3>

                    <p
                      className={`mt-[1.1vw] max-[743px]:mt-[3vw] font-body font-medium text-[1.1vw] max-[1279px]:text-[max(15px,1.1vw)] max-[743px]:text-[3.9vw] leading-[1.55] ${
                        isDark ? "text-[var(--color-bg-main)]/85" : "text-[var(--color-dark)]/82"
                      }`}
                    >
                      {chapter.description}
                    </p>

                    {chapter.callout && (
                      <div
                        className={`mt-[1.5vw] max-[743px]:mt-[4.5vw] inline-flex items-center px-[1.4vw] py-[0.65vw] max-[743px]:px-[4vw] max-[743px]:py-[2vw] rounded-full font-heading font-extrabold uppercase text-[1.35vw] max-[1279px]:text-[max(15px,1.35vw)] max-[743px]:text-[4.4vw] tracking-tight ${
                          isDark
                            ? "bg-[var(--color-accent)] text-[var(--color-dark)]"
                            : "bg-[var(--color-dark)] text-[var(--color-accent)]"
                        }`}
                      >
                        {chapter.callout}
                      </div>
                    )}
                  </div>

                  {/* Visual Column (Full Uncropped Image and/or Highlight Touchpoints) */}
                  <div className="space-y-[2vw] max-[743px]:space-y-[5vw]">
                    {chapter.image && (
                      <div
                        style={{
                          maxWidth: `min(100%, calc(86vh * ${imgRatio.toFixed(4)}))`,
                        }}
                        className={`relative w-full mx-auto rounded-[2.2vw] max-[743px]:rounded-[4.5vw] overflow-hidden border ${
                          isDark
                            ? "border-white/15 bg-[#1A1A1A] shadow-[0.45vw_0.65vw_0_rgba(0,0,0,0.3)]"
                            : "border-[var(--color-border)] bg-[var(--color-bg-main)] shadow-[0.35vw_0.55vw_0_rgba(23,59,42,0.14)]"
                        }`}
                      >
                        <PortfolioImage
                          image={chapter.image}
                          fill={false}
                          eager={idx < 2}
                          sizes="(max-width: 1023px) 92vw, 70vw"
                          className="w-full h-auto block"
                        />
                      </div>
                    )}

                    {chapter.highlights && chapter.highlights.length > 0 && (
                      <div
                        className={`rounded-[2vw] max-[743px]:rounded-[4.5vw] border p-[2vw] max-[743px]:p-[5vw] ${
                          isDark
                            ? "bg-white/5 border-white/15 text-[var(--color-bg-main)]"
                            : "bg-[var(--color-bg-main)] border-[var(--color-border)] text-[var(--color-dark)]"
                        }`}
                      >
                        <p className="font-heading font-bold uppercase text-[0.98vw] max-[1279px]:text-[max(12px,0.98vw)] max-[743px]:text-[3.3vw] tracking-wide opacity-75 mb-[1vw] max-[743px]:mb-[3vw]">
                          SYSTEM TOUCHPOINTS & ATTRIBUTES
                        </p>
                        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[0.8vw] max-[743px]:gap-[2.5vw] list-none p-0 m-0">
                          {chapter.highlights.map((item, hIdx) => (
                            <li
                              key={item}
                              className={`flex items-center gap-[0.7vw] max-[743px]:gap-[2.5vw] rounded-[1.1vw] max-[743px]:rounded-[3vw] px-[1.1vw] py-[0.7vw] max-[743px]:px-[3.5vw] max-[743px]:py-[2.2vw] border ${
                                isDark
                                  ? "bg-[var(--color-dark)]/70 border-white/10"
                                  : "bg-[var(--color-bg-secondary)] border-[var(--color-border)]"
                              }`}
                            >
                              <span className="w-[1.8vw] h-[1.8vw] max-[1279px]:w-[24px] max-[1279px]:h-[24px] shrink-0 rounded-full bg-[var(--color-accent)] text-[var(--color-dark)] font-heading font-extrabold text-[0.88vw] max-[1279px]:text-[11px] grid place-items-center">
                                {String(hIdx + 1).padStart(2, "0")}
                              </span>
                              <span className="font-body font-semibold text-[1.02vw] max-[1279px]:text-[max(13px,1.02vw)] max-[743px]:text-[3.5vw] leading-[1.35]">
                                {item}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Optional Concluding Full-Width Outcome Spread + Closing Statement */}
        {block.closingBanner && (
          <div className="space-y-[3vw] max-[743px]:space-y-[7vw]">
            {(() => {
              const hero = block.closingBanner.heroImage;
              const heroRatio =
                hero.width && hero.height ? hero.width / hero.height : 1.466;
              return (
                <div
                  style={{
                    maxWidth: `min(100%, calc(88vh * ${heroRatio.toFixed(4)}))`,
                  }}
                  className="mx-auto w-full rounded-[2.4vw] max-[743px]:rounded-[5vw] overflow-hidden border border-[var(--color-border)] bg-[var(--color-bg-main)] shadow-[0.45vw_0.65vw_0_rgba(23,59,42,0.18)]"
                >
                  <PortfolioImage
                    image={hero}
                    fill={false}
                    eager
                    sizes="(max-width: 743px) 94vw, 96vw"
                    className="w-full h-auto block"
                  />
                </div>
              );
            })()}

            <div className="max-w-[1080px] mx-auto bg-[var(--color-dark)] text-[var(--color-accent)] rounded-[2.6vw] max-[743px]:rounded-[6vw] px-[4vw] max-[743px]:px-[6.5vw] py-[3.5vw] max-[743px]:py-[7.5vw] text-center shadow-[0.4vw_0.6vw_0_rgba(0,0,0,0.22)]">
              <TagChip bg="var(--color-accent)" ink="var(--color-dark)">
                {block.closingBanner.eyebrow}
              </TagChip>
              <p className="mt-[1.6vw] max-[743px]:mt-[4vw] font-heading font-extrabold uppercase text-[4.8vw] max-[743px]:text-[10.5vw] leading-[0.86] tracking-[-0.03em] text-[var(--color-accent)]">
                “{block.closingBanner.statement}”
              </p>
              <p className="mt-[1.2vw] max-[743px]:mt-[3.5vw] font-body font-medium text-[1.15vw] max-[1279px]:text-[max(15px,1.15vw)] max-[743px]:text-[3.9vw] leading-[1.52] text-[var(--color-bg-main)]/88 max-w-[58ch] mx-auto">
                {block.closingBanner.summary}
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
