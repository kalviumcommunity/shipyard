import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProductCard from "../../components/ProductCard";
import ClientReviews from "../../components/ClientReviews";
import Stars from "../../components/Stars";
import { getProduct, products, relatedProducts } from "../../data/products";
import { assetPath } from "../../lib/asset-path";

export const dynamicParams = false;

// Pre-build one static page per product at build time.
export function generateStaticParams() {
  return products.map((product) => ({ id: product.id }));
}

export async function generateMetadata({
  params,
}: {
  params: { id: string };
}): Promise<Metadata> {
  const product = getProduct(params.id);

  if (!product) {
    return {
      title: "Product not found | ShipYard",
      description: "This product could not be found in the ShipYard catalog.",
    };
  }

  return {
    title: `${product.name} | ShipYard`,
    description: product.description,
  };
}

export default function ProductPage({ params }: { params: { id: string } }) {
  const product = getProduct(params.id);

  // If the id in the URL does not match a product, show the 404 page.
  if (!product) {
    notFound();
  }

  const related = relatedProducts(product);

  return (
    <main className="container">
      <nav className="crumbs">
        <Link href="/">Home</Link>
        <span>/</span>
        <Link href={`/#${product.category}`}>{product.category}</Link>
        <span>/</span>
        <span className="crumbs-here">{product.name}</span>
      </nav>

      <article className="detail">
        <div className="detail-art">
          <Image
            src={assetPath(product.image)}
            alt={`${product.name} product`}
            width={1200}
            height={900}
            sizes="(max-width: 720px) 100vw, 340px"
            className="detail-image"
            priority
          />
          {product.badge && <span className="card-badge">{product.badge}</span>}
        </div>

        <div className="detail-body">
          <span className="card-category">{product.category}</span>
          <h1 className="detail-name">{product.name}</h1>
          <p className="detail-tagline">{product.tagline}</p>
          <Stars rating={product.rating} />
          <span className="detail-price">${product.price}</span>
          <p className="detail-desc">{product.description}</p>

          <h2 className="detail-specs-title">Specs</h2>
          <ul className="detail-specs">
            {product.specs.map((spec) => (
              <li key={spec}>{spec}</li>
            ))}
          </ul>
        </div>
      </article>

      <section className="reviews">
        <div className="section-head">
          <h2 className="section-title">Customer reviews</h2>
        </div>
        <ClientReviews productName={product.name} category={product.category} />
      </section>

      {related.length > 0 && (
        <section className="related">
          <div className="section-head">
            <h2 className="section-title">More in {product.category}</h2>
          </div>
          <div className="grid">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
