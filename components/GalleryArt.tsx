type Variant = "counter" | "kulhad-stack" | "adda" | "spices";

export default function GalleryArt({
  variant,
  className,
}: {
  variant: Variant;
  className?: string;
}) {
  if (variant === "counter") {
    return (
      <svg viewBox="0 0 400 300" className={className} role="img" aria-label="Illustration of the chai counter">
        <rect width="400" height="300" fill="#EDE3CC" />
        <rect x="0" y="190" width="400" height="20" fill="#8B4226" />
        <rect x="0" y="210" width="400" height="90" fill="#6E3319" />
        {/* kettle */}
        <path d="M110 150 h60 v40 h-60 z" fill="#B08D57" />
        <path d="M170 165 l25 -8 v8 l-25 8 z" fill="#B08D57" />
        <path d="M120 150 v-18 h40 v18" fill="none" stroke="#B08D57" strokeWidth="4" />
        <path d="M100 120c-8 10 10 14 2 26" fill="none" stroke="#1C1712" strokeWidth="3" strokeOpacity="0.3" strokeLinecap="round" />
        {/* row of kulhads */}
        {[0, 1, 2, 3].map((i) => (
          <path
            key={i}
            d={`M${210 + i * 42} 160 h26 l-4 30 c0 6 -18 6 -18 0 z`}
            fill="#8B4226"
            stroke="#6E3319"
            strokeWidth="2"
          />
        ))}
      </svg>
    );
  }

  if (variant === "kulhad-stack") {
    return (
      <svg viewBox="0 0 400 300" className={className} role="img" aria-label="Illustration of stacked kulhad cups">
        <rect width="400" height="300" fill="#F7F1E3" />
        {[0, 1, 2].map((row) =>
          [0, 1, 2, 3, 4].map((col) => (
            <ellipse
              key={`${row}-${col}`}
              cx={90 + col * 55 - (row % 2 ? 27 : 0)}
              cy={90 + row * 60}
              rx="24"
              ry="10"
              fill={row === 1 ? "#D4A017" : "#8B4226"}
              opacity={row === 1 ? 0.9 : 1}
            />
          ))
        )}
      </svg>
    );
  }

  if (variant === "adda") {
    return (
      <svg viewBox="0 0 400 300" className={className} role="img" aria-label="Illustration of an evening chai gathering">
        <rect width="400" height="300" fill="#1C1712" />
        <circle cx="330" cy="55" r="30" fill="#D4A017" opacity="0.85" />
        {/* bench */}
        <rect x="40" y="210" width="320" height="10" fill="#B08D57" />
        {/* simple seated figures as rounded silhouettes */}
        {[70, 150, 230, 300].map((x, i) => (
          <g key={i}>
            <circle cx={x} cy={165} r="14" fill="#F7F1E3" opacity="0.85" />
            <path d={`M${x - 16} 210 q16 -40 32 0 z`} fill="#F7F1E3" opacity="0.85" />
          </g>
        ))}
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 400 300" className={className} role="img" aria-label="Illustration of the spice cabinet">
      <rect width="400" height="300" fill="#F7F1E3" />
      {[
        { x: 60, c: "#D4A017" },
        { x: 140, c: "#8B4226" },
        { x: 220, c: "#4A5D3A" },
        { x: 300, c: "#B08D57" },
      ].map((jar, i) => (
        <g key={i}>
          <rect x={jar.x} y="110" width="60" height="90" rx="6" fill="#F7F1E3" stroke={jar.c} strokeWidth="3" />
          <rect x={jar.x + 10} y="125" width="40" height="60" fill={jar.c} opacity="0.75" />
          <rect x={jar.x + 6} y="98" width="48" height="14" rx="3" fill={jar.c} />
        </g>
      ))}
    </svg>
  );
}
