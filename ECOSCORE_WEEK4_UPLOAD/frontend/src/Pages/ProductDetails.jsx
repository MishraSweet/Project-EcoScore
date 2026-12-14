import { useState, useEffect } from "react";

function ProductDetails({ apiBaseUrl, productId, onBack }) {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!productId) return;
    setLoading(true);
    setError("");
    fetch(`${apiBaseUrl}/api/products/${productId}/`)
      .then((res) => {
        if (res.status === 404) {
          throw new Error("Product not found (404).");
        }
        if (!res.ok) {
          throw new Error("Failed to fetch product details.");
        }
        return res.json();
      })
      .then((data) => {
        setProduct(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message || "Could not load product details.");
        setLoading(false);
      });
  }, [apiBaseUrl, productId]);

  if (loading) {
    return <p style={{ textAlign: "center", padding: "32px" }}>Loading product details...</p>;
  }

  if (error) {
    return (
      <div style={{ textAlign: "center", padding: "32px", color: "#b91c1c" }}>
        <p><strong>Error:</strong> {error}</p>
        <button onClick={onBack} style={{ padding: "8px 16px", marginTop: "12px", cursor: "pointer" }}>
          Back to Catalogue
        </button>
      </div>
    );
  }

  if (!product) return null;

  const indicators = product.indicators || product.indicator_values || [];

  return (
    <div style={{ padding: "16px 0" }}>
      <button
        onClick={onBack}
        style={{ padding: "8px 14px", backgroundColor: "#e2e8f0", border: "none", borderRadius: "6px", cursor: "pointer", marginBottom: "20px" }}
      >
        ← Back to Products
      </button>

      <div style={{ padding: "20px", border: "1px solid #cbd5e1", borderRadius: "10px", backgroundColor: "#f8fafc", marginBottom: "24px" }}>
        <h2 style={{ margin: "0 0 8px 0", color: "#1b4332" }}>{product.name}</h2>
        <p style={{ margin: "0 0 6px 0", color: "#475569" }}><strong>Category:</strong> {product.category || "Not specified"}</p>
        {product.brand && <p style={{ margin: "0 0 6px 0", color: "#475569" }}><strong>Brand:</strong> {product.brand}</p>}
        {product.description && <p style={{ margin: "8px 0 0 0", color: "#64748b" }}>{product.description}</p>}
      </div>

      <h3 style={{ color: "#1e293b", marginBottom: "12px" }}>Environmental Indicators & Source Traceability</h3>
      {indicators.length === 0 ? (
        <p style={{ color: "#64748b" }}>No indicator measurements recorded for this product.</p>
      ) : (
        <div style={{ display: "grid", gap: "12px" }}>
          {indicators.map((item, idx) => {
            const val = item.observed_value ?? item.value;
            const isMissing = val === null || val === undefined || val === "";
            return (
              <div key={idx} style={{ padding: "16px", border: "1px solid #cbd5e1", borderRadius: "8px", backgroundColor: "#ffffff" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "8px" }}>
                  <strong style={{ fontSize: "16px", color: "#1e293b" }}>
                    {item.indicator_name || item.name}
                  </strong>
                  <span style={{
                    padding: "4px 10px",
                    borderRadius: "6px",
                    fontWeight: "bold",
                    backgroundColor: isMissing ? "#fef3c7" : "#dcfce7",
                    color: isMissing ? "#92400e" : "#166534"
                  }}>
                    {isMissing ? "Missing (Data unavailable in source)" : `${val} ${item.unit || ""}`}
                  </span>
                </div>
                <p style={{ margin: "8px 0 0 0", fontSize: "13px", color: "#64748b" }}>
                  <strong>Source:</strong> {item.source_name || "AGRIBALYSE 3.1"}
                  {item.retrieval_date ? ` • Retrieved: ${item.retrieval_date}` : ""}
                  {item.source_url && (
                    <> • <a href={item.source_url} target="_blank" rel="noreferrer" style={{ color: "#1b4332" }}>View Source</a></>
                  )}
                </p>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default ProductDetails;