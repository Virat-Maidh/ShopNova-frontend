"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import api from "@/lib/api";

type Product = {
  _id: string;
  title: string;
  description: string;
  price: number;
  image?: string;
  category?: string;
  rating?: number;
};

type CartItem = Product & { quantity: number };

export default function WishlistPage() {
  const router = useRouter();

  const [wishlistIds, setWishlistIds] = useState<string[]>([]);
  const [wishlistProducts, setWishlistProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [cartCount, setCartCount] = useState(0);
  const [alert, setAlert] = useState<{ message: string; type: "success" | "error" } | null>(null);
  const [selectAll, setSelectAll] = useState(false);
  const [selected, setSelected] = useState<string[]>([]);

  useEffect(() => {
    const ids: string[] = JSON.parse(localStorage.getItem("wishlist") || "[]");
    setWishlistIds(ids);
    const cart: CartItem[] = JSON.parse(localStorage.getItem("cart") || "[]");
    setCartItems(cart);
    setCartCount(cart.reduce((s, i) => s + i.quantity, 0));
    fetchWishlistProducts(ids);
  }, []);

  const fetchWishlistProducts = async (ids: string[]) => {
    setLoading(true);
    try {
      const res = await api.get("/products");
      const all: Product[] = res.data;
      const wishlisted = all
        .filter((p) => ids.includes(p._id))
        .map((p) => ({
          ...p,
          rating: p.rating ?? parseFloat((3.5 + Math.random() * 1.5).toFixed(1)),
        }));
      setWishlistProducts(wishlisted);
    } catch {
      // silently fail
    } finally {
      setLoading(false);
    }
  };

  const showAlert = (message: string, type: "success" | "error" = "success") => {
    setAlert({ message, type });
    setTimeout(() => setAlert(null), 3000);
  };

  const removeFromWishlist = (id: string) => {
    const updated = wishlistIds.filter((wid) => wid !== id);
    setWishlistIds(updated);
    setWishlistProducts((prev) => prev.filter((p) => p._id !== id));
    setSelected((prev) => prev.filter((sid) => sid !== id));
    localStorage.setItem("wishlist", JSON.stringify(updated));
    showAlert("Removed from wishlist");
  };

  const removeSelected = () => {
    const updated = wishlistIds.filter((id) => !selected.includes(id));
    setWishlistIds(updated);
    setWishlistProducts((prev) => prev.filter((p) => !selected.includes(p._id)));
    localStorage.setItem("wishlist", JSON.stringify(updated));
    setSelected([]);
    setSelectAll(false);
    showAlert(`${selected.length} item${selected.length > 1 ? "s" : ""} removed`);
  };

  const clearAll = () => {
    setWishlistIds([]);
    setWishlistProducts([]);
    setSelected([]);
    setSelectAll(false);
    localStorage.setItem("wishlist", JSON.stringify([]));
    showAlert("Wishlist cleared");
  };

  const addToCart = (product: Product) => {
    const cart: CartItem[] = JSON.parse(localStorage.getItem("cart") || "[]");
    const existing = cart.find((item) => item._id === product._id);
    let updated: CartItem[];
    if (existing) {
      updated = cart.map((item) =>
        item._id === product._id ? { ...item, quantity: item.quantity + 1 } : item
      );
    } else {
      updated = [...cart, { ...product, quantity: 1 }];
    }
    localStorage.setItem("cart", JSON.stringify(updated));
    setCartItems(updated);
    setCartCount(updated.reduce((s, i) => s + i.quantity, 0));
    showAlert(`"${product.title}" added to cart!`);
  };

  const addAllToCart = (ids?: string[]) => {
    const targets = ids
      ? wishlistProducts.filter((p) => ids.includes(p._id))
      : wishlistProducts;
    let cart: CartItem[] = JSON.parse(localStorage.getItem("cart") || "[]");
    targets.forEach((product) => {
      const existing = cart.find((item) => item._id === product._id);
      if (existing) {
        cart = cart.map((item) =>
          item._id === product._id ? { ...item, quantity: item.quantity + 1 } : item
        );
      } else {
        cart = [...cart, { ...product, quantity: 1 }];
      }
    });
    localStorage.setItem("cart", JSON.stringify(cart));
    setCartItems(cart);
    setCartCount(cart.reduce((s, i) => s + i.quantity, 0));
    showAlert(`${targets.length} item${targets.length > 1 ? "s" : ""} added to cart!`);
  };

  const toggleSelect = (id: string) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((sid) => sid !== id) : [...prev, id]
    );
  };

  const toggleSelectAll = () => {
    if (selectAll) {
      setSelected([]);
    } else {
      setSelected(wishlistProducts.map((p) => p._id));
    }
    setSelectAll(!selectAll);
  };

  const renderStars = (rating: number) => (
    <div className="stars">
      {[1, 2, 3, 4, 5].map((s) => (
        <span key={s} className={`star ${s <= Math.round(rating) ? "filled" : ""}`}>★</span>
      ))}
    </div>
  );

  const inCart = (id: string) => cartItems.some((item) => item._id === id);

  return (
    <div className="page">
      {/* ── NAVBAR ── */}
      <nav className="navbar">
        <h2 className="logo" onClick={() => router.push("/")}>ShopNova</h2>
        <div className="navLinks">
          <button onClick={() => router.push("/products")}>← Products</button>
          <button onClick={() => router.push("/cart")} className="cartBtn">
            🛒 {cartCount}
          </button>
        </div>
      </nav>

      {/* ── ALERT ── */}
      {alert && (
        <div className={`customAlert ${alert.type}`}>
          <p>{alert.message}</p>
        </div>
      )}

      {/* ── HERO HEADER ── */}
      <div className="heroHeader">
        <div className="heroInner">
          <div className="heroLeft">
            <span className="heroEyebrow">Your saved items</span>
            <h1 className="heroTitle">
              Wishlist
              <span className="heroBadge">{wishlistProducts.length}</span>
            </h1>
            <p className="heroSub">
              {wishlistProducts.length === 0
                ? "Nothing saved yet — go explore!"
                : `${wishlistProducts.length} item${wishlistProducts.length !== 1 ? "s" : ""} waiting for you`}
            </p>
          </div>
          {wishlistProducts.length > 0 && (
            <div className="heroActions">
              <button className="addAllBtn" onClick={() => addAllToCart()}>
                🛒 Add all to cart
              </button>
              <button className="clearBtn" onClick={clearAll}>
                Clear all
              </button>
            </div>
          )}
        </div>
      </div>

      {/* ── MAIN ── */}
      <main className="main">
        {loading ? (
          <div className="grid">
            {Array.from({ length: 4 }).map((_, i) => (
              <div className="skeletonCard" key={i}>
                <div className="skeletonImg shimmer" />
                <div className="skeletonBody">
                  <div className="skeletonLine shimmer" style={{ width: "65%" }} />
                  <div className="skeletonLine shimmer" style={{ width: "45%" }} />
                  <div className="skeletonLine shimmer" style={{ width: "55%" }} />
                </div>
              </div>
            ))}
          </div>
        ) : wishlistProducts.length === 0 ? (
          <div className="emptyState">
            <div className="emptyIcon">🤍</div>
            <h2>Your wishlist is empty</h2>
            <p>Save items you love by tapping the heart icon on any product.</p>
            <button onClick={() => router.push("/products")}>Browse Products</button>
          </div>
        ) : (
          <>
            {/* Bulk action bar */}
            <div className="bulkBar">
              <label className="checkboxLabel">
                <input
                  type="checkbox"
                  checked={selectAll}
                  onChange={toggleSelectAll}
                  className="checkbox"
                />
                <span>Select all</span>
              </label>
              {selected.length > 0 && (
                <div className="bulkActions">
                  <span className="selectedCount">{selected.length} selected</span>
                  <button className="bulkCartBtn" onClick={() => addAllToCart(selected)}>
                    Add selected to cart
                  </button>
                  <button className="bulkRemoveBtn" onClick={removeSelected}>
                    Remove selected
                  </button>
                </div>
              )}
            </div>

            <div className="grid">
              {wishlistProducts.map((item) => (
                <div
                  className={`card ${selected.includes(item._id) ? "cardSelected" : ""}`}
                  key={item._id}
                >
                  {/* Checkbox */}
                  <div className="cardCheckbox" onClick={(e) => e.stopPropagation()}>
                    <input
                      type="checkbox"
                      className="checkbox"
                      checked={selected.includes(item._id)}
                      onChange={() => toggleSelect(item._id)}
                    />
                  </div>

                  {/* Remove heart */}
                  <button
                    className="removeHeart"
                    onClick={() => removeFromWishlist(item._id)}
                    title="Remove from wishlist"
                  >
                    ❤️
                  </button>

                  {/* Category tag */}
                  {item.category && <span className="catTag">{item.category}</span>}

                  {/* Image */}
                  <div
                    className="imgWrap"
                    onClick={() => router.push(`/products/${item._id}`)}
                  >
                    <img
                      src={item.image || "https://via.placeholder.com/500"}
                      alt={item.title}
                    />
                    <div className="imgOverlay">View details →</div>
                  </div>

                  {/* Content */}
                  <div className="cardContent">
                    <h3
                      className="cardTitle"
                      onClick={() => router.push(`/products/${item._id}`)}
                    >
                      {item.title}
                    </h3>
                    <p className="cardDesc">{item.description}</p>
                    <div className="ratingRow">
                      {renderStars(item.rating || 0)}
                      <span className="ratingNum">{item.rating?.toFixed(1)}</span>
                    </div>
                    <div className="cardFooter">
                      <span className="price">₹{item.price.toLocaleString()}</span>
                      <button
                        className={`addCartBtn ${inCart(item._id) ? "inCart" : ""}`}
                        onClick={() => addToCart(item)}
                      >
                        {inCart(item._id) ? "✓ In Cart" : "Add to Cart"}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </main>

      <style jsx>{`
        * { box-sizing: border-box; }

        .page {
          min-height: 100vh;
          background: #020617;
          display: flex;
          flex-direction: column;
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
        }

        /* ── NAVBAR ── */
        .navbar {
          height: 70px;
          background: #0f172a;
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 0 24px;
          border-bottom: 1px solid #1e293b;
          position: sticky;
          top: 0;
          z-index: 100;
        }
        .logo { color: white; cursor: pointer; margin: 0; font-size: 20px; }
        .navLinks { display: flex; gap: 10px; }
        .navLinks button {
          background: #1e293b;
          border: 1px solid #334155;
          color: #94a3b8;
          padding: 9px 16px;
          border-radius: 8px;
          cursor: pointer;
          font-size: 14px;
          font-weight: 500;
          transition: all 0.2s;
        }
        .navLinks button:hover { color: white; border-color: #64748b; }
        .cartBtn { background: #7c3aed !important; border-color: #7c3aed !important; color: white !important; }

        /* ── ALERT ── */
        .customAlert {
          position: fixed; top: 20px; right: 20px;
          padding: 14px 22px; border-radius: 10px; color: white;
          z-index: 2000; box-shadow: 0 10px 30px rgba(0,0,0,0.4);
          animation: slideIn 0.3s ease-out; font-weight: 500; font-size: 14px;
        }
        .customAlert.success { background: #16a34a; border-left: 4px solid #22c55e; }
        .customAlert.error { background: #dc2626; border-left: 4px solid #ef4444; }
        .customAlert p { margin: 0; color: white; }
        @keyframes slideIn {
          from { transform: translateX(120%); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }

        /* ── HERO HEADER ── */
        .heroHeader {
          background: linear-gradient(135deg, #0f172a 0%, #1a0a2e 50%, #0f172a 100%);
          border-bottom: 1px solid #1e293b;
          padding: 48px 24px 40px;
          position: relative;
          overflow: hidden;
        }
        .heroHeader::before {
          content: '';
          position: absolute;
          top: -60px; right: -60px;
          width: 300px; height: 300px;
          background: radial-gradient(circle, rgba(236,72,153,0.12) 0%, transparent 70%);
          pointer-events: none;
        }
        .heroInner {
          max-width: 1100px;
          margin: 0 auto;
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          gap: 20px;
          flex-wrap: wrap;
        }
        .heroEyebrow {
          display: block;
          color: #ec4899;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 2px;
          text-transform: uppercase;
          margin-bottom: 10px;
        }
        .heroTitle {
          color: white;
          font-size: 42px;
          font-weight: 800;
          margin: 0 0 10px;
          letter-spacing: -1px;
          display: flex;
          align-items: center;
          gap: 14px;
        }
        .heroBadge {
          background: #ec4899;
          color: white;
          font-size: 18px;
          font-weight: 700;
          padding: 2px 12px;
          border-radius: 20px;
          letter-spacing: 0;
        }
        .heroSub { color: #64748b; margin: 0; font-size: 15px; }
        .heroActions { display: flex; gap: 10px; align-items: center; }
        .addAllBtn {
          background: #ec4899;
          color: white; border: none;
          padding: 12px 22px; border-radius: 10px;
          font-weight: 600; font-size: 14px;
          cursor: pointer; transition: background 0.2s, transform 0.15s;
        }
        .addAllBtn:hover { background: #db2777; transform: translateY(-1px); }
        .clearBtn {
          background: transparent;
          color: #64748b;
          border: 1px solid #334155;
          padding: 12px 18px; border-radius: 10px;
          font-size: 14px; cursor: pointer;
          transition: all 0.2s;
        }
        .clearBtn:hover { color: #ef4444; border-color: #ef4444; }

        /* ── MAIN ── */
        .main { flex: 1; max-width: 1100px; margin: 0 auto; width: 100%; padding: 30px 24px 60px; }

        /* ── BULK BAR ── */
        .bulkBar {
          display: flex;
          align-items: center;
          gap: 16px;
          margin-bottom: 20px;
          padding: 12px 16px;
          background: #0f172a;
          border: 1px solid #1e293b;
          border-radius: 10px;
          flex-wrap: wrap;
        }
        .checkboxLabel {
          display: flex; align-items: center; gap: 8px;
          color: #94a3b8; font-size: 14px; cursor: pointer;
        }
        .checkbox {
          width: 16px; height: 16px;
          accent-color: #ec4899;
          cursor: pointer;
        }
        .bulkActions { display: flex; align-items: center; gap: 10px; margin-left: auto; flex-wrap: wrap; }
        .selectedCount { color: #ec4899; font-size: 13px; font-weight: 600; }
        .bulkCartBtn {
          background: #3b82f6; color: white; border: none;
          padding: 8px 16px; border-radius: 8px;
          font-size: 13px; font-weight: 500; cursor: pointer;
        }
        .bulkRemoveBtn {
          background: transparent; color: #ef4444;
          border: 1px solid #ef4444;
          padding: 8px 16px; border-radius: 8px;
          font-size: 13px; cursor: pointer;
          transition: all 0.2s;
        }
        .bulkRemoveBtn:hover { background: #ef4444; color: white; }

        /* ── GRID ── */
        .grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
          gap: 22px;
        }

        /* ── SKELETON ── */
        .skeletonCard {
          background: #0f172a; border-radius: 16px;
          overflow: hidden; border: 1px solid #1e293b;
        }
        .skeletonImg { height: 220px; width: 100%; }
        .skeletonBody { padding: 18px; display: flex; flex-direction: column; gap: 12px; }
        .skeletonLine { height: 13px; border-radius: 6px; }
        .shimmer {
          background: linear-gradient(90deg, #1e293b 25%, #2d3f55 50%, #1e293b 75%);
          background-size: 200% 100%;
          animation: shimmer 1.4s infinite;
        }
        @keyframes shimmer {
          0% { background-position: 200% 0; }
          100% { background-position: -200% 0; }
        }

        /* ── CARD ── */
        .card {
          background: #0f172a;
          border-radius: 16px;
          overflow: hidden;
          border: 1px solid #1e293b;
          position: relative;
          transition: transform 0.18s, border-color 0.18s;
        }
        .card:hover { transform: translateY(-3px); border-color: #ec4899; }
        .cardSelected { border-color: #ec4899 !important; box-shadow: 0 0 0 2px rgba(236,72,153,0.25); }

        .cardCheckbox {
          position: absolute; top: 12px; left: 12px; z-index: 10;
        }
        .removeHeart {
          position: absolute; top: 10px; right: 10px; z-index: 10;
          background: rgba(0,0,0,0.6); border: none;
          border-radius: 50%; width: 36px; height: 36px;
          cursor: pointer; font-size: 16px;
          display: flex; align-items: center; justify-content: center;
          transition: transform 0.2s, background 0.2s;
        }
        .removeHeart:hover { transform: scale(1.15); background: rgba(239,68,68,0.7); }
        .catTag {
          position: absolute; top: 10px; left: 40px; z-index: 10;
          background: rgba(59,130,246,0.85);
          color: white; font-size: 11px; font-weight: 600;
          padding: 3px 10px; border-radius: 12px;
        }

        .imgWrap {
          position: relative; overflow: hidden;
          height: 220px; cursor: pointer;
        }
        .imgWrap img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.3s; }
        .card:hover .imgWrap img { transform: scale(1.04); }
        .imgOverlay {
          position: absolute; inset: 0;
          background: rgba(0,0,0,0.45);
          color: white; font-size: 14px; font-weight: 600;
          display: flex; align-items: center; justify-content: center;
          opacity: 0; transition: opacity 0.2s;
          letter-spacing: 0.3px;
        }
        .card:hover .imgOverlay { opacity: 1; }

        .cardContent { padding: 16px 18px 18px; }
        .cardTitle {
          color: white; font-size: 16px; font-weight: 600;
          margin: 0 0 6px; cursor: pointer;
          transition: color 0.2s;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        .cardTitle:hover { color: #ec4899; }
        .cardDesc {
          color: #64748b; font-size: 13px; margin: 0 0 10px;
          line-height: 1.4;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        .ratingRow { display: flex; align-items: center; gap: 6px; margin-bottom: 14px; }
        .stars { display: flex; gap: 1px; }
        .star { font-size: 13px; color: #334155; }
        .star.filled { color: #f59e0b; }
        .ratingNum { color: #64748b; font-size: 12px; }

        .cardFooter {
          display: flex; justify-content: space-between;
          align-items: center; gap: 10px;
        }
        .price { color: #22c55e; font-size: 18px; font-weight: 700; }
        .addCartBtn {
          background: #3b82f6; color: white; border: none;
          padding: 9px 16px; border-radius: 8px;
          font-size: 13px; font-weight: 600; cursor: pointer;
          transition: background 0.2s, transform 0.15s;
          white-space: nowrap;
        }
        .addCartBtn:hover { background: #2563eb; transform: translateY(-1px); }
        .addCartBtn.inCart { background: #16a34a; }
        .addCartBtn.inCart:hover { background: #15803d; }

        /* ── EMPTY STATE ── */
        .emptyState {
          text-align: center;
          padding: 100px 20px;
          display: flex; flex-direction: column; align-items: center; gap: 16px;
        }
        .emptyIcon { font-size: 72px; opacity: 0.3; }
        .emptyState h2 { color: white; margin: 0; font-size: 24px; font-weight: 700; }
        .emptyState p { color: #64748b; margin: 0; font-size: 15px; }
        .emptyState button {
          background: #ec4899; color: white; border: none;
          padding: 13px 28px; border-radius: 10px;
          font-size: 15px; font-weight: 600; cursor: pointer;
          margin-top: 8px; transition: background 0.2s;
        }
        .emptyState button:hover { background: #db2777; }

        /* ── RESPONSIVE ── */
        @media (max-width: 640px) {
          .heroTitle { font-size: 32px; }
          .heroHeader { padding: 32px 16px 28px; }
          .heroInner { flex-direction: column; align-items: flex-start; }
          .heroActions { width: 100%; }
          .addAllBtn, .clearBtn { flex: 1; text-align: center; }
          .main { padding: 20px 16px 40px; }
          .grid { grid-template-columns: 1fr; }
          .bulkActions { margin-left: 0; width: 100%; }
        }
      `}</style>
    </div>
  );
}