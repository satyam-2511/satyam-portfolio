"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

interface ExploreStampProps {
  href: string;
  label?: string;
  className?: string;
  onClick?: () => void;
  faceColor?: string;
  inkColor?: string;
  discColor?: string;
}

export function ExploreStamp({
  href,
  label = "EXPLORE",
  className = "",
  onClick,
  faceColor = "#ffffff",
  inkColor = "#013900",
  discColor = "#b6fe00",
}: ExploreStampProps) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className={`explore-stamp group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#013900] ${className}`}
      style={
        {
          "--explore-face": faceColor,
          "--explore-ink": inkColor,
          "--explore-disc": discColor,
        } as React.CSSProperties
      }
      aria-label={`${label} case study`}
    >
      <span className="relative z-10 flex flex-col items-center justify-center gap-[0.35vw]">
        <span className="font-heading font-extrabold uppercase tracking-[-0.03em] leading-[0.75] text-[2.43vw] max-[743px]:text-[5.2vw]">
          {label}
        </span>
        <span className="explore-stamp-arrow" aria-hidden="true">
          <ArrowUpRight className="w-[1.05vw] h-[1.05vw] max-[743px]:w-[3vw] max-[743px]:h-[3vw] stroke-[2.8]" />
        </span>
      </span>
    </Link>
  );
}
