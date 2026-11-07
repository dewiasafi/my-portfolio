type HeroVisualProps = {
  initial: string;
};

export default function HeroVisual({ initial }: HeroVisualProps) {
  return (
    <div aria-hidden="true" className="relative mx-0 mt-8 w-full max-w-70 sm:max-w-xs md:max-w-76 lg:mt-0 lg:max-w-104">
      <div className="relative isolate flex aspect-4/5 flex-col justify-between border-2 border-foreground/80 bg-surface p-5 shadow-md sm:p-6">
        <div className="relative z-10 flex items-center border-b border-foreground/30 pb-3 text-[10px] font-bold uppercase tracking-[0.2em] text-foreground/75">
          <span>A DIGITAL PRACTICE</span>
        </div>

        <div className="relative my-auto flex aspect-square w-full items-center justify-center py-2">
          <div className="absolute aspect-square w-[74%] rounded-full bg-rose/85 shadow-xs" />
          <div className="absolute aspect-square w-[64%] rotate-12 border-2 border-burgundy/60" />

          <div className="relative z-10 flex aspect-square w-[52%] items-center justify-center rounded-full bg-burgundy shadow-md">
            <span className="font-serif text-[clamp(2.2rem,5vw,3.8rem)] font-bold italic text-background">
              {initial}
            </span>
          </div>
        </div>

        <div className="relative z-10 flex items-end justify-between border-t border-foreground/30 pt-3">
          <div className="min-w-0">
            <p className="mb-0.5 text-[9px] font-bold uppercase tracking-[0.16em] text-foreground/70">
              DESIGN MEETS CODE
            </p>

            <p className="font-serif text-xs font-medium italic leading-tight text-foreground sm:text-sm">
              Thoughtfully built.
            </p>
          </div>

          <span className="mb-0.5 ml-2 h-3.5 w-3.5 shrink-0 border border-foreground/40 bg-butter" />
        </div>

        <span className="absolute -right-2 top-8 z-20 border border-foreground/30 bg-butter px-3 py-1 text-[9px] font-bold tracking-widest text-foreground shadow-xs sm:-right-3">
          CODE WITH CARE ✳
        </span>
      </div>
    </div>
  );
}
