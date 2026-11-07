export default function TornPaperEdge() {
  return (
    <svg
      viewBox="0 0 1200 70"
      preserveAspectRatio="none"
      className="pointer-events-none absolute -top-8 left-0 h-10 w-full overflow-visible"
      aria-hidden="true"
    >
      <defs>
        <filter
          id="paper-tear"
          x="-2%"
          y="-30%"
          width="104%"
          height="160%"
        >
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.018 0.22"
            numOctaves="3"
            seed="8"
            result="noise"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="noise"
            scale="13"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </defs>

      <path
        d="
          M0 39
          L18 34 L31 38 L47 25 L61 32
          L78 19 L91 29 L108 24 L124 35
          L143 27 L159 39 L177 21 L194 30
          L210 18 L226 32 L244 26 L259 38
          L278 31 L293 43 L311 25 L328 33
          L345 17 L362 29 L379 24 L397 38
          L416 20 L432 31 L451 27 L469 40
          L488 29 L504 35 L521 15 L538 28
          L556 22 L574 37 L591 30 L608 42
          L627 23 L644 33 L661 18 L678 31
          L696 26 L714 39 L731 21 L749 34
          L766 27 L783 42 L801 23 L819 31
          L837 16 L854 30 L871 24 L889 39
          L907 29 L924 43 L941 22 L959 34
          L977 19 L994 31 L1012 25 L1030 40
          L1048 28 L1066 35 L1084 17 L1101 31
          L1120 23 L1137 38 L1155 27 L1172 34
          L1187 25 L1200 31
          L1200 70 L0 70 Z
        "
        fill="var(--color-burgundy)"
        filter="url(#paper-tear)"
      />
    </svg>
  );
}

