"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import Matter from "matter-js";
import { Globe, Mail } from "lucide-react";
import { NavigationData, ProjectItem, SiteSettings, SocialLink } from "@/types/portfolio";
import { WarpedText } from "@/components/primitives/WarpedText";
import { BrandBadge } from "@/components/primitives/BrandBadge";
import { ProjectDisc } from "@/components/primitives/ProjectDisc";
import { useTactileAudio } from "@/hooks/useWebAudioTactile";

interface SiteFooterProps {
  settings: SiteSettings;
  navigation: NavigationData;
  projects: ProjectItem[];
}

interface DiscItem {
  id: string;
  kind: "project" | "social";
  project?: ProjectItem;
  social?: SocialLink;
  diameterVw: number;
  initialXFrac: number;
  initialYFrac: number;
}

function renderSocialIcon(platform: SocialLink["platform"]) {
  switch (platform) {
    case "linkedin":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-[42%] h-[42%]" aria-hidden="true">
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
        </svg>
      );
    case "github":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-[44%] h-[44%]" aria-hidden="true">
          <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5c.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34c-.46-1.16-1.11-1.47-1.11-1.47c-.91-.62.07-.6.07-.6c1 .07 1.53 1.03 1.53 1.03c.87 1.52 2.34 1.07 2.91.83c.09-.65.35-1.09.63-1.34c-2.22-.25-4.55-1.11-4.55-4.92c0-1.11.38-2 1.03-2.71c-.1-.25-.45-1.29.1-2.64c0 0 .84-.27 2.75 1.02c.79-.22 1.65-.33 2.5-.33c.85 0 1.71.11 2.5.33c1.91-1.29 2.75-1.02 2.75-1.02c.55 1.35.2 2.39.1 2.64c.65.71 1.03 1.6 1.03 2.71c0 3.82-2.34 4.66-4.57 4.91c.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2Z" />
        </svg>
      );
    case "dribbble":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" className="w-[42%] h-[42%]" aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" />
          <path d="M8.56 2.75c4.37 6.03 6.02 9.42 8.03 17.72m2.54-15.38c-3.72 4.35-8.94 5.66-16.88 5.85m19.5 1.9c-3.5-.93-6.63-.82-8.94 0-2.58.92-5.01 2.86-7.44 6.32" />
        </svg>
      );
    case "email":
      return <Mail className="w-[42%] h-[42%] stroke-[2.2]" />;
    default:
      return <Globe className="w-[42%] h-[42%] stroke-[2.2]" />;
  }
}

