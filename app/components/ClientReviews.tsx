"use client";

import dynamic from "next/dynamic";

const Reviews = dynamic(() => import("./Reviews"), {
  loading: () => (
    <div className="reviews-loading" role="status">
      Loading customer reviews…
    </div>
  ),
});

export default function ClientReviews({
  productName,
  category,
}: {
  productName: string;
  category: string;
}) {
  return <Reviews productName={productName} category={category} />;
}
