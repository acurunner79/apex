/**
 * QuoteCTA
 * Renders a bold quote-focused call-to-action section for the auto detailing demo.
 */
const QuoteCTA = () => {
  return (
    <section className="quote-cta-section">
      <div className="container quote-cta-panel">
        <div>
          <p className="section-kicker">Quote request</p>
          <h2>Ready for a cleaner, sharper vehicle?</h2>
          <p>
            This section gives visitors a direct path to request a quote after
            they have reviewed packages, results, and services.
          </p>
        </div>

        <a className="btn btn-primary" href="#contact">
          Request a Quote
        </a>
      </div>
    </section>
  );
};

export default QuoteCTA;