"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { HomepageData, SiteSettings } from "@/types/portfolio";
import { TagChip } from "@/components/primitives/TagChip";
import { WarpedText } from "@/components/primitives/WarpedText";
import { useTactileAudio } from "@/hooks/useWebAudioTactile";

interface ContactCtaSectionProps {
  data: HomepageData;
  settings: SiteSettings;
  seamless?: boolean;
  compactBottom?: boolean;
}

export function ContactCtaSection({
  data,
  settings,
  seamless = false,
  compactBottom = false,
}: ContactCtaSectionProps) {
  const { playClick } = useTactileAudio();
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(settings.email);
      playClick(620);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      // Fallback ignored if clipboard permissions restricted
    }
  };

  return (
    <section
      className={
        seamless
          ? `relative z-[28] w-full text-[var(--color-dark)] px-[3vw] pt-[6vw] max-[743px]:pt-[10vw] ${
              compactBottom
                ? "pb-[4.5vw] max-[743px]:pb-[8vw]"
                : "pb-[calc(6vw+var(--curve-depth))] max-[743px]:pb-[calc(14vw+var(--curve-depth))]"
            }`
          : "relative z-[28] w-full bg-[var(--color-bg-secondary)] text-[var(--color-dark)] px-[3vw] pt-[2vw] pb-[calc(6vw+var(--curve-depth))] max-[743px]:pb-[calc(14vw+var(--curve-depth))] paper-grain overflow-x-clip"
      }
      aria-label="Contact Call to Action"
    >
      <div className="max-w-[1160px] mx-auto bg-[var(--color-bg-main)] text-[var(--color-dark)] border border-[var(--color-border)] rounded-[4.5vw] max-[743px]:rounded-[8vw] px-[5vw] max-[743px]:px-[6vw] py-[5.5vw] max-[743px]:py-[10vw] relative shadow-[0.4vw_0.6vw_0_rgba(23,59,42,0.16)]">
        {/* Perforated Dot Strip Across Top of Sheet */}
        <div
          aria-hidden="true"
          className="absolute top-[1.1vw] max-[743px]:top-[2.8vw] left-[2.4vw] right-[2.4vw] h-[0.55vw] max-[743px]:h-[1.5vw]"
          style={{
            backgroundImage:
              "radial-gradient(circle closest-side, var(--color-accent) 94%, transparent)",
            backgroundRepeat: "repeat-x",
            backgroundSize: "1.35vw 100%",
          }}
        />

        <div className="flex flex-col items-center text-center pt-[1.5vw]">
          <TagChip bg="var(--color-dark)" ink="var(--color-accent)" tiltDeg={-1.8}>
            {data.contactCtaChip}
          </TagChip>

          <div className="mt-[2vw] max-[743px]:mt-[4vw]">
            <WarpedText
              as="h2"
              lines={data.contactCtaHeadlineLines}
              arcDrop="1vw"
              arcTilt="5.5deg"
              lineGap="0.04em"
              className="text-[9vw] max-[743px]:text-[15.5vw] leading-[0.82] text-[var(--color-dark)]"
            />
          </div>

          <p className="mt-[2vw] max-[743px]:mt-[4vw] font-body font-semibold text-[1.2vw] max-[1279px]:text-[max(15px,1.2vw)] max-[743px]:text-[4vw] text-[var(--color-text-muted)] max-w-[44ch]">
            {data.contactCtaSubCopy}
          </p>

          <div className="mt-[3vw] max-[743px]:mt-[7vw] flex flex-wrap items-center justify-center gap-[1.2vw] max-[743px]:gap-[3.5vw]">
            <Link
              href="/#contact"
              onClick={() => playClick(520)}
              className="group inline-flex items-center gap-[0.9vw] max-[743px]:gap-[3vw] bg-[var(--color-dark)] text-[var(--color-bg-main)] rounded-full pl-[2vw] pr-[0.65vw] py-[0.65vw] max-[743px]:pl-[6vw] max-[743px]:pr-[2vw] max-[743px]:py-[2vw] font-heading font-extrabold uppercase text-[1.5vw] max-[1279px]:text-[max(15px,1.5vw)] max-[743px]:text-[5vw] leading-none no-underline transition-transform duration-300 hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-dark)]"
            >
              <span>{data.contactCtaButtonLabel}</span>
              <span className="w-[2.4vw] h-[2.4vw] max-[743px]:w-[8vw] max-[743px]:h-[8vw] rounded-full bg-[var(--color-accent)] text-[var(--color-dark)] grid place-items-center transition-transform duration-300 group-hover:rotate-45">
                <ArrowUpRight className="w-[1.2vw] h-[1.2vw] max-[743px]:w-[4vw] max-[743px]:h-[4vw] stroke-[2.5]" />
              </span>
            </Link>

            <button
              type="button"
              onClick={copyEmail}
              className="inline-flex items-center gap-2 px-[1.8vw] py-[0.95vw] max-[743px]:px-[5.5vw] max-[743px]:py-[3vw] rounded-full border border-[var(--color-border)] bg-[var(--color-bg-secondary)] text-[var(--color-dark)] font-heading font-extrabold uppercase text-[1.35vw] max-[1279px]:text-[max(14px,1.35vw)] max-[743px]:text-[4.6vw] leading-none hover:bg-[var(--color-accent)] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-dark)]"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 stroke-[2.8]" />
                  <span>COPIED {settings.email.toUpperCase()}</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 stroke-[2.5]" />
                  <span>{settings.email}</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
