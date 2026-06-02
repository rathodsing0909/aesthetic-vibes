import { useState, useEffect } from "react";

import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import MainProducts from "./components/MainProducts";
import SmallProducts from "./components/SmallProducts";
import ProductModal from "./components/ProductModal";
import CartDrawer from "./components/CartDrawer";
import WhyUs from "./components/WhyUs";
import Footer from "./components/Footer";
import FloatingButtons from "./components/FloatingButtons";
import Loader from "./components/Loader";
import SuccessPopup from "./components/SuccessPopup";

export default function App() {
  // States
  const [cartOpen, setCartOpen] = useState(false);

  const [productModal, setProductModal] =
    useState(false);

  const [selectedProduct, setSelectedProduct] =
    useState(null);

  const [quantity, setQuantity] = useState(1);

  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    address: "",
    nearby: "",
  });

  const [loading, setLoading] =
    useState(true);

  const [showSuccess, setShowSuccess] =
    useState(false);

  // Loader Effect
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1800);

    return () => clearTimeout(timer);
  }, []);

  // Loading Screen
  if (loading) {
    return <Loader />;
  }

  return (
    <div className="bg-[#050505] text-white min-h-screen">

      <Navbar />

      <HeroSection />

      <MainProducts
        setSelectedProduct={
          setSelectedProduct
        }
        setProductModal={
          setProductModal
        }
      />

      <SmallProducts
        setSelectedProduct={
          setSelectedProduct
        }
        setProductModal={
          setProductModal
        }
      />

      <ProductModal
        open={productModal}
        product={selectedProduct}
        onClose={() =>
          setProductModal(false)
        }
        setCartOpen={setCartOpen}
      />

      <CartDrawer
        cartOpen={cartOpen}
        setCartOpen={setCartOpen}
        product={selectedProduct}
        quantity={quantity}
        setQuantity={setQuantity}
        formData={formData}
        setFormData={setFormData}
        setShowSuccess={
          setShowSuccess
        }
      />

      <SuccessPopup
        show={showSuccess}
        setShow={setShowSuccess}
      />

      <WhyUs />

      <Footer />

      <FloatingButtons
        setCartOpen={setCartOpen}
      />

    </div>
  );
}