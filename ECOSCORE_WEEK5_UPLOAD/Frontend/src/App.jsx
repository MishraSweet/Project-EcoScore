import { useState } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import ProductCatalogue from "./pages/ProductCatalogue";
import ProductDetails from "./pages/ProductDetails";
import CompareProducts from "./pages/CompareProducts";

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
          <ProductCatalogue onSelectProduct={handleSelectProduct} />
        )}
        {currentPage === "details" && (
          <ProductDetails
            productId={selectedProductId}
            onBack={() => setCurrentPage("products")}
          />
        )}
        {currentPage === "compare" && <CompareProducts />}
      </main>
      <Footer />
    </div>
  );
}

export default App;