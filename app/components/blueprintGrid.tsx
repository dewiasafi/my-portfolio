import { useId } from "react";

type BlueprintGridProps = {
  color?: string;
  spacing?: number;
  opacity?: number;
  className?: string;
};

export default function BlueprintGrid({
  color = "var(--color-burgundy)",
  spacing = 20,
  opacity = 0.22,
  className = "",
}: BlueprintGridProps) {
  const id = useId().replace(/:/g, "");

  return (
    <svg
      viewBox="0 0 200 200"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <pattern
          id={`${id}-blueprint`}
          width={spacing}
          height={spacing}
          patternUnits="userSpaceOnUse"
        >
          <path
            d={`M ${spacing} 0 H 0 V ${spacing}`}
            fill="none"
            stroke={color}
            strokeWidth=".7"
          />
          <circle
            cx="0"
            cy="0"
            r="1.2"
            fill={color}
          />
        </pattern>
      </defs>

      <rect
        width="200"
        height="200"
        fill={`url(#${id}-blueprint)`}
        opacity={opacity}
      />
    </svg>
  );
}