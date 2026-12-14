import { useState } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import ProductCatalogue from "./pages/ProductCatalogue";
import ProductDetails from "./pages/ProductDetails";

const API_BASE_URL = "http://127.0.0.1:5000";

function App() {
  const [currentPage, setCurrentPage] = useState("home");
  const [selectedProductId, setSelectedProductId] = useState(null);

  const handleSelectProduct = (productId) => {
    setSelectedProductId(productId);
    setCurrentPage("details");
  };

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", backgroundColor: "#ffffff" }}>
      <Navbar currentPage={currentPage} onNavigate={setCurrentPage} />
      <main style={{ flex: 1, maxWidth: "960px", width: "100%", margin: "0 auto", padding: "16px" }}>
        {currentPage === "home" && (
          <Home onBrowseProducts={() => setCurrentPage("products")} />
        )}
        {currentPage === "products" && (
          <ProductCatalogue
            apiBaseUrl={API_BASE_URL}
            onSelectProduct={handleSelectProduct}
          />
        )}
        {currentPage === "details" && (
          <ProductDetails
            apiBaseUrl={API_BASE_URL}
            productId={selectedProductId}
            onBack={() => setCurrentPage("products")}
          />
        )}
        {currentPage === "compare" && (
          <div style={{ padding: "24px", textAlign: "center" }}>
            <h2>Compare Products</h2>
            <p style={{ color: "#64748b" }}>Side-by-side EcoScore comparison will be available in Week 5.</p>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}

export default App;