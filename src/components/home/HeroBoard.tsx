"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { HomepageData, SiteSettings } from "@/types/portfolio";
import { WarpedText } from "@/components/primitives/WarpedText";
import { BrandBadge } from "@/components/primitives/BrandBadge";
import { HandNote } from "@/components/primitives/HandNote";
import { PaperClipSvg, TapeStrip } from "@/components/primitives/TapeStrip";
import { PortfolioImage } from "@/components/primitives/PortfolioImage";

gsap.registerPlugin(ScrollTrigger);

interface HeroBoardProps {
  data: HomepageData;
  settings: SiteSettings;
}

export function HeroBoard({ data, settings }: HeroBoardProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const ribbonRef = useRef<HTMLDivElement>(null);
  const tickerTrackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // 1. Initial character rise reveal on Hero H1
      gsap.from(".js-hero-top .js-reveal-char", {
        yPercent: 128,
        duration: 0.78,
        stagger: 0.028,
        ease: "power3.out",
        delay: 0.12,
      });

      gsap.from(".js-hero-kicker", {
        y: 18,
        opacity: 0,
        duration: 0.65,
        ease: "power2.out",
        delay: 0.08,
      });

      // 2. Scroll-scrubbed unrolling ribbon strip extending from hero emblem onto dark board
      if (ribbonRef.current) {
        gsap.fromTo(
          ribbonRef.current,
          { scaleY: 0.14, opacity: 0.7 },
          {
            scaleY: 1,
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top top",
              end: "55% top",
              scrub: 0.2,
            },
          }
        );
      }

      // 3. Center reel gentle rotation on scroll
      gsap.to(".js-hero-reel", {
        rotation: 120,
        ease: "none",
        scrollTrigger: {
          trigger: el,
          start: "top top",
          end: "65% top",
          scrub: 0.2,
        },
      });

      // 4. Tactile board props subtle parallax drift
      gsap.to(".js-hero-note", {
        yPercent: -10,
        rotate: 1,
        ease: "none",
        scrollTrigger: {
          trigger: ".js-hero-board",
          start: "top bottom",
          end: "bottom top",
          scrub: 0.22,
        },
      });

      gsap.to(".js-hero-print", {
        yPercent: -8,
        ease: "none",
        scrollTrigger: {
          trigger: ".js-hero-board",
          start: "top bottom",
          end: "bottom top",
          scrub: 0.24,
        },
      });

      // 5. Cardboard Philosophy word-by-word reveal
      gsap.from(".js-philo-word", {
        yPercent: 115,
        opacity: 0,
        duration: 0.65,
        stagger: 0.032,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".js-cardboard-card",
          start: "top 75%",
          once: true,
        },
      });

      // 6. Handwritten crosshair strokes draw in
      gsap.from(".js-hero-board .js-hand-stroke", {
        strokeDasharray: 1,
        strokeDashoffset: 1,
        duration: 0.85,
        stagger: 0.18,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".js-hero-print",
          start: "top 80%",
          once: true,
        },
      });

      // 7. Continuous straight horizontal marquee animation (matched speed, zero seam jump)
      if (tickerTrackRef.current) {
        gsap.fromTo(
          tickerTrackRef.current,
          { xPercent: 0 },
          {
            xPercent: -50,
            duration: 32,
            repeat: -1,
            ease: "none",
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const repeatedTicker = Array.from({ length: 4 })
    .map(() => `${data.waveTickerText.trim()} `)
    .join("");

  const philosophyWords = data.philosophyHeadline.split(" ");

  return (
    <section
      ref={sectionRef}
      className="relative w-full bg-[var(--color-dark)] overflow-x-clip paper-grain"
      aria-label="Hero and Design Philosophy"
    >
      {/* Top Warm Off-White Curved Sheet */}
      <div className="js-hero-top relative z-10 w-full h-[52.08vw] max-[743px]:h-[146vw] bg-[var(--color-bg-main)] arc-cut paper-grain">
        <div className="relative z-10 flex flex-col items-center pt-[5.2vw] max-[743px]:pt-[44vw]">
          {/* Kicker flanking centered emblem */}
          <div className="js-hero-kicker flex items-center justify-center gap-[8vw] max-[743px]:gap-[4.5vw] px-[2vw] relative">
            <p className="font-heading font-extrabold uppercase text-[var(--color-dark)] text-[2.347vw] max-[1279px]:text-[max(14px,2.347vw)] max-[743px]:text-[4.3vw] leading-[0.85] tracking-[-0.04em] whitespace-nowrap">
              {data.heroKickerLeft}
            </p>
            <div className="w-[12.7vw] max-[743px]:w-[28vw] -my-[2.2vw] shrink-0">
              <BrandBadge variant="dark-on-lime" brandName={settings.brandName} />
            </div>
            <p className="font-heading font-extrabold uppercase text-[var(--color-dark)] text-[2.347vw] max-[1279px]:text-[max(14px,2.347vw)] max-[743px]:text-[4.3vw] leading-[0.85] tracking-[-0.04em] whitespace-nowrap">
              {data.heroKickerRight}
            </p>
          </div>

          {/* Oversized Warped H1 */}
          <div className="mt-[0.8vw] max-[743px]:mt-[3.5vw] px-[2vw]">
            <WarpedText
              as="h1"
              lines={data.heroDisplayLines}
              arcDrop="1.1vw"
              arcTilt="6.5deg"
              lineGap="0.04em"
              animateChars
              className="text-[19vw] max-[743px]:text-[21.5vw] leading-[0.8] text-[var(--color-dark)] text-center"
            />
          </div>
        </div>
      </div>

      {/* Centerpiece Kinetic Roll + Frosted Glass Strip Between Outer & Inner Circles */}
      <div
        className="pointer-events-none absolute left-1/2 -translate-x-1/2 top-[37.6vw] max-[743px]:top-[108vw] z-20 flex flex-col items-center"
        aria-hidden="true"
      >
        <div className="relative w-[25vw] max-[743px]:w-[54vw] aspect-square">
          {/* Layer 1 (Back): Outer Chartreuse Roll Circle */}
          <div className="js-hero-reel absolute inset-0 z-10 rounded-full bg-[var(--color-accent)] border-[1.8vw] max-[743px]:border-[4vw] border-[#A3C467] shadow-[0_14px_32px_rgba(23,59,42,0.22)]" />

          {/* Layer 2 (Middle): Frosted Glass Tape Emerging Between Outer & Inner Circles */}
          <div
            ref={ribbonRef}
            className="origin-top absolute top-[55%] left-1/2 -translate-x-1/2 z-20 w-[9.5vw] max-[743px]:w-[22vw] h-[48vw] max-[743px]:h-[68vw] overflow-hidden backdrop-blur-[14px] backdrop-saturate-150"
            style={{
              WebkitBackdropFilter: "blur(14px) saturate(150%)",
              background:
                "linear-gradient(155deg, rgba(255,255,255,0.34) 0%, rgba(235,244,218,0.16) 48%, rgba(255,255,255,0.24) 100%)",
              boxShadow:
                "inset 1px 0 0 rgba(255,255,255,0.55), inset -1px 0 0 rgba(255,255,255,0.25), 0 14px 28px rgba(0,0,0,0.24)",
              clipPath:
                "polygon(0 0, 100% 0, 100% 96%, 88% 99%, 75% 95%, 60% 100%, 42% 96%, 26% 100%, 10% 96%, 0 99%)",
            }}
          >
            {/* Subtle Diagonal Glass Sheen Reflection */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "linear-gradient(112deg, transparent 18%, rgba(255,255,255,0.34) 34%, rgba(255,255,255,0.08) 46%, transparent 62%)",
              }}
            />
          </div>

          {/* Layer 3 (Front): Inner Off-White Core Circle */}
          <div className="js-hero-reel absolute inset-[13%] z-30 rounded-full bg-[var(--color-bg-main)] flex flex-col items-center justify-center text-[var(--color-dark)] p-4 border border-[var(--color-border)] shadow-[0_6px_18px_rgba(23,59,42,0.14)]">
            <span className="w-[38%] h-[14%] rounded-full bg-[var(--color-dark)] mb-2" />
            <span className="font-heading font-extrabold uppercase text-[3.4vw] max-[743px]:text-[8vw] leading-[0.82] tracking-[-0.03em] text-center">
              UI / UX
              <br />
              CRAFT
            </span>
            <span className="mt-2 font-body font-bold text-[0.72vw] max-[743px]:text-[2.1vw] tracking-wide uppercase opacity-75">
              SCROLL TO UNROLL
            </span>
          </div>
        </div>
      </div>

      {/* Lower Deep Forest Green Tactile Philosophy Workspace */}
      <div className="js-hero-board relative z-10 w-full min-h-[116vw] max-[743px]:min-h-[205vw] pt-[12vw] max-[743px]:pt-[36vw] pb-[22vw] max-[743px]:pb-[34vw]">
        {/* Left: Yellow Sticky Note pinned with tape + silver paperclip */}
        <div className="js-hero-note relative md:absolute md:top-[16vw] md:left-[5vw] w-[30vw] max-[743px]:w-[74vw] max-[743px]:mx-auto rotate-[3deg] z-20">
          <div className="w-[11vw] max-[743px]:w-[26vw] mx-auto -mb-[1.8vw] relative z-20">
            <TapeStrip variant="masking" />
          </div>
          <div className="bg-[var(--color-sticky-warm)] text-[var(--color-sticky-ink)] p-[2.6vw] max-[743px]:p-[7vw] shadow-[0.7vw_1.2vw_0_rgba(0,0,0,0.25)] relative">
            <h2 className="font-heading font-extrabold uppercase text-[3vw] max-[743px]:text-[8.5vw] leading-none tracking-[-0.02em] mb-[1.4vw] max-[743px]:mb-[4vw]">
              {data.stickyNoteTitle}
            </h2>
            <ul className="space-y-[0.95vw] max-[743px]:space-y-[3vw]">
              {data.stickyNoteItems.map((item) => (
                <li
                  key={item}
                  className="font-note text-[1.45vw] max-[1279px]:text-[max(13px,1.45vw)] max-[743px]:text-[4.4vw] leading-[1.3] pb-[0.55vw] border-b border-dotted border-[var(--color-sticky-ink)]/40 flex items-center gap-[0.8vw]"
                >
                  <span
                    className="w-[0.9vw] h-[0.9vw] max-[743px]:w-[3vw] max-[743px]:h-[3vw] rounded-full border-[1.8px] border-[var(--color-sticky-ink)] shrink-0"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <PaperClipSvg className="w-[8.2vw] max-[743px]:w-[18vw] -mt-[3.5vw] -ml-[2vw] relative z-30" />
        </div>

        {/* Right: Kraft Cardboard Philosophy Cutout */}
        <div className="js-cardboard-card relative md:absolute md:top-[20vw] md:right-0 w-[52vw] max-[743px]:w-[92vw] max-[743px]:ml-auto max-[743px]:mt-[12vw] min-h-[58vw] max-[743px]:min-h-[96vw] z-10">
          <div className="w-[38vw] max-[743px]:w-[58vw] absolute -top-[4.5vw] right-[2vw] z-20">
            <TapeStrip variant="kraft" />
          </div>
          <div
            className="w-full h-full px-[6.5vw] max-[743px]:px-[7vw] py-[7vw] max-[743px]:py-[12vw] shadow-[-0.5vw_0.9vw_0_rgba(0,0,0,0.28)]"
            style={{
              backgroundImage: "url('/textures/cardboard.png')",
              backgroundSize: "340px 340px",
              backgroundColor: "#C7A173",
            }}
          >
            <h2 className="font-heading font-extrabold uppercase text-[#6E3D00] text-[5.8vw] max-[743px]:text-[11.5vw] leading-[0.8] tracking-[-0.03em] -rotate-[0.6deg] max-w-[38vw] max-[743px]:max-w-none">
              {philosophyWords.map((word, idx) => (
                <span key={`${word}-${idx}`} className="inline-block overflow-hidden mr-[0.22em] align-top">
                  <span className="js-philo-word inline-block">{word}</span>
                </span>
              ))}
            </h2>
            <p className="mt-[2.5vw] max-[743px]:mt-[5vw] font-note text-[1.4vw] max-[1279px]:text-[max(13px,1.4vw)] max-[743px]:text-[4.5vw] text-[#5B3602] -rotate-[1.5deg] max-w-[28vw] max-[743px]:max-w-none">
              {data.philosophySubNote}
            </p>
          </div>
        </div>

        {/* Bottom Left: Taped Editorial Artwork Print + Handwritten Annotation */}
        <div className="js-hero-print relative md:absolute md:bottom-[20vw] md:left-0 w-[44vw] max-[743px]:w-[82vw] max-[743px]:mt-[16vw] z-20">
          <div className="mb-[2.4vw] pl-[2vw]">
            <HandNote text={data.heroArtworkCaption} inkColor="var(--color-accent)" />
          </div>
          <div className="relative aspect-[4/3] w-full rotate-[-6deg] -ml-[3vw] shadow-[0.8vw_1.2vw_0_rgba(0,0,0,0.34)]">
            <div className="w-[17vw] max-[743px]:w-[34vw] absolute -top-[2.8vw] left-[52%] -translate-x-1/2 rotate-[18deg] z-20">
              <TapeStrip variant="masking" />
            </div>
            <PortfolioImage
              image={data.heroArtworkImage}
              sizes="(max-width: 743px) 82vw, 44vw"
              className="object-cover"
            />
          </div>
        </div>

        {/* Bottom Right: Desk Flat-lay Preview Card */}
        <div className="hidden md:block absolute bottom-[4vw] right-[-3vw] w-[42vw] aspect-[4/3] rotate-[-4deg] rounded-[3.5vw] overflow-hidden shadow-[0.8vw_1.2vw_0_rgba(0,0,0,0.34)] z-[5]">
          <PortfolioImage
            image={{
              url: "/images/studio-desk.jpg",
              alt: "Product design workspace of Satyam Sharma featuring mobile prototypes and wireframe notebooks",
            }}
            sizes="42vw"
            className="object-cover"
          />
        </div>
      </div>

      {/* Straight Full-Width Muted Lime Horizontal Marquee Banner */}
      <div className="relative z-30 w-full h-[11.5vw] max-[743px]:h-[22vw] -mt-[11.5vw] max-[743px]:-mt-[22vw] bg-[var(--color-accent)] flex items-center overflow-hidden pointer-events-none select-none">
        <div
          ref={tickerTrackRef}
          className="flex w-max items-center whitespace-nowrap will-change-transform"
          aria-hidden="true"
        >
          <span className="font-heading font-extrabold uppercase text-[var(--color-dark)] text-[8.6vw] max-[743px]:text-[15.5vw] leading-none tracking-[0.02em] whitespace-pre pr-[0.22em]">
            {repeatedTicker}
          </span>
          <span className="font-heading font-extrabold uppercase text-[var(--color-dark)] text-[8.6vw] max-[743px]:text-[15.5vw] leading-none tracking-[0.02em] whitespace-pre pr-[0.22em]">
            {repeatedTicker}
          </span>
        </div>
        <p className="sr-only">{data.waveTickerText}</p>
      </div>
    </section>
  );
}
