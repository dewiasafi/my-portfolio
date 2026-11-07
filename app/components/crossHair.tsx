type CrosshairProps = {
  size?: number;
  color?: string;
  className?: string;
};

export default function Crosshair({
  size = 32,
  color = "var(--color-burgundy)",
  className = "",
}: CrosshairProps) {
  return (
    <svg
      viewBox="0 0 40 40"
      width={size}
      height={size}
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <circle
        cx="20"
        cy="20"
        r="9"
        stroke={color}
        strokeWidth="1"
      />

      <circle cx="20" cy="20" r="2" fill={color} />

      <path
        d="
          M20 2V12
          M20 28V38
          M2 20H12
          M28 20H38
        "
        stroke={color}
        strokeWidth="1.2"
        strokeLinecap="round"
      />

      <path
        d="M15 15L25 25 M25 15L15 25"
        stroke={color}
        strokeWidth=".6"
        opacity=".45"
      />
    </svg>
  );
}