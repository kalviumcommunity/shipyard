"use client";

import { useState } from "react";

const reviewSnippets = [
  {
    name: "Alex Morgan",
    rating: 5,
    title: "Exactly what I needed",
    body: "Thoughtful design, reliable quality, and easy to use every day.",
  },
  {
    name: "Jordan Lee",
    rating: 4,
    title: "A great everyday pick",
    body: "Comfortable and well made. It has quickly become part of my routine.",
  },
  {
    name: "Sam Rivera",
    rating: 5,
    title: "Would recommend",
    body: "The details are well considered and it performs just as expected.",
  },
];

export default function Reviews({
  productName,
  category,
}: {
  productName: string;
  category: string;
}) {
  const [helpfulReviews, setHelpfulReviews] = useState<number[]>([]);

  function toggleHelpful(index: number) {
    setHelpfulReviews((current) =>
      current.includes(index)
        ? current.filter((reviewIndex) => reviewIndex !== index)
        : [...current, index],
    );
  }

  return (
    <div className="review-grid">
      {reviewSnippets.map((review, index) => {
        const isHelpful = helpfulReviews.includes(index);

        return (
          <article
            className="review-card"
            key={`${category}-${review.name}`}
          >
            <div className="review-rating" aria-label={`${review.rating} out of 5 stars`}>
              {"★".repeat(review.rating)}
              <span className="sr-only"> {review.rating} out of 5 stars</span>
            </div>
            <h3>{review.title}</h3>
            <p className="review-product">Review for {productName}</p>
            <p>{review.body}</p>
            <div className="review-footer">
              <span>{review.name}</span>
              <button
                type="button"
                aria-pressed={isHelpful}
                onClick={() => toggleHelpful(index)}
              >
                {isHelpful ? "Marked helpful" : "Helpful"}
              </button>
            </div>
          </article>
        );
      })}
    </div>
  );
}
