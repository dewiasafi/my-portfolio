type SparkleProps = {
  size?: number;
  color?: string;
  className?: string;
  glow?: boolean;
};

export default function Sparkle({
  size = 32,
  color = "var(--color-burgundy)",
  className = "",
  glow = false,
}: SparkleProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
      className={className}
      style={
        glow
          ? { filter: `drop-shadow(0 0 6px ${color}55)` }
          : undefined
      }
    >
      <path
        d="M20 2C22 14 26 18 38 20C26 22 22 26 20 38C18 26 14 22 2 20C14 18 18 14 20 2Z"
        fill={color}
      />
    </svg>
  );
}