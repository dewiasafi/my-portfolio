import { useId } from "react";

type TechnicalOrbProps = {
  size?: number;
  color?: string;
  accentColor?: string;
  blur?: number;
  className?: string;
};

export default function TechnicalOrb({
  size = 280,
  color = "var(--color-burgundy)",
  accentColor = "var(--color-butter)",
  blur = 12,
  className = "",
}: TechnicalOrbProps) {
  const id = useId().replace(/:/g, "");

  return (
    <svg
      viewBox="0 0 240 240"
      width={size}
      height={size}
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <radialGradient id={`${id}-glow`}>
          <stop offset="0%" stopColor={color} stopOpacity=".28" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </radialGradient>

        <filter id={`${id}-blur`}>
          <feGaussianBlur stdDeviation={blur} />
        </filter>

        <pattern
          id={`${id}-grid`}
          width="12"
          height="12"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M12 0H0V12"
            stroke={color}
            strokeWidth=".5"
            opacity=".25"
          />
        </pattern>
      </defs>

      {/* Soft atmospheric glow */}
      <circle
        cx="120"
        cy="120"
        r="88"
        fill={`url(#${id}-glow)`}
        filter={`url(#${id}-blur)`}
      />

      {/* Main technical structure */}
      <circle
        cx="120"
        cy="120"
        r="83"
        stroke={color}
        strokeWidth=".8"
        opacity=".5"
      />

      <circle
        cx="120"
        cy="120"
        r="66"
        stroke={color}
        strokeWidth="1"
        strokeDasharray="3 5"
        opacity=".65"
      />

      <circle
        cx="120"
        cy="120"
        r="48"
        stroke={color}
        strokeWidth=".8"
        opacity=".4"
      />

      <circle
        cx="120"
        cy="120"
        r="34"
        fill={`url(#${id}-grid)`}
        stroke={color}
        strokeWidth="1"
      />

      {/* Center point */}
      <circle cx="120" cy="120" r="5" fill={accentColor} />
      <circle
        cx="120"
        cy="120"
        r="10"
        stroke={accentColor}
        strokeWidth=".8"
        opacity=".65"
      />

      {/* Coordinate lines */}
      <path
        d="M120 13V57 M120 183V227 M13 120H57 M183 120H227"
        stroke={color}
        strokeWidth=".8"
        opacity=".5"
      />

      {/* Data nodes */}
      <circle cx="120" cy="37" r="3.5" fill={accentColor} />
      <circle cx="187" cy="120" r="3" fill={color} />
      <circle cx="67" cy="67" r="3" fill={color} />
      <circle cx="173" cy="179" r="3" fill={accentColor} />

      {/* Connection lines */}
      <path
        d="M67 67L91 91 M173 179L153 153"
        stroke={color}
        strokeWidth="1"
        strokeDasharray="2 3"
      />

      {/* Small measurement marks */}
      <path
        d="M115 30H125 M115 210H125 M30 115V125 M210 115V125"
        stroke={color}
        strokeWidth="1.2"
      />
    </svg>
  );
}