"use client";

import { CSSProperties, ReactNode } from "react";

interface WarpedTextProps {
  lines: string[];
  className?: string;
  as?: "h1" | "h2" | "h3" | "p";
  arcDrop?: string;
  arcTilt?: string;
  lineGap?: string;
  animateChars?: boolean;
  style?: CSSProperties;
}

export function WarpedText({
  lines,
  className = "",
  as: Tag = "h1",
  arcDrop = "1.1vw",
  arcTilt = "6deg",
  lineGap = "0.02em",
  animateChars = false,
  style,
}: WarpedTextProps) {
  return (
    <Tag
      className={`font-heading font-extrabold uppercase tracking-tight select-none ${className}`}
      style={
        {
          "--arc-drop": arcDrop,
          "--arc-tilt": arcTilt,
          ...style,
        } as CSSProperties
      }
      aria-label={lines.join(" ")}
    >
      {lines.map((line, lineIdx) => {
        const chars = Array.from(line);
        const letterCount = Math.max(2, chars.length);
        return (
          <span
            key={`${lineIdx}-${line}`}
            aria-hidden="true"
            className="warped-line"
            style={{
              marginTop: lineIdx > 0 ? lineGap : undefined,
            }}
          >
            {chars.map((char, charIdx) => {
              if (char === " ") {
                return (
                  <span
                    key={charIdx}
                    className="inline-block w-[0.22em]"
                    aria-hidden="true"
                  />
                );
              }
              return (
                <span
                  key={charIdx}
                  className="warped-clip"
                  style={
                    {
                      "--i": charIdx,
                      "--letters": letterCount,
                    } as CSSProperties
                  }
                >
                  <span
                    className={`warped-char ${animateChars ? "js-reveal-char" : ""}`}
                  >
                    {char}
                  </span>
                </span>
              );
            })}
          </span>
        );
      })}
    </Tag>
  );
}

interface ClipRevealTextProps {
  children: ReactNode;
  className?: string;
}

export function ClipRevealText({ children, className = "" }: ClipRevealTextProps) {
  return (
    <span className={`inline-block overflow-hidden align-top ${className}`}>
      <span className="js-reveal-line block">{children}</span>
    </span>
  );
}
