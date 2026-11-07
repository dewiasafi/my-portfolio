import { useId } from "react";

type CircuitTraceProps = {
  color?: string;
  accentColor?: string;
  className?: string;
  blur?: number;
};

export default function CircuitTrace({
  color = "var(--color-burgundy)",
  accentColor = "var(--color-butter)",
  className = "",
  blur = 3,
}: CircuitTraceProps) {
  const id = useId().replace(/:/g, "");

  return (
    <svg
      viewBox="0 0 240 110"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <filter id={`${id}-trace-glow`}>
          <feGaussianBlur stdDeviation={blur} />
        </filter>
      </defs>

      {/* Blurred line underneath */}
      <path
        d="M10 82H65V55H112V24H174V48H225"
        stroke={color}
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity=".3"
        filter={`url(#${id}-trace-glow)`}
      />

      {/* Main circuit path */}
      <path
        d="M10 82H65V55H112V24H174V48H225"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Connection nodes */}
      <circle cx="65" cy="55" r="4" fill={accentColor} />
      <circle cx="112" cy="24" r="4" fill={accentColor} />
      <circle
        cx="174"
        cy="48"
        r="4"
        fill="var(--color-background)"
        stroke={color}
        strokeWidth="1.5"
      />

      {/* Terminal marks */}
      <path
        d="M10 76V88 M225 42V54"
        stroke={color}
        strokeWidth="1.5"
      />
    </svg>
  );
}