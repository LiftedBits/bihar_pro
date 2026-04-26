type OrnamentKind = "diamond" | "lotus" | "fish" | "sun" | "kolam";

interface OrnamentProps {
  kind?: OrnamentKind;
  size?: number;
  className?: string;
  strokeWidth?: number;
}

export function Ornament({
  kind = "diamond",
  size = 14,
  className = "text-haldi",
  strokeWidth = 1.1,
}: OrnamentProps) {
  if (kind === "diamond") {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 10 10"
        className={className}
        aria-hidden
      >
        <path
          d="M5 0.8 L9.2 5 L5 9.2 L0.8 5 Z"
          fill="none"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          strokeLinejoin="round"
        />
        <circle cx="5" cy="5" r="1" fill="currentColor" />
      </svg>
    );
  }
  if (kind === "lotus") {
    return (
      <svg
        width={size * 1.6}
        height={size}
        viewBox="0 0 16 10"
        className={className}
        aria-hidden
      >
        <path
          d="M1 8 Q4 1.6 8 1.6 Q12 1.6 15 8"
          fill="none"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
        />
        <path
          d="M3.6 8 Q5 3.6 8 3.6 Q11 3.6 12.4 8"
          fill="none"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
        />
        <path
          d="M5.6 8 Q6.6 5.4 8 5.4 Q9.4 5.4 10.4 8"
          fill="none"
          stroke="currentColor"
          strokeWidth={strokeWidth * 0.85}
          strokeLinecap="round"
        />
        <circle cx="8" cy="8" r="0.9" fill="currentColor" />
      </svg>
    );
  }
  if (kind === "fish") {
    return (
      <svg
        width={size * 1.8}
        height={size}
        viewBox="0 0 18 10"
        className={className}
        aria-hidden
      >
        <path
          d="M1.6 5 Q5 0.8 11 5 Q5 9.2 1.6 5 Z"
          fill="none"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          strokeLinejoin="round"
        />
        <path
          d="M11 5 L15.4 1.8 L15.4 8.2 Z"
          fill="none"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          strokeLinejoin="round"
        />
        <circle cx="4.6" cy="5" r="0.8" fill="currentColor" />
      </svg>
    );
  }
  if (kind === "sun") {
    return (
      <svg
        width={size * 1.4}
        height={size * 1.4}
        viewBox="0 0 14 14"
        className={className}
        aria-hidden
      >
        <circle
          cx="7"
          cy="7"
          r="2.6"
          fill="none"
          stroke="currentColor"
          strokeWidth={strokeWidth}
        />
        {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => {
          const rad = (a * Math.PI) / 180;
          const x1 = 7 + Math.cos(rad) * 3.6;
          const y1 = 7 + Math.sin(rad) * 3.6;
          const x2 = 7 + Math.cos(rad) * 5.6;
          const y2 = 7 + Math.sin(rad) * 5.6;
          return (
            <line
              key={a}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke="currentColor"
              strokeWidth={strokeWidth * 0.85}
              strokeLinecap="round"
            />
          );
        })}
      </svg>
    );
  }
  // kolam — quarter mandala flourish
  return (
    <svg
      width={size * 2}
      height={size * 2}
      viewBox="0 0 20 20"
      className={className}
      aria-hidden
    >
      <path
        d="M0 0 Q9 1.4 11.4 9 Q9 11.4 1.4 9 Q3 3.6 0 0"
        fill="none"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
      <circle
        cx="7.6"
        cy="7.6"
        r="1.6"
        fill="none"
        stroke="currentColor"
        strokeWidth={strokeWidth * 0.8}
      />
      <circle cx="3.4" cy="3.4" r="0.7" fill="currentColor" />
      <path
        d="M4.6 11.2 Q6.6 12.8 9.6 12.4"
        fill="none"
        stroke="currentColor"
        strokeWidth={strokeWidth * 0.7}
        strokeLinecap="round"
      />
    </svg>
  );
}
