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

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative z-[27] w-full bg-[var(--color-bg-main)] px-[6vw] max-[743px]:px-[4.5vw] pt-[7vw] max-[743px]:pt-[12vw] pb-[calc(4vw+var(--curve-depth))] max-[743px]:pb-[calc(8vw+var(--curve-depth))]"
      aria-label="About Satyam Sharma"
    >
      <div className="relative flex justify-center">
        {/* Centered Deep Forest Green Squircle Bio & Capabilities Card */}
        <div className="w-full max-w-[1100px] rounded-[7vw] max-[743px]:rounded-[13vw] bg-[var(--color-dark)] text-[var(--color-accent)] px-[5vw] max-[743px]:px-[6.5vw] py-[4.5vw] max-[743px]:py-[10vw] flex flex-col items-center text-center shadow-[0.25vw_0.45vw_0_rgba(23,59,42,0.18)]">
          <h2 className="font-heading font-extrabold uppercase text-[6.4vw] max-[743px]:text-[14.5vw] leading-[0.84] tracking-[-0.03em] overflow-hidden">
            {data.aboutTeaserHeadline.split(" ").map((word, idx) => (
              <span key={`${word}-${idx}`} className="inline-block overflow-hidden mx-[0.11em]">
                <span className="js-about-teaser-char inline-block">{word}</span>
              </span>
            ))}
          </h2>

          <p className="font-body font-semibold text-[1.15vw] max-[1279px]:text-[max(15px,1.15vw)] max-[743px]:text-[4vw] leading-[1.46] max-w-[54ch] text-[var(--color-bg-main)]/92 mt-[1.8vw] max-[743px]:mt-[5vw]">
            {data.aboutTeaserCopy}
          </p>

          <p className="font-body font-normal text-[1.02vw] max-[1279px]:text-[max(14px,1.02vw)] max-[743px]:text-[3.7vw] leading-[1.52] max-w-[60ch] text-[var(--color-bg-secondary)]/80 mt-[1vw] max-[743px]:mt-[3.5vw]">
            {about.bioParagraphs[1]}
          </p>

          {/* Categorised Core Skills & Capabilities */}
          <div className="mt-[2.8vw] max-[743px]:mt-[7vw] w-full grid grid-cols-1 md:grid-cols-3 gap-[1.4vw] max-[743px]:gap-[4vw] text-left">
            {about.skillGroups.map((group) => (
              <div
                key={group.category}
                className="rounded-[1.6vw] max-[743px]:rounded-[4.5vw] border border-[var(--color-accent)]/25 bg-white/[0.04] p-[1.5vw] max-[743px]:p-[5vw]"
              >
                <h3 className="font-heading font-extrabold uppercase text-[1.22vw] max-[1279px]:text-[max(14px,1.22vw)] max-[743px]:text-[4.4vw] tracking-wide text-[var(--color-accent)] mb-[0.85vw] max-[743px]:mb-[2.8vw]">
                  {group.category}
                </h3>
                <ul className="flex flex-wrap gap-[0.45vw] max-[743px]:gap-[2vw] list-none p-0 m-0">
                  {group.items.map((skill) => (
                    <li
                      key={skill}
                      className="px-[0.75vw] py-[0.3vw] max-[743px]:px-[2.8vw] max-[743px]:py-[1vw] rounded-full border border-[var(--color-accent)]/35 text-[0.84vw] max-[1279px]:text-[max(12px,0.84vw)] max-[743px]:text-[3.1vw] font-body font-medium text-[var(--color-bg-main)]/90"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Concise Practice & Experience Timeline */}
          <div className="mt-[1.8vw] max-[743px]:mt-[5vw] w-full rounded-[1.8vw] max-[743px]:rounded-[4.5vw] border border-[var(--color-accent)]/20 bg-white/[0.03] px-[2vw] py-[1.6vw] max-[743px]:p-[5vw] text-left">
            <h3 className="font-heading font-extrabold uppercase text-[1.2vw] max-[1279px]:text-[max(14px,1.2vw)] max-[743px]:text-[4.2vw] tracking-wide text-[var(--color-accent)] mb-[1vw] max-[743px]:mb-[3vw]">
              Background & Design Experience
            </h3>
            <ul className="grid grid-cols-1 md:grid-cols-3 gap-[1.5vw] max-[743px]:gap-[4vw] list-none p-0 m-0">
              {about.experience.map((item) => (
                <li key={item.period} className="space-y-[0.35vw]">
                  <span className="font-body text-[11px] font-bold uppercase tracking-wider text-[var(--color-accent)]/85 block">
                    {item.period}
                  </span>
                  <h4 className="font-heading font-extrabold uppercase text-[1.3vw] max-[1279px]:text-[max(15px,1.3vw)] max-[743px]:text-[4.5vw] leading-tight text-[var(--color-bg-main)]">
                    {item.role}
                  </h4>
                  <p className="font-body font-semibold text-[0.9vw] max-[1279px]:text-[max(12px,0.9vw)] max-[743px]:text-[3.3vw] text-[var(--color-accent)]/80">
                    {item.organization}
                  </p>
                  <p className="font-body text-[0.92vw] max-[1279px]:text-[max(13px,0.92vw)] max-[743px]:text-[3.4vw] leading-[1.45] text-[var(--color-bg-main)]/78">
                    {item.summary}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-[2.4vw] max-[743px]:mt-[6.5vw] flex flex-wrap items-center justify-center gap-[1vw] max-[743px]:gap-[3vw]">
            <Link
              href="/#work-explorer"
              onClick={() => playClick(520)}
              className="group inline-flex items-center gap-[0.8vw] max-[743px]:gap-[2.5vw] bg-[var(--color-accent)] text-[var(--color-dark)] rounded-full pl-[1.6vw] pr-[0.5vw] py-[0.5vw] max-[743px]:pl-[5vw] max-[743px]:pr-[1.8vw] max-[743px]:py-[1.8vw] font-heading font-extrabold uppercase text-[1.35vw] max-[1279px]:text-[max(15px,1.35vw)] max-[743px]:text-[4.6vw] leading-none no-underline transition-transform duration-300 hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-accent)]"
            >
              <span>Explore Case Studies</span>
              <span className="w-[2.2vw] h-[2.2vw] max-[743px]:w-[7.5vw] max-[743px]:h-[7.5vw] rounded-full bg-[var(--color-dark)] text-[var(--color-accent)] grid place-items-center transition-transform duration-300 group-hover:rotate-45">
                <ArrowUpRight className="w-[1.1vw] h-[1.1vw] max-[743px]:w-[3.8vw] max-[743px]:h-[3.8vw] stroke-[2.5]" />
              </span>
            </Link>

            <Link
              href="/#contact"
              onClick={() => playClick(480)}
              className="inline-flex items-center gap-[0.6vw] rounded-full border border-[var(--color-accent)]/45 bg-transparent text-[var(--color-bg-main)] px-[1.5vw] py-[0.75vw] max-[1279px]:px-[20px] max-[1279px]:py-[11px] font-heading font-extrabold uppercase text-[1.25vw] max-[1279px]:text-[max(14px,1.25vw)] max-[743px]:text-[4.2vw] leading-none no-underline hover:bg-[var(--color-accent)] hover:text-[var(--color-dark)] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-accent)]"
            >
              <span>Get in Touch</span>
              <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
