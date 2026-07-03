/**
 * Reviews
 * Renders sample review cards with a premium dark treatment.
 */
const Reviews = () => {
  const reviews = [
    {
      quote:
        'The package layout makes it easy to understand what level of detail fits the vehicle.',
      name: 'Sample customer review',
    },
    {
      quote:
        'The before-and-after section gives the site a strong visual reason to request a quote.',
      name: 'Sample website concept note',
    },
    {
      quote:
        'This design feels premium without making the quote request difficult to find.',
      name: 'Sample service-business review',
    },
  ];

  return (
    <section className="reviews-section">
      <div className="container reviews-layout">
        <div className="section-header">
          <p className="section-kicker">Reviews</p>
          <h2>Trust placed close to the buying decision.</h2>
          <p>
            Review sections help visitors feel confident before they select a
            package or submit quote details.
          </p>
        </div>

        <div className="reviews-stack">
          {reviews.map((review) => (
            <article className="review-card" key={review.quote}>
              <p>“{review.quote}”</p>
              <span>{review.name}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Reviews;