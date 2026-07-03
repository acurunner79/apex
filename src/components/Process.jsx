/**
 * Process
 * Renders a sharp horizontal process timeline for the detailing workflow.
 */
const Process = () => {
  const steps = [
    {
      title: 'Inspect',
      text: 'Review paint, interior condition, wheels, and customer goals.',
    },
    {
      title: 'Wash',
      text: 'Start with a safe wash process to remove surface buildup.',
    },
    {
      title: 'Correct',
      text: 'Improve gloss and reduce visible defects when selected.',
    },
    {
      title: 'Protect',
      text: 'Add sealant, coating concept, or finishing protection.',
    },
    {
      title: 'Deliver',
      text: 'Return the vehicle clean, polished, and ready to enjoy.',
    },
  ];

  return (
    <section className="process-section">
      <div className="container">
        <div className="section-header process-header">
          <p className="section-kicker">Process</p>
          <h2>A simple path from inspection to delivery.</h2>
        </div>

        <div className="process-timeline">
          {steps.map((step, index) => (
            <article className="process-step" key={step.title}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;