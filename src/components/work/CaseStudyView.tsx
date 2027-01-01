"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2, Compass, Heart, Layers, Sparkles, Zap } from "lucide-react";
import { CaseStudyBlock, ProjectItem } from "@/types/portfolio";
import { TagChip } from "@/components/primitives/TagChip";
import { WarpedText } from "@/components/primitives/WarpedText";
import { ProjectDisc } from "@/components/primitives/ProjectDisc";
import { HandNote } from "@/components/primitives/HandNote";
import { TapeStrip } from "@/components/primitives/TapeStrip";
import { PortfolioImage } from "@/components/primitives/PortfolioImage";
import { ImpactMetricsBlockView } from "@/components/work/ImpactMetricsBlockView";
import { BrandIdentitySystemBlockView } from "@/components/work/BrandIdentitySystemBlockView";
import { BrandShowcaseChapterBlockView } from "@/components/work/BrandShowcaseChapterBlockView";
import { useTactileAudio } from "@/hooks/useWebAudioTactile";

gsap.registerPlugin(ScrollTrigger);

interface CaseStudyViewProps {
  project: ProjectItem;
  prevProject?: ProjectItem;
  nextProject: ProjectItem;
}

function isDarkCaseStudyBlock(block?: CaseStudyBlock | null): boolean {
  if (!block) return false;
  switch (block._type) {
    case "storySplitBlock":
    case "screensFanBlock":
    case "impactMetricsBlock":
    case "brandIdentitySystemBlock":
      return true;
    case "galleryReelBlock":
    case "brandShowcaseChapterBlock":
      return block.variant === "dark";
    case "editorialTextBlock":
      return block.variant === "forest" || block.variant === "moment";
    default:
      return false;
  }
}

function renderInsightIcon(iconKey: string) {
  const cls = "w-[4.2vw] h-[4.2vw] max-[743px]:w-[12vw] max-[743px]:h-[12vw] stroke-[2.2]";
  switch (iconKey) {
    case "compass":
      return <Compass className={cls} />;
    case "layers":
      return <Layers className={cls} />;
    case "sparkles":
      return <Sparkles className={cls} />;
    case "heart":
      return <Heart className={cls} />;
    case "zap":
      return <Zap className={cls} />;
    default:
      return <CheckCircle2 className={cls} />;
  }
}

