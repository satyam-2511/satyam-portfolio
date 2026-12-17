"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { AboutPageData, HomepageData } from "@/types/portfolio";
import { TapeStrip } from "@/components/primitives/TapeStrip";
import { PortfolioImage } from "@/components/primitives/PortfolioImage";
import { useTactileAudio } from "@/hooks/useWebAudioTactile";

gsap.registerPlugin(ScrollTrigger);

interface AboutTeaserCardProps {
  data: HomepageData;
  about: AboutPageData;
}

export function AboutTeaserCard({ data, about }: AboutTeaserCardProps) {
  const { playClick } = useTactileAudio();
  const sectionRef = useRef<HTMLElement>(null);
  const photoBoxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    const imgBox = photoBoxRef.current;
    if (!el || !imgBox) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        imgBox,
        { yPercent: -4 },
        {
          yPercent: 4,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.8,
          },
        }
      );

      gsap.from(".js-about-teaser-char", {
        yPercent: 120,
        duration: 0.72,
        stagger: 0.03,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 72%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const topSkills = about.skillGroups.flatMap((g) => g.items).slice(0, 6);
  const latestExp = about.experience[0];

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative z-[27] w-full bg-[#B6FE00] px-[8.9vw] max-[743px]:px-[5vw] pt-[8vw] max-[743px]:pt-[12vw] pb-[calc(4vw+var(--curve-depth))] max-[743px]:pb-[calc(8vw+var(--curve-depth))] paper-grain"
      aria-label="About Satyam"
    >
      <div className="relative grid grid-cols-[40.1vw_1fr] max-[743px]:grid-cols-1 gap-[1.16vw] max-[743px]:gap-[3vw] items-center">
        {/* Left Tilted Squircle Portrait */}
        <div className="relative aspect-square w-full rounded-[11.5vw] max-[743px]:rounded-[24vw] rotate-[2.97deg] max-[743px]:rotate-0 overflow-hidden shadow-[0.25vw_0.35vw_0_rgba(0,0,0,0.34)] bg-[#C8BAFF]">
          <div ref={photoBoxRef} className="relative w-full h-[112%] -mt-[6%]">
            <PortfolioImage
              image={data.aboutTeaserImage}
              sizes="(max-width: 743px) 90vw, 42vw"
              className="object-cover"
            />
          </div>
        </div>

        {/* Seam Tape Strip Connecting Portrait to Forest Squircle Card */}
        <div
          className="pointer-events-none z-20 absolute left-[40.1vw] top-1/2 -translate-x-1/2 -translate-y-1/2 rotate-90 w-[18vw] max-[743px]:rotate-0 max-[743px]:left-1/2 max-[743px]:top-[calc(90vw+1.5vw)] max-[743px]:w-[56vw]"
          aria-hidden="true"
        >
          <TapeStrip variant="kraft" />
        </div>

        {/* Right Deep Forest Green Squircle Bio Card */}
        <div className="min-h-[42.2vw] max-[743px]:min-h-[88vw] rounded-[11.5vw] max-[743px]:rounded-[24vw] bg-[#013900] text-[#B6FE00] px-[3.5vw] max-[743px]:px-[7vw] py-[4vw] max-[743px]:py-[10vw] flex flex-col justify-between items-center text-center shadow-[0.25vw_0.45vw_0_rgba(0,0,0,0.22)]">
          <div className="space-y-[1.2vw] max-[743px]:space-y-[3.5vw]">
            <span className="font-heading font-bold uppercase tracking-[0.06em] text-[1.1vw] max-[1279px]:text-[max(12px,1.1vw)] max-[743px]:text-[3.4vw] text-[#B6FE00]/75">
              {latestExp?.period} · {latestExp?.role}
            </span>
            <h2 className="font-heading font-extrabold uppercase text-[7.2vw] max-[743px]:text-[16.5vw] leading-[0.83] tracking-[-0.03em] overflow-hidden">
              {data.aboutTeaserHeadline.split(" ").map((word, idx) => (
                <span key={`${word}-${idx}`} className="inline-block overflow-hidden mx-[0.12em]">
                  <span className="js-about-teaser-char inline-block">{word}</span>
                </span>
              ))}
            </h2>
          </div>

          <p className="font-body font-semibold text-[1.15vw] max-[1279px]:text-[max(14px,1.15vw)] max-[743px]:text-[3.9vw] leading-[1.42] max-w-[34ch] text-[#FDFBE8]/90 my-[1.8vw] max-[743px]:my-[5vw]">
            {data.aboutTeaserCopy}
          </p>

          {/* Compact Skills Preview Pills */}
          <div className="flex flex-wrap justify-center gap-[0.5vw] max-[743px]:gap-[2vw] max-w-[34vw] max-[743px]:max-w-none mb-[2vw] max-[743px]:mb-[6vw]">
            {topSkills.map((skill) => (
              <span
                key={skill}
                className="px-[0.9vw] py-[0.35vw] max-[743px]:px-[3vw] max-[743px]:py-[1.2vw] rounded-full border border-[#B6FE00]/35 text-[0.88vw] max-[1279px]:text-[max(11px,0.88vw)] max-[743px]:text-[3.1vw] font-body font-semibold text-[#B6FE00]"
              >
                {skill}
              </span>
            ))}
          </div>

          <Link
            href="/#philosophy"
            onClick={() => playClick(520)}
            className="group inline-flex items-center gap-[0.9vw] max-[743px]:gap-[3vw] bg-[#B6FE00] text-[#013900] rounded-full pl-[1.8vw] pr-[0.55vw] py-[0.55vw] max-[743px]:pl-[5vw] max-[743px]:pr-[1.8vw] max-[743px]:py-[1.8vw] font-heading font-extrabold uppercase text-[1.5vw] max-[1279px]:text-[max(15px,1.5vw)] max-[743px]:text-[5vw] leading-none no-underline transition-transform duration-300 hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B6FE00]"
          >
            <span>{data.aboutTeaserCtaLabel}</span>
            <span className="w-[2.4vw] h-[2.4vw] max-[743px]:w-[8vw] max-[743px]:h-[8vw] rounded-full bg-[#013900] text-[#B6FE00] grid place-items-center transition-transform duration-300 group-hover:rotate-45">
              <ArrowUpRight className="w-[1.2vw] h-[1.2vw] max-[743px]:w-[4vw] max-[743px]:h-[4vw] stroke-[2.5]" />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
