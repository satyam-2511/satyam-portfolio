"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { AboutPageData, HomepageData } from "@/types/portfolio";
import { useTactileAudio } from "@/hooks/useWebAudioTactile";

gsap.registerPlugin(ScrollTrigger);

interface AboutTeaserCardProps {
  data: HomepageData;
  about: AboutPageData;
}

export function AboutTeaserCard({ data, about }: AboutTeaserCardProps) {
  const { playClick } = useTactileAudio();
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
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

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative z-[27] w-full bg-[var(--color-bg-main)] px-[8.9vw] max-[743px]:px-[5vw] pt-[8vw] max-[743px]:pt-[12vw] pb-[calc(4vw+var(--curve-depth))] max-[743px]:pb-[calc(8vw+var(--curve-depth))]"
      aria-label="About Satyam"
    >
      <div className="relative flex justify-center">
        {/* Centered Deep Forest Green Squircle Bio Card */}
        <div className="w-full max-w-[920px] min-h-[34vw] max-[743px]:min-h-[82vw] rounded-[9vw] max-[743px]:rounded-[20vw] bg-[var(--color-dark)] text-[var(--color-accent)] px-[5vw] max-[743px]:px-[7vw] py-[4.5vw] max-[743px]:py-[10vw] flex flex-col justify-between items-center text-center shadow-[0.25vw_0.45vw_0_rgba(23,59,42,0.18)]">
          <h2 className="font-heading font-extrabold uppercase text-[7.2vw] max-[743px]:text-[16.5vw] leading-[0.83] tracking-[-0.03em] overflow-hidden">
            {data.aboutTeaserHeadline.split(" ").map((word, idx) => (
              <span key={`${word}-${idx}`} className="inline-block overflow-hidden mx-[0.12em]">
                <span className="js-about-teaser-char inline-block">{word}</span>
              </span>
            ))}
          </h2>

          <p className="font-body font-semibold text-[1.15vw] max-[1279px]:text-[max(14px,1.15vw)] max-[743px]:text-[3.9vw] leading-[1.42] max-w-[34ch] text-[var(--color-bg-main)]/90 my-[1.8vw] max-[743px]:my-[5vw]">
            {data.aboutTeaserCopy}
          </p>

          {/* Compact Skills Preview Pills */}
          <div className="flex flex-wrap justify-center gap-[0.5vw] max-[743px]:gap-[2vw] max-w-[34vw] max-[743px]:max-w-none mb-[2vw] max-[743px]:mb-[6vw]">
            {topSkills.map((skill) => (
              <span
                key={skill}
                className="px-[0.9vw] py-[0.35vw] max-[743px]:px-[3vw] max-[743px]:py-[1.2vw] rounded-full border border-[var(--color-accent)]/40 text-[0.88vw] max-[1279px]:text-[max(11px,0.88vw)] max-[743px]:text-[3.1vw] font-body font-semibold text-[var(--color-bg-secondary)]"
              >
                {skill}
              </span>
            ))}
          </div>

          <Link
            href="/#philosophy"
            onClick={() => playClick(520)}
            className="group inline-flex items-center gap-[0.9vw] max-[743px]:gap-[3vw] bg-[var(--color-accent)] text-[var(--color-dark)] rounded-full pl-[1.8vw] pr-[0.55vw] py-[0.55vw] max-[743px]:pl-[5vw] max-[743px]:pr-[1.8vw] max-[743px]:py-[1.8vw] font-heading font-extrabold uppercase text-[1.5vw] max-[1279px]:text-[max(15px,1.5vw)] max-[743px]:text-[5vw] leading-none no-underline transition-transform duration-300 hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-accent)]"
          >
            <span>{data.aboutTeaserCtaLabel}</span>
            <span className="w-[2.4vw] h-[2.4vw] max-[743px]:w-[8vw] max-[743px]:h-[8vw] rounded-full bg-[var(--color-dark)] text-[var(--color-accent)] grid place-items-center transition-transform duration-300 group-hover:rotate-45">
              <ArrowUpRight className="w-[1.2vw] h-[1.2vw] max-[743px]:w-[4vw] max-[743px]:h-[4vw] stroke-[2.5]" />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
