"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { BrandIdentitySystemBlock } from "@/types/portfolio";
import { TagChip } from "@/components/primitives/TagChip";
import { PortfolioImage } from "@/components/primitives/PortfolioImage";
import { useTactileAudio } from "@/hooks/useWebAudioTactile";

interface BrandIdentitySystemBlockViewProps {
  block: BrandIdentitySystemBlock;
}

/**
 * Modular brand identity system showcase rendering color swatches, logo/mascot
 * rationale, graphic language tokens, typography hierarchy, and full-viewport boards.
 */
export function BrandIdentitySystemBlockView({
  block,
}: BrandIdentitySystemBlockViewProps) {
  const { playClick } = useTactileAudio();
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  const handleCopyHex = async (hex: string) => {
    playClick(520);
    setCopiedHex(hex);
    try {
      await navigator.clipboard.writeText(hex);
    } catch {
      // Clipboard API may be unavailable in insecure contexts; state feedback still renders.
    }
    window.setTimeout(() => {
      setCopiedHex((curr) => (curr === hex ? null : curr));
    }, 1400);
  };

  const paletteRatio =
    block.paletteBoardImage.width && block.paletteBoardImage.height
      ? block.paletteBoardImage.width / block.paletteBoardImage.height
      : 1.5;

  const typographyRatio =
    block.typographyBoardImage.width && block.typographyBoardImage.height
      ? block.typographyBoardImage.width / block.typographyBoardImage.height
      : 1.5;

  return (
    <section
      className="js-cs-block relative -mt-[var(--curve-depth)] pt-[calc(6.5vw+var(--curve-depth))] pb-[calc(7.5vw+var(--curve-depth))] max-[743px]:pt-[calc(11vw+var(--curve-depth))] max-[743px]:pb-[calc(12vw+var(--curve-depth))] px-[3vw] max-[743px]:px-[4.5vw] bg-[var(--color-dark)] text-[var(--color-accent)] section-bite paper-grain overflow-x-clip"
      aria-label={block.heading}
    >
      <div className="max-w-[1380px] mx-auto relative z-10">
        {/* Top Eyebrow + Headline + Intro */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-[3vw] max-[743px]:gap-[5vw]">
          <div className="space-y-[1.4vw] max-[743px]:space-y-[3.5vw]">
            <TagChip bg="var(--color-accent)" ink="var(--color-dark)" tiltDeg={-1.5}>
              {block.eyebrow}
            </TagChip>
            <h2 className="font-heading font-extrabold uppercase text-[5.4vw] max-[743px]:text-[11vw] leading-[0.86] tracking-[-0.03em] text-[var(--color-accent)] max-w-[18ch]">
              {block.heading}
            </h2>
          </div>

          <p className="font-body font-medium text-[1.2vw] max-[1279px]:text-[max(15px,1.2vw)] max-[743px]:text-[4vw] leading-[1.55] text-[var(--color-bg-main)]/88 max-w-[44ch] md:pr-[7vw]">
            {block.intro}
          </p>
        </div>

        {/* 5A. Colour Palette Section + Swatches */}
        <div className="mt-[4.5vw] max-[743px]:mt-[9vw] pt-[3vw] max-[743px]:pt-[6vw] border-t border-[var(--color-accent)]/20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-[2vw] mb-[2.4vw] max-[743px]:mb-[5vw]">
            <div>
              <h3 className="font-heading font-extrabold uppercase text-[3vw] max-[1279px]:text-[max(26px,3vw)] max-[743px]:text-[7.5vw] leading-[0.9] text-[var(--color-bg-main)]">
                {block.paletteHeading}
              </h3>
              <p className="mt-[0.8vw] max-[743px]:mt-[2.5vw] font-body font-medium text-[1.12vw] max-[1279px]:text-[max(15px,1.12vw)] max-[743px]:text-[3.9vw] leading-[1.5] text-[var(--color-bg-main)]/82 max-w-[60ch]">
                {block.paletteDescription}
              </p>
            </div>
            <span className="font-note text-[1.15vw] max-[1279px]:text-[max(13px,1.15vw)] max-[743px]:text-[3.8vw] text-[var(--color-accent)]/90 shrink-0 md:pr-[7vw]">
              click any swatch to copy hex ↘
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-[1.3vw] max-[743px]:gap-[3.5vw]">
            {block.swatches.map((swatch) => {
              const isCopied = copiedHex === swatch.hex;
              return (
                <button
                  key={swatch.hex}
                  type="button"
                  onClick={() => handleCopyHex(swatch.hex)}
                  aria-label={`Copy ${swatch.name} hex code ${swatch.hex}`}
                  className="group text-left rounded-[1.8vw] max-[743px]:rounded-[4.5vw] p-[1.5vw] max-[743px]:p-[4.5vw] min-h-[12.5vw] max-[743px]:min-h-[34vw] flex flex-col justify-between shadow-[0.3vw_0.45vw_0_rgba(0,0,0,0.28)] border border-white/15 transition-transform duration-200 hover:-translate-y-[0.35vw] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-accent)]"
                  style={{
                    backgroundColor: swatch.hex,
                    color: swatch.inkColor,
                  }}
                >
                  <div className="flex items-center justify-between gap-2 w-full">
                    <span className="font-heading font-extrabold uppercase text-[1.15vw] max-[1279px]:text-[max(12px,1.15vw)] max-[743px]:text-[3.5vw] tracking-wide opacity-90">
                      {swatch.hex}
                    </span>
                    <span className="w-[1.8vw] h-[1.8vw] max-[1279px]:w-[26px] max-[1279px]:h-[26px] rounded-full grid place-items-center bg-black/15">
                      {isCopied ? (
                        <Check className="w-3.5 h-3.5 stroke-[2.6]" />
                      ) : (
                        <Copy className="w-3.5 h-3.5 stroke-[2.2] opacity-80 group-hover:opacity-100" />
                      )}
                    </span>
                  </div>

                  <div className="mt-[2vw]">
                    <span className="block font-heading font-extrabold uppercase text-[1.75vw] max-[1279px]:text-[max(17px,1.75vw)] max-[743px]:text-[5.2vw] leading-[0.95]">
                      {swatch.name}
                    </span>
                    <span className="block mt-[0.35vw] font-body font-semibold text-[0.92vw] max-[1279px]:text-[max(12px,0.92vw)] max-[743px]:text-[3.2vw] leading-[1.3] opacity-85">
                      {isCopied ? "Hex copied!" : swatch.role}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Full-Viewport Colour & Logo Spec Board */}
          <div
            style={{
              maxWidth: `min(100%, calc(86vh * ${paletteRatio.toFixed(4)}))`,
            }}
            className="mt-[2.8vw] max-[743px]:mt-[6vw] mx-auto w-full rounded-[2.2vw] max-[743px]:rounded-[4.5vw] overflow-hidden border border-white/15 bg-[#1A1A1A] shadow-[0.45vw_0.65vw_0_rgba(0,0,0,0.32)]"
          >
            <PortfolioImage
              image={block.paletteBoardImage}
              fill={false}
              eager
              sizes="(max-width: 743px) 92vw, 94vw"
              className="w-full h-auto block"
            />
          </div>
        </div>

        {/* 5B. Logo & Mascot + Graphic Language Two-Card System */}
        <div className="mt-[4vw] max-[743px]:mt-[8vw] grid grid-cols-1 md:grid-cols-2 gap-[2vw] max-[743px]:gap-[5vw]">
          <div className="bg-[var(--color-bg-main)] text-[var(--color-dark)] border border-[var(--color-border)] rounded-[2.4vw] max-[743px]:rounded-[5.5vw] p-[2.8vw] max-[743px]:p-[6vw] shadow-[0.4vw_0.6vw_0_rgba(0,0,0,0.25)]">
            <TagChip bg="var(--color-dark)" ink="var(--color-accent)">
              LOGO & MASCOT
            </TagChip>
            <h3 className="mt-[1.4vw] max-[743px]:mt-[4vw] font-heading font-extrabold uppercase text-[2.4vw] max-[1279px]:text-[max(22px,2.4vw)] max-[743px]:text-[6.8vw] leading-[0.94]">
              {block.logoMascotHeading}
            </h3>
            <p className="mt-[1vw] max-[743px]:mt-[3vw] font-body font-medium text-[1.12vw] max-[1279px]:text-[max(15px,1.12vw)] max-[743px]:text-[3.9vw] leading-[1.52] text-[var(--color-dark)]/85">
              {block.logoMascotBody}
            </p>
          </div>

          <div className="bg-[var(--color-bg-secondary)] text-[var(--color-dark)] border border-[var(--color-border)] rounded-[2.4vw] max-[743px]:rounded-[5.5vw] p-[2.8vw] max-[743px]:p-[6vw] shadow-[0.4vw_0.6vw_0_rgba(0,0,0,0.25)]">
            <TagChip bg="var(--color-accent)" ink="var(--color-dark)">
              GRAPHIC LANGUAGE
            </TagChip>
            <h3 className="mt-[1.4vw] max-[743px]:mt-[4vw] font-heading font-extrabold uppercase text-[2.4vw] max-[1279px]:text-[max(22px,2.4vw)] max-[743px]:text-[6.8vw] leading-[0.94]">
              {block.graphicLanguageHeading}
            </h3>
            <p className="mt-[1vw] max-[743px]:mt-[3vw] font-body font-medium text-[1.12vw] max-[1279px]:text-[max(15px,1.12vw)] max-[743px]:text-[3.9vw] leading-[1.52] text-[var(--color-dark)]/85">
              {block.graphicLanguageBody}
            </p>
            <ul className="mt-[1.4vw] max-[743px]:mt-[4vw] flex flex-wrap gap-[0.65vw] max-[743px]:gap-[2vw] list-none p-0 m-0">
              {block.graphicElements.map((el) => (
                <li
                  key={el}
                  className="px-[1vw] py-[0.4vw] max-[743px]:px-[3vw] max-[743px]:py-[1.5vw] rounded-full bg-[var(--color-bg-main)] border border-[var(--color-border)] font-heading font-bold uppercase text-[0.95vw] max-[1279px]:text-[max(12px,0.95vw)] max-[743px]:text-[3.2vw] text-[var(--color-dark)]"
                >
                  {el}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* 5C. Typography Hierarchy + Full Spec Board */}
        <div className="mt-[4.5vw] max-[743px]:mt-[9vw] pt-[3vw] max-[743px]:pt-[6vw] border-t border-[var(--color-accent)]/20">
          <div className="max-w-[74ch] mb-[2.4vw] max-[743px]:mb-[5vw]">
            <h3 className="font-heading font-extrabold uppercase text-[3vw] max-[1279px]:text-[max(26px,3vw)] max-[743px]:text-[7.5vw] leading-[0.9] text-[var(--color-bg-main)]">
              {block.typographyHeading}
            </h3>
            <p className="mt-[0.8vw] max-[743px]:mt-[2.5vw] font-body font-medium text-[1.12vw] max-[1279px]:text-[max(15px,1.12vw)] max-[743px]:text-[3.9vw] leading-[1.5] text-[var(--color-bg-main)]/82">
              {block.typographyDescription}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-[1.6vw] max-[743px]:gap-[4vw] mb-[2.8vw] max-[743px]:mb-[6vw]">
            {block.typeSpecimens.map((spec, idx) => (
              <div
                key={spec.fontName}
                className="bg-[var(--color-bg-main)] text-[var(--color-dark)] border border-[var(--color-border)] rounded-[2vw] max-[743px]:rounded-[5vw] p-[2vw] max-[743px]:p-[5.5vw] flex flex-col justify-between gap-[1.2vw]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-heading font-extrabold uppercase text-[0.95vw] max-[1279px]:text-[max(11px,0.95vw)] max-[743px]:text-[3.1vw] text-[var(--color-text-muted)]">
                      {spec.role}
                    </span>
                    <span className="w-[2vw] h-[2vw] max-[1279px]:w-[28px] max-[1279px]:h-[28px] rounded-full bg-[var(--color-accent)] text-[var(--color-dark)] font-heading font-extrabold text-[0.95vw] max-[1279px]:text-[13px] grid place-items-center">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h4 className="mt-[0.7vw] font-heading font-extrabold uppercase text-[2.2vw] max-[1279px]:text-[max(20px,2.2vw)] max-[743px]:text-[6.2vw] leading-[0.95]">
                    {spec.fontName}
                  </h4>
                  <p className="mt-[0.5vw] font-body font-bold text-[1.08vw] max-[1279px]:text-[max(14px,1.08vw)] max-[743px]:text-[3.8vw] text-[var(--color-dark)]/70 italic">
                    “{spec.sample}”
                  </p>
                </div>
                <p className="font-body font-medium text-[1.02vw] max-[1279px]:text-[max(14px,1.02vw)] max-[743px]:text-[3.7vw] leading-[1.48] text-[var(--color-dark)]/82 border-t border-dotted border-[var(--color-border)] pt-[1vw]">
                  {spec.description}
                </p>
              </div>
            ))}
          </div>

          {/* Full-Viewport Font Palette Artboard */}
          <div
            style={{
              maxWidth: `min(100%, calc(86vh * ${typographyRatio.toFixed(4)}))`,
            }}
            className="mx-auto w-full rounded-[2.2vw] max-[743px]:rounded-[4.5vw] overflow-hidden border border-white/15 bg-[#F5F4EB] shadow-[0.45vw_0.65vw_0_rgba(0,0,0,0.32)]"
          >
            <PortfolioImage
              image={block.typographyBoardImage}
              fill={false}
              eager
              sizes="(max-width: 743px) 92vw, 94vw"
              className="w-full h-auto block"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
