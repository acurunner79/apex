/**
 * Header
 * Renders the Apex Auto Detail Co. navigation with a premium dark brand style
 * and a quote-focused call-to-action.
 */
const Header = () => {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <a className="brand" href="#top" aria-label="Apex Auto Detail Co. home">
          <span className="brand-mark">A</span>
          <span className="brand-text">Apex Auto Detail Co.</span>
        </a>

        <nav className="nav-links" aria-label="Primary navigation">
          <a href="#packages">Packages</a>
          <a href="#results">Results</a>
          <a href="#services">Services</a>
          <a href="#gallery">Gallery</a>
          <a href="#contact">Contact</a>
        </nav>

        <a className="header-cta" href="#contact">
          Request Quote
        </a>
      </div>
    </header>
  );
};

export default Header;