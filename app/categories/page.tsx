"use client";

import Link from "next/link";
import { useState, useEffect, useRef } from "react";

const CATEGORIES = [
  {
    id: 1,
    name: "Electronics",
    slug: "electronics",
    count: 2840,
    description: "Smartphones, laptops, tablets & more",
    emoji: "💻",
    color: "#3b82f6",
    gradient: "linear-gradient(135deg, #1e3a5f, #1e40af)",
    image: "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=600",
    featured: true,
    tags: ["Phones", "Laptops", "Cameras", "Gaming"]
  },
  {
    id: 2,
    name: "Fashion",
    slug: "fashion",
    count: 5120,
    description: "Men, women & kids clothing",
    emoji: "👗",
    color: "#ec4899",
    gradient: "linear-gradient(135deg, #4a1942, #be185d)",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600",
    featured: true,
    tags: ["Men", "Women", "Kids", "Ethnic"]
  },
  {
    id: 3,
    name: "Accessories",
    slug: "accessories",
    count: 1340,
    description: "Watches, jewellery & bags",
    emoji: "⌚",
    color: "#f59e0b",
    gradient: "linear-gradient(135deg, #451a03, #b45309)",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600",
    featured: false,
    tags: ["Watches", "Bags", "Sunglasses", "Jewellery"]
  },
  {
    id: 4,
    name: "Home & Living",
    slug: "home",
    count: 3670,
    description: "Furniture, decor & kitchen",
    emoji: "🏡",
    color: "#10b981",
    gradient: "linear-gradient(135deg, #052e16, #065f46)",
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600",
    featured: true,
    tags: ["Furniture", "Decor", "Kitchen", "Bedding"]
  },
  {
    id: 5,
    name: "Sports",
    slug: "sports",
    count: 980,
    description: "Fitness gear & outdoor equipment",
    emoji: "🏋️",
    color: "#ef4444",
    gradient: "linear-gradient(135deg, #450a0a, #b91c1c)",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600",
    featured: false,
    tags: ["Gym", "Running", "Yoga", "Outdoor"]
  },
  {
    id: 6,
    name: "Beauty",
    slug: "beauty",
    count: 2110,
    description: "Skincare, makeup & haircare",
    emoji: "💄",
    color: "#a855f7",
    gradient: "linear-gradient(135deg, #2e1065, #7e22ce)",
    image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600",
    featured: false,
    tags: ["Skincare", "Makeup", "Haircare", "Perfumes"]
  },
  {
    id: 7,
    name: "Books",
    slug: "books",
    count: 4500,
    description: "Fiction, non-fiction & education",
    emoji: "📚",
    color: "#06b6d4",
    gradient: "linear-gradient(135deg, #083344, #0e7490)",
    image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=600",
    featured: false,
    tags: ["Fiction", "Self Help", "Education", "Comics"]
  },
  {
    id: 8,
    name: "Grocery",
    slug: "grocery",
    count: 7200,
    description: "Fresh produce & daily essentials",
    emoji: "🛒",
    color: "#84cc16",
    gradient: "linear-gradient(135deg, #1a2e05, #3f6212)",
    image: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=600",
    featured: false,
    tags: ["Fresh", "Dairy", "Snacks", "Beverages"]
  }
];

