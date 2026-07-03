/**
 * Footer
 * Renders the Apex Auto Detail Co. footer and demo disclaimer.
 */
const Footer = () => {
  return (
    <footer className="site-footer">
      <div className="container footer-layout">
        <div>
          <a className="brand footer-brand" href="#top" aria-label="Apex Auto Detail Co. home">
            <span className="brand-mark">A</span>
            <span className="brand-text">Apex Auto Detail Co.</span>
          </a>

          <p>Premium detailing for vehicles that deserve a better finish.</p>
        </div>

        <nav className="footer-links" aria-label="Footer navigation">
          <a href="#packages">Packages</a>
          <a href="#results">Results</a>
          <a href="#services">Services</a>
          <a href="#gallery">Gallery</a>
          <a href="#contact">Contact</a>
        </nav>

        <p className="footer-disclaimer">
          Sample website concept created by JLS Web Studio. Business name,
          services, reviews, and content are for demonstration purposes only.
        </p>
      </div>
    </footer>
  );
};

export default Footer;