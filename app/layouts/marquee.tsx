
type MarqueeProps = {
  items: string[];
  duration?: number;
};

export default function Marquee({
  items,
  duration = 24,
}: MarqueeProps) {
  const repeatedItems = [...items, ...items];

  return (
    <div
      className="marquee"
      aria-label={items.join(", ")}
    >
      <div
        className="marquee-track"
        style={
          { "--marquee-duration": `${duration}s` } as React.CSSProperties
        }
        aria-hidden="true"
      >
        {Array.from({ length: 4 }).map((_, index) => (
          <span className="marquee-item" key={index}>
            {repeatedItems.map((item, itemIndex) => (
              <span
                className="inline-flex items-center gap-4"
                key={`${item}-${itemIndex}`}
              >
                {item}
                <span className="marquee-dot">✳</span>
              </span>
            ))}
          </span>
        ))}
      </div>
    </div>
  );
}
