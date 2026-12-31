"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { CreativeDiscipline, HomepageData } from "@/types/portfolio";
import { TagChip } from "@/components/primitives/TagChip";
import { TapeStrip } from "@/components/primitives/TapeStrip";
import { ProjectDisc } from "@/components/primitives/ProjectDisc";
import { WarpedText } from "@/components/primitives/WarpedText";
import { PortfolioImage } from "@/components/primitives/PortfolioImage";
import { useTactileAudio } from "@/hooks/useWebAudioTactile";

interface ProjectDialShowcaseProps {
  data: HomepageData;
  disciplines: CreativeDiscipline[];
}

export function ProjectDialShowcase({
  data,
  disciplines,
}: ProjectDialShowcaseProps) {
  const { playPeel } = useTactileAudio();
  const [activeIndex, setActiveIndex] = useState(0);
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
  const wheelRef = useRef<HTMLDivElement>(null);
  const leftPhotoRef = useRef<HTMLDivElement>(null);
  const rightPhotoRef = useRef<HTMLDivElement>(null);
  const wipeKeyRef = useRef(0);

  const items = disciplines.slice(0, 6);
  const active = items[activeIndex] || items[0];
  const theme = active.theme;

  // Switch active discipline with Sweet Tape top-to-bottom color curtain wipe + orbital rotation
  const selectDiscipline = (nextIdx: number) => {
    const normalized = (nextIdx + items.length) % items.length;
    if (normalized === activeIndex) return;

    playPeel();
    const target = items[normalized];
    const nextBg = target.theme.bg;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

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

  // Run top-to-bottom curtain wipe and card/disc choreography strictly after DOM commit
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

      const pair = [leftPhotoRef.current, rightPhotoRef.current].filter(Boolean);
      if (pair.length > 0) {
        gsap.fromTo(
          pair,
          { y: 20, scale: 0.94 },
          { y: 0, scale: 1, duration: 0.5, stagger: 0.08, ease: "power2.out" }
        );
      }
    }, stageRef);

    return () => ctx.revert();
  }, [bgState.wipeKey]);

  // Smoothly rotate orbital wheel so active index lands at 9-o'clock focus point (-180deg)
  useEffect(() => {
    if (!wheelRef.current) return;
    const stepDeg = 360 / items.length;
    const targetRot = -180 - activeIndex * stepDeg;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.set(wheelRef.current, { rotation: targetRot });
      return;
    }
    gsap.to(wheelRef.current, {
      rotation: targetRot,
      duration: 0.72,
      ease: "power3.out",
    });
  }, [activeIndex, items.length]);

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

  return (
    <section
      ref={stageRef}
      className="relative z-20 w-full min-h-[min(100svh,76vw)] max-[743px]:min-h-[172vw] pb-[15vw] max-[743px]:pb-[22vw] pt-[6.8vw] max-[743px]:pt-[12vw] overflow-clip paper-grain"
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

      {/* Top Center Chip */}
      <div className="relative z-10 flex justify-center">
        <TagChip bg={theme.tagBg} ink={theme.tagInk} tiltDeg={-2}>
          {data.selectedWorkChip}
        </TagChip>
      </div>

      {/* Main Showcase Stage */}
      <div className="relative z-10 max-w-[1440px] mx-auto px-[2vw] mt-[2.5vw] max-[743px]:mt-[6vw]">
        {/* Top Word ("IDEAS INTO") + Arched Bottom Word ("REALITY") */}
        <div className="relative flex flex-col items-center">
          <span
            className="font-heading font-extrabold uppercase text-[9.5vw] max-[743px]:text-[16.5vw] leading-[0.78] tracking-[-0.03em] text-center select-none transition-colors duration-300"
            style={{ color: theme.wordColor }}
          >
            {active.topHeadline}
          </span>

          {/* Flanking Taped Visual Cards (Desktop Centered Stage) */}
          <div className="hidden md:flex relative z-20 w-full items-center justify-center gap-[4.5vw] -mt-[1vw] -mb-[1.2vw]">
            {/* Left Photo (Desktop) */}
            <div
              ref={leftPhotoRef}
              className="w-[15.5vw] aspect-square rotate-[-7.5deg] relative"
            >
              <div className="w-[7vw] mx-auto -mb-[1.6vw] relative z-20">
                <TapeStrip variant="masking" />
              </div>
              <div className="relative w-full h-full rounded-[3.2vw] overflow-hidden shadow-[0.7vw_1vw_0_rgba(0,0,0,0.34)]">
                <PortfolioImage
                  image={active.visuals[0]}
                  sizes="17vw"
                  className="object-cover"
                />
              </div>
            </div>

            {/* Right Photo (Desktop) */}
            <div
              ref={rightPhotoRef}
              className="w-[15.5vw] aspect-square rotate-[9.2deg] translate-y-[1.2vw] relative"
            >
              <div className="w-[7vw] mx-auto -mb-[1.6vw] relative z-20">
                <TapeStrip variant="masking" />
              </div>
              <div className="relative w-full h-full rounded-[3.2vw] overflow-hidden shadow-[0.7vw_1vw_0_rgba(0,0,0,0.34)]">
                <PortfolioImage
                  image={active.visuals[1]}
                  sizes="17vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          {/* Arched Background Descriptor ("REALITY") */}
          <div className="mt-[0.4vw] max-[743px]:mt-[2vw] relative z-[12]">
            <WarpedText
              as="h2"
              lines={[active.bottomHeadline]}
              arcDrop="-1.4vw"
              arcTilt="-5.5deg"
              style={{ color: theme.wordColor }}
              className="text-[11vw] max-[743px]:text-[19vw] leading-[0.8] transition-colors duration-300"
            />
          </div>

          {/* Active Discipline & Capabilities Strip + Mobile Switcher */}
          <div className="relative z-20 mt-[1.6vw] max-[743px]:mt-[5vw] flex flex-col items-center gap-[0.95vw] max-[743px]:gap-[3vw] max-w-[44vw] max-[1024px]:max-w-[54vw] max-[743px]:max-w-[92vw]">
            <div className="flex items-center justify-center gap-[4vw]">
              <button
                type="button"
                aria-label="Previous discipline"
                onClick={() => selectDiscipline(activeIndex - 1)}
                className="hidden max-[743px]:grid place-items-center w-[10vw] h-[10vw] rounded-full bg-[var(--color-bg-main)] text-[var(--color-dark)] border border-[var(--color-border)] shadow-[0.6vw_0.9vw_0_rgba(23,59,42,0.2)] shrink-0 active:translate-y-0.5"
              >
                <ChevronLeft className="w-5 h-5 stroke-[2.8]" />
              </button>

              <p
                className="font-heading font-extrabold uppercase text-[1.45vw] max-[1279px]:text-[max(16px,1.45vw)] max-[743px]:text-[5vw] tracking-[-0.01em] text-center"
                style={{ color: readableInk }}
              >
                {active.number} / {active.title}
              </p>

              <button
                type="button"
                aria-label="Next discipline"
                onClick={() => selectDiscipline(activeIndex + 1)}
                className="hidden max-[743px]:grid place-items-center w-[10vw] h-[10vw] rounded-full bg-[var(--color-bg-main)] text-[var(--color-dark)] border border-[var(--color-border)] shadow-[0.6vw_0.9vw_0_rgba(23,59,42,0.2)] shrink-0 active:translate-y-0.5"
              >
                <ChevronRight className="w-5 h-5 stroke-[2.8]" />
              </button>
            </div>
            <ul
              className="flex flex-wrap items-center justify-center gap-[0.55vw] max-[743px]:gap-[1.8vw]"
              aria-label={`${active.title} capabilities`}
            >
              {active.capabilities.map((cap) => (
                <li
                  key={cap}
                  className="rounded-full bg-[var(--color-bg-main)] text-[var(--color-dark)] border border-[var(--color-border)] px-[1vw] py-[0.38vw] max-[743px]:px-[3.2vw] max-[743px]:py-[1.3vw] font-body font-bold text-[0.95vw] max-[1279px]:text-[max(12px,0.95vw)] max-[743px]:text-[3.3vw] leading-none shadow-[0.22vw_0.34vw_0_rgba(23,59,42,0.16)]"
                >
                  {cap}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Mobile Flanking Taped Photos Row */}
        <div className="hidden max-[743px]:flex justify-center gap-[5vw] mt-[6vw]">
          {[active.visuals[0], active.visuals[1]].map((img, i) => (
            <div
              key={i}
              className={`w-[39vw] aspect-square relative ${
                i === 0 ? "rotate-[-7deg]" : "rotate-[8deg]"
              }`}
            >
              <div className="w-[18vw] mx-auto -mb-[3.5vw] relative z-20">
                <TapeStrip variant="masking" />
              </div>
              <div className="relative w-full h-full rounded-[6.4vw] overflow-hidden shadow-[1.4vw_2.2vw_0_rgba(0,0,0,0.34)]">
                <PortfolioImage
                  image={img}
                  sizes="40vw"
                  className="object-cover"
                />
              </div>
            </div>
          ))}
        </div>

        {/* Left Side: Creative Philosophy Tags + Role Metadata */}
        <div className="md:absolute md:top-[16vw] md:left-[1.2vw] max-[743px]:mt-[9vw] max-[743px]:px-[3vw] z-20 flex flex-col max-[743px]:flex-row max-[743px]:justify-between max-[743px]:items-start gap-[3vw] max-[743px]:gap-[4vw]">
          <div className="flex flex-col items-start gap-[0.75vw] max-[743px]:gap-[2.2vw]">
            {active.floatingTags.slice(0, 3).map((tag, i) => (
              <TagChip
                key={tag}
                bg={theme.tagBg}
                ink={theme.tagInk}
                tiltDeg={[-1.7, 0.9, -0.6][i % 3]}
              >
                {tag}
              </TagChip>
            ))}
          </div>

          <div className="max-w-[14.2vw] max-[1279px]:max-w-[18vw] max-[743px]:max-w-[46vw]">
            <p
              className="font-heading font-extrabold uppercase text-[1.15vw] max-[1279px]:text-[max(12px,1.15vw)] max-[743px]:text-[3.8vw] tracking-wide mb-[0.4vw] opacity-90"
              style={{ color: readableInk }}
            >
              {active.metaLabel}
            </p>
            <p
              className="font-body font-semibold text-[1.12vw] max-[1279px]:text-[max(13px,1.12vw)] max-[743px]:text-[3.7vw] leading-[1.34]"
              style={{ color: readableInk }}
            >
              {active.summary}
            </p>
          </div>
        </div>

        {/* Right Side: Interactive "ROLL IT!" Orbital Dial (Desktop) */}
        <div
          className="hidden md:block absolute top-[15vw] right-[-9.5vw] w-[24vw] h-[24vw] z-30"
          aria-label="Creative discipline dial selector"
        >
          <span
            className="font-heading font-extrabold uppercase text-[1.15vw] tracking-[-0.03em] absolute -left-[3.4vw] top-[4.2vw] -rotate-[12deg] select-none"
            style={{ color: readableInk }}
          >
            {data.selectedWorkPrompt}
          </span>

          <div
            ref={wheelRef}
            className={`w-[var(--orbit-d)] h-[var(--orbit-d)] rounded-full border-2 border-dashed relative mx-auto my-[3.5vw] ${
              isLightGround ? "border-[var(--color-dark)]/30" : "border-white/50"
            }`}
          >
            {items.map((disc, idx) => {
              const angleRad = (idx / items.length) * Math.PI * 2;
              const radiusVw = 8.183; // half of 16.366vw
              const x = (Math.cos(angleRad) * radiusVw).toFixed(4);
              const y = (Math.sin(angleRad) * radiusVw).toFixed(4);
              const rotDeg =
                Math.round(((idx / items.length) * 360 + 180) * 100) / 100;
              const isActive = idx === activeIndex;

              return (
                <button
                  key={disc.id}
                  type="button"
                  aria-pressed={isActive}
                  aria-label={`Select ${disc.title}`}
                  onClick={() => selectDiscipline(idx)}
                  className="group absolute top-1/2 left-1/2 w-[var(--roll-size)] h-[var(--roll-size)] rounded-full cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white transition-transform duration-300"
                  style={{
                    transform: `translate(calc(-50% + ${x}vw), calc(-50% + ${y}vw)) rotate(${rotDeg}deg)`,
                    zIndex: isActive ? 4 : 2,
                  }}
                >
                  {/* Halo ring around active item */}
                  <span
                    className={`absolute -inset-[0.82vw] rounded-full transition-all duration-300 ${
                      isActive ? "opacity-100 scale-100" : "opacity-0 scale-75"
                    }`}
                    style={{ backgroundColor: disc.theme.ringColor }}
                    aria-hidden="true"
                  />
                  <div className="relative z-10 w-full h-full transition-transform duration-300 group-hover:rotate-[10deg]">
                    <ProjectDisc
                      sticker={{
                        outerColor: disc.theme.bg,
                        pillLabel: "SATYAM",
                        mainLabel: disc.shortStickLabel,
                        bottomLabel: disc.stickSubLabel,
                        topLeftArc: "SATYAM STUDIO",
                        topRightArc: `SKILL • ${disc.number}`,
                        arcTagline: disc.title,
                        ariaLabel: `${disc.title} — ${disc.shortStickLabel}`,
                      }}
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