export function CaseStudyView({
  project,
  prevProject,
  nextProject,
}: CaseStudyViewProps) {
  const { playClick } = useTactileAudio();
  const rootRef = useRef<HTMLDivElement>(null);
  const [activeInsight, setActiveInsight] = useState(0);
  const [openFanCard, setOpenFanCard] = useState<number | null>(null);

  const theme = {
    ...project.category.theme,
    ...project.paletteOverride,
  };

  const nextTheme = {
    ...nextProject.category.theme,
    ...nextProject.paletteOverride,
  };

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
  const inkOnBg = isLightGround ? "var(--color-dark)" : "var(--color-bg-main)";

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.from(".js-cs-hero .js-reveal-char", {
        yPercent: 120,
        duration: 0.72,
        stagger: 0.03,
        ease: "power3.out",
      });

      gsap.utils.toArray<HTMLElement>(".js-cs-block").forEach((block) => {
        const inner = block.firstElementChild;
        if (!inner) return;
        gsap.from(inner, {
          y: 32,
          opacity: 0,
          duration: 0.7,
          ease: "power2.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: block,
            start: "top 82%",
            once: true,
          },
        });
      });

      ScrollTrigger.refresh();
    }, rootRef);

    return () => ctx.revert();
  }, [project.slug]);

  const renderBlock = (block: CaseStudyBlock, idx: number) => {
    switch (block._type) {
      case "storySplitBlock": {
        const nextBlock =
          idx < project.caseStudyBlocks.length - 1
            ? project.caseStudyBlocks[idx + 1]
            : null;
        const nextBitesOverDark = Boolean(nextBlock);
        const isNaturalSide = Boolean(
          block.sidePhoto.width && block.sidePhoto.height
        );

        return (
          <section
            key={block._key || idx}
            className={`js-cs-block relative pt-[8vw] max-[743px]:pt-[14vw] px-[3vw] max-[743px]:px-[5vw] paper-grain ${
              nextBitesOverDark
                ? "pb-[calc(8vw+var(--curve-depth))] max-[743px]:pb-[calc(14vw+var(--curve-depth))]"
                : "pb-[8vw] max-[743px]:pb-[14vw]"
            }`}
            style={{ backgroundColor: "var(--color-dark)", color: "var(--color-accent)" }}
          >
            <div className="max-w-[1320px] mx-auto grid grid-cols-[34vw_1fr] max-[743px]:grid-cols-1 gap-[5vw] max-[743px]:gap-[10vw] items-start relative z-10">
              {/* Left Tilted Taped Photo + Note */}
              <div className="relative flex flex-col items-start max-[743px]:items-center">
                <div
                  className={`relative w-[29vw] max-[743px]:w-[74vw] rotate-[3.2deg] z-10 ml-[1.5vw] max-[743px]:ml-0 ${
                    isNaturalSide ? "" : "aspect-square"
                  }`}
                >
                  <div className="w-[10.5vw] max-[743px]:w-[30vw] mx-auto -mb-[2.2vw] max-[743px]:-mb-[6vw] relative z-20">
                    <TapeStrip variant="masking" />
                  </div>
                  <div
                    className={`relative w-full rounded-[2vw] max-[743px]:rounded-[6vw] overflow-hidden shadow-[0.7vw_1vw_0_rgba(0,0,0,0.3)] ${
                      isNaturalSide ? "" : "h-full"
                    }`}
                  >
                    <PortfolioImage
                      image={block.sidePhoto}
                      fill={!isNaturalSide}
                      sizes="(max-width: 743px) 74vw, 30vw"
                      className={isNaturalSide ? "w-full h-auto block" : "object-cover"}
                      eager={idx === 0}
                    />
                  </div>
                </div>

                <div className="mt-[4vw] max-[743px]:mt-[10vw] max-[743px]:mb-[12vw] pl-[1.5vw] max-[743px]:pl-0 max-[743px]:self-start">
                  <HandNote text={block.noteText} inkColor="var(--color-accent)" width="16vw" />
                </div>
              </div>

              {/* Right Editorial Headline & Narrative */}
              <div className="space-y-[2vw] max-[743px]:space-y-[5vw]">
                <TagChip bg={theme.tagBg} ink={theme.tagInk} tiltDeg={-1.6}>
                  {block.eyebrow}
                </TagChip>

                <h2 className="font-heading font-extrabold uppercase text-[4.8vw] max-[743px]:text-[10.5vw] leading-[0.88] tracking-[-0.03em] text-[var(--color-accent)]">
                  {block.headline}
                </h2>

                <div className="space-y-[1.4vw] max-[743px]:space-y-[4vw] pt-[1vw]">
                  {block.bodyParagraphs.map((para, pIdx) => (
                    <p
                      key={pIdx}
                      className="font-body font-medium text-[1.22vw] max-[1279px]:text-[max(15px,1.22vw)] max-[743px]:text-[4.1vw] leading-[1.55] text-[var(--color-bg-main)]/90 max-w-[60ch]"
                    >
                      {para}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </section>
        );
      }

      case "screensFanBlock":
        return (
          <section
            key={block._key || idx}
            className="js-cs-block relative py-[8vw] max-[743px]:py-[16vw] px-[3vw] bg-[var(--color-dark)] text-[var(--color-accent)] paper-grain overflow-x-clip"
          >
            <div className="max-w-[1320px] mx-auto relative z-10">
              <div className="flex flex-wrap items-center justify-between gap-4 mb-[4vw] max-[743px]:mb-[8vw]">
                <h2 className="font-heading font-extrabold uppercase text-[4.5vw] max-[743px]:text-[11vw] leading-[0.88] tracking-[-0.03em]">
                  {block.sectionTitle}
                </h2>
                <span className="font-note text-[1.25vw] max-[1279px]:text-[max(13px,1.25vw)] max-[743px]:text-[4.2vw] text-[var(--color-accent)]">
                  {block.hintText} ↘
                </span>
              </div>

              <div className="flex justify-center items-start gap-[1.5vw] max-[743px]:flex-col max-[743px]:items-center max-[743px]:gap-[8vw]">
                {block.cards.map((card, cIdx) => {
                  const isOpen = openFanCard === cIdx;
                  return (
                    <div
                      key={card.title}
                      onMouseEnter={() => setOpenFanCard(cIdx)}
                      onMouseLeave={() => setOpenFanCard(null)}
                      onClick={() => setOpenFanCard(isOpen ? null : cIdx)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setOpenFanCard(isOpen ? null : cIdx);
                        }
                      }}
                      className={`group relative w-[27vw] max-[743px]:w-[78vw] aspect-square rounded-[5.8vw] max-[743px]:rounded-[14vw] p-[2vw] max-[743px]:p-[6vw] cursor-pointer overflow-hidden shadow-[0.4vw_0.6vw_0_rgba(0,0,0,0.28)] transition-transform duration-300 focus-visible:outline-2 focus-visible:outline-white ${
                        cIdx === 1 ? "md:-mt-[3vw]" : "md:mt-[2vw]"
                      }`}
                      style={{
                        backgroundColor: theme.bg,
                        transform: `rotate(${[-3.5, 1.5, 4.2][cIdx % 3]}deg)`,
                      }}
                    >
                      <div
                        className={`relative w-full h-full rounded-[4vw] max-[743px]:rounded-[10vw] overflow-hidden transition-transform duration-300 origin-top ${
                          isOpen ? "scale-[0.74]" : "group-hover:scale-[0.74]"
                        }`}
                      >
                        <PortfolioImage
                          image={card.image}
                          sizes="(max-width: 743px) 78vw, 28vw"
                          className="object-cover"
                        />
                      </div>

                      {/* Hover / Tap Deliverables Drawer */}
                      <div
                        className={`absolute left-[6%] right-[6%] bottom-[6%] rounded-full bg-[var(--color-dark)] text-[var(--color-accent)] px-[1.2vw] max-[743px]:px-[4vw] py-[0.85vw] max-[743px]:py-[3vw] flex items-center justify-between gap-2 transition-all duration-300 ${
                          isOpen
                            ? "opacity-100 translate-y-0"
                            : "opacity-0 translate-y-[25%] group-hover:opacity-100 group-hover:translate-y-0"
                        }`}
                      >
                        <TagChip bg={theme.tagBg} ink={theme.tagInk}>
                          {card.chipLabel}
                        </TagChip>
                        <span className="font-heading font-bold uppercase text-[1.05vw] max-[1279px]:text-[max(12px,1.05vw)] max-[743px]:text-[3.5vw] truncate">
                          {card.tags.join(" · ")}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        );

      case "insightStackBlock":
        return (
          <section
            key={block._key || idx}
            className="js-cs-block relative py-[8vw] max-[743px]:py-[14vw] px-[3vw] max-[743px]:px-[5vw] bg-[var(--color-bg-secondary)] text-[var(--color-dark)] section-bite paper-grain"
          >
            <div className="max-w-[1380px] mx-auto grid grid-cols-[1fr_auto_1fr] max-[743px]:grid-cols-1 items-center gap-[4vw] max-[743px]:gap-[6vw]">
              <h2 className="font-heading font-extrabold uppercase text-[8vw] max-[743px]:text-[15vw] leading-[0.8] tracking-[-0.03em] text-left max-[743px]:text-center">
                {block.leftWord}
              </h2>

              {/* Stacked Expanding Insight Cards */}
              <div className="flex flex-col items-center gap-[0.9vw] max-[743px]:gap-[3vw] w-[28vw] max-[743px]:w-full">
                {block.items.map((item, iIdx) => {
                  const isOpen = iIdx === activeInsight;
                  return (
                    <button
                      key={item.title}
                      type="button"
                      onClick={() => {
                        playClick(470 + iIdx * 40);
                        setActiveInsight(iIdx);
                      }}
                      aria-expanded={isOpen}
                      className={`w-full rounded-[4vw] max-[743px]:rounded-[9vw] p-[2vw] max-[743px]:p-[6vw] text-center transition-all duration-400 cursor-pointer flex flex-col items-center focus-visible:outline-2 focus-visible:outline-[var(--color-dark)] ${
                        isOpen
                          ? "bg-[var(--color-dark)] text-[var(--color-accent)] shadow-[0_14px_30px_rgba(23,59,42,0.18)]"
                          : "bg-[var(--color-bg-main)] text-[var(--color-dark)] border border-[var(--color-border)] hover:bg-[var(--color-accent)]/40"
                      }`}
                    >
                      <span className="font-heading font-extrabold uppercase text-[3.4vw] max-[743px]:text-[9vw] leading-[0.85] tracking-[-0.02em]">
                        {item.title}
                      </span>

                      {isOpen && (
                        <div className="mt-[1.4vw] max-[743px]:mt-[4vw] flex flex-col items-center gap-[1vw] max-[743px]:gap-[3vw]">
                          <div className="text-[var(--color-accent)]">
                            {renderInsightIcon(item.iconKey)}
                          </div>
                          <p className="font-body font-semibold text-[1.08vw] max-[1279px]:text-[max(14px,1.08vw)] max-[743px]:text-[3.8vw] leading-[1.35] max-w-[26ch]">
                            {item.description}
                          </p>
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>

              <p className="font-heading font-extrabold uppercase text-[8vw] max-[743px]:text-[15vw] leading-[0.8] tracking-[-0.03em] text-right max-[743px]:text-center max-[743px]:order-first">
                {block.rightWord}
              </p>
            </div>
          </section>
        );

      case "galleryReelBlock": {
        const isDark = block.variant === "dark";
        const prevBlock = idx > 0 ? project.caseStudyBlocks[idx - 1] : null;
        const prevIsDark = isDarkCaseStudyBlock(prevBlock);
        const useBite = isDark || prevIsDark;
        const nextBlock =
          idx < project.caseStudyBlocks.length - 1
            ? project.caseStudyBlocks[idx + 1]
            : null;
        const hasNextBlock =
          isDark ||
          isDarkCaseStudyBlock(nextBlock) ||
          nextBlock?._type === "insightStackBlock";
        const showHeader = !block.hideHeader && block.claimLines.length > 0;

        return (
          <section
            key={block._key || idx}
            className={`js-cs-block relative overflow-x-clip paper-grain ${
              isDark
                ? "bg-[var(--color-dark)] text-[var(--color-accent)]"
                : "bg-[var(--color-bg-secondary)] text-[var(--color-dark)]"
            } ${
              useBite
                ? "-mt-[var(--curve-depth)] section-bite"
                : idx > 0
                  ? "-mt-[2px]"
                  : ""
            }`}
          >
            <div
              className={`w-full mx-auto px-[2vw] max-[743px]:px-[3vw] relative z-10 ${
                useBite
                  ? hasNextBlock
                    ? "pt-[calc(7vw+var(--curve-depth))] pb-[calc(7vw+var(--curve-depth))] max-[743px]:pt-[calc(10vw+var(--curve-depth))] max-[743px]:pb-[calc(12vw+var(--curve-depth))]"
                    : "pt-[calc(7vw+var(--curve-depth))] pb-[7vw] max-[743px]:pt-[calc(10vw+var(--curve-depth))] max-[743px]:pb-[12vw]"
                  : hasNextBlock
                    ? "pt-[calc(7vw+2px)] pb-[calc(7vw+var(--curve-depth))] max-[743px]:pt-[calc(12vw+2px)] max-[743px]:pb-[calc(12vw+var(--curve-depth))]"
                    : "pt-[calc(7vw+2px)] pb-[7vw] max-[743px]:pt-[calc(12vw+2px)] max-[743px]:pb-[12vw]"
              }`}
            >
              {/* Section Header: Claim + Disc + HandNote */}
              {showHeader && (
                <div className="max-w-[1380px] mx-auto flex flex-col md:flex-row md:items-end justify-between gap-[3vw] max-[743px]:gap-[6vw] mb-[4vw] max-[743px]:mb-[10vw]">
                  <h2 className="font-heading font-extrabold uppercase text-[5.5vw] max-[743px]:text-[12vw] leading-[0.82] tracking-[-0.03em] text-[var(--color-dark)]">
                    {block.claimLines.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </h2>

                  <div className="flex items-center gap-[2vw] max-[743px]:gap-[5vw] md:pr-[6.5vw] shrink-0">
                    <div className="w-[9.5vw] max-[743px]:w-[26vw] aspect-square shrink-0">
                      <ProjectDisc project={project} sizeLabel={block.badgeSubtitle} />
                    </div>
                    <HandNote
                      text={block.noteText}
                      inkColor="var(--color-dark)"
                      width="15vw"
                      className="max-[743px]:!w-[54vw] max-[743px]:!h-auto max-[743px]:pb-[4vw]"
                    />
                  </div>
                </div>
              )}

              {/* Full-Viewport Vertical Showcase Stack (1 Frame Per Row, Zero Cropping) */}
              <div className="flex flex-col items-center gap-[3.5vw] max-[743px]:gap-[6vw]">
                {block.images.map((img, gIdx) => {
                  const ratio = img.width && img.height ? img.width / img.height : 1.5;
                  return (
                    <div
                      key={gIdx}
                      style={{
                        maxWidth: `min(100%, calc(88vh * ${ratio.toFixed(4)}))`,
                      }}
                      className={`relative w-full mx-auto rounded-[2.2vw] max-[743px]:rounded-[4.5vw] overflow-hidden border ${
                        isDark
                          ? "border-white/15 bg-[#1A1A1A] shadow-[0.45vw_0.65vw_0_rgba(0,0,0,0.3)]"
                          : "border-[var(--color-border)] bg-[var(--color-bg-main)] shadow-[0.35vw_0.55vw_0_rgba(23,59,42,0.14)]"
                      }`}
                    >
                      <PortfolioImage
                        image={img}
                        fill={false}
                        eager={gIdx === 0 && idx === 0}
                        sizes="(max-width: 743px) 94vw, 96vw"
                        className="w-full h-auto block"
                      />
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        );
      }

      case "editorialTextBlock": {
        const variant = block.variant || "paper";
        const prevBlock = idx > 0 ? project.caseStudyBlocks[idx - 1] : null;
        const prevIsDark = isDarkCaseStudyBlock(prevBlock);

        if (variant === "forest") {
          return (
            <section
              key={block._key || idx}
              className="js-cs-block relative -mt-[var(--curve-depth)] pt-[calc(6vw+var(--curve-depth))] pb-[calc(7vw+var(--curve-depth))] max-[743px]:pt-[calc(10vw+var(--curve-depth))] max-[743px]:pb-[calc(12vw+var(--curve-depth))] px-[3vw] max-[743px]:px-[5vw] bg-[var(--color-dark)] text-[var(--color-accent)] section-bite paper-grain"
            >
              <div className="max-w-[1260px] mx-auto relative z-10">
                <TagChip bg="var(--color-accent)" ink="var(--color-dark)" tiltDeg={-1.5}>
                  {block.eyebrow}
                </TagChip>
                <h2 className="mt-[1.4vw] max-[743px]:mt-[4vw] font-heading font-extrabold uppercase text-[5.4vw] max-[743px]:text-[11.5vw] leading-[0.86] tracking-[-0.03em] text-[var(--color-accent)]">
                  {block.heading}
                </h2>
                {block.paragraphs.length > 0 && (
                  <div className="mt-[1.5vw] max-[743px]:mt-[4vw] space-y-[1vw]">
                    {block.paragraphs.map((p, pIdx) => (
                      <p
                        key={pIdx}
                        className="font-body font-medium text-[1.28vw] max-[1279px]:text-[max(16px,1.28vw)] max-[743px]:text-[4.2vw] leading-[1.5] text-[var(--color-bg-main)]/90 max-w-[54ch]"
                      >
                        {p}
                      </p>
                    ))}
                  </div>
                )}

                {block.listTitle && (
                  <h3 className="mt-[2.8vw] max-[743px]:mt-[6vw] font-heading font-extrabold uppercase text-[1.65vw] max-[1279px]:text-[max(16px,1.65vw)] max-[743px]:text-[5vw] tracking-wide text-[var(--color-accent)]">
                    {block.listTitle}
                  </h3>
                )}

                {block.items && block.items.length > 0 && (
                  <ul
                    className={`mt-[2.2vw] max-[743px]:mt-[5vw] grid ${
                      block.items.length === 4 ? "grid-cols-2" : "grid-cols-3"
                    } max-[900px]:grid-cols-1 gap-[1.8vw] max-[743px]:gap-[4.5vw] list-none p-0 m-0`}
                  >
                    {block.items.map((item, iIdx) => (
                      <li
                        key={iIdx}
                        className={`bg-[var(--color-bg-main)] text-[var(--color-dark)] border border-[var(--color-border)] rounded-[2.4vw] max-[743px]:rounded-[5.5vw] p-[2.2vw] max-[743px]:p-[6vw] shadow-[0.4vw_0.6vw_0_rgba(0,0,0,0.24)] flex flex-col justify-between gap-[1vw] ${
                          iIdx % 3 === 0
                            ? "md:rotate-[-1.2deg]"
                            : iIdx % 3 === 2
                              ? "md:rotate-[1.2deg]"
                              : ""
                        }`}
                      >
                        <span className="w-[2.4vw] h-[2.4vw] max-[1279px]:w-[34px] max-[1279px]:h-[34px] rounded-full bg-[var(--color-accent)] text-[var(--color-dark)] font-heading font-extrabold text-[1.05vw] max-[1279px]:text-[14px] grid place-items-center">
                          {String(iIdx + 1).padStart(2, "0")}
                        </span>
                        <div>
                          {item.lead && (
                            block.listTitle ? (
                              <h4 className="font-heading font-extrabold uppercase text-[2vw] max-[1279px]:text-[max(20px,2vw)] max-[743px]:text-[6.2vw] leading-[0.95] text-[var(--color-dark)]">
                                {item.lead}
                              </h4>
                            ) : (
                              <h3 className="font-heading font-extrabold uppercase text-[2vw] max-[1279px]:text-[max(20px,2vw)] max-[743px]:text-[6.2vw] leading-[0.95] text-[var(--color-dark)]">
                                {item.lead}
                              </h3>
                            )
                          )}
                          <p className="mt-[0.55vw] max-[743px]:mt-[2vw] font-body font-medium text-[1.08vw] max-[1279px]:text-[max(15px,1.08vw)] max-[743px]:text-[3.9vw] leading-[1.45] text-[var(--color-dark)]/80">
                            {item.body}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}

                {block.calloutQuote && (
                  <p className="mt-[2vw] max-[743px]:mt-[5vw] font-body font-semibold text-[1.08vw] max-[1279px]:text-[max(14px,1.08vw)] max-[743px]:text-[3.8vw] text-[var(--color-accent)]/85 italic">
                    {block.calloutQuote}
                  </p>
                )}
              </div>
            </section>
          );
        }

        if (variant === "moment") {
          return (
            <section
              key={block._key || idx}
              className="js-cs-block relative -mt-[var(--curve-depth)] pt-[calc(7vw+var(--curve-depth))] pb-[calc(8vw+var(--curve-depth))] max-[743px]:pt-[calc(12vw+var(--curve-depth))] max-[743px]:pb-[calc(12vw+var(--curve-depth))] px-[4vw] max-[743px]:px-[5vw] bg-[var(--color-dark)] text-[var(--color-accent)] section-bite paper-grain"
            >
              <div className="max-w-[1260px] mx-auto grid grid-cols-[1fr_1.15fr] max-[900px]:grid-cols-1 gap-[4.5vw] max-[743px]:gap-[8vw] items-center relative z-10">
                <div className="space-y-[1.6vw] max-[743px]:space-y-[4vw]">
                  <TagChip bg="var(--color-accent)" ink="var(--color-dark)" tiltDeg={-1.8}>
                    {block.eyebrow}
                  </TagChip>
                  <h2 className="font-heading font-extrabold uppercase text-[5.4vw] max-[743px]:text-[11.5vw] leading-[0.86] tracking-[-0.03em] text-[var(--color-accent)]">
                    {block.heading}
                  </h2>
                </div>

                {/* Tilted Warm Field-Note Card */}
                <div className="relative bg-[var(--color-sticky-warm)] text-[var(--color-sticky-ink)] rounded-[1vw] max-[743px]:rounded-[3vw] px-[3.2vw] max-[743px]:px-[6.5vw] py-[3.4vw] max-[743px]:py-[7.5vw] rotate-[-1.4deg] shadow-[0.5vw_0.8vw_0_rgba(0,0,0,0.26)]">
                  <div className="w-[11vw] max-[743px]:w-[34vw] mx-auto -mt-[4.8vw] max-[743px]:-mt-[10.5vw] mb-[1.6vw] max-[743px]:mb-[4vw]">
                    <TapeStrip variant="masking" />
                  </div>
                  <div className="space-y-[1.3vw] max-[743px]:space-y-[4vw]">
                    {block.paragraphs.map((p, pIdx) => (
                      <p
                        key={pIdx}
                        className={`font-body leading-[1.52] ${
                          pIdx === block.paragraphs.length - 1
                            ? "font-bold text-[1.26vw] max-[1279px]:text-[max(16px,1.26vw)] max-[743px]:text-[4.2vw] border-t border-dashed border-[var(--color-sticky-ink)]/35 pt-[1.2vw] max-[743px]:pt-[3.5vw]"
                            : "font-semibold text-[1.18vw] max-[1279px]:text-[max(15px,1.18vw)] max-[743px]:text-[4vw]"
                        }`}
                      >
                        {p}
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            </section>
          );
        }

        const isBlueprint = variant === "blueprint";
        const useBite = prevIsDark;
        const nextBlock =
          idx < project.caseStudyBlocks.length - 1
            ? project.caseStudyBlocks[idx + 1]
            : null;
        const nextUsesBite =
          nextBlock?._type === "insightStackBlock" ||
          isDarkCaseStudyBlock(nextBlock);

        return (
          <section
            key={block._key || idx}
            className={`js-cs-block relative bg-[var(--color-bg-secondary)] px-[4vw] paper-grain ${
              useBite
                ? `-mt-[var(--curve-depth)] pt-[calc(6vw+var(--curve-depth))] max-[743px]:pt-[calc(10vw+var(--curve-depth))] section-bite ${
                    nextUsesBite
                      ? "pb-[calc(7vw+var(--curve-depth))] max-[743px]:pb-[calc(12vw+var(--curve-depth))]"
                      : "pb-[3.5vw] max-[743px]:pb-[6vw]"
                  }`
                : `${
                    idx > 0
                      ? "-mt-[2px] pt-[calc(3.5vw+2px)] max-[743px]:pt-[calc(6vw+2px)]"
                      : "pt-[3.5vw] max-[743px]:pt-[6vw]"
                  } ${
                    nextUsesBite
                      ? "pb-[calc(7vw+var(--curve-depth))] max-[743px]:pb-[calc(12vw+var(--curve-depth))]"
                      : "pb-[3.5vw] max-[743px]:pb-[6vw]"
                  }`
            }`}
          >
            <div
              className={`max-w-[1120px] mx-auto bg-[var(--color-bg-main)] text-[var(--color-dark)] border border-[var(--color-border)] rounded-[3vw] max-[743px]:rounded-[6vw] px-[4.5vw] max-[743px]:px-[6.5vw] pt-[5vw] max-[743px]:pt-[9vw] pb-[4.5vw] max-[743px]:pb-[8vw] relative shadow-[0.35vw_0.55vw_0_rgba(23,59,42,0.16)] ${
                !isBlueprint ? "md:rotate-[-0.5deg]" : ""
              }`}
            >
              {/* Subtle notebook perforation dots at top */}
              <div
                aria-hidden="true"
                className="absolute top-[1.1vw] max-[743px]:top-[2.6vw] left-[2.2vw] right-[2.2vw] h-[0.52vw] max-[743px]:h-[1.4vw]"
                style={{
                  backgroundImage:
                    "radial-gradient(circle closest-side, var(--color-accent) 96%, transparent)",
                  backgroundRepeat: "repeat-x",
                  backgroundSize: "1.32vw 100%",
                }}
              />

              <TagChip bg="var(--color-dark)" ink="var(--color-accent)">
                {block.eyebrow}
              </TagChip>
              <h2 className="mt-[1.4vw] max-[743px]:mt-[4vw] font-heading font-extrabold uppercase text-[4.4vw] max-[743px]:text-[9.5vw] leading-[0.88] text-[var(--color-dark)]">
                {block.heading}
              </h2>

              {block.paragraphs.length > 0 && (
                <div
                  className={`mt-[2vw] max-[743px]:mt-[4.5vw] ${
                    !isBlueprint && block.paragraphs.length === 2 && !block.items?.length
                      ? "grid grid-cols-1 md:grid-cols-2 gap-[2.4vw] max-[743px]:gap-[4vw]"
                      : "space-y-[1.2vw] max-[743px]:space-y-[3.5vw]"
                  }`}
                >
                  {block.paragraphs.map((p, pIdx) => (
                    <p
                      key={pIdx}
                      className="font-body font-medium text-[1.16vw] max-[1279px]:text-[max(15px,1.16vw)] max-[743px]:text-[4vw] leading-[1.55] text-[var(--color-dark)]/85"
                    >
                      {p}
                    </p>
                  ))}
                </div>
              )}

              {block.listTitle && (
                <h3 className="mt-[2.6vw] max-[743px]:mt-[6vw] pt-[2vw] border-t-2 border-dotted border-[var(--color-border)] font-heading font-extrabold uppercase text-[1.5vw] max-[1279px]:text-[max(16px,1.5vw)] max-[743px]:text-[5vw] tracking-wide text-[var(--color-text-muted)]">
                  {block.listTitle}
                </h3>
              )}

              {block.items && block.items.length > 0 && (
                block.ordered ? (
                  <ol className="mt-[1.2vw] max-[743px]:mt-[3.5vw] grid grid-cols-1 md:grid-cols-2 gap-[1.1vw] max-[743px]:gap-[3vw] list-none p-0 m-0">
                    {block.items.map((item, iIdx) => (
                      <li
                        key={iIdx}
                        className="flex items-start gap-[0.95vw] max-[743px]:gap-[3vw] bg-[var(--color-bg-secondary)] border border-[var(--color-border)] rounded-[1.5vw] max-[743px]:rounded-[3.5vw] px-[1.5vw] py-[1.15vw] max-[743px]:px-[4vw] max-[743px]:py-[3.5vw]"
                      >
                        <span className="mt-0.5 w-[2vw] h-[2vw] max-[1279px]:w-[28px] max-[1279px]:h-[28px] shrink-0 rounded-full bg-[var(--color-dark)] text-[var(--color-accent)] font-heading font-extrabold text-[1vw] max-[1279px]:text-[13px] grid place-items-center">
                          {iIdx + 1}
                        </span>
                        <span className="font-body text-[1.08vw] max-[1279px]:text-[max(15px,1.08vw)] max-[743px]:text-[3.9vw] leading-[1.45] text-[var(--color-dark)]/85">
                          {item.lead && (
                            <strong className="font-bold text-[var(--color-dark)]">
                              {item.lead}{" "}
                            </strong>
                          )}
                          <span>{item.body}</span>
                        </span>
                      </li>
                    ))}
                  </ol>
                ) : (
                  <ul className="mt-[1.2vw] max-[743px]:mt-[3.5vw] space-y-[0.8vw] list-none p-0 m-0">
                    {block.items.map((item, iIdx) => (
                      <li
                        key={iIdx}
                        className="flex items-start gap-[0.85vw] max-[743px]:gap-[3vw] bg-[var(--color-bg-secondary)] border border-[var(--color-border)] rounded-[1.4vw] max-[743px]:rounded-[3.5vw] px-[1.35vw] py-[0.95vw] max-[743px]:px-[4vw] max-[743px]:py-[3vw]"
                      >
                        <span
                          className="mt-[0.42em] w-[0.55vw] h-[0.55vw] max-[1279px]:w-[8px] max-[1279px]:h-[8px] shrink-0 rounded-full bg-[var(--color-dark)]"
                          aria-hidden="true"
                        />
                        <span className="font-body text-[1.08vw] max-[1279px]:text-[max(15px,1.08vw)] max-[743px]:text-[3.8vw] leading-[1.48] text-[var(--color-dark)]/85">
                          {item.lead && (
                            <strong className="font-bold text-[var(--color-dark)]">
                              {item.lead}{" "}
                            </strong>
                          )}
                          <span>{item.body}</span>
                        </span>
                      </li>
                    ))}
                  </ul>
                )
              )}

              {block.calloutQuote && (
                <blockquote className="mt-[2.2vw] pl-[1.5vw] border-l-4 border-[var(--color-dark)] font-note text-[1.5vw] max-[1279px]:text-[max(16px,1.5vw)] max-[743px]:text-[4.8vw] text-[var(--color-dark)]">
                  “{block.calloutQuote}”
                </blockquote>
              )}
            </div>
          </section>
        );
      }
      case "impactMetricsBlock":
        return (
          <ImpactMetricsBlockView
            key={block._key || idx}
            block={block}
            theme={theme}
          />
        );
      case "brandIdentitySystemBlock":
        return (
          <BrandIdentitySystemBlockView
            key={block._key || idx}
            block={block}
          />
        );
      case "brandShowcaseChapterBlock": {
        const prevBlock = idx > 0 ? project.caseStudyBlocks[idx - 1] : null;
        const prevIsDark = isDarkCaseStudyBlock(prevBlock);
        const isDark = block.variant === "dark";
        const useBite = isDark || prevIsDark;
        const nextBlock =
          idx < project.caseStudyBlocks.length - 1
            ? project.caseStudyBlocks[idx + 1]
            : null;
        const nextUsesBite =
          isDark ||
          isDarkCaseStudyBlock(nextBlock) ||
          nextBlock?._type === "insightStackBlock";

        return (
          <BrandShowcaseChapterBlockView
            key={block._key || idx}
            block={block}
            useBite={useBite}
            hasPrev={idx > 0}
            nextUsesBite={nextUsesBite}
          />
        );
      }
    }
  };

  const lastBlock = project.caseStudyBlocks[project.caseStudyBlocks.length - 1];
  const lastIsDark = isDarkCaseStudyBlock(lastBlock);
  const resolvedPrev = prevProject || nextProject;

  return (
    <div ref={rootRef} className="w-full overflow-x-clip">
      {/* Project Hero Sheet */}
      <section
        className="relative w-full pt-[calc(var(--masthead)+4vw)] max-[743px]:pt-[28vw] pb-[calc(6vw+var(--curve-depth))] max-[743px]:pb-[calc(10vw+var(--curve-depth))] px-[3vw] arc-cut paper-grain"
        style={{ backgroundColor: theme.bg, color: inkOnBg }}
      >
        <div className="js-cs-hero max-w-[1320px] mx-auto flex flex-col items-center text-center relative z-10">
          <div className="flex items-center gap-3 mb-[1.5vw]">
            <Link
              href="/#work-explorer"
              onClick={() => playClick(420)}
              className="inline-flex items-center gap-1.5 font-heading font-extrabold uppercase text-[1.15vw] max-[1279px]:text-[max(13px,1.15vw)] max-[743px]:text-[3.8vw] px-4 py-1.5 rounded-full border border-current/30 hover:bg-white/15 transition-colors no-underline"
              style={{ color: inkOnBg }}
            >
              <ArrowLeft className="w-4 h-4" />
              <span>All Case Studies</span>
            </Link>
            <TagChip bg={theme.tagBg} ink={theme.tagInk} tiltDeg={-2}>
              {project.category.title}
            </TagChip>
          </div>

          <h1
            className="font-heading font-extrabold uppercase text-[9vw] max-[743px]:text-[17vw] leading-[0.8] tracking-[-0.03em]"
            style={{ color: theme.wordColor }}
          >
            {project.title}
          </h1>

          <WarpedText
            as="p"
            lines={[project.descriptorWord]}
            arcDrop="-1.2vw"
            arcTilt="-5deg"
            animateChars
            className={`mt-[2vw] max-[743px]:mt-[4.5vw] leading-[0.78] ${
              project.descriptorWord.length > 12
                ? "text-[8.2vw] max-[743px]:text-[12.8vw]"
                : "text-[11vw] max-[743px]:text-[19vw]"
            }`}
          />

          <p className="mt-[2.5vw] max-[743px]:mt-[5vw] font-body font-semibold text-[1.3vw] max-[1279px]:text-[max(16px,1.3vw)] max-[743px]:text-[4.2vw] max-w-[54ch] leading-[1.4]">
            {project.description}
          </p>

          {project.livePreviewUrl && (
            <div className="mt-[2.2vw] max-[743px]:mt-[5.5vw]">
              <a
                href={project.livePreviewUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => playClick(540)}
                aria-label={`Open live preview of ${project.title}`}
                className="group inline-flex items-center gap-[0.9vw] max-[743px]:gap-[3vw] bg-[var(--color-bg-main)] text-[var(--color-dark)] rounded-full pl-[2vw] pr-[0.6vw] py-[0.6vw] max-[1279px]:pl-[max(22px,2vw)] max-[1279px]:pr-[max(8px,0.6vw)] max-[1279px]:py-[max(8px,0.6vw)] max-[743px]:pl-[6vw] max-[743px]:pr-[2vw] max-[743px]:py-[2vw] font-heading font-extrabold uppercase text-[1.4vw] max-[1279px]:text-[max(15px,1.4vw)] max-[743px]:text-[4.8vw] leading-none no-underline shadow-[0_0.35vw_0_rgba(23,59,42,0.22)] max-[743px]:shadow-[0_1.2vw_0_rgba(23,59,42,0.22)] transition-transform duration-300 hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-bg-main)]"
              >
                <span>Live Preview</span>
                <span className="w-[2.4vw] h-[2.4vw] max-[1279px]:w-[max(30px,2.4vw)] max-[1279px]:h-[max(30px,2.4vw)] max-[743px]:w-[8vw] max-[743px]:h-[8vw] rounded-full bg-[var(--color-dark)] text-[var(--color-accent)] grid place-items-center transition-transform duration-300 group-hover:rotate-45">
                  <ArrowUpRight className="w-[1.2vw] h-[1.2vw] max-[1279px]:w-[max(15px,1.2vw)] max-[1279px]:h-[max(15px,1.2vw)] max-[743px]:w-[4vw] max-[743px]:h-[4vw] stroke-[2.5]" />
                </span>
              </a>
            </div>
          )}

          {/* Metadata Strip */}
          <dl className="mt-[2.4vw] max-[743px]:mt-[6vw] grid grid-cols-4 max-[743px]:grid-cols-2 gap-[2vw] max-[743px]:gap-[4vw] w-full max-w-[820px] bg-black/15 backdrop-blur-[2px] rounded-[2vw] max-[743px]:rounded-[5vw] p-[1.8vw] max-[743px]:p-[5vw] text-left">
            {[
              ["ROLE", project.role],
              ["YEAR", project.year],
              ["DURATION", project.duration],
              ["CONTEXT", project.clientOrContext],
            ].map(([label, val]) => (
              <div key={label}>
                <dt className="font-heading font-bold uppercase text-[0.95vw] max-[1279px]:text-[max(11px,0.95vw)] max-[743px]:text-[3.2vw] opacity-75">
                  {label}
                </dt>
                <dd className="font-body font-bold text-[1.08vw] max-[1279px]:text-[max(13px,1.08vw)] max-[743px]:text-[3.7vw] mt-0.5">
                  {val}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Dynamic CMS Case Study Narrative Blocks */}
      {project.caseStudyBlocks.map((block, idx) => renderBlock(block, idx))}

      {/* Project Navigation Bar + Next Project Portal */}
      <section
        className={`relative bg-[var(--color-bg-secondary)] px-[1.2vw] pb-[calc(5vw+var(--curve-depth))] paper-grain ${
          lastIsDark
            ? "-mt-[var(--curve-depth)] pt-[calc(3vw+var(--curve-depth))] section-bite"
            : "-mt-[2px] pt-[calc(3vw+2px)]"
        }`}
      >
        {/* Previous / Back to Projects / Next Rail */}
        <nav
          aria-label="Case study pagination"
          className="max-w-[1380px] mx-auto px-[1.5vw] pb-[2.2vw] max-[743px]:pb-[5vw] flex flex-wrap items-center justify-between gap-[1.5vw] max-[743px]:gap-[3vw]"
        >
          <Link
            href={`/work/${resolvedPrev.slug}`}
            onClick={() => playClick(440)}
            className="inline-flex items-center gap-2 rounded-full bg-[var(--color-bg-main)] text-[var(--color-dark)] border border-[var(--color-border)] px-[1.5vw] py-[0.75vw] max-[1279px]:px-[18px] max-[1279px]:py-[10px] font-heading font-extrabold uppercase text-[1.05vw] max-[1279px]:text-[max(12px,1.05vw)] max-[743px]:text-[3.4vw] no-underline hover:bg-[var(--color-accent)] transition-colors"
          >
            <ArrowLeft className="w-4 h-4 shrink-0" />
            <span>Prev: {resolvedPrev.title}</span>
          </Link>

          <div className="flex flex-wrap items-center justify-center gap-[1vw] max-[743px]:gap-[2.5vw]">
            <Link
              href="/#work-explorer"
              onClick={() => playClick(460)}
              className="inline-flex items-center gap-2 rounded-full bg-[var(--color-dark)] text-[var(--color-accent)] px-[1.6vw] py-[0.75vw] max-[1279px]:px-[18px] max-[1279px]:py-[10px] font-heading font-extrabold uppercase text-[1.05vw] max-[1279px]:text-[max(12px,1.05vw)] max-[743px]:text-[3.4vw] no-underline hover:brightness-110 transition-all"
            >
              <span>All Case Studies</span>
            </Link>
            <Link
              href="/#contact"
              onClick={() => playClick(480)}
              className="inline-flex items-center gap-2 rounded-full bg-[var(--color-accent)] text-[var(--color-dark)] px-[1.6vw] py-[0.75vw] max-[1279px]:px-[18px] max-[1279px]:py-[10px] font-heading font-extrabold uppercase text-[1.05vw] max-[1279px]:text-[max(12px,1.05vw)] max-[743px]:text-[3.4vw] no-underline hover:brightness-95 transition-all"
            >
              <span>Discuss a Project</span>
              <ArrowUpRight className="w-4 h-4 shrink-0 stroke-[2.4]" />
            </Link>
          </div>

          <Link
            href={`/work/${nextProject.slug}`}
            onClick={() => playClick(500)}
            className="inline-flex items-center gap-2 rounded-full bg-[var(--color-bg-main)] text-[var(--color-dark)] border border-[var(--color-border)] px-[1.5vw] py-[0.75vw] max-[1279px]:px-[18px] max-[1279px]:py-[10px] font-heading font-extrabold uppercase text-[1.05vw] max-[1279px]:text-[max(12px,1.05vw)] max-[743px]:text-[3.4vw] no-underline hover:bg-[var(--color-accent)] transition-colors"
          >
            <span>Next: {nextProject.title}</span>
            <ArrowRight className="w-4 h-4 shrink-0" />
          </Link>
        </nav>

        <Link
          href={`/work/${nextProject.slug}`}
          onClick={() => playClick(540)}
          className="group block no-underline focus-visible:outline-2 focus-visible:outline-[var(--color-dark)]"
        >
          <div
            className="rounded-[6vw] max-[743px]:rounded-[11vw] pt-[4vw] max-[743px]:pt-[8vw] px-[3vw] overflow-hidden text-center transition-transform duration-300 ease-out group-hover:scale-[0.99]"
            style={{ backgroundColor: nextTheme.bg, color: nextTheme.wordColor }}
          >
            <div className="flex flex-col items-center gap-[1vw]">
              <TagChip bg={nextTheme.tagBg} ink={nextTheme.tagInk}>
                NEXT CASE STUDY
              </TagChip>
              <h2 className="font-heading font-extrabold uppercase text-[14vw] max-[743px]:text-[22vw] leading-[0.82] tracking-[-0.03em]">
                {nextProject.title}
              </h2>
            </div>

            <div className="w-[26vw] max-[743px]:w-[52vw] aspect-square mx-auto -mt-[4vw] -mb-[10vw] rotate-[-6.5deg] transition-transform duration-300 group-hover:rotate-[0deg] group-hover:-translate-y-[2vw]">
              <ProjectDisc project={nextProject} />
            </div>
          </div>
        </Link>
      </section>
    </div>
  );
}
