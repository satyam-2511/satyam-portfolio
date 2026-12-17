import { ReactNode } from "react";

interface TagChipProps {
  children: ReactNode;
  bg?: string;
  ink?: string;
  tiltDeg?: number;
  className?: string;
}

export function TagChip({
  children,
  bg,
  ink,
  tiltDeg = 0,
  className = "",
}: TagChipProps) {
  return (
    <span
      className={`tag-chip ${className}`}
      style={
        {
          ...(bg ? { "--tag-bg": bg } : {}),
          ...(ink ? { "--tag-ink": ink } : {}),
          transform: tiltDeg ? `rotate(${tiltDeg}deg)` : undefined,
        } as React.CSSProperties
      }
    >
      {children}
    </span>
  );
}
