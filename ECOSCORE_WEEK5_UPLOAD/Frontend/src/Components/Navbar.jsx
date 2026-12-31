function Navbar({ currentPage, onNavigate }) {
  const linkStyle = (page) => ({
    cursor: "pointer",
    padding: "6px 12px",
    borderRadius: "6px",
    backgroundColor: currentPage === page ? "#2d6a4f" : "transparent",
    fontWeight: currentPage === page ? "bold" : "normal",
    color: "white",
    border: "none",
    fontSize: "15px",
  });

  return (
    <nav
      style={{
        padding: "14px 24px",
        backgroundColor: "#1b4332",
        color: "white",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <h2
        onClick={() => onNavigate("home")}
        style={{ margin: 0, cursor: "pointer" }}
      >
        EcoScore
      </h2>
      <div style={{ display: "flex", gap: "12px" }}>
        <button
          type="button"
          onClick={() => onNavigate("home")}
          style={linkStyle("home")}
        >
          Home
        </button>
        <button
          type="button"
          onClick={() => onNavigate("products")}
          style={linkStyle("products")}
        >
          Products
        </button>
        <button
          type="button"
          onClick={() => onNavigate("compare")}
          style={linkStyle("compare")}
        >
          Compare
        </button>
      </div>
    </nav>
  );
}

export default Navbar;