

type HeroVisualProps = {
  initial: string;
};

export default function HeroVisual({ initial }: HeroVisualProps) {
  return (
    <div aria-hidden="true" className="hero-visual mt-8 lg:mt-0">
      <div className="hero-visual__plate">    

        <div className="hero-visual__header">
          <span>A DIGITAL PRACTICE</span>
        </div>

        <div className="hero-visual__composition">
          <div className="hero-visual__circle hero-visual__circle--outer" />
          <div className="hero-visual__circle hero-visual__circle--outline" />

          <div className="hero-visual__circle hero-visual__circle--inner">
            <span>{initial}</span>
          </div>
        </div>

        <div className="hero-visual__footer">
          <div className="min-w-0">
            <p className="hero-visual__caption-label">
              DESIGN MEETS CODE
            </p>

            <p className="hero-visual__caption-title">
              Thoughtfully built.
            </p>
          </div>

          <span className="hero-visual__marker" />
        </div>

        <span className="hero-visual__badge">
          CODE WITH CARE ✳
        </span>
      </div>
    </div>
  );
}
