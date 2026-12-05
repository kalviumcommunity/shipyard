const reviews = [
  {
    name: "Maya R.",
    rating: 5,
    title: "Exactly what I needed",
    text: "Thoughtful design, great everyday performance, and it feels even better than expected.",
  },
  {
    name: "Jordan T.",
    rating: 5,
    title: "A new daily favorite",
    text: "The quality is excellent and setup was simple. I have already recommended it to a friend.",
  },
  {
    name: "Sam K.",
    rating: 4,
    title: "Solid quality",
    text: "Comfortable, dependable, and well made. It has quickly become part of my everyday kit.",
  },
];

export default function Reviews({
  productId,
  productName,
}: {
  productId: string;
  productName: string;
}) {
  return (
    <section className="reviews" aria-labelledby={`reviews-${productId}`}>
      <h2 id={`reviews-${productId}`}>Reviews for {productName}</h2>
      <p className="reviews-summary">
        4.7 out of 5 · Based on 128 customer reviews
      </p>
      <div className="review-list">
        {reviews.map((review) => (
          <article className="review" key={review.name}>
            <strong>{review.title}</strong>
            <p aria-label={`${review.rating} out of 5 stars`}>
              {"★".repeat(review.rating)}{"☆".repeat(5 - review.rating)}
            </p>
            <p>{review.text}</p>
            <small>Verified buyer · {review.name}</small>
          </article>
        ))}
      </div>
    </section>
  );
}
