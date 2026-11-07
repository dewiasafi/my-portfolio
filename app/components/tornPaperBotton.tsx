type TornPaperBottomProps = {
  color?: string;
  className?: string;
  height?: number;
};

export default function TornPaperBottom({
  color = "var(--color-burgundy)",
  className = "",
  height = 38,
}: TornPaperBottomProps) {
  return (
    <svg
      viewBox="0 0 1200 70"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={`pointer-events-none absolute -bottom-px left-0 w-full ${className}`}
      style={{ height }}
    >
      <path
        d="
          M0 0
          H1200
          V25
          L1184 31
          L1168 24
          L1152 38
          L1134 29
          L1118 43
          L1098 32
          L1081 47
          L1063 35
          L1045 40
          L1028 25
          L1009 36
          L991 22
          L974 42
          L954 31
          L937 47
          L917 35
          L900 43
          L880 25
          L862 39
          L843 28
          L824 46
          L806 33
          L787 43
          L769 23
          L750 35
          L731 20
          L712 42
          L692 29
          L674 47
          L654 33
          L636 40
          L616 24
          L597 37
          L579 20
          L559 43
          L541 29
          L521 47
          L503 34
          L483 40
          L465 22
          L445 37
          L426 26
          L407 46
          L387 31
          L368 42
          L349 21
          L329 36
          L310 24
          L290 44
          L272 30
          L253 46
          L234 33
          L214 40
          L195 23
          L175 38
          L157 26
          L138 45
          L119 32
          L100 42
          L81 24
          L62 37
          L44 27
          L25 42
          L0 30
          Z
        "
        fill={color}
      />
    </svg>
  );
}