const TRENDING = [
  { name: "Wireless Earbuds", category: "Electronics", price: "₹1,999", image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=300" },
  { name: "Running Shoes", category: "Sports", price: "₹3,499", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300" },
  { name: "Face Serum", category: "Beauty", price: "₹899", image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=300" },
  { name: "Minimalist Watch", category: "Accessories", price: "₹5,299", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300" },
];

export default function CategoriesPage() {
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);
  const [visibleCards, setVisibleCards] = useState<Set<number>>(new Set());
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  const filters = ["All", "Featured", "Electronics", "Fashion", "Home", "Sports"];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = Number((entry.target as HTMLElement).dataset.id);
            setVisibleCards((prev) => new Set([...prev, id]));
          }
        });
      },
      { threshold: 0.1 }
    );
    cardRefs.current.forEach((ref) => ref && observer.observe(ref));
    return () => observer.disconnect();
  }, []);

  const filtered = CATEGORIES.filter((c) => {
    const matchSearch = c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.description.toLowerCase().includes(search.toLowerCase());
    const matchFilter =
      activeFilter === "All" ||
      (activeFilter === "Featured" && c.featured) ||
      c.name.toLowerCase().includes(activeFilter.toLowerCase());
    return matchSearch && matchFilter;
  });

  return (
    <div className="page">
      {/* Ambient blobs */}
      <div className="blob blob1" />
      <div className="blob blob2" />
      <div className="blob blob3" />

      {/* Navbar */}
      <nav className="navbar">
        <Link href="/" className="logo">✦ ShopNova</Link>
       <div className="navLinks">
  <Link href="/" className="navLink">Home</Link>
  <Link href="/products" className="navLink">Products</Link>
  {/* Changed from Categories to Explore Collections */}
  <Link href="/explore" className="navLink active">Explore</Link>
</div>
        <div className="navRight">
        
          <div className="avatar">
            <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80" alt="User" />
          </div>
        </div>
      </nav>

      {/* Hero Header */}
      <header className="hero">
        <div className="heroInner">
          <span className="heroBadge">🛍️ All Categories</span>
          <h1 className="heroTitle">
            Shop by <span className="accent">Category</span>
          </h1>
          <p className="heroSub">
            Explore 8 categories with over 27,000 products — all at your fingertips.
          </p>

          {/* Search Bar */}
          <div className={`searchWrapper ${isSearchFocused ? "focused" : ""}`}>
            <span className="searchIcon">🔍</span>
            <input
              type="text"
              placeholder="Search electronics, fashion, beauty..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onFocus={() => setIsSearchFocused(true)}
              onBlur={() => setIsSearchFocused(false)}
              className="searchInput"
            />
            {search && (
              <button className="clearBtn" onClick={() => setSearch("")}>✕</button>
            )}
          </div>

          {/* Filter Pills */}
          <div className="filters">
            {filters.map((f) => (
              <button
                key={f}
                className={`filterPill ${activeFilter === f ? "activeFilter" : ""}`}
                onClick={() => setActiveFilter(f)}
              >
                {f}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Stats Bar */}
      <div className="statsBar">
        {[
          { val: "8", label: "Categories" },
          { val: "27K+", label: "Products" },
          { val: "50K+", label: "Happy Buyers" },
          { val: "4.9★", label: "Avg Rating" },
        ].map((s, i) => (
          <div className="statItem" key={i}>
            <span className="statVal">{s.val}</span>
            <span className="statLabel">{s.label}</span>
          </div>
        ))}
      </div>

      {/* Main Grid */}
      <main className="main">
        {filtered.length === 0 ? (
          <div className="emptyState">
            <span className="emptyIcon">🔍</span>
            <h3>No categories found</h3>
            <p>Try a different search term or clear the filter.</p>
            <button onClick={() => { setSearch(""); setActiveFilter("All"); }} className="resetBtn">
              Reset Search
            </button>
          </div>
        ) : (
          <div className="grid">
            {filtered.map((cat, i) => (
              <div
                key={cat.id}
                ref={(el) => { cardRefs.current[i] = el; }}
                data-id={cat.id}
                className={`card ${visibleCards.has(cat.id) ? "cardVisible" : "cardHidden"}`}
                style={{ transitionDelay: `${(i % 4) * 80}ms` }}
                onMouseEnter={() => setHoveredCard(cat.id)}
                onMouseLeave={() => setHoveredCard(null)}
              >
                <Link href={`/categories/${cat.slug}`} className="cardLink">
                  {/* Image */}
                  <div className="imageWrap">
                    <img
                      src={cat.image}
                      alt={cat.name}
                      className={`cardImg ${hoveredCard === cat.id ? "imgZoomed" : ""}`}
                    />
                    <div className="imgOverlay" style={{ background: cat.gradient.replace("135deg", "to top").replace("linear-gradient", "linear-gradient") }} />
                    
                    {cat.featured && <span className="featuredBadge">⭐ Featured</span>}
                    
                    <div className="cardEmoji" style={{ color: cat.color }}>{cat.emoji}</div>
                  </div>

                  {/* Content */}
                  <div className="cardBody">
                    <div className="cardTop">
                      <h2 className="cardTitle">{cat.name}</h2>
                      <span className="cardCount" style={{ color: cat.color, background: `${cat.color}18` }}>
                        {cat.count.toLocaleString()}
                      </span>
                    </div>
                    <p className="cardDesc">{cat.description}</p>

                    {/* Tags */}
                    <div className="tagRow">
                      {cat.tags.map((tag) => (
                        <span key={tag} className="tag">{tag}</span>
                      ))}
                    </div>

                    <div className="cardFooter">
                      <span className="exploreText" style={{ color: cat.color }}>
                        Explore →
                      </span>
                      <div
                        className="arrowCircle"
                        style={{
                          background: `${cat.color}18`,
                          borderColor: `${cat.color}40`,
                          color: cat.color
                        }}
                      >
                        →
                      </div>
                    </div>
                  </div>

                  {/* Bottom glow bar */}
                  <div
                    className="glowBar"
                    style={{
                      background: cat.color,
                      opacity: hoveredCard === cat.id ? 1 : 0
                    }}
                  />
                </Link>
              </div>
            ))}
          </div>
        )}

        {/* Trending Section */}
        <section className="trendingSection">
          <div className="trendingHeader">
            <div>
              <span className="sectionEyebrow">🔥 Right Now</span>
              <h2 className="sectionTitle">Trending Across Categories</h2>
            </div>
            <Link href="/products" className="seeAllBtn">See all →</Link>
          </div>

          <div className="trendingGrid">
            {TRENDING.map((item, i) => (
              <div className="trendingCard" key={i}>
                <div className="trendingImgWrap">
                  <img src={item.image} alt={item.name} className="trendingImg" />
                  <span className="trendingRank">#{i + 1}</span>
                </div>
                <div className="trendingInfo">
                  <span className="trendingCat">{item.category}</span>
                  <p className="trendingName">{item.name}</p>
                  <span className="trendingPrice">{item.price}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Promo Strip */}
        <div className="promoStrip">
          <span className="promoEmoji">🎉</span>
          <div>
            <p className="promoTitle">New user? Get ₹200 off your first order</p>
            <p className="promoSub">Use code <strong>NOVA200</strong> at checkout</p>
          </div>
          <Link href="/register" className="promoBtn">Claim Now →</Link>
        </div>
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="footerInner">
          <span className="footerLogo">✦ ShopNova</span>
          <span className="footerCopy">© 2026 ShopNova. All Rights Reserved.</span>
          <div className="footerLinks">
            <Link href="/">Home</Link>
            <Link href="/products">Products</Link>
            <Link href="/categories">Categories</Link>
          </div>
        </div>
      </footer>

      <style jsx>{`
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        .page {
          min-height: 100vh;
          background: #020617;
          font-family: system-ui, -apple-system, sans-serif;
          color: white;
          overflow-x: hidden;
          position: relative;
        }

        /* Blobs */
        .blob {
          position: fixed;
          border-radius: 50%;
          filter: blur(100px);
          pointer-events: none;
          z-index: 0;
        }
        .blob1 { width: 600px; height: 600px; background: rgba(59,130,246,0.06); top: -150px; left: -150px; animation: blobDrift 10s ease-in-out infinite; }
        .blob2 { width: 400px; height: 400px; background: rgba(168,85,247,0.05); top: 50%; right: -100px; animation: blobDrift 13s ease-in-out infinite reverse; }
        .blob3 { width: 350px; height: 350px; background: rgba(16,185,129,0.04); bottom: 5%; left: 25%; animation: blobDrift 8s ease-in-out infinite 3s; }
        @keyframes blobDrift {
          0%, 100% { transform: translate(0, 0); }
          50% { transform: translate(20px, -25px); }
        }

        /* Navbar */
        .navbar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 16px 60px;
          border-bottom: 1px solid rgba(255,255,255,0.06);
          backdrop-filter: blur(20px);
          background: rgba(2,6,23,0.7);
          position: sticky;
          top: 0;
          z-index: 50;
          animation: navSlide 0.5s ease-out;
        }
        @keyframes navSlide {
          from { transform: translateY(-100%); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        .logo {
          color: white;
          font-size: 22px;
          font-weight: 700;
          text-decoration: none;
          letter-spacing: -0.5px;
        }
        .navLinks { display: flex; gap: 28px; }
        .navLink {
          color: #64748b;
          text-decoration: none;
          font-size: 15px;
          font-weight: 500;
          transition: color 0.25s;
          position: relative;
          padding-bottom: 2px;
        }
        .navLink::after {
          content: '';
          position: absolute;
          bottom: -1px; left: 0;
          width: 0; height: 1.5px;
          background: #3b82f6;
          transition: width 0.3s;
        }
        .navLink:hover { color: white; }
        .navLink:hover::after, .navLink.active::after { width: 100%; }
        .navLink.active { color: white; }

        .navRight { display: flex; align-items: center; gap: 16px; }
        .cartBtn {
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.08);
          color: white;
          padding: 8px 14px;
          border-radius: 10px;
          font-size: 14px;
          cursor: pointer;
          display: flex; align-items: center; gap: 8px;
          transition: 0.25s;
        }
        .cartBtn:hover { background: rgba(59,130,246,0.12); border-color: rgba(59,130,246,0.4); }
        .cartCount {
          background: #ef4444;
          color: white;
          font-size: 11px; font-weight: 700;
          padding: 1px 6px;
          border-radius: 10px;
        }
        .avatar {
          width: 38px; height: 38px;
          border-radius: 50%;
          border: 2px solid rgba(255,255,255,0.1);
          overflow: hidden;
          cursor: pointer;
          transition: 0.25s;
        }
        .avatar:hover { border-color: #3b82f6; }
        .avatar img { width: 100%; height: 100%; object-fit: cover; }

        /* Hero */
        .hero {
          position: relative;
          z-index: 1;
          padding: 80px 60px 50px;
          text-align: center;
        }
        .heroInner {
          max-width: 700px;
          margin: auto;
          animation: heroAppear 0.7s ease-out;
        }
        @keyframes heroAppear {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .heroBadge {
          display: inline-block;
          background: rgba(59,130,246,0.1);
          border: 1px solid rgba(59,130,246,0.2);
          color: #60a5fa;
          padding: 7px 16px;
          border-radius: 20px;
          font-size: 13px;
          font-weight: 500;
          margin-bottom: 20px;
        }
        .heroTitle {
          font-size: 58px;
          font-weight: 800;
          line-height: 1.1;
          letter-spacing: -2px;
          margin-bottom: 16px;
        }
        .accent {
          background: linear-gradient(135deg, #3b82f6, #8b5cf6, #06b6d4);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          background-size: 200%;
          animation: gradShift 4s ease-in-out infinite;
        }
        @keyframes gradShift {
          0%, 100% { background-position: 0%; }
          50% { background-position: 100%; }
        }
        .heroSub {
          color: #64748b;
          font-size: 17px;
          line-height: 1.7;
          margin-bottom: 36px;
        }

        /* Search */
        .searchWrapper {
          display: flex;
          align-items: center;
          gap: 12px;
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 16px;
          padding: 0 18px;
          height: 54px;
          transition: 0.3s;
          margin-bottom: 24px;
        }
        .searchWrapper.focused {
          border-color: rgba(59,130,246,0.5);
          background: rgba(59,130,246,0.05);
          box-shadow: 0 0 0 4px rgba(59,130,246,0.08);
        }
        .searchIcon { font-size: 16px; flex-shrink: 0; }
        .searchInput {
          flex: 1;
          background: none;
          border: none;
          outline: none;
          color: white;
          font-size: 16px;
        }
        .searchInput::placeholder { color: #475569; }
        .clearBtn {
          background: rgba(255,255,255,0.08);
          border: none;
          color: #94a3b8;
          width: 26px; height: 26px;
          border-radius: 50%;
          font-size: 12px;
          cursor: pointer;
          transition: 0.2s;
        }
        .clearBtn:hover { background: rgba(255,255,255,0.15); color: white; }

        /* Filters */
        .filters { display: flex; gap: 10px; justify-content: center; flex-wrap: wrap; }
        .filterPill {
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.08);
          color: #94a3b8;
          padding: 8px 18px;
          border-radius: 20px;
          font-size: 14px;
          font-weight: 500;
          cursor: pointer;
          transition: 0.25s;
        }
        .filterPill:hover { background: rgba(255,255,255,0.08); color: white; }
        .activeFilter {
          background: rgba(59,130,246,0.15) !important;
          border-color: rgba(59,130,246,0.4) !important;
          color: #60a5fa !important;
        }

        /* Stats Bar */
        .statsBar {
          display: flex;
          justify-content: center;
          gap: 0;
          border-top: 1px solid rgba(255,255,255,0.05);
          border-bottom: 1px solid rgba(255,255,255,0.05);
          background: rgba(255,255,255,0.02);
          position: relative;
          z-index: 1;
        }
        .statItem {
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 20px 60px;
          border-right: 1px solid rgba(255,255,255,0.05);
          gap: 4px;
        }
        .statItem:last-child { border-right: none; }
        .statVal { color: white; font-size: 22px; font-weight: 700; }
        .statLabel { color: #475569; font-size: 12px; }

        /* Main */
        .main {
          max-width: 1400px;
          margin: auto;
          padding: 60px 60px 80px;
          position: relative;
          z-index: 1;
        }

        /* Grid */
        .grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 24px;
          margin-bottom: 80px;
        }

        /* Card */
        .cardHidden { opacity: 0; transform: translateY(30px); }
        .cardVisible { opacity: 1; transform: translateY(0); transition: opacity 0.6s ease, transform 0.6s ease; }

        .card {
          border-radius: 20px;
          overflow: hidden;
          background: rgba(15,23,42,0.8);
          border: 1px solid rgba(255,255,255,0.06);
          position: relative;
          transition: transform 0.35s ease, box-shadow 0.35s ease, border-color 0.35s ease;
        }
        .card:hover {
          transform: translateY(-10px);
          box-shadow: 0 30px 60px rgba(0,0,0,0.5);
          border-color: rgba(255,255,255,0.12);
        }
        .cardLink { text-decoration: none; display: block; color: white; }

        /* Image */
        .imageWrap { position: relative; height: 190px; overflow: hidden; }
        .cardImg {
          width: 100%; height: 100%;
          object-fit: cover;
          transition: transform 0.6s ease;
        }
        .imgZoomed { transform: scale(1.1); }
        .imgOverlay {
          position: absolute;
          inset: 0;
          opacity: 0.55;
        }
        .featuredBadge {
          position: absolute;
          top: 12px; left: 12px;
          background: rgba(255,255,255,0.12);
          backdrop-filter: blur(8px);
          border: 1px solid rgba(255,255,255,0.2);
          color: white;
          font-size: 11px;
          font-weight: 600;
          padding: 4px 10px;
          border-radius: 20px;
        }
        .cardEmoji {
          position: absolute;
          bottom: 14px; right: 16px;
          font-size: 34px;
          filter: drop-shadow(0 2px 8px rgba(0,0,0,0.5));
        }

        /* Card body */
        .cardBody { padding: 18px 20px 16px; }
        .cardTop {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 6px;
        }
        .cardTitle { font-size: 17px; font-weight: 700; color: white; }
        .cardCount {
          font-size: 11px;
          font-weight: 700;
          padding: 3px 9px;
          border-radius: 10px;
        }
        .cardDesc { color: #64748b; font-size: 13px; line-height: 1.5; margin-bottom: 12px; }

        .tagRow { display: flex; gap: 6px; flex-wrap: wrap; margin-bottom: 14px; }
        .tag {
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.07);
          color: #94a3b8;
          font-size: 11px;
          padding: 3px 8px;
          border-radius: 6px;
        }

        .cardFooter {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }
        .exploreText { font-size: 13px; font-weight: 600; }
        .arrowCircle {
          width: 30px; height: 30px;
          border-radius: 50%;
          border: 1px solid;
          display: flex; align-items: center; justify-content: center;
          font-size: 14px;
          transition: transform 0.3s;
        }
        .card:hover .arrowCircle { transform: translateX(4px); }

        .glowBar {
          height: 3px;
          width: 100%;
          transition: opacity 0.3s;
          border-radius: 0 0 2px 2px;
        }

        /* Empty */
        .emptyState {
          text-align: center;
          padding: 80px 20px;
          color: #475569;
        }
        .emptyIcon { font-size: 56px; display: block; margin-bottom: 20px; }
        .emptyState h3 { color: white; font-size: 22px; margin-bottom: 8px; }
        .emptyState p { font-size: 15px; margin-bottom: 24px; }
        .resetBtn {
          background: rgba(59,130,246,0.12);
          border: 1px solid rgba(59,130,246,0.3);
          color: #60a5fa;
          padding: 10px 24px;
          border-radius: 10px;
          cursor: pointer;
          font-weight: 600;
          transition: 0.25s;
        }
        .resetBtn:hover { background: rgba(59,130,246,0.2); }

        /* Trending */
        .trendingSection { margin-bottom: 60px; }
        .trendingHeader {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          margin-bottom: 28px;
        }
        .sectionEyebrow {
          display: block;
          color: #f59e0b;
          font-size: 13px;
          font-weight: 600;
          letter-spacing: 0.5px;
          margin-bottom: 6px;
        }
        .sectionTitle { color: white; font-size: 28px; font-weight: 700; }
        .seeAllBtn {
          color: #3b82f6;
          text-decoration: none;
          font-size: 14px;
          font-weight: 600;
          transition: 0.25s;
          padding-bottom: 3px;
          border-bottom: 1px solid transparent;
        }
        .seeAllBtn:hover { border-bottom-color: #3b82f6; }

        .trendingGrid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 20px;
        }
        .trendingCard {
          background: rgba(15,23,42,0.8);
          border: 1px solid rgba(255,255,255,0.06);
          border-radius: 16px;
          overflow: hidden;
          transition: 0.3s;
          cursor: pointer;
        }
        .trendingCard:hover { transform: translateY(-6px); border-color: rgba(255,255,255,0.12); box-shadow: 0 20px 40px rgba(0,0,0,0.4); }
        .trendingImgWrap { position: relative; height: 160px; overflow: hidden; }
        .trendingImg { width: 100%; height: 100%; object-fit: cover; transition: transform 0.4s; }
        .trendingCard:hover .trendingImg { transform: scale(1.06); }
        .trendingRank {
          position: absolute;
          top: 10px; left: 10px;
          background: rgba(2,6,23,0.75);
          color: white;
          font-size: 12px;
          font-weight: 700;
          padding: 3px 9px;
          border-radius: 8px;
          backdrop-filter: blur(6px);
        }
        .trendingInfo { padding: 14px 16px; }
        .trendingCat { color: #475569; font-size: 11px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.5px; }
        .trendingName { color: white; font-size: 15px; font-weight: 600; margin: 4px 0 6px; }
        .trendingPrice { color: #3b82f6; font-size: 16px; font-weight: 700; }

        /* Promo Strip */
        .promoStrip {
          background: linear-gradient(135deg, rgba(59,130,246,0.1), rgba(139,92,246,0.1));
          border: 1px solid rgba(59,130,246,0.2);
          border-radius: 20px;
          padding: 28px 36px;
          display: flex;
          align-items: center;
          gap: 20px;
        }
        .promoEmoji { font-size: 36px; flex-shrink: 0; }
        .promoTitle { color: white; font-size: 17px; font-weight: 700; margin-bottom: 4px; }
        .promoSub { color: #64748b; font-size: 14px; }
        .promoSub strong { color: #60a5fa; }
        .promoBtn {
          margin-left: auto;
          background: #3b82f6;
          color: white;
          padding: 12px 24px;
          border-radius: 12px;
          text-decoration: none;
          font-weight: 700;
          font-size: 14px;
          white-space: nowrap;
          transition: 0.25s;
          flex-shrink: 0;
        }
        .promoBtn:hover { background: #2563eb; transform: translateY(-2px); box-shadow: 0 8px 20px rgba(59,130,246,0.35); }

        /* Footer */
        .footer {
          border-top: 1px solid rgba(255,255,255,0.05);
          background: rgba(2,6,23,0.95);
          padding: 28px 60px;
          position: relative;
          z-index: 1;
        }
        .footerInner {
          max-width: 1400px;
          margin: auto;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }
        .footerLogo { color: white; font-size: 18px; font-weight: 700; }
        .footerCopy { color: #475569; font-size: 13px; }
        .footerLinks { display: flex; gap: 24px; }
        .footerLinks a { color: #475569; text-decoration: none; font-size: 13px; transition: 0.25s; }
        .footerLinks a:hover { color: white; }

        /* Responsive */
        @media (max-width: 1200px) {
          .grid { grid-template-columns: repeat(3, 1fr); }
        }
        @media (max-width: 900px) {
          .navbar { padding: 14px 20px; }
          .navLinks { display: none; }
          .hero { padding: 60px 20px 40px; }
          .heroTitle { font-size: 40px; letter-spacing: -1px; }
          .statsBar { flex-wrap: wrap; }
          .statItem { padding: 16px 30px; }
          .main { padding: 40px 20px 60px; }
          .grid { grid-template-columns: repeat(2, 1fr); gap: 16px; }
          .trendingGrid { grid-template-columns: repeat(2, 1fr); }
          .promoStrip { flex-direction: column; text-align: center; }
          .promoBtn { margin: 0; width: 100%; text-align: center; }
          .footer { padding: 24px 20px; }
          .footerInner { flex-direction: column; gap: 12px; text-align: center; }
        }
        @media (max-width: 500px) {
          .grid { grid-template-columns: 1fr; }
          .trendingGrid { grid-template-columns: 1fr 1fr; }
          .heroTitle { font-size: 32px; }
        }
      `}</style>
    </div>
  );
}