function Navbar() {
  return (
    <nav style={{ padding: "14px 24px", backgroundColor: "#1b4332", color: "white", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <h2 style={{ margin: 0 }}>🌱 EcoScore</h2>
      <div style={{ display: "flex", gap: "18px" }}>
        <span>Home</span>
        <span>Products</span>
        <span>Compare</span>
      </div>
    </nav>
  );
}

export default Navbar;