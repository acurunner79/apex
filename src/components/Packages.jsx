/**
 * Packages
 * Renders premium detailing package options to demonstrate how an automotive
 * service business can present clear choices and guide quote requests.
 */
const Packages = () => {
  const packages = [
    {
      title: 'Express Detail',
      label: 'Maintenance',
      description: 'A maintenance detail for vehicles that need a quick refresh.',
      features: ['Exterior wash', 'Interior vacuum', 'Windows cleaned', 'Tire shine'],
    },
    {
      title: 'Full Detail',
      label: 'Most requested',
      description: 'A deeper clean for interior and exterior presentation.',
      features: [
        'Foam wash',
        'Interior wipe down',
        'Seat and carpet attention',
        'Wheel and tire detail',
      ],
      featured: true,
    },
    {
      title: 'Ceramic Protection',
      label: 'Premium',
      description: 'Paint protection and gloss-focused service for a premium finish.',
      features: [
        'Paint decontamination',
        'Gloss enhancement',
        'Ceramic sealant concept',
        'Longer-lasting protection',
      ],
    },
  ];

  return (
    <section className="packages-section" id="packages">
      <div className="container">
        <div className="section-header packages-header">
          <p className="section-kicker">Detail packages</p>
          <h2>Clear options for every level of vehicle care.</h2>
          <p>
            Package cards help customers compare services quickly and move
            toward a quote without guessing what to ask for.
          </p>
        </div>

        <div className="packages-grid">
          {packages.map((item) => (
            <article
              className={`package-card ${item.featured ? 'featured-package' : ''}`}
              key={item.title}
            >
              <div className="package-topline">
                <span>{item.label}</span>
              </div>

              <h3>{item.title}</h3>
              <p>{item.description}</p>

              <ul>
                {item.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>

              <a href="#contact">Request this package</a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Packages;