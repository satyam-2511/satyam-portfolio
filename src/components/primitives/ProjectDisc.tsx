import { useId } from "react";
import { ProjectItem } from "@/types/portfolio";

export interface DiscStickerData {
  outerColor: string;
  pillLabel?: string;
  mainLabel: string;
  bottomLabel: string;
  topLeftArc?: string;
  topRightArc?: string;
  arcTagline?: string;
  ariaLabel?: string;
}

interface ProjectDiscProps {
  project?: ProjectItem;
  sticker?: DiscStickerData;
  className?: string;
  sizeLabel?: string;
}

export function ProjectDisc({
  project,
  sticker,
  className = "",
  sizeLabel,
}: ProjectDiscProps) {
  const uid = useId().replace(/:/g, "");
  const theme = project
    ? {
        ...project.category.theme,
        ...project.paletteOverride,
      }
    : undefined;

  const outerRing = sticker?.outerColor || theme?.bg || "#D47A42";
  const normalizedRing = outerRing.toLowerCase();
  const innerFace =
    normalizedRing === "#b7d77a" || normalizedRing === "#b6fe00"
      ? "#E9EBDD"
      : normalizedRing === "#e9ebdd" || normalizedRing === "#f5f4eb"
        ? "#F5F4EB"
        : normalizedRing === "#173b2a"
          ? "#E9EBDD"
          : normalizedRing === "#c7d6cc"
            ? "#EEF2EE"
            : normalizedRing === "#ded7c5"
              ? "#F5F4EB"
              : normalizedRing === "#58790c"
                ? "#ECEFD9"
                : normalizedRing === "#2c3a6e" || normalizedRing === "#2e3eac"
                  ? "#E3E7F2"
                : normalizedRing === "#5a8ca8" || normalizedRing === "#50cbff"
                  ? "#E6EFF4"
                  : "#F5F0E1";

  const darkInk = "var(--color-dark)";
  const bottomBadgeInk =
    normalizedRing === "#b7d77a" ||
    normalizedRing === "#e9ebdd" ||
    normalizedRing === "#f5f4eb" ||
    normalizedRing === "#c7d6cc" ||
    normalizedRing === "#ded7c5" ||
    normalizedRing === "#b6fe00" ||
    normalizedRing === "#f7d000"
      ? "var(--color-dark)"
      : "#F5F4EB";

  const pillLabel = sticker?.pillLabel || "SATYAM";
  const mainLabel = sticker?.mainLabel || project?.discLabel || "WORK";
  const bottomLabel =
    sticker?.bottomLabel || project?.discSubLabel || "CREATIVE";
  const topLeftArc = sticker?.topLeftArc || "SATYAM STUDIO";
  const topRightArc =
    sticker?.topRightArc ||
    sizeLabel ||
    (project ? `${project.year} • ${project.duration.toUpperCase()}` : "2026");
  const arcTagline =
    sticker?.arcTagline ||
    (project ? `${project.category.title} • Case Study` : "");
  const ariaLabel =
    sticker?.ariaLabel ||
    (project ? `${project.title} — ${project.discSubLabel}` : `${mainLabel} — ${bottomLabel}`);

  const lines = mainLabel.split(" ");
  const isLongBottom = bottomLabel.length > 11;

  return (
    <svg
      viewBox="0 0 320 320"
      className={`w-full h-full select-none drop-shadow-[0.22vw_0.34vw_0_rgba(0,0,0,0.28)] ${className}`}
      role="img"
      aria-label={ariaLabel}
    >
      <defs>
        <path
          id={`arc-top-l-${uid}`}
          d="M 48,145 A 116,116 0 0,1 138,44"
        />
        <path
          id={`arc-top-r-${uid}`}
          d="M 186,44 A 116,116 0 0,1 274,148"
        />
        <path
          id={`arc-bot-${uid}`}
          d="M 56,192 A 109,109 0 0,0 264,192"
        />
      </defs>

      {/* Outer Ring */}
      <circle cx="160" cy="160" r="156" fill={outerRing} />
      {/* Inner Label Core */}
      <circle cx="160" cy="160" r="118" fill={innerFace} />

      {/* Die-cut Hanging Hanger Slot */}
      <path
        d="M126,64 Q160,36 194,64 Q197,70 190,74 Q160,64 130,74 Q123,70 126,64 Z"
        fill={outerRing}
      />

      {/* Top Curved Metadata */}
      <text
        fill={darkInk}
        className="font-heading"
        style={{ fontSize: "11px", fontWeight: 800, letterSpacing: "0.06em" }}
      >
        <textPath href={`#arc-top-l-${uid}`} startOffset="12%">
          {topLeftArc}
        </textPath>
      </text>
      <text
        fill={darkInk}
        className="font-heading"
        style={{ fontSize: "11px", fontWeight: 800, letterSpacing: "0.06em" }}
      >
        <textPath href={`#arc-top-r-${uid}`} startOffset="8%">
          {topRightArc}
        </textPath>
      </text>

      {/* Small Center Pill Emblem */}
      <rect
        x="128"
        y="92"
        width="64"
        height="24"
        rx="12"
        fill="var(--color-dark)"
      />
      <text
        x="160"
        y="108.5"
        textAnchor="middle"
        fill="var(--color-accent)"
        className="font-heading"
        style={{ fontSize: "13px", fontWeight: 800, letterSpacing: "0.08em" }}
      >
        {pillLabel}
      </text>

      {/* Bold Center Label */}
      {lines.length === 1 ? (
        <text
          x="160"
          y="165"
          textAnchor="middle"
          fill={darkInk}
          className="font-heading uppercase"
          style={{
            fontSize:
              lines[0].length > 8 ? "44px" : lines[0].length <= 4 ? "54px" : "50px",
            fontWeight: 800,
            letterSpacing: "-0.02em",
          }}
        >
          {lines[0]}
        </text>
      ) : (
        <>
          <text
            x="160"
            y="153"
            textAnchor="middle"
            fill={darkInk}
            className="font-heading uppercase"
            style={{ fontSize: "43px", fontWeight: 800, letterSpacing: "-0.02em" }}
          >
            {lines[0]}
          </text>
          <text
            x="160"
            y="191"
            textAnchor="middle"
            fill={darkInk}
            className="font-heading uppercase"
            style={{ fontSize: "43px", fontWeight: 800, letterSpacing: "-0.02em" }}
          >
            {lines.slice(1).join(" ")}
          </text>
        </>
      )}

      {/* Graphic Index / Barcode Accent */}
      <g transform="translate(120, 206)">
        <rect width="80" height="22" rx="3" fill="#F5F4EB" opacity="0.9" />
        {[4, 9, 12, 18, 22, 24, 30, 34, 39, 44, 47, 52, 56, 61, 65, 71, 74].map(
          (x, i) => (
            <rect
              key={x}
              x={x}
              y="3"
              width={i % 3 === 0 ? 3 : 1.5}
              height="16"
              fill={darkInk}
            />
          )
        )}
      </g>

      {/* Curved Tagline */}
      <text
        fill={darkInk}
        className="font-body"
        style={{ fontSize: "9.5px", fontWeight: 700, letterSpacing: "0.02em" }}
      >
        <textPath href={`#arc-bot-${uid}`} startOffset="50%" textAnchor="middle">
          {arcTagline}
        </textPath>
      </text>

      {/* Bottom Outer Rim Sub-Label */}
      <text
        x="160"
        y={isLongBottom ? "302" : "304"}
        textAnchor="middle"
        fill={bottomBadgeInk}
        className="font-heading uppercase"
        style={{
          fontSize: isLongBottom ? "14.5px" : "21px",
          fontWeight: 800,
          letterSpacing: isLongBottom ? "0.04em" : "0.03em",
        }}
      >
        {bottomLabel}
      </text>
    </svg>
  );
}
