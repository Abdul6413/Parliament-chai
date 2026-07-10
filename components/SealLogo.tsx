type SealLogoProps = {
  className?: string;
  tone?: "gold" | "ink" | "cream";
};

/**
 * Original mark for Parliament Chai: a kulhad (clay cup) at the centre of a
 * session seal, steam rising in three strokes like hands raised "in favour".
 * All hand-drawn SVG paths — no external image assets.
 */
export default function SealLogo({ className, tone = "gold" }: SealLogoProps) {
  const ring = tone === "ink" ? "#1C1712" : tone === "cream" ? "#F7F1E3" : "#D4A017";
  const inner = tone === "ink" ? "#1C1712" : tone === "cream" ? "#F7F1E3" : "#D4A017";

  return (
    <svg
      viewBox="0 0 200 200"
      className={className}
      role="img"
      aria-labelledby="sealTitle"
    >
      <title id="sealTitle">Parliament Chai seal</title>
      <circle cx="100" cy="100" r="94" fill="none" stroke={ring} strokeWidth="2" />
      <circle cx="100" cy="100" r="84" fill="none" stroke={ring} strokeWidth="1" />

      <path
        id="sealTextPathTop"
        d="M 24 100 A 76 76 0 0 1 176 100"
        fill="none"
      />
      <path
        id="sealTextPathBottom"
        d="M 176 104 A 76 76 0 0 1 24 104"
        fill="none"
      />
      <text fontSize="12.5" letterSpacing="3.5" fill={inner} fontFamily="var(--font-mono, monospace)">
        <textPath href="#sealTextPathTop" startOffset="50%" textAnchor="middle">
          PARLIAMENT CHAI
        </textPath>
      </text>
      <text fontSize="10.5" letterSpacing="3" fill={inner} fontFamily="var(--font-mono, monospace)">
        <textPath href="#sealTextPathBottom" startOffset="50%" textAnchor="middle">
          PUNE · HOUSE OF CHAI
        </textPath>
      </text>

      {/* steam, three rising strokes */}
      <path d="M78 62c-6 8 8 12 2 22" fill="none" stroke={inner} strokeWidth="2.5" strokeLinecap="round" />
      <path d="M100 56c-6 9 9 13 2 24" fill="none" stroke={inner} strokeWidth="2.5" strokeLinecap="round" />
      <path d="M122 62c-6 8 8 12 2 22" fill="none" stroke={inner} strokeWidth="2.5" strokeLinecap="round" />

      {/* kulhad cup */}
      <path
        d="M70 92 L130 92 L122 138 C122 146 78 146 78 138 Z"
        fill="none"
        stroke={inner}
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path d="M70 92 L130 92" stroke={inner} strokeWidth="3" strokeLinecap="round" />
      {/* handle-less kulhad base ring */}
      <path d="M83 138 C 83 143 117 143 117 138" fill="none" stroke={inner} strokeWidth="2" />
    </svg>
  );
}
