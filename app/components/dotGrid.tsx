type DotGridProps = {
  rows?: number;
  columns?: number;
  color?: string;
  className?: string;
  softEdges?: boolean;
};

export default function DotGrid({
  rows = 6,
  columns = 8,
  color = "var(--color-burgundy)",
  className = "",
  softEdges = true,
}: DotGridProps) {
  return (
    <svg
      viewBox={`0 0 ${columns * 16} ${rows * 16}`}
      aria-hidden="true"
      className={className}
    >
      <defs>
        <filter id="dot-soft-blur">
          <feGaussianBlur stdDeviation="1.2" />
        </filter>
      </defs>

      {Array.from({ length: rows }).map((_, row) =>
        Array.from({ length: columns }).map((_, column) => {
          const edgeDistance = Math.min(
            row,
            column,
            rows - 1 - row,
            columns - 1 - column
          );

          const opacity = softEdges
            ? Math.min(0.65, 0.15 + edgeDistance * 0.2)
            : 0.45;

          return (
            <circle
              key={`${row}-${column}`}
              cx={8 + column * 16}
              cy={8 + row * 16}
              r="1.8"
              fill={color}
              opacity={opacity}
              filter={
                softEdges && edgeDistance === 0
                  ? "url(#dot-soft-blur)"
                  : undefined
              }
            />
          );
        })
      )}
    </svg>
  );
}