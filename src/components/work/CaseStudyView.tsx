"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowLeft, ArrowUpRight, CheckCircle2, Compass, Heart, Layers, Sparkles, Zap } from "lucide-react";
import { CaseStudyBlock, ProjectItem } from "@/types/portfolio";
import { TagChip } from "@/components/primitives/TagChip";
import { WarpedText } from "@/components/primitives/WarpedText";
import { ProjectDisc } from "@/components/primitives/ProjectDisc";
import { HandNote } from "@/components/primitives/HandNote";
import { TapeStrip } from "@/components/primitives/TapeStrip";
import { PortfolioImage } from "@/components/primitives/PortfolioImage";
import { ImpactMetricsBlockView } from "@/components/work/ImpactMetricsBlockView";
import { useTactileAudio } from "@/hooks/useWebAudioTactile";

gsap.registerPlugin(ScrollTrigger);

interface CaseStudyViewProps {
  project: ProjectItem;
  nextProject: ProjectItem;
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

export function CaseStudyView({ project, nextProject }: CaseStudyViewProps) {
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

  const isLightGround =
    theme.bg.toLowerCase() === "#b6fe00" || theme.bg.toLowerCase() === "#f7d000";
  const inkOnBg = isLightGround ? "#013900" : "#FDFBE8";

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
        if (block.classList.contains("js-reel-stage")) return;
        const inner = block.firstElementChild;
        if (!inner) return;
        gsap.from(inner, {
          y: 32,
          opacity: 0,
          duration: 0.7,
          ease: "power2.out",
          scrollTrigger: {
            trigger: block,
            start: "top 82%",
            once: true,
          },
        });
      });

      // Horizontal reel scrub on desktop
      const reelTrack = el.querySelector<HTMLElement>(".js-reel-track");
      const reelStage = el.querySelector<HTMLElement>(".js-reel-stage");
      if (reelTrack && reelStage && window.innerWidth >= 744) {
        const shift = () => Math.max(0, reelTrack.scrollWidth - window.innerWidth + 120);
        gsap.to(reelTrack, {
          x: () => -shift(),
          ease: "none",
          scrollTrigger: {
            trigger: reelStage,
            start: "top top",
            end: () => `+=${shift()}`,
            pin: true,
            scrub: 0.9,
            invalidateOnRefresh: true,
          },
        });
      }

      ScrollTrigger.refresh();
    }, rootRef);

    return () => ctx.revert();
  }, [project.slug]);

  const renderBlock = (block: CaseStudyBlock, idx: number) => {
    switch (block._type) {
      case "storySplitBlock":
        return (
          <section
            key={block._key || idx}
            className="js-cs-block relative py-[8vw] max-[743px]:py-[14vw] px-[3vw] max-[743px]:px-[5vw]"
            style={{ backgroundColor: "#034102", color: "#B6FE00" }}
          >
            <div className="max-w-[1320px] mx-auto grid grid-cols-[40vw_1fr] max-[743px]:grid-cols-1 gap-[5vw] max-[743px]:gap-[10vw] items-start">
              {/* Left Tilted Taped Photo + Disc + Note */}
              <div className="relative flex flex-col items-start">
                <div className="relative w-[17vw] max-[743px]:w-[66vw] aspect-square rotate-[3.2deg] z-10 ml-[1vw]">
                  <div className="w-[8vw] max-[743px]:w-[28vw] mx-auto -mb-[2vw] relative z-20">
                    <TapeStrip variant="masking" />
                  </div>
                  <div className="relative w-full h-full rounded-[1.8vw] max-[743px]:rounded-[6vw] overflow-hidden shadow-[0.7vw_1vw_0_rgba(0,0,0,0.34)]">
                    <PortfolioImage
                      image={block.sidePhoto}
                      sizes="(max-width: 743px) 66vw, 18vw"
                      className="object-cover"
                    />
                  </div>
                </div>

                <div className="w-[22vw] max-[743px]:w-[48vw] aspect-square -mt-[6vw] ml-[10vw] max-[743px]:ml-[24vw] relative z-20">
                  <ProjectDisc project={project} />
                </div>

                <div className="mt-[2.5vw] pl-[1vw]">
                  <HandNote text={block.noteText} inkColor="#B6FE00" width="16vw" />
                </div>
              </div>

              {/* Right Editorial Headline & Narrative */}
              <div className="space-y-[2vw] max-[743px]:space-y-[5vw]">
                <TagChip bg={theme.tagBg} ink={theme.tagInk} tiltDeg={-1.6}>
                  {block.eyebrow}
                </TagChip>

                <h2 className="font-heading font-extrabold uppercase text-[4.8vw] max-[743px]:text-[10.5vw] leading-[0.88] tracking-[-0.03em] text-[#B6FE00]">
                  {block.headline}
                </h2>

                <div className="space-y-[1.4vw] max-[743px]:space-y-[4vw] pt-[1vw]">
                  {block.bodyParagraphs.map((para, pIdx) => (
                    <p
                      key={pIdx}
                      className="font-body font-medium text-[1.22vw] max-[1279px]:text-[max(15px,1.22vw)] max-[743px]:text-[4.1vw] leading-[1.55] text-[#FDFBE8]/90 max-w-[60ch]"
                    >
                      {para}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </section>
        );

      case "screensFanBlock":
        return (
          <section
            key={block._key || idx}
            className="js-cs-block relative py-[8vw] max-[743px]:py-[16vw] px-[3vw] bg-[#034102] text-[#B6FE00] paper-grain overflow-x-clip"
          >
            <div className="max-w-[1320px] mx-auto">
              <div className="flex flex-wrap items-center justify-between gap-4 mb-[4vw] max-[743px]:mb-[8vw]">
                <h2 className="font-heading font-extrabold uppercase text-[4.5vw] max-[743px]:text-[11vw] leading-[0.88] tracking-[-0.03em]">
                  {block.sectionTitle}
                </h2>
                <span className="font-note text-[1.25vw] max-[1279px]:text-[max(13px,1.25vw)] max-[743px]:text-[4.2vw] text-[#B6FE00]">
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
                      className={`group relative w-[27vw] max-[743px]:w-[78vw] aspect-square rounded-[5.8vw] max-[743px]:rounded-[14vw] p-[2vw] max-[743px]:p-[6vw] cursor-pointer overflow-hidden shadow-[0.4vw_0.6vw_0_rgba(0,0,0,0.3)] transition-transform duration-300 focus-visible:outline-2 focus-visible:outline-white ${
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
                        className={`absolute left-[6%] right-[6%] bottom-[6%] rounded-full bg-[#034102] text-[#B6FE00] px-[1.2vw] max-[743px]:px-[4vw] py-[0.85vw] max-[743px]:py-[3vw] flex items-center justify-between gap-2 transition-all duration-300 ${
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
            className="js-cs-block relative py-[8vw] max-[743px]:py-[14vw] px-[3vw] max-[743px]:px-[5vw] bg-[#B6FE00] text-[#013900] section-bite paper-grain"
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
                      className={`w-full rounded-[4vw] max-[743px]:rounded-[9vw] p-[2vw] max-[743px]:p-[6vw] text-center transition-all duration-400 cursor-pointer flex flex-col items-center focus-visible:outline-2 focus-visible:outline-[#013900] ${
                        isOpen
                          ? "bg-[#0D470C] text-[#B6FE00] shadow-[0_14px_30px_rgba(0,0,0,0.2)]"
                          : "bg-[#9BDC00] text-[#013900] hover:bg-[#91CE00]"
                      }`}
                    >
                      <span className="font-heading font-extrabold uppercase text-[3.4vw] max-[743px]:text-[9vw] leading-[0.85] tracking-[-0.02em]">
                        {item.title}
                      </span>

                      {isOpen && (
                        <div className="mt-[1.4vw] max-[743px]:mt-[4vw] flex flex-col items-center gap-[1vw] max-[743px]:gap-[3vw]">
                          <div className="text-[#B6FE00]">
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
        const prevBlock = idx > 0 ? project.caseStudyBlocks[idx - 1] : null;
        const prevIsDark =
          prevBlock?._type === "storySplitBlock" ||
          prevBlock?._type === "screensFanBlock" ||
          prevBlock?._type === "impactMetricsBlock" ||
          (prevBlock?._type === "editorialTextBlock" &&
            (prevBlock.variant === "forest" || prevBlock.variant === "moment"));
        const hasNextBlock = idx < project.caseStudyBlocks.length - 1;

        return (
          <section
            key={block._key || idx}
            className={`js-cs-block js-reel-stage relative bg-[#B6FE00] text-[#013900] overflow-hidden paper-grain ${
              prevIsDark ? "-mt-[var(--curve-depth)] section-bite" : ""
            }`}
          >
            <div
              className={`${
                prevIsDark
                  ? hasNextBlock
                    ? "pt-[calc(7vw+var(--curve-depth))] pb-[calc(7vw+var(--curve-depth))] max-[743px]:pt-[calc(10vw+var(--curve-depth))] max-[743px]:pb-[calc(12vw+var(--curve-depth))]"
                    : "pt-[calc(7vw+var(--curve-depth))] pb-[7vw] max-[743px]:pt-[calc(10vw+var(--curve-depth))] max-[743px]:pb-[12vw]"
                  : hasNextBlock
                    ? "pt-[7vw] pb-[calc(7vw+var(--curve-depth))] max-[743px]:pt-[12vw] max-[743px]:pb-[calc(12vw+var(--curve-depth))]"
                    : "py-[7vw] max-[743px]:py-[12vw]"
              }`}
            >
              <div className="js-reel-track flex max-[743px]:flex-col items-center gap-[2vw] max-[743px]:gap-[7vw] px-[3vw] max-[743px]:px-[5vw] md:w-max">
                {/* Lead Photo */}
                {block.images[0] && (
                  <div
                    className={`relative w-[54vw] max-[743px]:w-full rounded-[4.8vw] max-[743px]:rounded-[7vw] overflow-hidden shadow-[0.4vw_0.6vw_0_rgba(0,0,0,0.22)] shrink-0 ${
                      block.images[0].width &&
                      block.images[0].height &&
                      block.images[0].width / block.images[0].height >= 1.55
                        ? "aspect-video"
                        : "aspect-[3/2]"
                    }`}
                  >
                    <PortfolioImage
                      image={block.images[0]}
                      sizes="(max-width: 743px) 92vw, 56vw"
                      className="object-cover"
                      priority
                    />
                  </div>
                )}

                {/* Claim + Badge + Kraft Tape Bridge */}
                <div className="relative flex flex-col items-start justify-center px-[3vw] max-[743px]:px-0 shrink-0 max-w-[38vw] max-[743px]:max-w-none">
                  <h2 className="font-heading font-extrabold uppercase text-[5.5vw] max-[743px]:text-[12vw] leading-[0.8] tracking-[-0.03em] text-[#013900]">
                    {block.claimLines.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </h2>
                  <div className="mt-[2vw] flex items-center gap-[2vw]">
                    <div className="w-[10vw] max-[743px]:w-[28vw] aspect-square">
                      <ProjectDisc project={project} sizeLabel={block.badgeSubtitle} />
                    </div>
                    <HandNote text={block.noteText} inkColor="#013900" width="14vw" />
                  </div>
                </div>

                {/* Vertical Kraft Tape Anchor */}
                <div className="hidden md:block w-[9vw] shrink-0 rotate-[3deg]">
                  <TapeStrip variant="kraft" orientation="vertical" />
                </div>

                {/* Subsequent Reel Frames */}
                {block.images.slice(1).map((img, gIdx) => (
                  <div
                    key={gIdx}
                    className="relative w-[54vw] max-[743px]:w-full aspect-[3/2] rounded-[5.5vw] max-[743px]:rounded-[8vw] overflow-hidden shadow-[0.4vw_0.6vw_0_rgba(0,0,0,0.22)] shrink-0"
                  >
                    <PortfolioImage
                      image={img}
                      sizes="(max-width: 743px) 92vw, 56vw"
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>
          </section>
        );
      }

      case "editorialTextBlock": {
        const variant = block.variant || "paper";
        const prevBlock = idx > 0 ? project.caseStudyBlocks[idx - 1] : null;
        const prevIsDark =
          prevBlock?._type === "storySplitBlock" ||
          prevBlock?._type === "screensFanBlock" ||
          (prevBlock?._type === "editorialTextBlock" &&
            (prevBlock.variant === "forest" || prevBlock.variant === "moment"));

        if (variant === "forest") {
          return (
            <section
              key={block._key || idx}
              className="js-cs-block relative -mt-[var(--curve-depth)] pt-[calc(6vw+var(--curve-depth))] pb-[calc(7vw+var(--curve-depth))] max-[743px]:pt-[calc(10vw+var(--curve-depth))] max-[743px]:pb-[calc(12vw+var(--curve-depth))] px-[3vw] max-[743px]:px-[5vw] bg-[#034102] text-[#B6FE00] section-bite paper-grain"
            >
              <div className="max-w-[1260px] mx-auto">
                <TagChip bg="#B6FE00" ink="#013900" tiltDeg={-1.5}>
                  {block.eyebrow}
                </TagChip>
                <h2 className="mt-[1.4vw] max-[743px]:mt-[4vw] font-heading font-extrabold uppercase text-[5.4vw] max-[743px]:text-[11.5vw] leading-[0.86] tracking-[-0.03em] text-[#B6FE00]">
                  {block.heading}
                </h2>
                {block.paragraphs.length > 0 && (
                  <div className="mt-[1.5vw] max-[743px]:mt-[4vw] space-y-[1vw]">
                    {block.paragraphs.map((p, pIdx) => (
                      <p
                        key={pIdx}
                        className="font-body font-medium text-[1.28vw] max-[1279px]:text-[max(16px,1.28vw)] max-[743px]:text-[4.2vw] leading-[1.5] text-[#FDFBE8]/90 max-w-[54ch]"
                      >
                        {p}
                      </p>
                    ))}
                  </div>
                )}

                {block.listTitle && (
                  <h3 className="mt-[2.8vw] max-[743px]:mt-[6vw] font-heading font-extrabold uppercase text-[1.65vw] max-[1279px]:text-[max(16px,1.65vw)] max-[743px]:text-[5vw] tracking-wide text-[#B6FE00]">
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
                        className={`bg-[#FDFBE8] text-[#013900] rounded-[2.4vw] max-[743px]:rounded-[5.5vw] p-[2.2vw] max-[743px]:p-[6vw] shadow-[0.4vw_0.6vw_0_rgba(0,0,0,0.3)] flex flex-col justify-between gap-[1vw] ${
                          iIdx % 3 === 0
                            ? "md:rotate-[-1.2deg]"
                            : iIdx % 3 === 2
                              ? "md:rotate-[1.2deg]"
                              : ""
                        }`}
                      >
                        <span className="w-[2.4vw] h-[2.4vw] max-[1279px]:w-[34px] max-[1279px]:h-[34px] rounded-full bg-[#B6FE00] text-[#013900] font-heading font-extrabold text-[1.05vw] max-[1279px]:text-[14px] grid place-items-center">
                          {String(iIdx + 1).padStart(2, "0")}
                        </span>
                        <div>
                          {item.lead && (
                            <h3 className="font-heading font-extrabold uppercase text-[2vw] max-[1279px]:text-[max(20px,2vw)] max-[743px]:text-[6.2vw] leading-[0.95] text-[#013900]">
                              {item.lead}
                            </h3>
                          )}
                          <p className="mt-[0.55vw] max-[743px]:mt-[2vw] font-body font-medium text-[1.08vw] max-[1279px]:text-[max(15px,1.08vw)] max-[743px]:text-[3.9vw] leading-[1.45] text-[#0D470C]/85">
                            {item.body}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}

                {block.calloutQuote && (
                  <p className="mt-[2vw] max-[743px]:mt-[5vw] font-body font-semibold text-[1.08vw] max-[1279px]:text-[max(14px,1.08vw)] max-[743px]:text-[3.8vw] text-[#B6FE00]/85 italic">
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
              className="js-cs-block relative -mt-[var(--curve-depth)] pt-[calc(7vw+var(--curve-depth))] pb-[calc(8vw+var(--curve-depth))] max-[743px]:pt-[calc(12vw+var(--curve-depth))] max-[743px]:pb-[calc(12vw+var(--curve-depth))] px-[4vw] max-[743px]:px-[5vw] bg-[#034102] text-[#B6FE00] section-bite paper-grain"
            >
              <div className="max-w-[1260px] mx-auto grid grid-cols-[1fr_1.15fr] max-[900px]:grid-cols-1 gap-[4.5vw] max-[743px]:gap-[8vw] items-center">
                <div className="space-y-[1.6vw] max-[743px]:space-y-[4vw]">
                  <TagChip bg="#F9D82C" ink="#4C2C00" tiltDeg={-1.8}>
                    {block.eyebrow}
                  </TagChip>
                  <h2 className="font-heading font-extrabold uppercase text-[5.4vw] max-[743px]:text-[11.5vw] leading-[0.86] tracking-[-0.03em] text-[#B6FE00]">
                    {block.heading}
                  </h2>
                </div>

                {/* Tilted Yellow Taped Field-Note Card */}
                <div className="relative bg-[#F9D82C] text-[#4C2C00] rounded-[1vw] max-[743px]:rounded-[3vw] px-[3.2vw] max-[743px]:px-[6.5vw] py-[3.4vw] max-[743px]:py-[7.5vw] rotate-[-1.4deg] shadow-[0.5vw_0.8vw_0_rgba(0,0,0,0.3)]">
                  <div className="w-[11vw] max-[743px]:w-[34vw] mx-auto -mt-[4.8vw] max-[743px]:-mt-[10.5vw] mb-[1.6vw] max-[743px]:mb-[4vw]">
                    <TapeStrip variant="masking" />
                  </div>
                  <div className="space-y-[1.3vw] max-[743px]:space-y-[4vw]">
                    {block.paragraphs.map((p, pIdx) => (
                      <p
                        key={pIdx}
                        className={`font-body leading-[1.52] ${
                          pIdx === block.paragraphs.length - 1
                            ? "font-bold text-[1.26vw] max-[1279px]:text-[max(16px,1.26vw)] max-[743px]:text-[4.2vw] border-t border-dashed border-[#4C2C00]/35 pt-[1.2vw] max-[743px]:pt-[3.5vw]"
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
        const useBite = isBlueprint || prevIsDark;

        return (
          <section
            key={block._key || idx}
            className={`js-cs-block bg-[#B6FE00] px-[4vw] paper-grain ${
              useBite
                ? "-mt-[var(--curve-depth)] pt-[calc(6vw+var(--curve-depth))] pb-[calc(7vw+var(--curve-depth))] max-[743px]:pt-[calc(10vw+var(--curve-depth))] max-[743px]:pb-[calc(12vw+var(--curve-depth))] section-bite"
                : "pt-[5vw] pb-[calc(7vw+var(--curve-depth))] max-[743px]:pt-[9vw] max-[743px]:pb-[calc(12vw+var(--curve-depth))]"
            }`}
          >
            <div
              className={`max-w-[1120px] mx-auto bg-[#FDFBE8] text-[#0D470C] rounded-[3vw] max-[743px]:rounded-[6vw] px-[4.5vw] max-[743px]:px-[6.5vw] pt-[5vw] max-[743px]:pt-[9vw] pb-[4.5vw] max-[743px]:pb-[8vw] relative shadow-[0.35vw_0.55vw_0_rgba(0,0,0,0.2)] ${
                !isBlueprint ? "md:rotate-[-0.5deg]" : ""
              }`}
            >
              {/* Subtle notebook perforation dots at top */}
              <div
                aria-hidden="true"
                className="absolute top-[1.1vw] max-[743px]:top-[2.6vw] left-[2.2vw] right-[2.2vw] h-[0.52vw] max-[743px]:h-[1.4vw]"
                style={{
                  backgroundImage:
                    "radial-gradient(circle closest-side, #BDF400 96%, transparent)",
                  backgroundRepeat: "repeat-x",
                  backgroundSize: "1.32vw 100%",
                }}
              />

              <TagChip bg="#013900" ink="#B6FE00">
                {block.eyebrow}
              </TagChip>
              <h2 className="mt-[1.4vw] max-[743px]:mt-[4vw] font-heading font-extrabold uppercase text-[4.4vw] max-[743px]:text-[9.5vw] leading-[0.88] text-[#013900]">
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
                      className="font-body font-medium text-[1.16vw] max-[1279px]:text-[max(15px,1.16vw)] max-[743px]:text-[4vw] leading-[1.55] text-[#0D470C]/90"
                    >
                      {p}
                    </p>
                  ))}
                </div>
              )}

              {block.listTitle && (
                <h3 className="mt-[2.6vw] max-[743px]:mt-[6vw] pt-[2vw] border-t-2 border-dotted border-[#DED7B5] font-heading font-extrabold uppercase text-[1.5vw] max-[1279px]:text-[max(16px,1.5vw)] max-[743px]:text-[5vw] tracking-wide text-[#754402]">
                  {block.listTitle}
                </h3>
              )}

              {block.items && block.items.length > 0 && (
                block.ordered ? (
                  <ol className="mt-[1.2vw] max-[743px]:mt-[3.5vw] grid grid-cols-1 md:grid-cols-2 gap-[1.1vw] max-[743px]:gap-[3vw] list-none p-0 m-0">
                    {block.items.map((item, iIdx) => (
                      <li
                        key={iIdx}
                        className="flex items-start gap-[0.95vw] max-[743px]:gap-[3vw] bg-[#EBE4C6]/75 rounded-[1.5vw] max-[743px]:rounded-[3.5vw] px-[1.5vw] py-[1.15vw] max-[743px]:px-[4vw] max-[743px]:py-[3.5vw]"
                      >
                        <span className="mt-0.5 w-[2vw] h-[2vw] max-[1279px]:w-[28px] max-[1279px]:h-[28px] shrink-0 rounded-full bg-[#013900] text-[#B6FE00] font-heading font-extrabold text-[1vw] max-[1279px]:text-[13px] grid place-items-center">
                          {iIdx + 1}
                        </span>
                        <span className="font-body text-[1.08vw] max-[1279px]:text-[max(15px,1.08vw)] max-[743px]:text-[3.9vw] leading-[1.45] text-[#0D470C]">
                          {item.lead && (
                            <strong className="font-bold text-[#013900]">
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
                        className="flex items-start gap-[0.85vw] max-[743px]:gap-[3vw] bg-[#EBE4C6]/65 rounded-[1.4vw] max-[743px]:rounded-[3.5vw] px-[1.35vw] py-[0.95vw] max-[743px]:px-[4vw] max-[743px]:py-[3vw]"
                      >
                        <span
                          className="mt-[0.42em] w-[0.55vw] h-[0.55vw] max-[1279px]:w-[8px] max-[1279px]:h-[8px] shrink-0 rounded-full bg-[#013900]"
                          aria-hidden="true"
                        />
                        <span className="font-body text-[1.08vw] max-[1279px]:text-[max(15px,1.08vw)] max-[743px]:text-[3.8vw] leading-[1.48] text-[#0D470C]">
                          {item.lead && (
                            <strong className="font-bold text-[#013900]">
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
                <blockquote className="mt-[2.2vw] pl-[1.5vw] border-l-4 border-[#013900] font-note text-[1.5vw] max-[1279px]:text-[max(16px,1.5vw)] max-[743px]:text-[4.8vw] text-[#013900]">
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
    }
  };

  const lastBlock = project.caseStudyBlocks[project.caseStudyBlocks.length - 1];
  const lastIsDark =
    lastBlock?._type === "impactMetricsBlock" ||
    lastBlock?._type === "storySplitBlock" ||
    lastBlock?._type === "screensFanBlock" ||
    (lastBlock?._type === "editorialTextBlock" &&
      (lastBlock.variant === "forest" || lastBlock.variant === "moment"));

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

          <div className="my-[-0.6vw] max-[743px]:my-[3vw] w-[26vw] max-[743px]:w-[58vw] aspect-square relative z-20">
            <ProjectDisc project={project} />
          </div>

          <WarpedText
            as="h2"
            lines={[project.descriptorWord]}
            arcDrop="-1.2vw"
            arcTilt="-5deg"
            animateChars
            className="text-[11vw] max-[743px]:text-[19vw] leading-[0.78]"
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
                className="group inline-flex items-center gap-[0.9vw] max-[743px]:gap-[3vw] bg-[#FDFBE8] text-[#013900] rounded-full pl-[2vw] pr-[0.6vw] py-[0.6vw] max-[1279px]:pl-[max(22px,2vw)] max-[1279px]:pr-[max(8px,0.6vw)] max-[1279px]:py-[max(8px,0.6vw)] max-[743px]:pl-[6vw] max-[743px]:pr-[2vw] max-[743px]:py-[2vw] font-heading font-extrabold uppercase text-[1.4vw] max-[1279px]:text-[max(15px,1.4vw)] max-[743px]:text-[4.8vw] leading-none no-underline shadow-[0_0.35vw_0_rgba(0,0,0,0.22)] max-[743px]:shadow-[0_1.2vw_0_rgba(0,0,0,0.22)] transition-transform duration-300 hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FDFBE8]"
              >
                <span>Live Preview</span>
                <span className="w-[2.4vw] h-[2.4vw] max-[1279px]:w-[max(30px,2.4vw)] max-[1279px]:h-[max(30px,2.4vw)] max-[743px]:w-[8vw] max-[743px]:h-[8vw] rounded-full bg-[#013900] text-[#B6FE00] grid place-items-center transition-transform duration-300 group-hover:rotate-45">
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

      {/* Next Project Rounded Bottom Portal (Sweet Tape .next-up) */}
      <section
        className={`relative bg-[#B6FE00] px-[1.2vw] pb-[calc(5vw+var(--curve-depth))] ${
          lastIsDark
            ? "-mt-[var(--curve-depth)] pt-[calc(3vw+var(--curve-depth))] section-bite paper-grain"
            : "pt-[3vw]"
        }`}
      >
        <Link
          href={`/work/${nextProject.slug}`}
          onClick={() => playClick(540)}
          className="group block no-underline focus-visible:outline-2 focus-visible:outline-[#013900]"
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
