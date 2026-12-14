import { useState, useEffect } from "react";
import ProductCard from "../components/ProductCard";

function ProductCatalogue({ apiBaseUrl, onSelectProduct }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);
    setError("");
    fetch(`${apiBaseUrl}/api/products/`)
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to load products from backend.");
        }
        return res.json();
      })
      .then((data) => {
        setProducts(data.products || data || []);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message || "Could not connect to backend server.");
        setLoading(false);
      });
  }, [apiBaseUrl]);

  if (loading) {
    return <p style={{ textAlign: "center", padding: "32px" }}>Loading verified products...</p>;
  }

  if (error) {
    return (
      <div style={{ textAlign: "center", padding: "32px", color: "#b91c1c" }}>
        <p><strong>Error:</strong> {error}</p>
        <p style={{ fontSize: "14px", color: "#64748b" }}>Make sure the Flask backend server is running on {apiBaseUrl}.</p>
      </div>
    );
  }

  if (products.length === 0) {
    return <p style={{ textAlign: "center", padding: "32px" }}>No products found in the database.</p>;
  }

  return (
    <div style={{ padding: "16px 0" }}>
      <h2 style={{ color: "#1b4332", marginBottom: "8px" }}>Product Catalogue</h2>
      <p style={{ color: "#64748b", marginBottom: "24px" }}>
        Browse verified food products from AGRIBALYSE 3.1. Click "View Details" to inspect environmental indicators.
      </p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "16px" }}>
        {products.map((product) => (
          <ProductCard
            key={product.product_id}
            product={product}
            onSelectProduct={onSelectProduct}
          />
        ))}
      </div>
    </div>
  );
}

export default ProductCatalogue;