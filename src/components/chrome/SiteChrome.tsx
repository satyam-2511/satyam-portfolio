"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ArrowUpRight, Volume2, VolumeX } from "lucide-react";
import { NavigationData, SiteSettings } from "@/types/portfolio";
import { BrandBadge } from "@/components/primitives/BrandBadge";
import { PortfolioImage } from "@/components/primitives/PortfolioImage";
import { useLenisGsap } from "@/hooks/useLenisGsap";
import { TactileAudioProvider, useTactileAudio } from "@/hooks/useWebAudioTactile";

interface SiteChromeProps {
  settings: SiteSettings;
  navigation: NavigationData;
  children: React.ReactNode;
}

function ChromeInner({ settings, navigation, children }: SiteChromeProps) {
  useLenisGsap();
  const pathname = usePathname();
  const isHome = pathname === "/";

  const { soundEnabled, toggleSound, playClick, playPeel } = useTactileAudio();
  const [menuOpen, setMenuOpen] = useState(false);

  const preloaderRef = useRef<HTMLDivElement>(null);
  const transitionRef = useRef<HTMLDivElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLElement>(null);
  const prevPathRef = useRef<string | null>(null);

  // Initial session preloader driven purely via ref (StrictMode-safe cleanup)
  useEffect(() => {
    const el = preloaderRef.current;
    if (!el || !settings.enablePreloader) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (sessionStorage.getItem("satyam-preloader-seen")) return;

    el.style.display = "flex";

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          sessionStorage.setItem("satyam-preloader-seen", "1");
          el.style.display = "none";
        },
      });
      tl.fromTo(
        ".js-pre-badge",
        { scale: 0.85, rotate: -5, opacity: 0 },
        { scale: 1, rotate: 0, opacity: 1, duration: 0.22, ease: "back.out(1.6)" }
      )
        .to(".js-pre-badge", {
          scale: 1.04,
          duration: 0.12,
          ease: "power2.inOut",
        })
        .to(el, {
          yPercent: -108,
          duration: 0.38,
          ease: "power3.inOut",
        });
    }, preloaderRef);

    return () => {
      ctx.revert();
      el.style.display = "none";
    };
  }, [settings.enablePreloader]);

  // Rainbow curve wipe transition on route navigation driven purely via ref
  useEffect(() => {
    if (prevPathRef.current === null) {
      prevPathRef.current = pathname;
      return;
    }
    if (prevPathRef.current === pathname) return;
    prevPathRef.current = pathname;

    if (cursorRef.current) {
      cursorRef.current.dataset.pointer = "idle";
      cursorRef.current.dataset.pressed = "false";
    }

    const el = transitionRef.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    el.style.display = "block";
    const ctx = gsap.context(() => {
      const bands = gsap.utils.toArray<HTMLElement>(".js-transition-band");
      gsap.fromTo(
        bands,
        { yPercent: 0 },
        {
          yPercent: -115,
          duration: 0.56,
          stagger: 0.055,
          ease: "power3.inOut",
          onComplete: () => {
            el.style.display = "none";
          },
        }
      );
    }, transitionRef);

    return () => ctx.revert();
  }, [pathname]);

  // Close drawer on Escape or outside click
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    const onPointerDown = (e: PointerEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onPointerDown);
    };
  }, [menuOpen]);

  // Smooth rAF custom desktop pointer anchored to tip coordinates (4px, 3px)
  useEffect(() => {
    if (!settings.enableCustomCursor) return;
    if (
      typeof window === "undefined" ||
      !window.matchMedia("(hover: hover) and (pointer: fine)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const el = cursorRef.current;
    if (!el) return;

    document.documentElement.classList.add("has-custom-cursor");

    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;
    let lastTime = performance.now();
    let rafId = 0;
    let visible = false;

    const resolvePointerMode = (rawTarget: EventTarget | null) => {
      const node = rawTarget instanceof Element ? rawTarget : null;
      if (!node) return "idle";
      if (node.closest("input, textarea, select, [contenteditable='true']")) {
        return "text";
      }
      if (node.closest("a, button, label, summary, [role='button'], [data-cursor]")) {
        return "active";
      }
      return "idle";
    };

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const factor = 1 - Math.exp(-52 * dt);
      const dx = targetX - currentX;
      const dy = targetY - currentY;

      if (Math.abs(dx) < 0.06 && Math.abs(dy) < 0.06) {
        currentX = targetX;
        currentY = targetY;
        el.style.transform = `translate3d(${currentX.toFixed(2)}px, ${currentY.toFixed(2)}px, 0)`;
        rafId = 0;
        return;
      }

      currentX += dx * factor;
      currentY += dy * factor;
      el.style.transform = `translate3d(${currentX.toFixed(2)}px, ${currentY.toFixed(2)}px, 0)`;
      rafId = requestAnimationFrame(tick);
    };

    const scheduleTick = () => {
      if (!rafId) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(tick);
      }
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType && e.pointerType !== "mouse") return;
      targetX = e.clientX;
      targetY = e.clientY;

      if (!visible) {
        visible = true;
        currentX = targetX;
        currentY = targetY;
        el.style.transform = `translate3d(${currentX.toFixed(2)}px, ${currentY.toFixed(2)}px, 0)`;
        el.dataset.visible = "true";
      } else {
        scheduleTick();
      }

      const mode = resolvePointerMode(e.target);
      if (el.dataset.pointer !== mode) {
        el.dataset.pointer = mode;
      }
    };

    const onDown = (e: PointerEvent) => {
      if (e.pointerType && e.pointerType !== "mouse") return;
      el.dataset.pressed = "true";
    };

    const onUp = () => {
      el.dataset.pressed = "false";
    };

    const onScroll = () => {
      if (!visible) return;
      const under = document.elementFromPoint(targetX, targetY);
      const mode = resolvePointerMode(under);
      if (el.dataset.pointer !== mode) {
        el.dataset.pointer = mode;
      }
    };

    const onLeave = () => {
      visible = false;
      el.dataset.visible = "false";
      el.dataset.pressed = "false";
    };

    const onDocLeave = (e: MouseEvent) => {
      if (!e.relatedTarget) {
        onLeave();
      }
    };

    const onVisibility = () => {
      if (document.visibilityState !== "visible") {
        onLeave();
      }
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    window.addEventListener("blur", onLeave);
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("mouseleave", onDocLeave);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      document.documentElement.classList.remove("has-custom-cursor");
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("blur", onLeave);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("mouseleave", onDocLeave);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [settings.enableCustomCursor]);

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>

      {/* Preloader Curtain */}
      <div
        ref={preloaderRef}
        style={{ display: "none" }}
        className="fixed inset-0 z-[500] h-[calc(100svh+var(--curve-depth))] bg-[var(--color-bg-main)] arc-cut paper-grain items-center justify-center pointer-events-none"
        aria-hidden="true"
      >
        <div className="js-pre-badge w-[15vw] max-[743px]:w-[44vw] aspect-[191/118] relative z-10 pb-[var(--curve-depth)]">
          <BrandBadge variant="dark-on-lime" brandName={settings.brandName} showTm />
        </div>
      </div>

      {/* Multi-band Curved Route Transition */}
      <div
        ref={transitionRef}
        style={{ display: "none" }}
        className="fixed inset-0 z-[450] pointer-events-none overflow-hidden"
        aria-hidden="true"
      >
        {["#D47A42", "#5A8CA8", "#2C3A6E", "#E9EBDD", "#B7D77A"].map((color, idx) => (
          <div
            key={color}
            className="js-transition-band fixed inset-x-0 top-0 h-[calc(100svh+var(--curve-depth))] arc-cut"
            style={{ backgroundColor: color, zIndex: 10 - idx }}
          />
        ))}
      </div>

      {/* Top Masthead (absolute at top of page like Sweet Tape .top-band so logo never overlaps scrolled text) */}
      <header className="pointer-events-none absolute top-0 left-0 right-0 z-[110] font-heading">
        <div
          className="absolute top-[var(--top-inset)] left-[1.1vw] max-[743px]:left-[3vw] pl-[0.85vw] max-[743px]:pl-[2.5vw] text-[1.28vw] max-[1279px]:text-[max(11px,1.28vw)] max-[743px]:text-[2.8vw] font-bold uppercase leading-[0.95] tracking-[-0.03em] text-[var(--color-dark)] bg-[var(--color-bg-main)]/90 border border-[var(--color-border)] backdrop-blur-[2px] rounded-[0.35vw] pr-[0.6vw] py-[0.25vw]"
        >
          <span
            aria-hidden="true"
            className="absolute left-[0.25vw] top-[0.2vw] bottom-[0.2vw] w-[0.2vw] max-[743px]:w-[0.65vw]"
            style={{
              backgroundImage: "radial-gradient(circle, currentColor 42%, transparent 45%)",
              backgroundRepeat: "repeat-y",
              backgroundSize: "100% 0.36vw",
            }}
          />
          {settings.cornerTagline.split("\n").map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </div>

        {!isHome && (
          <Link
            href="/"
            onClick={() => playClick(460)}
            className="pointer-events-auto absolute top-[var(--top-inset)] left-1/2 -translate-x-1/2 w-[var(--top-mark-w)] h-[var(--top-mark-h)] transition-transform duration-300 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-dark)]"
            aria-label={`${settings.brandName} — Return to homepage`}
          >
            <BrandBadge variant="dark-on-lime" brandName={settings.brandName} />
          </Link>
        )}
      </header>

      {/* Top-Right Pull-Me Hanging Drawer Navigation */}
      <nav
        ref={menuRef}
        className="site-menu"
        data-open={menuOpen ? "true" : "false"}
        aria-label="Main navigation"
      >
        <div
          id="site-menu-panel"
          className="menu-panel"
          aria-hidden={!menuOpen}
        >
          <div className="px-[var(--menu-pad-r)] pt-[1.4vw] pb-[0.6vw] pl-[var(--menu-pad-l)] max-[743px]:w-[74vw] max-[743px]:p-[5vw_4.5vw_3vw_3.5vw]">
            <ul className="list-none p-0 m-0">
              {navigation.menuItems.map((item) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname?.startsWith(item.href.replace("/#", "/")) &&
                      !item.href.includes("#");

                return (
                  <li key={item.href}>
                    <span className="menu-rule" aria-hidden="true" />
                    <Link
                      href={item.href}
                      onClick={(e) => {
                        playClick(510);
                        setMenuOpen(false);
                        if (pathname === "/" && item.href.startsWith("/#")) {
                          const target = document.getElementById(item.href.slice(2));
                          if (target) {
                            e.preventDefault();
                            const lenis = (
                              window as unknown as {
                                __portfolioLenis?: {
                                  scrollTo: (
                                    el: HTMLElement,
                                    opts?: { duration?: number }
                                  ) => void;
                                };
                              }
                            ).__portfolioLenis;
                            if (lenis) {
                              lenis.scrollTo(target, { duration: 1.1 });
                            } else {
                              target.scrollIntoView({ behavior: "smooth" });
                            }
                            window.history.replaceState(null, "", item.href);
                          }
                        }
                      }}
                      tabIndex={menuOpen ? 0 : -1}
                      className="menu-link group focus-visible:outline-2 focus-visible:outline-[var(--color-dark)]"
                    >
                      {item.hoverThumb && (
                        <span className="menu-thumb relative" aria-hidden="true">
                          <PortfolioImage
                            image={{ ...item.hoverThumb, alt: "" }}
                            sizes="120px"
                            className="object-cover"
                          />
                        </span>
                      )}
                      <span
                        className={`font-heading font-extrabold uppercase tracking-[-0.03em] leading-none text-[4.1vw] max-[743px]:text-[9vw] transition-transform duration-300 group-hover:translate-x-[0.2vw] ${
                          isActive ? "underline decoration-[var(--color-accent)] decoration-[4px] underline-offset-4" : ""
                        }`}
                      >
                        {item.label}
                      </span>
                      <span className="menu-arrow" aria-hidden="true">
                        <ArrowUpRight className="w-[0.95vw] h-[0.95vw] max-[743px]:w-[3.2vw] max-[743px]:h-[3.2vw] stroke-[2.8] text-[var(--color-dark)]" />
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
            <span className="menu-rule" aria-hidden="true" />
            <div className="pt-[0.8vw] pb-[0.5vw] flex items-center justify-between text-[0.9vw] max-[743px]:text-[2.8vw] font-body font-semibold text-[var(--color-text-muted)]">
              <span>{settings.availabilityText}</span>
            </div>
          </div>
        </div>

        <button
          type="button"
          aria-expanded={menuOpen}
          aria-controls="site-menu-panel"
          onClick={() => {
            playPeel();
            setMenuOpen((v) => !v);
          }}
          className="menu-tab w-[9.3vw] ml-auto block relative focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-dark)]"
        >
          <span className="menu-tab-sheet font-heading font-bold uppercase tracking-[-0.03em] text-[1.39vw] max-[1279px]:text-[max(12px,1.39vw)] max-[743px]:text-[4.6vw] leading-[0.85] text-[var(--color-dark)]">
            {menuOpen ? navigation.pullTabCloseLabel : navigation.pullTabOpenLabel}
          </span>
        </button>
      </nav>

      {/* Bottom-Right Tactile Sound Feedback Pill */}
      <button
        type="button"
        aria-pressed={soundEnabled}
        aria-label={soundEnabled ? "Mute tactile audio feedback" : "Enable tactile audio feedback"}
        onClick={toggleSound}
        className={`fixed bottom-[1.4vw] right-[1.4vw] max-[743px]:bottom-[4vw] max-[743px]:right-[4vw] z-[115] w-[5.95vw] h-[2.72vw] min-w-[68px] min-h-[32px] max-[743px]:w-[21vw] max-[743px]:h-[9.6vw] rounded-full border-[1.5px] border-[var(--color-dark)] transition-colors duration-300 shadow-[0_4px_12px_rgba(23,59,42,0.14)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-dark)] ${
          soundEnabled
            ? "bg-[var(--color-accent)] text-[var(--color-dark)]"
            : "bg-[var(--color-bg-main)] text-[var(--color-text-muted)]"
        }`}
      >
        <span
          className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-[36%] aspect-square rounded-full border border-[var(--color-dark)]/25 transition-all duration-300"
          style={{
            left: soundEnabled ? "76%" : "24%",
            background: "radial-gradient(circle at 35% 35%, #f5e2a8, #c89d54)",
          }}
          aria-hidden="true"
        />
        <span
          className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 transition-all duration-300"
          style={{ left: soundEnabled ? "24%" : "76%" }}
          aria-hidden="true"
        >
          {soundEnabled ? (
            <Volume2 className="w-[1.15vw] h-[1.15vw] min-w-[14px] min-h-[14px]" />
          ) : (
            <VolumeX className="w-[1.15vw] h-[1.15vw] min-w-[14px] min-h-[14px]" />
          )}
        </span>
      </button>

      {/* Desktop Tactile Custom Cursor Arrow */}
      {settings.enableCustomCursor && (
        <div
          ref={cursorRef}
          className="custom-cursor fixed top-0 left-0 z-[9999] pointer-events-none max-[743px]:hidden"
          aria-hidden="true"
        >
          <div className="custom-cursor-inner">
            <svg
              width="34"
              height="38"
              viewBox="0 0 34 38"
              className="custom-cursor-svg"
            >
              <path
                d="M4 3 L29 19 L17 22 L12 34 Z"
                className="custom-cursor-path"
                stroke="#173B2A"
                strokeWidth="2.4"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>
      )}

      {children}
    </>
  );
}

export function SiteChrome(props: SiteChromeProps) {
  return (
    <TactileAudioProvider>
      <ChromeInner {...props} />
    </TactileAudioProvider>
  );
}
