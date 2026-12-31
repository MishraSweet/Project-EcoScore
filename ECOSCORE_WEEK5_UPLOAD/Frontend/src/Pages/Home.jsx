function Home({ onBrowseProducts }) {
  return (
    <div style={{ textAlign: "center", padding: "32px 16px" }}>
      <h1 style={{ color: "#1b4332", fontSize: "32px", marginBottom: "12px" }}>
        Understand the Environmental Impact of Your Food
      </h1>
      <p style={{ color: "#475569", fontSize: "16px", maxWidth: "650px", margin: "0 auto 24px auto", lineHeight: "1.6" }}>
        EcoScore helps you explore verified environmental measurements—Water Use, Energy Use, and Waste Generated—sourced transparently from AGRIBALYSE 3.1.
      </p>
      <button
        onClick={onBrowseProducts}
        style={{ padding: "12px 24px", backgroundColor: "#1b4332", color: "white", fontSize: "16px", border: "none", borderRadius: "8px", cursor: "pointer" }}
      >
        Browse Products
      </button>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "16px", marginTop: "40px", textAlign: "left" }}>
        <div style={{ padding: "16px", backgroundColor: "#f8fafc", borderRadius: "8px", border: "1px solid #e2e8f0" }}>
          <h3 style={{ margin: "0 0 8px 0", color: "#1b4332" }}>1. Verified Data</h3>
          <p style={{ margin: 0, color: "#64748b", fontSize: "14px" }}>Every indicator value is linked to official scientific records with exact measurement units.</p>
        </div>
        <div style={{ padding: "16px", backgroundColor: "#f8fafc", borderRadius: "8px", border: "1px solid #e2e8f0" }}>
          <h3 style={{ margin: "0 0 8px 0", color: "#1b4332" }}>2. Transparent Missing Data</h3>
          <p style={{ margin: 0, color: "#64748b", fontSize: "14px" }}>Unavailable measurements are clearly shown as missing rather than guessed or replaced with zero.</p>
        </div>
        <div style={{ padding: "16px", backgroundColor: "#f8fafc", borderRadius: "8px", border: "1px solid #e2e8f0" }}>
          <h3 style={{ margin: "0 0 8px 0", color: "#1b4332" }}>3. Clear Comparison</h3>
          <p style={{ margin: 0, color: "#64748b", fontSize: "14px" }}>Browse food products and inspect their environmental footprint before making choices.</p>
        </div>
      </div>
    </div>
  );
}

export default Home;