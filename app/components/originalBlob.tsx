type OrganicBlobProps = {
  color?: string;
  secondaryColor?: string;
  className?: string;
  blur?: number;
};

export default function OrganicBlob({
  color = "var(--color-rose)",
  secondaryColor = "var(--color-butter)",
  className = "",
  blur = 10,
}: OrganicBlobProps) {
  const blobPath =
    "M103 12C135 3 180 29 184 62C188 91 160 105 145 132C128 161 91 175 61 158C29 141 7 110 17 78C26 48 49 43 69 28C80 20 91 16 103 12Z";

  return (
    <svg
      viewBox="0 0 200 180"
      fill="none"
      aria-hidden="true"
      className={`overflow-visible ${className}`}
    >
      <defs>
        <filter
          id="organic-blob-blur"
          x="-30%"
          y="-30%"
          width="160%"
          height="160%"
        >
          <feGaussianBlur stdDeviation={blur} />
        </filter>
      </defs>

      {/* Soft color halo */}
      <path
        d={blobPath}
        fill={color}
        opacity="0.8"
        filter="url(#organic-blob-blur)"
      />

      {/* Crisp central shape */}
      <path d={blobPath} fill={color} />

      <path
        d="M116 23C139 19 160 37 163 57"
        stroke={secondaryColor}
        strokeWidth="2.5"
        strokeLinecap="round"
      />

      <circle cx="36" cy="42" r="4" fill={secondaryColor} />
    </svg>
  );
}