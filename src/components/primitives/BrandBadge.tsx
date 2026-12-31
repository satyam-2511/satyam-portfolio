interface BrandBadgeProps {
  variant?: "dark-on-lime" | "lime-on-dark" | "compact";
  brandName?: string;
  className?: string;
  showTm?: boolean;
}

export function BrandBadge({
  variant = "dark-on-lime",
  brandName = "SATYAM",
  className = "",
  showTm = true,
}: BrandBadgeProps) {
  const isDark = variant === "dark-on-lime" || variant === "compact";
  const badgeBg = isDark ? "var(--color-dark)" : "var(--color-dark)";
  const badgeStroke = isDark ? "var(--color-dark)" : "var(--color-accent)";
  const textFill = "var(--color-bg-main)";
  const accentFill = "var(--color-accent)";

  return (
    <div
      className={`relative inline-flex items-center justify-center select-none ${className}`}
      aria-label={`${brandName} studio emblem`}
    >
      <svg
        viewBox="0 0 210 128"
        className="w-full h-full overflow-visible drop-shadow-[0_3px_0_rgba(0,0,0,0.18)]"
        aria-hidden="true"
      >
        {/* Sticker scalloped outer shape echoing tactile label silhouette */}
        <path
          d="M22,42 C46,12 162,8 188,36 L198,38 L192,64 L200,84 L182,88 C154,118 52,118 24,88 L10,84 L16,64 L8,44 Z"
          fill={badgeBg}
          stroke={badgeStroke}
          strokeWidth={isDark ? "0" : "3"}
        />
        {/* Decorative chartreuse diagonal corner ribbon slash */}
        <path
          d="M112,84 L184,54 L172,72 L120,94 Z"
          fill={accentFill}
          opacity="0.92"
        />
        <text
          x="105"
          y="61"
          textAnchor="middle"
          fill={textFill}
          className="font-heading"
          style={{
            fontWeight: 800,
            fontSize: "41px",
            letterSpacing: "-0.02em",
            fontStyle: "normal",
          }}
        >
          {brandName}
        </text>
        <text
          x="105"
          y="87"
          textAnchor="middle"
          fill={accentFill}
          className="font-heading"
          style={{
            fontWeight: 800,
            fontSize: "20px",
            letterSpacing: "0.08em",
          }}
        >
          UI / UX
        </text>
        {showTm && (
          <text
            x="198"
            y="24"
            fill={isDark ? "var(--color-dark)" : "var(--color-accent)"}
            className="font-heading"
            style={{ fontWeight: 800, fontSize: "13px" }}
          >
            ™
          </text>
        )}
      </svg>
    </div>
  );
}
