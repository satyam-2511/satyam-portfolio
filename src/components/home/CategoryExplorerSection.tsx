"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { HomepageData, ProjectCategory, ProjectItem } from "@/types/portfolio";
import { ProjectDisc } from "@/components/primitives/ProjectDisc";
import { TapeStrip } from "@/components/primitives/TapeStrip";
import { PortfolioImage } from "@/components/primitives/PortfolioImage";
import { useTactileAudio } from "@/hooks/useWebAudioTactile";

interface CategoryExplorerSectionProps {
  data: HomepageData;
  categories: ProjectCategory[];
  projects: ProjectItem[];
  showDiscHeader?: boolean;
}

export function CategoryExplorerSection({
  data,
  categories,
  projects,
  showDiscHeader = true,
}: CategoryExplorerSectionProps) {
  const { playClick } = useTactileAudio();
  const [selectedSlug, setSelectedSlug] = useState<string>("all");

  const filteredProjects =
    selectedSlug === "all"
      ? projects
      : projects.filter((p) => p.category.slug === selectedSlug);

  const isSingleSpotlight = filteredProjects.length === 1;

  return (
    <section
      id="work-explorer"
      className={`relative z-[26] w-full bg-[var(--color-bg-main)] text-[var(--color-dark)] ${
        showDiscHeader
          ? "pt-[5vw] max-[743px]:pt-[10vw] pb-[6vw] paper-grain"
          : "pt-0 pb-[6vw]"
      } overflow-x-clip`}
      aria-label="Project Categories and Case Study Index"
    >
      {/* Top Fanned Project Discs (when header is enabled) */}
      {showDiscHeader && (
        <div className="relative px-[3vw]">
          <h2 className="font-heading font-extrabold uppercase text-[8.4vw] max-[743px]:text-[15vw] leading-[0.83] tracking-[-0.03em] text-center text-[var(--color-text-muted)]/75 mb-[3.2vw] max-[743px]:mb-[7vw]">
            {data.explorerTitle}
          </h2>

          <div className="relative pb-[4vw] max-[743px]:pb-[8vw]">
            <div
              className="pointer-events-none absolute top-[11vw] max-[743px]:top-[28vw] -left-[18vw] -right-[18vw] h-[34vw] max-[743px]:h-[110vw] rounded-[50%] bg-[var(--color-bg-secondary)] paper-grain"
              aria-hidden="true"
            />

            <ul className="relative z-10 flex justify-center max-[743px]:flex-wrap max-[743px]:justify-center max-[743px]:gap-[3.5vw] list-none p-0 m-0">
              {projects.slice(0, 6).map((project, idx) => {
                const isSelected = selectedSlug === project.category.slug;
                return (
                  <li
                    key={project._id}
                    className={`group relative w-[17.5vw] max-[743px]:w-[41vw] aspect-square shrink-0 hover:z-30 ${
                      idx > 0 ? "-ml-[3.8vw] max-[743px]:ml-0" : ""
                    }`}
                    style={{ zIndex: isSelected ? 25 : 10 + idx }}
                  >
                    {idx === 1 && (
                      <span
                        className="hidden md:block font-note text-[1.15vw] text-[var(--color-dark)] -rotate-[8deg] absolute -top-[2.6vw] -left-[2.5vw] whitespace-nowrap pointer-events-none"
                        aria-hidden="true"
                      >
                        {data.explorerCueText}
                      </span>
                    )}
                    <Link
                      href={`/work/${project.slug}`}
                      onClick={() => playClick(480)}
                      className="block w-full h-full rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-dark)]"
                      style={{
                        transform: `rotate(${[-5, 3, -3, 6, -4, 4][idx % 6]}deg)`,
                      }}
                      aria-label={`Open ${project.title} case study`}
                    >
                      <span className="block w-full h-full transition-transform duration-300 ease-out group-hover:-translate-y-[1.2vw]">
                        <ProjectDisc project={project} />
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      )}

      {/* Editorial Exhibition Showcase + Horizontal Filter Strip */}
      <div className="relative z-20 section-bite">
        <div className="bg-[var(--color-dark)] text-[var(--color-accent)] px-[3vw] max-[743px]:px-[4.5vw] pt-[calc(5.5vw+var(--curve-depth))] pb-[calc(6.5vw+var(--curve-depth))] max-[743px]:pt-[calc(9vw+var(--curve-depth))] max-[743px]:pb-[calc(11vw+var(--curve-depth))] arc-cut paper-grain">
          <div className="max-w-[1400px] mx-auto relative z-10">
            {/* Top Editorial Header + Category Filter Pills */}
            <div className="pb-[3vw] max-[743px]:pb-[6.5vw] border-b border-[var(--color-accent)]/20">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-[2vw] max-[743px]:gap-[4vw]">
                <div>
                  <h2 className="font-heading font-extrabold uppercase text-[6.4vw] max-[743px]:text-[13.5vw] leading-[0.82] tracking-[-0.03em] text-[var(--color-accent)]">
                    SELECTED WORK
                  </h2>
                </div>
                <p className="font-note text-[1.25vw] max-[1279px]:text-[max(14px,1.25vw)] max-[743px]:text-[4vw] text-[var(--color-bg-main)]/85 md:pr-[7vw] max-[743px]:pr-[16vw] shrink-0">
                  filter by discipline or open any case study to see the full UX story
                </p>
              </div>

              {/* Interactive Filter Strip */}
              <div
                className="mt-[2.2vw] max-[743px]:mt-[5vw] flex flex-wrap items-center gap-[0.85vw] max-[743px]:gap-[2.5vw]"
                role="group"
                aria-label="Filter case studies by category"
              >
                <button
                  type="button"
                  onClick={() => {
                    playClick(420);
                    setSelectedSlug("all");
                  }}
                  aria-pressed={selectedSlug === "all"}
                  className={`inline-flex items-center gap-[0.55vw] max-[743px]:gap-[2vw] rounded-full px-[1.45vw] py-[0.62vw] max-[1279px]:px-[18px] max-[1279px]:py-[9px] font-heading font-extrabold uppercase text-[1.15vw] max-[1279px]:text-[max(13px,1.15vw)] max-[743px]:text-[3.5vw] tracking-[-0.01em] border transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)] ${
                    selectedSlug === "all"
                      ? "bg-[var(--color-accent)] text-[var(--color-dark)] border-[var(--color-accent)] shadow-[0_0.25vw_0_rgba(0,0,0,0.22)]"
                      : "bg-white/5 text-[var(--color-bg-main)]/85 border-white/20 hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
                  }`}
                >
                  <span>All Work</span>
                  <span className="opacity-70">
                    ({String(projects.length).padStart(2, "0")})
                  </span>
                </button>

                {categories.map((cat) => {
                  const count = projects.filter(
                    (p) => p.category.slug === cat.slug
                  ).length;
                  if (count === 0) return null;
                  const isOn = selectedSlug === cat.slug;
                  return (
                    <button
                      key={cat._id}
                      type="button"
                      onClick={() => {
                        playClick(450);
                        setSelectedSlug(cat.slug);
                      }}
                      aria-pressed={isOn}
                      className={`inline-flex items-center gap-[0.55vw] max-[743px]:gap-[2vw] rounded-full px-[1.45vw] py-[0.62vw] max-[1279px]:px-[18px] max-[1279px]:py-[9px] font-heading font-extrabold uppercase text-[1.15vw] max-[1279px]:text-[max(13px,1.15vw)] max-[743px]:text-[3.5vw] tracking-[-0.01em] border transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)] ${
                        isOn
                          ? "bg-[var(--color-accent)] text-[var(--color-dark)] border-[var(--color-accent)] shadow-[0_0.25vw_0_rgba(0,0,0,0.22)]"
                          : "bg-white/5 text-[var(--color-bg-main)]/85 border-white/20 hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
                      }`}
                    >
                      <span>{cat.title}</span>
                      <span className="opacity-70">
                        ({String(count).padStart(2, "0")})
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Project Folio Grid (Symmetric 2x2 Desktop / Spotlight When Single Filter Active) */}
            {filteredProjects.length === 0 ? (
              <div className="mt-[3.5vw] bg-[var(--color-bg-main)] text-[var(--color-dark)] border border-[var(--color-border)] rounded-[2.6vw] max-[743px]:rounded-[6vw] p-[3vw] text-center">
                <p className="font-heading font-extrabold uppercase text-[2.4vw] max-[743px]:text-[7vw]">
                  No case studies in this category yet
                </p>
                <button
                  type="button"
                  onClick={() => setSelectedSlug("all")}
                  className="mt-4 px-5 py-2 rounded-full bg-[var(--color-dark)] text-[var(--color-accent)] font-heading font-bold uppercase cursor-pointer"
                >
                  Show All Work
                </button>
              </div>
            ) : (
              <ul
                className={`mt-[4vw] max-[743px]:mt-[8vw] list-none p-0 m-0 ${
                  isSingleSpotlight
                    ? "grid grid-cols-1"
                    : "grid grid-cols-1 md:grid-cols-2 gap-x-[2.6vw] gap-y-[4vw] max-[743px]:gap-y-[9vw]"
                }`}
              >
                {filteredProjects.map((project, idx) => {
                  const visualStageBg =
                    project.paletteOverride?.bg || project.category.theme.bg;

                  return (
                    <li
                      key={project._id}
                      className="flex flex-col pt-[1.2vw] max-[743px]:pt-[3.5vw]"
                    >
                      {/* Decorative Kraft Tape Pinning Paper Sheet */}
                      <div
                        className="pointer-events-none shrink-0 w-[7.5vw] max-[743px]:w-[24vw] mx-auto -mb-[1.1vw] max-[743px]:-mb-[3vw] relative z-20 rotate-[1.5deg]"
                        aria-hidden="true"
                      >
                        <TapeStrip variant="kraft" />
                      </div>

                      <Link
                        href={`/work/${project.slug}`}
                        onClick={() => playClick(500)}
                        className={`group flex-1 bg-[var(--color-bg-main)] text-[var(--color-dark)] border border-[var(--color-border)] rounded-[2.6vw] max-[743px]:rounded-[6vw] p-[1.5vw] max-[743px]:p-[4.5vw] shadow-[0.4vw_0.6vw_0_rgba(0,0,0,0.28)] no-underline transition-transform duration-300 ease-out hover:-translate-y-[0.4vw] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-accent)] ${
                          !isSingleSpotlight
                            ? idx % 2 === 0
                              ? "md:rotate-[-0.5deg] md:hover:rotate-0"
                              : "md:rotate-[0.5deg] md:hover:rotate-0"
                            : ""
                        } ${
                          isSingleSpotlight
                            ? "grid grid-cols-1 lg:grid-cols-[1.25fr_1fr] gap-[2.6vw] max-[743px]:gap-[5vw] items-stretch"
                            : "flex flex-col"
                        }`}
                      >
                        {/* Dedicated Unclipped Artwork Stage (Zero Overlapping Copy) */}
                        <div
                          className={`relative w-full overflow-hidden rounded-[1.8vw] max-[743px]:rounded-[4.2vw] flex items-center justify-center p-[1.6vw] max-[743px]:p-[4vw] ${
                            isSingleSpotlight
                              ? "min-h-[26vw] max-[1023px]:h-[48vw] max-[743px]:h-[56vw]"
                              : "h-[22vw] max-[1279px]:h-[24vw] max-[743px]:h-[52vw]"
                          }`}
                          style={{ backgroundColor: visualStageBg }}
                        >
                          <PortfolioImage
                            image={project.thumbnail}
                            fill={false}
                            eager={idx < 2}
                            sizes={
                              isSingleSpotlight
                                ? "(max-width: 743px) 90vw, 56vw"
                                : "(max-width: 743px) 90vw, 44vw"
                            }
                            className="max-h-full max-w-full w-auto h-auto rounded-[1.1vw] max-[743px]:rounded-[2.8vw] object-contain shadow-[0_0.55vw_1.4vw_rgba(0,0,0,0.28)] transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                          />
                        </div>

                        {/* Editorial Paper Dossier Info Below Image */}
                        <div
                          className={`flex flex-col justify-between ${
                            isSingleSpotlight
                              ? "py-[1.4vw] pr-[1.4vw] max-[1023px]:p-[1vw] max-[743px]:p-0"
                              : "pt-[1.8vw] pb-[0.8vw] px-[0.8vw] max-[743px]:pt-[4.5vw] max-[743px]:px-[1vw] flex-1"
                          }`}
                        >
                          <div>
                            <div className="flex items-center justify-between gap-[1vw]">
                              <span className="inline-flex items-center px-[0.9vw] py-[0.35vw] max-[1279px]:px-[12px] max-[1279px]:py-[5px] rounded-full bg-[var(--color-bg-secondary)] border border-[var(--color-border)] font-heading font-bold uppercase text-[0.95vw] max-[1279px]:text-[max(11px,0.95vw)] max-[743px]:text-[3.2vw] tracking-wide text-[var(--color-text-muted)] truncate">
                                {project.category.title}
                              </span>

                              <span
                                className="w-[2.6vw] h-[2.6vw] max-[1279px]:w-[36px] max-[1279px]:h-[36px] rounded-full bg-[var(--color-accent)] text-[var(--color-dark)] grid place-items-center shrink-0 transition-transform duration-300 group-hover:rotate-45"
                                aria-hidden="true"
                              >
                                <ArrowUpRight className="w-[1.25vw] h-[1.25vw] max-[1279px]:w-[18px] max-[1279px]:h-[18px] stroke-[2.5]" />
                              </span>
                            </div>

                            <h3 className="mt-[1.1vw] max-[743px]:mt-[3.5vw] font-heading font-extrabold uppercase text-[3.4vw] max-[1279px]:text-[max(28px,3.4vw)] max-[743px]:text-[9vw] leading-[0.88] tracking-[-0.02em] text-[var(--color-dark)]">
                              {project.title}
                            </h3>

                            <p className="mt-[0.85vw] max-[743px]:mt-[2.5vw] font-body font-medium text-[1.08vw] max-[1279px]:text-[max(14px,1.08vw)] max-[743px]:text-[3.8vw] leading-[1.48] text-[var(--color-dark)]/80 max-w-[46ch]">
                              {project.description}
                            </p>
                          </div>

                          <div
                            className="mt-[1.6vw] max-[743px]:mt-[4.5vw] pt-[1vw] max-[743px]:pt-[3vw] flex items-baseline justify-between gap-[1.5vw]"
                            style={{
                              backgroundImage:
                                "linear-gradient(to right, var(--color-border) 0 0.25vw, transparent 0.25vw)",
                              backgroundSize: "0.48vw 1.5px",
                              backgroundPosition: "left top",
                              backgroundRepeat: "repeat-x",
                            }}
                          >
                            <span className="font-heading font-extrabold text-[2.1vw] max-[1279px]:text-[max(22px,2.1vw)] max-[743px]:text-[7vw] leading-none text-[var(--color-dark)] shrink-0">
                              {project.year}
                            </span>
                            <span className="font-heading font-bold uppercase text-[0.98vw] max-[1279px]:text-[max(12px,0.98vw)] max-[743px]:text-[3.3vw] text-[var(--color-text-muted)] text-right">
                              {project.role}
                            </span>
                          </div>
                        </div>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
