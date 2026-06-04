import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import Head from "next/head";
import Link from "next/link";

export default function ProductDetailPage() {
  const router = useRouter();
  const { id } = router.query;

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!id) return; // router.query is empty on first render

    setLoading(true);
    // GET-by-id request to the back-end API
    fetch(`/api/products/${id}`)
      .then((res) => {
        if (res.status === 404) throw new Error("Product not found");
        if (!res.ok) throw new Error("Failed to load product");
        return res.json();
      })
      .then((data) => setProduct(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  return (
    <>
      <Head>
        <title>{product ? product.title : "Product"}</title>
      </Head>

      <div className="container py-5">
        <Link href="/products" className="btn btn-link px-0 mb-4">
          ← Back to products
        </Link>

        {loading && (
          <div className="d-flex align-items-center gap-2">
            <div className="spinner-border text-primary" role="status" />
            <span>Loading product…</span>
          </div>
        )}

        {error && <div className="alert alert-danger">{error}</div>}

        {!loading && !error && product && (
          <div className="row g-5">
            <div className="col-12 col-md-5">
              <img
                src={product.images?.[0] || product.thumbnail}
                className="img-fluid border rounded p-3"
                alt={product.title}
              />
            </div>

            <div className="col-12 col-md-7">
              <span className="badge bg-secondary text-capitalize mb-2">
                {product.category}
              </span>
              <h1 className="mb-2">{product.title}</h1>
              <p className="text-muted">by {product.brand}</p>

              <div className="d-flex align-items-center gap-3 mb-3">
                <span className="fs-3 fw-bold">${product.price}</span>
                <span className="badge bg-success">
                  -{product.discountPercentage}%
                </span>
                <span className="badge bg-warning text-dark">
                  ★ {product.rating}
                </span>
              </div>

              <p>{product.description}</p>

              <ul className="list-group list-group-flush mb-4">
                <li className="list-group-item d-flex justify-content-between">
                  <span className="text-muted">Availability</span>
                  <span>{product.availabilityStatus}</span>
                </li>
                <li className="list-group-item d-flex justify-content-between">
                  <span className="text-muted">Stock</span>
                  <span>{product.stock}</span>
                </li>
                <li className="list-group-item d-flex justify-content-between">
                  <span className="text-muted">SKU</span>
                  <span>{product.sku}</span>
                </li>
                <li className="list-group-item d-flex justify-content-between">
                  <span className="text-muted">Warranty</span>
                  <span>{product.warrantyInformation}</span>
                </li>
                <li className="list-group-item d-flex justify-content-between">
                  <span className="text-muted">Shipping</span>
                  <span>{product.shippingInformation}</span>
                </li>
                <li className="list-group-item d-flex justify-content-between">
                  <span className="text-muted">Return policy</span>
                  <span>{product.returnPolicy}</span>
                </li>
              </ul>

              {product.tags?.length > 0 && (
                <div className="mb-4">
                  {product.tags.map((tag) => (
                    <span key={tag} className="badge bg-light text-dark me-2">
                      #{tag}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {product.reviews?.length > 0 && (
              <div className="col-12">
                <h3 className="mb-3">Reviews</h3>
                <div className="row g-3">
                  {product.reviews.map((review, i) => (
                    <div className="col-12 col-md-6 col-lg-4" key={i}>
                      <div className="card h-100">
                        <div className="card-body">
                          <div className="d-flex justify-content-between mb-2">
                            <strong>{review.reviewerName}</strong>
                            <span className="badge bg-warning text-dark">
                              ★ {review.rating}
                            </span>
                          </div>
                          <p className="card-text">{review.comment}</p>
                          <small className="text-muted">
                            {new Date(review.date).toLocaleDateString()}
                          </small>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </>
  );
}
