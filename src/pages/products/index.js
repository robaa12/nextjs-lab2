import { useEffect, useState } from "react";
import Head from "next/head";
import Link from "next/link";

export default function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("/api/products")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to load products");
        return res.json();
      })
      .then((data) => setProducts(data.products))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
      <Head>
        <title>Products</title>
      </Head>

      <div className="container py-5">
        <h1 className="mb-4">Products</h1>

        {loading && (
          <div className="d-flex align-items-center gap-2">
            <div className="spinner-border text-primary" role="status" />
            <span>Loading products…</span>
          </div>
        )}

        {error && <div className="alert alert-danger">{error}</div>}

        {!loading && !error && (
          <div className="row g-4">
            {products.map((product) => (
              <div className="col-12 col-sm-6 col-lg-4 col-xl-3" key={product.id}>
                <div className="card h-100 shadow-sm">
                  <img
                    src={product.thumbnail}
                    className="card-img-top p-3"
                    alt={product.title}
                    style={{ height: 200, objectFit: "contain" }}
                  />
                  <div className="card-body d-flex flex-column">
                    <span className="badge bg-secondary align-self-start mb-2 text-capitalize">
                      {product.category}
                    </span>
                    <h5 className="card-title">{product.title}</h5>
                    <p className="card-text text-muted small flex-grow-1">
                      {product.description.slice(0, 80)}…
                    </p>
                    <div className="d-flex justify-content-between align-items-center mb-3">
                      <span className="fs-5 fw-bold">${product.price}</span>
                      <span className="badge bg-warning text-dark">
                        ★ {product.rating}
                      </span>
                    </div>
                    <Link
                      href={`/products/${product.id}`}
                      className="btn btn-primary mt-auto"
                    >
                      View details
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