export function SiteFooter({ settings, navigation, projects }: SiteFooterProps) {
  const { playClick } = useTactileAudio();
  const arenaRef = useRef<HTMLDivElement>(null);
  const discRefs = useRef<Record<string, HTMLElement | null>>({});
  const dragMovedRef = useRef(false);
  const [physicsActive, setPhysicsActive] = useState(false);

  const discItems: DiscItem[] = useMemo(
    () => [
      ...projects.slice(0, 4).map((project, idx) => ({
        id: `proj-${project._id}`,
        kind: "project" as const,
        project,
        diameterVw: 16.5,
        initialXFrac: [0.1, 0.25, 0.72, 0.89][idx % 4],
        initialYFrac: [0.38, 0.72, 0.74, 0.44][idx % 4],
      })),
      ...navigation.socialLinks.slice(0, 3).map((social, idx) => ({
        id: `soc-${social.platform}`,
        kind: "social" as const,
        social,
        diameterVw: 11.5,
        initialXFrac: [0.39, 0.81, 0.92][idx % 3],
        initialYFrac: [0.78, 0.36, 0.78][idx % 3],
      })),
    ],
    [navigation.socialLinks, projects]
  );

  // Matter.js interactive bouncing discs inside the footer bottom arena
  useEffect(() => {
    const arena = arenaRef.current;
    if (!arena) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      return;
    }

    let observer: IntersectionObserver | null = null;
    let engine: Matter.Engine | null = null;
    let rafId = 0;
    let started = false;

    const startPhysics = () => {
      if (started || !arena) return;
      started = true;
      setPhysicsActive(true);

      const width = arena.clientWidth;
      const height = arena.clientHeight;
      if (width < 100 || height < 100) return;

      const isMobile = width < 744;
      const scaleMult = isMobile ? 1.55 : 1;

      engine = Matter.Engine.create({
        gravity: { x: 0, y: 0.95, scale: 0.001 },
      });

      const wallOpts = { isStatic: true, restitution: 0.62, friction: 0.12 };
      const wallThick = 80;
      const walls = [
        Matter.Bodies.rectangle(width / 2, height + wallThick / 2 - 4, width + 160, wallThick, wallOpts),
        Matter.Bodies.rectangle(-wallThick / 2, height / 2, wallThick, height * 2, wallOpts),
        Matter.Bodies.rectangle(width + wallThick / 2, height / 2, wallThick, height * 2, wallOpts),
        Matter.Bodies.rectangle(width / 2, -wallThick / 2, width + 160, wallThick, wallOpts),
      ];
      Matter.Composite.add(engine.world, walls);

      const bodyMap = new Map<string, { body: Matter.Body; radiusPx: number }>();

      discItems.forEach((item, idx) => {
        const radiusPx = Math.max(
          28,
          Math.min(width * 0.2, ((item.diameterVw * scaleMult) / 100) * width * 0.5)
        );
        const startX = Math.min(
          width - radiusPx - 12,
          Math.max(radiusPx + 12, item.initialXFrac * width)
        );
        const startY = Math.min(
          height - radiusPx - 16,
          Math.max(radiusPx + 12, item.initialYFrac * height * 0.65)
        );
        const body = Matter.Bodies.circle(startX, startY, radiusPx, {
          restitution: 0.64,
          friction: 0.08,
          frictionAir: 0.015,
          density: 0.002,
          angle: (idx - 2) * 0.28,
        });
        Matter.Body.setVelocity(body, {
          x: (idx % 2 === 0 ? 1 : -1) * (1.5 + idx * 0.35),
          y: 2 + (idx % 3) * 0.6,
        });
        bodyMap.set(item.id, { body, radiusPx });
        Matter.Composite.add(engine!.world, body);
      });

      const mouse = Matter.Mouse.create(arena);
      // Allow wheel scrolling to pass through the footer smoothly
      const mouseWithWheel = mouse as unknown as {
        mousewheel: EventListener;
        element: HTMLElement;
      };
      if (mouseWithWheel.mousewheel) {
        arena.removeEventListener("wheel", mouseWithWheel.mousewheel);
      }

      const mouseConstraint = Matter.MouseConstraint.create(engine, {
        mouse,
        constraint: {
          stiffness: 0.16,
          render: { visible: false },
        },
      });
      Matter.Composite.add(engine.world, mouseConstraint);

      let prevTime = performance.now();
      const step = (now: number) => {
        const dt = Math.min(16.667, now - prevTime || 16.667);
        prevTime = now;
        Matter.Engine.update(engine!, dt);

        bodyMap.forEach(({ body, radiusPx }, id) => {
          const node = discRefs.current[id];
          if (!node) return;
          const x = body.position.x - radiusPx;
          const y = body.position.y - radiusPx;
          node.style.width = `${radiusPx * 2}px`;
          node.style.height = `${radiusPx * 2}px`;
          node.style.left = "0px";
          node.style.top = "0px";
          node.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotate(${body.angle.toFixed(3)}rad)`;
        });

        rafId = requestAnimationFrame(step);
      };
      rafId = requestAnimationFrame(step);
    };

    observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          startPhysics();
          observer?.disconnect();
        }
      },
      { threshold: 0.18 }
    );
    observer.observe(arena);

    return () => {
      observer?.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
      if (engine) Matter.Engine.clear(engine);
    };
  }, [discItems]);

  return (
    <footer className="relative z-[100] w-full -mt-[var(--curve-depth)] pt-[var(--curve-depth)] bg-[#034102] text-[#B6FE00] font-heading section-bite paper-grain overflow-x-clip">
      {/* Top Footer Links Bar */}
      <nav aria-label="Footer navigation" className="relative z-10">
        <ul className="list-none m-0 px-[1.4vw] pt-[3.2vw] flex justify-between items-start max-[743px]:grid max-[743px]:grid-cols-2 max-[743px]:gap-y-[4vw] max-[743px]:px-[5vw] max-[743px]:pt-[8vw]">
          {navigation.footerLinks.map((link, idx) => {
            const chars = Array.from(link.label);
            const rightSide = idx >= 2;
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => playClick(440)}
                  className={`footer-link group flex flex-col items-center gap-[0.6vw] text-[2.8vw] max-[743px]:text-[6.2vw] font-extrabold uppercase tracking-[-0.05vw] leading-none text-[#B6FE00] no-underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B6FE00] max-[743px]:w-fit ${
                    rightSide
                      ? "max-[743px]:flex-row max-[743px]:ml-auto"
                      : "max-[743px]:flex-row-reverse"
                  } max-[743px]:gap-[2vw]`}
                >
                  <span className="flex items-end overflow-hidden transition-transform duration-300 group-hover:-translate-y-[0.35vw]">
                    {chars.map((c, cIdx) => (
                      <span
                        key={cIdx}
                        className="footer-link-char inline-block"
                        style={{ "--i": cIdx } as React.CSSProperties}
                      >
                        {c === " " ? "\u00A0" : c}
                      </span>
                    ))}
                  </span>
                  <span
                    className="w-[0.62vw] h-[0.62vw] max-[743px]:w-[1.5vw] max-[743px]:h-[1.5vw] rounded-full bg-current"
                    aria-hidden="true"
                  />
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Bottom Typographic Hero + Interactive Physics Discs Arena */}
      <div
        ref={arenaRef}
        className="relative z-10 h-[47vw] max-[743px]:h-[126vw] mt-[2vw] select-none overflow-hidden"
      >
        {/* Centered Emblem Straddling Headline */}
        <div
          className="pointer-events-none absolute top-[0.5vw] max-[743px]:top-[4vw] left-1/2 -translate-x-1/2 w-[13.2vw] max-[743px]:w-[25vw] z-[4]"
          aria-hidden="true"
        >
          <BrandBadge variant="lime-on-dark" brandName={settings.brandName} />
        </div>

        <div className="pt-[3.5vw] max-[743px]:pt-[12vw] relative z-[2] pointer-events-none">
          <WarpedText
            as="h2"
            lines={navigation.footerHeadlineLines}
            arcDrop="0.85vw"
            arcTilt="6deg"
            lineGap="0.04em"
            className="text-[13.5vw] max-[743px]:text-[19.5vw] leading-[0.78] text-[#B6FE00] text-center"
          />
        </div>

        {/* Draggable Project Medallions + Clickable Social Discs */}
        <div
          className="absolute inset-0 z-[5] pointer-events-none"
          onPointerDown={() => {
            dragMovedRef.current = false;
          }}
          onPointerMove={(e) => {
            if (e.buttons > 0) dragMovedRef.current = true;
          }}
        >
          {discItems.map((item) => {
            const fallbackStyle: React.CSSProperties = physicsActive
              ? { touchAction: "none" }
              : {
                  width: `${item.diameterVw}vw`,
                  height: `${item.diameterVw}vw`,
                  left: `calc(${item.initialXFrac * 100}% - ${item.diameterVw / 2}vw)`,
                  top: `calc(${item.initialYFrac * 100}% - ${item.diameterVw / 2}vw)`,
                  touchAction: "none",
                };

            if (item.kind === "project" && item.project) {
              return (
                <div
                  key={item.id}
                  ref={(el) => {
                    discRefs.current[item.id] = el;
                  }}
                  style={fallbackStyle}
                  className="pointer-events-auto cursor-grab active:cursor-grabbing absolute rounded-full will-change-transform"
                  aria-hidden="true"
                >
                  <ProjectDisc project={item.project} />
                </div>
              );
            }

            if (item.kind === "social" && item.social) {
              return (
                <a
                  key={item.id}
                  ref={(el) => {
                    discRefs.current[item.id] = el;
                  }}
                  href={item.social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${item.social.label} (opens in new tab)`}
                  onClick={(e) => {
                    if (dragMovedRef.current) {
                      e.preventDefault();
                      return;
                    }
                    playClick(540);
                  }}
                  style={fallbackStyle}
                  className="pointer-events-auto cursor-pointer absolute rounded-full bg-[#B6FE00] text-[#013900] grid place-items-center shadow-[0.2vw_0.3vw_0_rgba(0,0,0,0.3)] will-change-transform hover:brightness-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B6FE00] paper-grain overflow-hidden"
                >
                  <span className="relative z-10 w-full h-full grid place-items-center">
                    {renderSocialIcon(item.social.platform)}
                  </span>
                </a>
              );
            }

            return null;
          })}
        </div>

        {/* Legal Pill */}
        <p className="font-body font-medium text-[0.9vw] max-[1279px]:text-[max(11px,0.9vw)] max-[743px]:text-[2.7vw] leading-none text-[#B6FE00] bg-[#003500] px-[0.75vw] py-[0.42vw] max-[743px]:px-[2.4vw] max-[743px]:py-[1.3vw] rounded-[0.55vw] max-[743px]:rounded-[1.4vw] whitespace-nowrap absolute bottom-[1.6vw] max-[743px]:bottom-[4vw] left-1/2 -translate-x-1/2 z-[20]">
          {settings.copyrightText}
        </p>
      </div>
    </footer>
  );
}
