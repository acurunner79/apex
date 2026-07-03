/**
 * Gallery
 * Renders a photo-forward gallery concept using CSS visual panels.
 * Real client images could replace these placeholders later.
 */
const Gallery = () => {
  const galleryItems = [
    {
      title: 'Gloss finish',
      className: 'gallery-wide',
    },
    {
      title: 'Interior reset',
      className: '',
    },
    {
      title: 'Wheel detail',
      className: '',
    },
    {
      title: 'Paint correction',
      className: '',
    },
    {
      title: 'Ceramic protection',
      className: 'gallery-tall',
    },
  ];

  return (
    <section className="gallery-section" id="gallery">
      <div className="container">
        <div className="gallery-heading">
          <div className="section-header">
            <p className="section-kicker">Gallery</p>
            <h2>A visual layout for finished work.</h2>
          </div>

          <p>
            Automotive clients often have strong photo content. This gallery
            gives them a polished place to show exterior shine, clean interiors,
            wheels, trim, and premium service results.
          </p>
        </div>

        <div className="gallery-grid">
          {galleryItems.map((item) => (
            <article className={`gallery-tile ${item.className}`} key={item.title}>
              <span>{item.title}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;