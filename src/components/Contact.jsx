/**
 * Contact
 * Renders a demo-only quote request form tailored to an auto detailing business.
 */
const Contact = () => {
  return (
    <section className="contact-section" id="contact">
      <div className="container contact-layout">
        <div className="contact-copy">
          <p className="section-kicker">Contact</p>
          <h2>Request a detailing quote.</h2>
          <p>
            This demo form shows how an automotive service business can collect
            vehicle details, service interest, and customer notes before
            following up.
          </p>

          <div className="quote-note">
            <span>Demo feature</span>
            <strong>Vehicle-specific lead capture</strong>
          </div>
        </div>

        <form className="quote-form">
          <p className="demo-note">Demo form for layout preview only.</p>

          <label htmlFor="name">
            Name
            <input id="name" name="name" type="text" />
          </label>

          <label htmlFor="email">
            Email
            <input id="email" name="email" type="email" />
          </label>

          <label htmlFor="phone">
            Phone
            <input id="phone" name="phone" type="tel" />
          </label>

          <label htmlFor="vehicle">
            Vehicle Year / Make / Model
            <input id="vehicle" name="vehicle" type="text" placeholder="2022 Toyota Camry" />
          </label>

          <label htmlFor="service">
            Service Interest
            <select id="service" name="service" defaultValue="Not Sure Yet">
              <option>Express Detail</option>
              <option>Full Detail</option>
              <option>Ceramic Protection</option>
              <option>Paint Correction</option>
              <option>Interior Detail</option>
              <option>Not Sure Yet</option>
            </select>
          </label>

          <label htmlFor="message">
            Message
            <textarea
              id="message"
              name="message"
              rows="5"
              placeholder="Tell us about the vehicle and what you want improved."
            ></textarea>
          </label>

          <button className="btn btn-primary form-button" type="button">
            Submit Demo Quote
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;