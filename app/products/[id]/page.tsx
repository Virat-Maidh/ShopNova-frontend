"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import api from "@/lib/api";

type Product = {
  _id: string;
  title: string;
  description: string;
  price: number;
  image?: string;
};

export default function ProductDetailPage() {
  const router = useRouter();
  const params = useParams();
  const id = params?.id as string;

  // State Management
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [cartCount, setCartCount] = useState(0);

  // Custom UI Modals State
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [alertConfig, setAlertConfig] = useState<{ message: string; type: "success" | "error" } | null>(null);

  useEffect(() => {
    if (id) fetchProduct();
    loadCartCount();
  }, [id]);

  const fetchProduct = async () => {
    try {
      const res = await api.get(`/products/${id}`);
      setProduct(res.data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const loadCartCount = () => {
    const cart = JSON.parse(localStorage.getItem("cart") || "[]");
    const total = cart.reduce((sum: number, item: any) => sum + item.quantity, 0);
    setCartCount(total);
  };

  const showAlert = (message: string, type: "success" | "error" = "success") => {
    setAlertConfig({ message, type });
    setTimeout(() => setAlertConfig(null), 3000);
  };

  const addToCart = () => {
    if (!product) return;
    const cart = JSON.parse(localStorage.getItem("cart") || "[]");
    const existing = cart.find((item: any) => item._id === product._id);
    if (existing) {
      existing.quantity += 1;
    } else {
      cart.push({ ...product, quantity: 1 });
    }
    localStorage.setItem("cart", JSON.stringify(cart));
    loadCartCount();
    showAlert("Product Added To Cart!");
  };

  const executeDelete = async () => {
    try {
      await api.delete(`/products/${id}`);
      setIsDeleteModalOpen(false);
      showAlert("Deleted Successfully", "success");
      setTimeout(() => {
        router.push("/products");
      }, 1000); // 1 second buffer toast dekhne ke liye
    } catch (error) {
      console.log(error);
      showAlert("Failed to delete product", "error");
    }
  };

  return (
    <div className="page">
      {/* Navbar */}
      <nav className="navbar">
        <h2 className="logo" onClick={() => router.push("/products")}>ShopNova</h2>
        <div className="navLinks">
          <button onClick={() => router.push("/products")}>← Products</button>
          <button onClick={() => router.push("/cart")}>Cart ({cartCount})</button>
        </div>
      </nav>

      {/* Custom Dynamic Alert Notification */}
      {alertConfig && (
        <div className={`customAlert ${alertConfig.type}`}>
          <p>{alertConfig.message}</p>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {isDeleteModalOpen && (
        <div className="modalOverlay" onClick={() => setIsDeleteModalOpen(false)}>
          <div className="modalContent confirmModal" onClick={(e) => e.stopPropagation()}>
            <h3>Delete Product</h3>
            <p>Are you sure you want to delete this product? This action cannot be undone.</p>
            <div className="modalActions">
              <button className="cancelBtn" onClick={() => setIsDeleteModalOpen(false)}>
                Cancel
              </button>
              <button className="confirmDeleteBtn" onClick={executeDelete}>
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Container Core Wrap */}
      <div className="mainContent">
        <div className="container">
          {loading && (
            <div className="loadingWrapper">
              <div className="spinner"></div>
              <p className="loading">Fetching product details...</p>
            </div>
          )}

          {!loading && !product && (
            <div className="errorCard">
              <p className="notFound">Product not found.</p>
              <button className="backBtn" onClick={() => router.push("/products")}>Return to Shop</button>
            </div>
          )}

          {!loading && product && (
            <div className="detailCard">
              <div className="imageWrap">
                <img
                  src={product.image || "https://via.placeholder.com/800x500"}
                  alt={product.title}
                />
              </div>

              <div className="info">
                <h1>{product.title}</h1>
                <p className="description">{product.description || "No description provided."}</p>

                <div className="priceRow">
                  <span className="priceLabel">Price</span>
                  <span className="price">₹{product.price}</span>
                </div>

                <div className="actions">
                  <button className="cartBtn" onClick={addToCart}>
                    Add To Cart
                  </button>
                  <button className="deleteBtn" onClick={() => setIsDeleteModalOpen(true)}>
                    Delete Product
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Premium Level Footer */}
      <footer className="premiumFooter">
        <div className="footerContainer">
          <div className="footerGrid">
            
            {/* Brand Info */}
            <div className="footerColumn brandCol">
              <h2 className="footerLogo">ShopNova</h2>
              <p className="brandDesc">
                Your destination for ultimate tech, lifestyle, and global trends. Delivering premium quality right to your doorstep.
              </p>
              <div className="socialIcons">
                <span className="icon">FB</span>
                <span className="icon">TW</span>
                <span className="icon">IG</span>
                <span className="icon">LN</span>
              </div>
            </div>

            {/* Quick Links */}
            <div className="footerColumn">
              <h4>Quick Navigation</h4>
              <ul>
                <li onClick={() => router.push("/products")}>All Products</li>
                <li onClick={() => router.push("/cart")}>View Cart</li>
                <li>Track Order</li>
                <li>Support Desk</li>
              </ul>
            </div>

            {/* Support Rules */}
            <div className="footerColumn">
              <h4>Customer Support</h4>
              <ul>
                <li>Help Center</li>
                <li>Terms of Service</li>
                <li>Privacy Policy</li>
                <li>Contact Support</li>
              </ul>
            </div>

            {/* Newsletter */}
            <div className="footerColumn newsletterCol">
              <h4>Stay Updated</h4>
              <p>Subscribe to get notified about fresh drops, discounts, and exclusive tech deals.</p>
              <form className="newsletterForm" onSubmit={(e) => { e.preventDefault(); showAlert("Subscribed Successfully!"); }}>
                <input type="email" placeholder="Enter your email" required />
                <button type="submit">Join</button>
              </form>
            </div>

          </div>

          <hr className="footerDivider" />

          {/* Copyright Strip */}
          <div className="footerBottom">
            <p>&copy; {new Date().getFullYear()} ShopNova Inc. All rights reserved.</p>
            <div className="footerBottomLinks">
              <span>Security</span>
              <span>Sitemap</span>
            </div>
          </div>
        </div>
      </footer>

      <style jsx>{`
        .page {
          min-height: 100vh;
          background: #020617;
          display: flex;
          flex-direction: column;
        }
        .mainContent {
          flex: 1;
        }
        .navbar {
          height: 70px;
          background: #0f172a;
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 0 30px;
          border-bottom: 1px solid #1e293b;
        }
        .logo { color: white; margin: 0; cursor: pointer; }
        .navLinks { display: flex; gap: 10px; }
        .navLinks button {
          background: #3b82f6;
          border: none;
          color: white;
          padding: 10px 15px;
          border-radius: 8px;
          cursor: pointer;
          font-weight: 500;
          transition: background 0.2s;
        }
        .navLinks button:hover { background: #2563eb; }
        
        .container {
          max-width: 1000px;
          margin: 60px auto;
          padding: 0 24px;
        }
        
        /* Premium Loading Skeleton / Spinner State */
        .loadingWrapper {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          margin-top: 100px;
          gap: 15px;
        }
        .spinner {
          width: 40px;
          height: 40px;
          border: 4px solid #1e293b;
          border-top: 4px solid #3b82f6;
          border-radius: 50%;
          animation: spin 1s linear infinite;
        }
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        .loading { color: #94a3b8; font-size: 16px; margin: 0; }

        /* Error States */
        .errorCard {
          background: #0f172a;
          border: 1px solid #1e293b;
          padding: 40px;
          border-radius: 16px;
          text-align: center;
        }
        .notFound { color: #94a3b8; font-size: 18px; margin-bottom: 20px; }
        .backBtn {
          background: #3b82f6; color: white; border: none; padding: 12px 24px;
          border-radius: 8px; cursor: pointer; font-weight: 500;
        }

        /* Detail Card Grid Upgrade */
        .detailCard {
          background: #0f172a;
          border: 1px solid #1e293b;
          border-radius: 24px;
          overflow: hidden;
          display: grid;
          grid-template-columns: 1.1fr 0.9fr;
          gap: 0;
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
        }
        .imageWrap {
          overflow: hidden;
          max-height: 520px;
          border-right: 1px solid #1e293b;
          background: #020617;
        }
        .imageWrap img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.3s ease;
        }
        .detailCard:hover .imageWrap img {
          transform: scale(1.02);
        }
        .info {
          padding: 45px;
          display: flex;
          flex-direction: column;
          justify-content: center;
          gap: 20px;
        }
        .info h1 {
          color: white;
          font-size: 32px;
          margin: 0;
          line-height: 1.2;
          font-weight: 700;
        }
        .description {
          color: #94a3b8;
          font-size: 15px;
          line-height: 1.7;
          margin: 0;
        }
        .priceRow {
          margin-top: 10px;
          display: flex;
          flex-direction: column;
          gap: 4px;
        }
        .priceLabel {
          color: #64748b;
          font-size: 13px;
          text-transform: uppercase;
          letter-spacing: 1px;
        }
        .price {
          color: #22c55e;
          font-size: 36px;
          font-weight: 800;
        }
        .actions {
          display: flex;
          flex-direction: column;
          gap: 12px;
          margin-top: 15px;
        }
        .cartBtn, .deleteBtn {
          border: none;
          padding: 16px;
          border-radius: 12px;
          color: white;
          font-size: 15px;
          font-weight: 600;
          cursor: pointer;
          transition: background 0.2s, transform 0.1s;
        }
        .cartBtn { background: #3b82f6; }
        .cartBtn:hover { background: #2563eb; }
        .cartBtn:active { transform: scale(0.99); }
        .deleteBtn { background: #ef4444; }
        .deleteBtn:hover { background: #dc2626; }
        .deleteBtn:active { transform: scale(0.99); }

        /* Shared Custom Modal Mechanics */
        .modalOverlay {
          position: fixed;
          top: 0; left: 0;
          width: 100%; height: 100%;
          background: rgba(0, 0, 0, 0.75);
          display: flex;
          justify-content: center;
          align-items: center;
          z-index: 1000;
          backdrop-filter: blur(4px);
        }
        .modalContent {
          background: #0f172a;
          border: 1px solid #1e293b;
          padding: 30px;
          border-radius: 16px;
          width: 100%;
          max-width: 450px;
          color: white;
          box-shadow: 0 20px 25px -5px rgb(0 0 0 / 0.5);
        }
        .confirmModal p { color: #94a3b8; line-height: 1.6; margin-bottom: 25px; font-size: 15px; }
        .modalContent h3 { margin-top: 0; margin-bottom: 15px; color: white; font-size: 20px; }
        .modalActions { display: flex; gap: 12px; }
        .cancelBtn, .confirmDeleteBtn {
          flex: 1; padding: 12px; border: none; border-radius: 8px; cursor: pointer; font-weight: 500;
        }
        .cancelBtn { background: #334155; color: white; }
        .cancelBtn:hover { background: #475569; }
        .confirmDeleteBtn { background: #ef4444; color: white; }
        .confirmDeleteBtn:hover { background: #dc2626; }

        /* Floating Custom Toast Alerts */
        .customAlert {
          position: fixed;
          top: 20px; right: 20px;
          padding: 15px 25px; border-radius: 8px;
          color: white; z-index: 2000;
          box-shadow: 0 10px 15px -3px rgb(0 0 0 / 0.3);
          animation: slideIn 0.3s ease-out;
          font-weight: 500;
        }
        .customAlert.success { background: #16a34a; border-left: 5px solid #22c55e; }
        .customAlert.error { background: #dc2626; border-left: 5px solid #ef4444; }
        .customAlert p { margin: 0; color: white; }

        @keyframes slideIn {
          from { transform: translateX(100%); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }

        /* PREMIUM FOOTER STYLING */
        .premiumFooter {
          background: #0f172a;
          border-top: 1px solid #1e293b;
          padding: 60px 0 30px 0;
          color: #94a3b8;
          margin-top: auto;
        }
        .footerContainer { max-width: 1200px; margin: 0 auto; padding: 0 30px; }
        .footerGrid { display: grid; grid-template-columns: 2fr 1fr 1fr 2fr; gap: 40px; }
        .footerColumn h4 {
          color: white; font-size: 16px; margin-top: 0; margin-bottom: 20px;
          font-weight: 600; letter-spacing: 0.5px;
        }
        .footerColumn ul { list-style: none; padding: 0; margin: 0; }
        .footerColumn ul li { margin-bottom: 12px; cursor: pointer; transition: color 0.2s; font-size: 14px; }
        .footerColumn ul li:hover { color: #3b82f6; }
        .brandCol .footerLogo { color: white; margin-top: 0; margin-bottom: 15px; font-size: 24px; }
        .brandDesc { line-height: 1.6; margin-bottom: 20px; }
        .socialIcons { display: flex; gap: 12px; }
        .socialIcons .icon {
          background: #1e293b; color: white; width: 35px; height: 35px; border-radius: 50%;
          display: flex; align-items: center; justify-content: center; font-size: 11px;
          font-weight: bold; cursor: pointer; transition: background 0.2s, transform 0.2s;
          border: 1px solid #334155;
        }
        .socialIcons .icon:hover { background: #3b82f6; transform: translateY(-2px); }
        .newsletterCol p { line-height: 1.5; margin-bottom: 15px; }
        .newsletterForm { display: flex; gap: 8px; }
        .newsletterForm input {
          background: #1e293b; border: 1px solid #334155; padding: 12px;
          border-radius: 8px; color: white; flex: 1; outline: none; font-size: 14px;
        }
        .newsletterForm input:focus { border-color: #3b82f6; }
        .newsletterForm button {
          background: #3b82f6; color: white; border: none; padding: 0 20px;
          border-radius: 8px; cursor: pointer; font-weight: 500; transition: background 0.2s;
        }
        .newsletterForm button:hover { background: #2563eb; }
        .footerDivider { border: 0; border-top: 1px solid #1e293b; margin: 40px 0 25px 0; }
        .footerBottom { display: flex; justify-content: space-between; align-items: center; font-size: 13px; }
        .footerBottom p { margin: 0; }
        .footerBottomLinks { display: flex; gap: 20px; }
        .footerBottomLinks span { cursor: pointer; }
        .footerBottomLinks span:hover { color: white; }

        /* Responsive Breakpoints */
        @media (max-width: 900px) {
          .detailCard { grid-template-columns: 1fr; }
          .imageWrap { max-height: 340px; border-right: none; border-bottom: 1px solid #1e293b; }
          .info { padding: 30px; }
          .footerGrid { grid-template-columns: 1fr 1fr; gap: 30px; }
        }
        @media (max-width: 600px) {
          .footerGrid { grid-template-columns: 1fr; }
          .footerBottom { flex-direction: column; gap: 15px; text-align: center; }
        }
      `}</style>
    </div>
  );
}