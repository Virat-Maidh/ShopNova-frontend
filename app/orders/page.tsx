"use client";

import Link from "next/link";
import { useState } from "react";

export default function OrdersPage() {
  const [isLoggedIn, setIsLoggedIn] = useState(true);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState("all");

  const currentUser = {
    name: "Jane Doe",
    email: "jane@example.com",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100"
  };

  // Mock Orders Data
  const orders = [
    {
      id: "ORD-98432",
      date: "June 08, 2026",
      status: "Delivered",
      total: "$299.00",
      items: [
        {
          name: "Premium Wireless Headphones",
          quantity: 1,
          price: "$199.00",
          image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=150"
        },
        {
          name: "Minimalist Leather Wallet",
          quantity: 1,
          price: "$100.00",
          image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=150"
        }
      ]
    },
    {
      id: "ORD-43210",
      date: "June 02, 2026",
      status: "Shipped",
      total: "$85.00",
      items: [
        {
          name: "Ergonomic Desk Mouse",
          quantity: 1,
          price: "$85.00",
          image: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=150"
        }
      ]
    },
    {
      id: "ORD-12094",
      date: "May 28, 2026",
      status: "Processing",
      total: "$1,249.00",
      items: [
        {
          name: "UltraWide 34\" Gaming Monitor",
          quantity: 1,
          price: "$1,249.00",
          image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=150"
        }
      ]
    }
  ];

  const handleLogout = () => {
    setIsLoggedIn(false);
    setIsModalOpen(false);
    setIsDropdownOpen(false);
  };

  const filteredOrders = activeFilter === "all" 
    ? orders 
    : orders.filter(order => order.status.toLowerCase() === activeFilter);

  return (
    <div className="container">
      {/* Navbar */}
      <nav className="navbar">
        <div className="logo">
          <Link href="/" style={{ color: 'white', textDecoration: 'none' }}>ShopNova</Link>
        </div>

        <div className="navActions">
          <div className="links">
            <Link href="/products">Products</Link>
            {!isLoggedIn && (
              <>
                <Link href="/login">Login</Link>
                <Link href="/register">Register</Link>
              </>
            )}
          </div>

          {isLoggedIn && (
            <div className="avatarContainer">
              <button 
                className="avatarBtn" 
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              >
                <span className="headerUserName">{currentUser.name}</span>
                <img src={currentUser.avatar} alt="User Avatar" />
              </button>

              {isDropdownOpen && (
                <div className="dropdown">
                  <div className="dropdownHeader">
                    <p className="userName">{currentUser.name}</p>
                    <p className="userEmail">{currentUser.email}</p>
                  </div>
                  <hr className="dropdownDivider" />
                  <Link href="/profile" className="dropdownItem">My Profile</Link>
                  <Link href="/orders" className="dropdownItem">Orders</Link>
                  <button onClick={() => setIsModalOpen(true)} className="dropdownItem logoutBtn">
                    Logout
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </nav>

      {/* Main Orders Content */}
      <main className="ordersWrapper">
        <div className="pageHeader">
          <h1>Your Orders</h1>
          <p>Manage, track, and look through your purchase history.</p>
        </div>

        {/* Filter Navigation */}
        <div className="filterTabs">
          {["all", "processing", "shipped", "delivered"].map((tab) => (
            <button
              key={tab}
              className={`tabBtn ${activeFilter === tab ? "activeTab" : ""}`}
              onClick={() => setActiveFilter(tab)}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        {/* Orders List Container */}
        <div className="ordersList">
          {filteredOrders.length === 0 ? (
            <div className="emptyOrders">
              <h3>No orders found</h3>
              <p>Looks like you don't have any orders under this category.</p>
              <Link href="/products" className="primaryBtn compactBtn">Shop Products</Link>
            </div>
          ) : (
            filteredOrders.map((order) => (
              <div key={order.id} className="orderCard">
                {/* Card Header */}
                <div className="orderCardHeader">
                  <div className="metaGroup">
                    <div>
                      <span className="metaLabel">Order Placed</span>
                      <span className="metaValue">{order.date}</span>
                    </div>
                    <div>
                      <span className="metaLabel">Order ID</span>
                      <span className="metaValue specId">{order.id}</span>
                    </div>
                    <div>
                      <span className="metaLabel">Total Amount</span>
                      <span className="metaValue totalHighlight">{order.total}</span>
                    </div>
                  </div>
                  <div>
                    <span className={`statusBadge ${order.status.toLowerCase()}`}>
                      {order.status}
                    </span>
                  </div>
                </div>

                {/* Card Items List */}
                <div className="orderItems">
                  {order.items.map((item, idx) => (
                    <div key={idx} className="productRow">
                      <img src={item.image} alt={item.name} className="productImg" />
                      <div className="productDetails">
                        <h4>{item.name}</h4>
                        <p>Quantity: {item.quantity}</p>
                      </div>
                      <div className="productPrice">
                        <span>{item.price}</span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Card Footer Actions */}
                <div className="orderCardFooter">
                  <button className="secondaryBtn smallBtn">View Invoice</button>
                  <button className="primaryBtn smallBtn">Track Package</button>
                </div>
              </div>
            ))
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="footerGrid">
          <div className="footerBrand">
            <h2>ShopNova</h2>
            <p>Premium online shopping experience with secure payments and fast delivery.</p>
            <div className="socials">
              <a href="#">📘</a><a href="#">📸</a><a href="#">🐦</a><a href="#">💼</a>
            </div>
          </div>
          <div>
            <h4>Quick Links</h4>
            <ul>
              <li><Link href="/">Home</Link></li>
              <li><Link href="/products">Products</Link></li>
            </ul>
          </div>
          <div>
            <h4>Categories</h4>
            <ul>
              <li>Electronics</li>
              <li>Fashion</li>
              <li>Accessories</li>
            </ul>
          </div>
          <div>
            <h4>Newsletter</h4>
            <p className="newsletterText">Subscribe for updates.</p>
            <div className="newsletter">
              <input type="email" placeholder="Enter email" />
              <button>Subscribe</button>
            </div>
          </div>
        </div>
        <div className="footerBottom">
          <span>© 2026 ShopNova. All Rights Reserved.</span>
          <span>Built with Next.js • TypeScript • NestJS</span>
        </div>
      </footer>

      {/* Logout Modal */}
      {isModalOpen && (
        <div className="modalOverlay" onClick={() => setIsModalOpen(false)}>
          <div className="modalContent" onClick={(e) => e.stopPropagation()}>
            <h3>Confirm Logout</h3>
            <p>Are you sure you want to log out?</p>
            <div className="modalActions">
              <button className="cancelModalBtn" onClick={() => setIsModalOpen(false)}>Cancel</button>
              <button className="confirmLogoutBtn" onClick={handleLogout}>Logout</button>
            </div>
          </div>
        </div>
      )}

      {/* Scoped Styles */}
      <style jsx>{`
        .container {
          min-height: 100vh;
          background: linear-gradient(135deg, #020617, #0f172a, #111827);
          font-family: system-ui, -apple-system, sans-serif;
          color: white;
        }

        .navbar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 20px 60px;
          border-bottom: 1px solid #1e293b;
          backdrop-filter: blur(10px);
          position: relative;
          z-index: 10;
        }

        .logo {
          font-size: 30px;
          font-weight: 700;
        }

        .navActions {
          display: flex;
          align-items: center;
          gap: 30px;
        }

        .links {
          display: flex;
          gap: 25px;
        }

        .links a {
          color: #cbd5e1;
          text-decoration: none;
          font-weight: 500;
          transition: 0.3s;
        }

        .links a:hover { color: white; }

        /* Avatar System */
        .avatarContainer { position: relative; }
        .avatarBtn {
          background: none;
          border: none;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .headerUserName {
          color: #e2e8f0;
          font-weight: 500;
          font-size: 15px;
        }
        .avatarBtn img {
          width: 42px;
          height: 42px;
          border-radius: 50%;
          border: 2px solid #334155;
          object-fit: cover;
        }

        /* Dropdown Box */
        .dropdown {
          position: absolute;
          right: 0;
          top: 55px;
          background: #0f172a;
          border: 1px solid #1e293b;
          border-radius: 12px;
          width: 220px;
          padding: 8px;
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.5);
          display: flex;
          flex-direction: column;
          z-index: 20;
        }
        .dropdownHeader { padding: 10px 12px; }
        .userName { font-weight: 600; font-size: 14px; margin: 0; }
        .userEmail { color: #64748b; font-size: 12px; margin: 4px 0 0; }
        .dropdownDivider { border: 0; border-top: 1px solid #1e293b; margin: 6px 0; }
        .dropdownItem {
          color: #cbd5e1;
          padding: 10px 12px;
          text-decoration: none;
          font-size: 14px;
          border-radius: 8px;
          background: none;
          border: none;
          cursor: pointer;
          text-align: left;
        }
        .dropdownItem:hover { background: #1e293b; color: white; }
        .logoutBtn { color: #f87171; }
        .logoutBtn:hover { background: rgba(239, 68, 68, 0.1); }

        /* Orders Page Layout */
        .ordersWrapper {
          max-width: 1000px;
          margin: 0 auto;
          padding: 60px 20px;
        }

        .pageHeader h1 {
          font-size: 36px;
          margin-bottom: 8px;
        }

        .pageHeader p {
          color: #94a3b8;
          font-size: 16px;
        }

        /* Filter Tabs */
        .filterTabs {
          display: flex;
          gap: 10px;
          border-bottom: 1px solid #1e293b;
          margin-top: 40px;
          padding-bottom: 12px;
        }

        .tabBtn {
          background: none;
          border: none;
          color: #94a3b8;
          padding: 8px 16px;
          font-weight: 500;
          cursor: pointer;
          border-radius: 8px;
          transition: 0.2s;
        }

        .tabBtn:hover {
          color: white;
          background: #1e293b;
        }

        .activeTab {
          color: white !important;
          background: #3b82f6 !important;
        }

        /* Orders Main List */
        .ordersList {
          margin-top: 30px;
          display: flex;
          flex-direction: column;
          gap: 25px;
        }

        .orderCard {
          background: rgba(15, 23, 42, 0.6);
          border: 1px solid #1e293b;
          border-radius: 16px;
          overflow: hidden;
        }

        .orderCardHeader {
          background: #0f172a;
          padding: 20px;
          border-bottom: 1px solid #1e293b;
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 15px;
        }

        .metaGroup {
          display: flex;
          gap: 40px;
          flex-wrap: wrap;
        }

        .metaLabel {
          display: block;
          font-size: 12px;
          color: #64748b;
          text-transform: uppercase;
          margin-bottom: 4px;
          letter-spacing: 0.5px;
        }

        .metaValue {
          font-size: 14px;
          color: #cbd5e1;
          font-weight: 500;
        }

        .specId { color: #60a5fa; font-family: monospace; }
        .totalHighlight { color: white; font-weight: 600; }

        /* Status Badges */
        .statusBadge {
          padding: 6px 14px;
          border-radius: 20px;
          font-size: 13px;
          font-weight: 600;
        }

        .delivered { background: rgba(34, 197, 94, 0.15); color: #4ade80; border: 1px solid rgba(34, 197, 94, 0.3); }
        .shipped { background: rgba(59, 130, 246, 0.15); color: #60a5fa; border: 1px solid rgba(59, 130, 246, 0.3); }
        .processing { background: rgba(234, 179, 8, 0.15); color: #facc15; border: 1px solid rgba(234, 179, 8, 0.3); }

        /* Items Grid */
        .orderItems {
          padding: 10px 20px;
        }

        .productRow {
          display: flex;
          align-items: center;
          gap: 20px;
          padding: 15px 0;
          border-bottom: 1px solid #1e293b;
        }

        .productRow:last-child {
          border-bottom: none;
        }

        .productImg {
          width: 70px;
          height: 70px;
          object-fit: cover;
          border-radius: 10px;
          border: 1px solid #334155;
        }

        .productDetails {
          flex: 1;
        }

        .productDetails h4 {
          margin: 0 0 5px 0;
          font-size: 16px;
          color: white;
        }

        .productDetails p {
          margin: 0;
          color: #64748b;
          font-size: 14px;
        }

        .productPrice {
          font-weight: 600;
          color: #cbd5e1;
        }

        /* Order Card Footer Actions */
        .orderCardFooter {
          background: rgba(15, 23, 42, 0.3);
          padding: 15px 20px;
          display: flex;
          justify-content: flex-end;
          gap: 15px;
          border-top: 1px solid #1e293b;
        }

        /* Universal Buttons System */
        .primaryBtn, .secondaryBtn {
          text-decoration: none;
          font-weight: 600;
          border-radius: 10px;
          cursor: pointer;
          transition: 0.2s;
        }

        .primaryBtn { background: #3b82f6; color: white; border: none; }
        .primaryBtn:hover { background: #2563eb; }
        .secondaryBtn { border: 1px solid #334155; color: white; background: none; }
        .secondaryBtn:hover { background: #1e293b; }

        .smallBtn { padding: 8px 18px; font-size: 14px; }
        .compactBtn { padding: 10px 20px; display: inline-block; margin-top: 15px; }

        /* Empty Area Placeholder */
        .emptyOrders {
          text-align: center;
          padding: 65px 20px;
          background: rgba(15, 23, 42, 0.4);
          border: 1px dashed #334155;
          border-radius: 16px;
        }
        .emptyOrders h3 { margin: 0 0 8px 0; font-size: 20px; }
        .emptyOrders p { color: #64748b; margin: 0; }

        /* Modal System */
        .modalOverlay {
          position: fixed;
          top: 0; left: 0; width: 100%; height: 100%;
          background: rgba(2, 6, 23, 0.7); backdrop-filter: blur(4px);
          display: flex; align-items: center; justify-content: center; z-index: 100;
        }
        .modalContent {
          background: #0f172a; border: 1px solid #1e293b; padding: 30px;
          border-radius: 16px; max-width: 400px; width: 90%; text-align: center;
        }
        .modalActions { display: flex; gap: 12px; justify-content: center; margin-top: 20px; }
        .cancelModalBtn { background: #1e293b; color: white; border: 1px solid #334155; padding: 10px 20px; border-radius: 8px; cursor: pointer; }
        .confirmLogoutBtn { background: #ef4444; color: white; border: none; padding: 10px 20px; border-radius: 8px; cursor: pointer; }

        /* Footer Element */
        .footer {
          margin-top: 100px;
          background: linear-gradient(180deg, rgba(15, 23, 42, 0.95), rgba(2, 6, 23, 1));
          border-top: 1px solid #1e293b; padding: 80px 60px 30px;
        }
        .footerGrid { max-width: 1400px; margin: auto; display: grid; grid-template-columns: 2fr 1fr 1fr 1.5fr; gap: 50px; }
        .footerBrand h2 { font-size: 32px; margin-bottom: 15px; }
        .footerBrand p { color: #94a3b8; line-height: 1.8; max-width: 400px; }
        .socials { display: flex; gap: 15px; margin-top: 25px; }
        .socials a { width: 45px; height: 45px; display: flex; align-items: center; justify-content: center; background: #0f172a; border: 1px solid #334155; border-radius: 12px; text-decoration: none; font-size: 20px; }
        .footer h4 { margin-bottom: 20px; font-size: 18px; }
        .footer ul { list-style: none; padding: 0; }
        .footer ul li { margin-bottom: 12px; }
        .footer ul li a { color: #94a3b8; text-decoration: none; }
        .newsletterText { color: #94a3b8; margin-bottom: 15px; }
        .newsletter { display: flex; gap: 10px; }
        .newsletter input { flex: 1; background: #0f172a; border: 1px solid #334155; color: white; padding: 14px; border-radius: 12px; outline: none; }
        .newsletter button { background: linear-gradient(135deg, #3b82f6, #2563eb); border: none; color: white; padding: 14px 20px; border-radius: 12px; cursor: pointer; font-weight: 600; }
        .footerBottom { max-width: 1400px; margin: 60px auto 0; padding-top: 25px; border-top: 1px solid #1e293b; display: flex; justify-content: space-between; color: #64748b; font-size: 14px; }

        /* Media Queries */
        @media (max-width: 900px) {
          .navbar { flex-direction: column; gap: 15px; padding: 20px; }
          .navActions { flex-direction: column; gap: 15px; }
          .metaGroup { gap: 20px; }
          .orderCardHeader { flex-direction: column; align-items: flex-start; }
          .footerGrid { grid-template-columns: 1fr; gap: 35px; }
          .footerBottom { flex-direction: column; gap: 10px; text-align: center; }
          .newsletter { flex-direction: column; }
        }
      `}</style>
    </div>
  );
}