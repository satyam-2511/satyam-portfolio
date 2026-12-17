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

  return (
    <section
      id="work-explorer"
      className={`relative z-[26] w-full bg-[#B6FE00] text-[#013900] ${
        showDiscHeader
          ? "pt-[5vw] max-[743px]:pt-[10vw] pb-[6vw]"
          : "pt-0 pb-[6vw]"
      } paper-grain overflow-x-clip`}
      aria-label="Project Categories and Case Study Index"
    >
      {/* Top Fanned Project Discs (Sweet Tape /products "PICK YOUR PLAYER" composition) */}
      {showDiscHeader && (
        <div className="relative px-[3vw]">
          <h2 className="font-heading font-extrabold uppercase text-[8.4vw] max-[743px]:text-[15vw] leading-[0.83] tracking-[-0.03em] text-center text-[#52AF16]/90 mb-[3.2vw] max-[743px]:mb-[7vw]">
            {data.explorerTitle}
          </h2>

          <div className="relative pb-[4vw] max-[743px]:pb-[8vw]">
            {/* Curved horizon dome underneath discs */}
            <div
              className="pointer-events-none absolute top-[11vw] max-[743px]:top-[28vw] -left-[18vw] -right-[18vw] h-[34vw] max-[743px]:h-[110vw] rounded-[50%] bg-[#87CB00]/75 paper-grain"
              aria-hidden="true"
            />

            <ul className="relative z-10 flex justify-center max-[743px]:flex-wrap max-[743px]:justify-center max-[743px]:gap-[3.5vw] list-none p-0 m-0">
              {projects.slice(0, 6).map((project, idx) => {
                const isSelected =
                  selectedSlug === project.category.slug;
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
                        className="hidden md:block font-note text-[1.15vw] text-[#013900] -rotate-[8deg] absolute -top-[2.6vw] -left-[2.5vw] whitespace-nowrap pointer-events-none"
                        aria-hidden="true"
                      >
                        {data.explorerCueText}
                      </span>
                    )}
                    <Link
                      href={`/work/${project.slug}`}
                      onClick={() => playClick(480)}
                      className="block w-full h-full rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#013900]"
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

      {/* Category Filter Rail + Cream Paper Card Grid (Sweet Tape /news index architecture) */}
      <div className="relative z-20 section-bite">
        <div className="bg-[#0B2F07] text-[#A7EF00] px-[2vw] max-[743px]:px-[4.5vw] pt-[calc(5vw+var(--curve-depth))] pb-[calc(6vw+var(--curve-depth))] max-[743px]:pt-[calc(8vw+var(--curve-depth))] max-[743px]:pb-[calc(10vw+var(--curve-depth))] arc-cut">
        <div className="max-w-[1440px] mx-auto grid grid-cols-[26vw_1fr] max-[743px]:grid-cols-1 gap-[4vw] max-[743px]:gap-[8vw] items-start">
          {/* Sticky Category Filter Tabs */}
          <div className="md:sticky md:top-[calc(var(--masthead)+2vw)] flex flex-col max-[743px]:flex-row max-[743px]:flex-wrap gap-[1vw] max-[743px]:gap-[3vw]">
            <button
              type="button"
              onClick={() => {
                playClick(420);
                setSelectedSlug("all");
              }}
              aria-pressed={selectedSlug === "all"}
              className={`text-left transition-colors duration-200 pb-[0.7vw] max-[743px]:pb-0 focus-visible:outline-2 focus-visible:outline-[#B6FE00] ${
                selectedSlug === "all"
                  ? "text-[#B6FE00]"
                  : "text-[#2A6820] hover:text-[#B6FE00]"
              }`}
            >
              <span className="flex items-start gap-[0.5vw]">
                <span className="font-heading font-extrabold uppercase text-[4.8vw] max-[743px]:text-[8.5vw] leading-[0.78] tracking-[-0.03em]">
                  ALL WORK
                </span>
                <span className="font-heading font-extrabold text-[1.1vw] max-[743px]:text-[3vw]">
                  ({String(projects.length).padStart(2, "0")})
                </span>
              </span>
              <span
                className="hidden md:block mt-[0.65vw] h-[0.2vw]"
                style={{
                  backgroundImage:
                    "linear-gradient(to right, currentColor 0 0.2vw, transparent 0.2vw)",
                  backgroundSize: "0.42vw 100%",
                  backgroundRepeat: "repeat-x",
                }}
              />
            </button>

            {categories.map((cat) => {
              const count = projects.filter((p) => p.category.slug === cat.slug).length;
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
                  className={`text-left transition-colors duration-200 pb-[0.65vw] max-[743px]:pb-0 focus-visible:outline-2 focus-visible:outline-[#B6FE00] ${
                    isOn
                      ? "text-[#B6FE00]"
                      : "text-[#2A6820] hover:text-[#B6FE00]"
                  }`}
                >
                  <span className="flex items-start gap-[0.5vw]">
                    <span className="font-heading font-extrabold uppercase text-[2.8vw] max-[743px]:text-[6vw] leading-[0.86] tracking-[-0.02em]">
                      {cat.title}
                    </span>
                    <span className="font-heading font-extrabold text-[1vw] max-[743px]:text-[2.8vw]">
                      ({String(count).padStart(2, "0")})
                    </span>
                  </span>
                  <span
                    className="hidden md:block mt-[0.55vw] h-[0.18vw]"
                    style={{
                      backgroundImage:
                        "linear-gradient(to right, currentColor 0 0.18vw, transparent 0.18vw)",
                      backgroundSize: "0.4vw 100%",
                      backgroundRepeat: "repeat-x",
                    }}
                  />
                </button>
              );
            })}
          </div>

          {/* Filtered Cream Index Cards Grid */}
          {filteredProjects.length === 0 ? (
            <div className="bg-[#FDFBE8] text-[#0D470C] rounded-[2.6vw] max-[743px]:rounded-[6vw] p-[3vw] text-center">
              <p className="font-heading font-extrabold uppercase text-[2.4vw] max-[743px]:text-[7vw]">
                No case studies in this category yet
              </p>
              <button
                type="button"
                onClick={() => setSelectedSlug("all")}
                className="mt-4 px-5 py-2 rounded-full bg-[#013900] text-[#B6FE00] font-heading font-bold uppercase"
              >
                Show All Work
              </button>
            </div>
          ) : (
            <ul className="grid grid-cols-3 max-[1100px]:grid-cols-2 max-[743px]:grid-cols-1 gap-[1.15vw] max-[743px]:gap-[5vw] list-none p-0 m-0">
              {filteredProjects.map((project) => (
                <li key={project._id} className="aspect-[313/415]">
                  <Link
                    href={`/work/${project.slug}`}
                    onClick={() => playClick(500)}
                    className="group relative h-full w-full bg-[#FDFBE8] text-[#0D470C] rounded-[2.6vw] max-[743px]:rounded-[6vw] px-[1.7vw] max-[743px]:px-[6.5vw] py-[1.2vw] max-[743px]:py-[5vw] flex flex-col justify-between overflow-hidden shadow-[0.2vw_0.3vw_0_rgba(0,0,0,0.28)] no-underline focus-visible:outline-2 focus-visible:outline-[#B6FE00]"
                  >
                    <div>
                      <p
                        className="font-heading font-bold uppercase text-[1.05vw] max-[1279px]:text-[max(11px,1.05vw)] max-[743px]:text-[3.8vw] tracking-[-0.02em] text-center text-[#9E9778] pb-[0.65vw] max-[743px]:pb-[2.5vw]"
                        style={{
                          backgroundImage:
                            "linear-gradient(to right, #DED7B5 0 0.22vw, transparent 0.22vw)",
                          backgroundSize: "0.42vw 1.5px",
                          backgroundPosition: "left bottom",
                          backgroundRepeat: "repeat-x",
                        }}
                      >
                        {project.category.title}
                      </p>

                      <h3 className="mt-[1vw] max-[743px]:mt-[4vw] font-body font-bold text-[1.65vw] max-[1279px]:text-[max(16px,1.65vw)] max-[743px]:text-[6vw] leading-[1.05] tracking-[-0.02em]">
                        {project.title}
                      </h3>
                      <p className="mt-[0.45vw] font-body font-medium text-[0.95vw] max-[1279px]:text-[max(13px,0.95vw)] max-[743px]:text-[3.6vw] leading-[1.35] text-[#0D470C]/75 max-w-[78%]">
                        {project.description}
                      </p>

                      <span className="mt-[1vw] max-[743px]:mt-[4vw] w-[2vw] h-[2vw] max-[743px]:w-[8vw] max-[743px]:h-[8vw] rounded-full bg-[#B6FE00] text-[#013900] grid place-items-center transition-transform duration-300 group-hover:rotate-45">
                        <ArrowUpRight className="w-[1vw] h-[1vw] max-[743px]:w-[4vw] max-[743px]:h-[4vw] stroke-[2.6]" />
                      </span>
                    </div>

                    <div className="relative z-10 mt-auto pt-[0.8vw]">
                      <span className="font-heading font-extrabold text-[3.4vw] max-[743px]:text-[13vw] leading-[0.85] block">
                        {project.year}
                      </span>
                      <span className="font-heading font-bold uppercase text-[0.95vw] max-[1279px]:text-[max(11px,0.95vw)] max-[743px]:text-[3.5vw] text-[#754402]">
                        {project.role}
                      </span>
                    </div>

                    {/* Tilted Taped Thumbnail at Bottom Right */}
                    <div className="absolute -bottom-[6%] -right-[5%] w-[64%] aspect-square rotate-[-10deg] transition-transform duration-300 group-hover:rotate-[-5deg] group-hover:scale-[1.03]">
                      <div className="w-[58%] mx-auto -mb-[14%] relative z-20 rotate-[4deg]">
                        <TapeStrip variant="kraft" />
                      </div>
                      <div className="relative w-full h-full rounded-[2.6vw] max-[743px]:rounded-[8vw] overflow-hidden shadow-[0.2vw_0.3vw_0_rgba(0,0,0,0.22)]">
                        <PortfolioImage
                          image={project.thumbnail}
                          sizes="(max-width: 743px) 60vw, 22vw"
                          className="object-cover"
                        />
                      </div>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
        </div>
      </div>
    </section>
  );
}
