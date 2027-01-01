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
        yPercent: 112,
        duration: 0.68,
        stagger: 0.025,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: el,
          start: "top 78%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const focusAreas = about.skillGroups.flatMap((g) => g.items).slice(0, 6);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative z-[27] w-full bg-[var(--color-bg-main)] text-[var(--color-dark)] paper-grain overflow-x-clip px-[clamp(20px,5.5vw,92px)] pt-[clamp(64px,7.5vw,120px)] pb-[calc(clamp(64px,7.5vw,120px)+var(--curve-depth))]"
      aria-label="About Satyam Sharma"
    >
      <div className="max-w-[1280px] mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-[clamp(28px,5vw,84px)] items-start">
        {/* Left: Pure Editorial Headline & Role */}
        <div>
          <h2 className="font-heading font-extrabold uppercase text-[clamp(3.1rem,6.4vw,5.8rem)] max-[743px]:text-[14vw] leading-[0.84] tracking-[-0.03em] text-[var(--color-dark)] overflow-hidden">
            {data.aboutTeaserHeadline.split(" ").map((word, idx) => (
              <span
                key={`${word}-${idx}`}
                className="inline-block overflow-hidden mr-[0.2em]"
              >
                <span className="js-about-teaser-char inline-block">
                  {word}
                </span>
              </span>
            ))}
          </h2>

          <p className="mt-[clamp(14px,1.5vw,22px)] inline-flex items-center gap-2 font-body text-[clamp(13px,0.98vw,15px)] font-semibold tracking-[0.02em] text-[var(--color-text-muted)]">
            <span
              className="inline-block w-[7px] h-[7px] rounded-full bg-[var(--color-accent)] border border-[var(--color-dark)] shrink-0"
              aria-hidden="true"
            />
            <span>{about.heroSubLine}</span>
          </p>
        </div>

        {/* Right: Minimal Human Bio, Clean Inline Focus Line & Simple Actions */}
        <div className="flex flex-col items-start">
          <p className="font-body font-medium text-[clamp(1.12rem,1.42vw,1.46rem)] leading-[1.52] text-[var(--color-dark)] max-w-[50ch]">
            {data.aboutTeaserCopy}
          </p>

          <div className="mt-[clamp(22px,2.4vw,34px)] pt-[clamp(16px,1.6vw,22px)] border-t border-[var(--color-border)] w-full max-w-[52ch]">
            <ul
              aria-label="Core design focus areas"
              className="flex flex-wrap items-center gap-x-[10px] gap-y-[6px] list-none p-0 m-0 font-body text-[clamp(13.5px,0.98vw,15px)] font-medium text-[var(--color-text-muted)]"
            >
              {focusAreas.map((item, idx) => (
                <li key={item} className="inline-flex items-center gap-[10px]">
                  <span>{item}</span>
                  {idx < focusAreas.length - 1 && (
                    <span
                      className="text-[var(--color-border)] select-none"
                      aria-hidden="true"
                    >
                      /
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-[clamp(24px,2.6vw,38px)] flex flex-wrap items-center gap-[18px]">
            <Link
              href="/#work-explorer"
              onClick={() => playClick(520)}
              className="group inline-flex items-center gap-[0.75rem] pl-[1.35rem] pr-[0.45rem] py-[0.45rem] rounded-full bg-[var(--color-dark)] text-[var(--color-bg-main)] font-heading font-extrabold uppercase text-[clamp(14px,1.08vw,17px)] tracking-[0.01em] no-underline transition-transform duration-300 hover:-translate-y-[2px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-dark)]"
            >
              <span>Explore Selected Work</span>
              <span className="grid place-items-center w-[1.95rem] h-[1.95rem] rounded-full bg-[var(--color-accent)] text-[var(--color-dark)] transition-transform duration-300 group-hover:rotate-45">
                <ArrowUpRight className="w-[0.95rem] h-[0.95rem] stroke-[2.5]" />
              </span>
            </Link>

            <Link
              href="/#contact"
              onClick={() => playClick(480)}
              className="inline-flex items-center gap-1.5 font-heading font-extrabold uppercase text-[clamp(14px,1.08vw,17px)] tracking-[0.01em] text-[var(--color-dark)] border-b-[1.5px] border-[var(--color-dark)]/40 hover:border-[var(--color-dark)] pb-[2px] no-underline transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-dark)]"
            >
              <span>Get in Touch</span>
              <ArrowUpRight className="w-4 h-4 stroke-[2.3]" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
