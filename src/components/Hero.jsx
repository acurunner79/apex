/**
 * Hero
 * Renders a premium automotive hero section with quote-focused CTAs,
 * result highlights, and a CSS-built vehicle finish visual.
 */
const Hero = () => {
  return (
    <section className="hero" id="top">
      <div className="container hero-layout">
        <div className="hero-copy">
          <p className="eyebrow">Auto detailing sample concept</p>

          <h1>Premium auto detailing that brings back the finish.</h1>

          <p className="hero-text">
            Apex Auto Detail Co. is a sample automotive website concept built
            around service packages, visual results, and quote-focused calls to
            action.
          </p>

          <div className="hero-actions">
            <a className="btn btn-primary" href="#contact">
              Request a Quote
            </a>

            <a className="btn btn-secondary" href="#packages">
              View Packages
            </a>
          </div>

          <div className="hero-stats" aria-label="Service highlights">
            <div>
              <strong>3</strong>
              <span>Core packages</span>
            </div>

            <div>
              <strong>6</strong>
              <span>Detail services</span>
            </div>

            <div>
              <strong>100%</strong>
              <span>Demo concept</span>
            </div>
          </div>
        </div>

        <div className="hero-visual" aria-label="Automotive detailing visual preview">
          <div className="finish-panel">
            <div className="shine-line"></div>
            <div className="hood-shape">
              <span className="hood-highlight"></span>
            </div>

            <div className="detail-card ceramic-card">
              <span>Ceramic Protection</span>
              <strong>Gloss + shield</strong>
            </div>

            <div className="detail-card correction-card">
              <span>Paint Correction</span>
              <strong>Swirl reduction</strong>
            </div>

            <div className="before-after-mini">
              <div>
                <span>Before</span>
                <p>Dull finish</p>
              </div>

              <div>
                <span>After</span>
                <p>Gloss restored</p>
              </div>
            </div>
          </div>

          <div className="hero-badge">
            <span>Sample feature</span>
            <strong>Package-based quote flow</strong>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;