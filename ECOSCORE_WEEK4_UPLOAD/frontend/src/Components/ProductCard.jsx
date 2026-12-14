function ProductCard({ product, onSelectProduct }) {
  return (
    <div style={{ border: "1px solid #cbd5e1", borderRadius: "8px", padding: "16px", backgroundColor: "#ffffff" }}>
      <h3 style={{ margin: "0 0 8px 0", color: "#1e293b" }}>{product.name}</h3>
      <p style={{ margin: "0 0 12px 0", color: "#64748b", fontSize: "14px" }}>
        Category: {product.category || "General"}
      </p>
      <button
        onClick={() => onSelectProduct && onSelectProduct(product.product_id)}
        style={{ padding: "8px 14px", backgroundColor: "#2d6a4f", color: "white", border: "none", borderRadius: "6px", cursor: "pointer" }}
      >
        View Details
      </button>
    </div>
  );
}

export default ProductCard;