"use client";

interface HandNoteProps {
  text: string;
  inkColor?: string;
  className?: string;
  width?: string;
  tiltDeg?: number;
}

export function HandNote({
  text,
  inkColor = "var(--color-accent)",
  className = "",
  width,
  tiltDeg = -7,
}: HandNoteProps) {
  return (
    <div
      className={`hand-note ${className}`}
      style={
        {
          "--hand-ink": inkColor,
          ...(width ? { "--hand-w": width } : {}),
        } as React.CSSProperties
      }
    >
      <div
        className="hand-note-ink"
        style={{ transform: `rotate(${tiltDeg}deg)` }}
      >
        {/* Horizontal hand-drawn SVG rule */}
        <svg
          className="hand-rule hand-rule--x"
          viewBox="0 0 220 12"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            className="js-hand-stroke"
            d="M 2 7 Q 75 2 218 5"
            pathLength={1}
          />
        </svg>
        {/* Vertical hand-drawn SVG rule */}
        <svg
          className="hand-rule hand-rule--y"
          viewBox="0 0 12 120"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            className="js-hand-stroke"
            d="M 6 2 Q 2 55 7 118"
            pathLength={1}
          />
        </svg>
        <span className="block max-w-[20ch] leading-[1.08]">{text}</span>
      </div>
    </div>
  );
}
