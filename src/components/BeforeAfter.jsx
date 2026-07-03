/**
 * BeforeAfter
 * Renders a split result comparison section that demonstrates how an auto
 * detailing website can show transformation without using the same card layout.
 */
const BeforeAfter = () => {
  return (
    <section className="before-after-section" id="results">
      <div className="container before-after-layout">
        <div className="section-header">
          <p className="section-kicker">Results</p>
          <h2>Show the transformation before customers request a quote.</h2>
          <p>
            Before-and-after sections are powerful for detailers because the
            work is visual. This sample uses a split result layout designed to
            showcase a cleaner finish, stronger shine, and better presentation.
          </p>
        </div>

        <div className="comparison-shell">
          <div className="comparison-panel before-panel">
            <span>Before</span>
            <h3>Dull finish</h3>
            <p>Swirls, haze, brake dust, and interior buildup make the vehicle feel tired.</p>
          </div>

          <div className="comparison-divider">
            <span>After</span>
          </div>

          <div className="comparison-panel after-panel">
            <span>After</span>
            <h3>Gloss restored</h3>
            <p>Clean surfaces, brighter trim, refreshed interior, and a sharper finish.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BeforeAfter;