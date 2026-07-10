export default function HeroArt({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 520 520" className={className} role="img" aria-labelledby="heroArtTitle">
      <title id="heroArtTitle">Illustration of a kulhad of chai beneath a rising sunburst</title>
      <defs>
        <radialGradient id="domeGlow" cx="50%" cy="38%" r="60%">
          <stop offset="0%" stopColor="#E8C468" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#E8C468" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle cx="260" cy="200" r="190" fill="url(#domeGlow)" />

      {/* sunburst / dome rays, evoking a chamber ceiling opening like a session bell */}
      {Array.from({ length: 24 }).map((_, i) => {
        const angle = (i / 24) * Math.PI * 2;
        const rInner = 92;
        const rOuter = i % 2 === 0 ? 186 : 158;
        const x1 = 260 + rInner * Math.cos(angle);
        const y1 = 190 + rInner * Math.sin(angle);
        const x2 = 260 + rOuter * Math.cos(angle);
        const y2 = 190 + rOuter * Math.sin(angle);
        return (
          <line
            key={i}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke="#D4A017"
            strokeWidth="1.4"
            strokeOpacity="0.55"
            strokeLinecap="round"
          />
        );
      })}

      <circle cx="260" cy="190" r="70" fill="none" stroke="#D4A017" strokeWidth="1.5" strokeOpacity="0.7" />

      {/* steam */}
      <path d="M224 300c-14 16 16 24 2 44" fill="none" stroke="#F7F1E3" strokeWidth="5" strokeLinecap="round" />
      <path d="M262 292c-14 18 18 26 2 48" fill="none" stroke="#F7F1E3" strokeWidth="5" strokeLinecap="round" />
      <path d="M300 300c-14 16 16 24 2 44" fill="none" stroke="#F7F1E3" strokeWidth="5" strokeLinecap="round" />

      {/* kulhad cup, wide clay tumbler */}
      <path
        d="M170 356 L350 356 L330 460 C330 480 190 480 190 460 Z"
        fill="#8B4226"
        stroke="#6E3319"
        strokeWidth="3"
      />
      <path d="M170 356 L350 356" stroke="#6E3319" strokeWidth="4" strokeLinecap="round" />
      {/* clay rim highlight */}
      <path d="M178 362 L342 362" stroke="#B08D57" strokeWidth="2" strokeOpacity="0.6" />
      {/* chai fill line */}
      <path d="M182 372 L338 372" stroke="#D4A017" strokeWidth="6" strokeOpacity="0.85" />
      {/* base shading */}
      <path d="M196 452 C 196 468 324 468 324 452" fill="none" stroke="#6E3319" strokeWidth="2" strokeOpacity="0.5" />

      {/* saucer / table line */}
      <ellipse cx="260" cy="470" rx="140" ry="10" fill="#1C1712" opacity="0.08" />
    </svg>
  );
}
