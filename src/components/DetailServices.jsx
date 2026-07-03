/**
 * DetailServices
 * Renders automotive detail service tiles with a horizontal premium layout.
 */
const DetailServices = () => {
  const services = [
    'Paint Correction',
    'Ceramic Coating',
    'Interior Detail',
    'Engine Bay Detail',
    'Wheel & Tire Detail',
    'Maintenance Wash',
  ];

  return (
    <section className="detail-services-section" id="services">
      <div className="container detail-services-layout">
        <div className="services-intro">
          <p className="section-kicker">Detail services</p>
          <h2>Services built around finish, protection, and presentation.</h2>
        </div>

        <div className="service-marquee" aria-label="Detail service options">
          {services.map((service, index) => (
            <article className="detail-service-tile" key={service}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <h3>{service}</h3>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DetailServices;