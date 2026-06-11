"use client";

import Link from "next/link";
import { useState, useMemo } from "react";
import { useParams } from "next/navigation";

// Comprehensive metadata tracking category profiles
const CATEGORIES_DATA: Record<string, { name: string; count: number; color: string; emoji: string; gradient: string }> = {
  electronics: { name: "Electronics", count: 2840, color: "#3b82f6", emoji: "💻", gradient: "linear-gradient(135deg, #1e3a5f, #1e40af)" },
  fashion: { name: "Fashion", count: 5120, color: "#ec4899", emoji: "👗", gradient: "linear-gradient(135deg, #4a1942, #be185d)" },
  accessories: { name: "Accessories", count: 1340, color: "#f59e0b", emoji: "⌚", gradient: "linear-gradient(135deg, #451a03, #b45309)" },
  home: { name: "Home & Living", count: 3670, color: "#10b981", emoji: "🏡", gradient: "linear-gradient(135deg, #052e16, #065f46)" },
  sports: { name: "Sports", count: 980, color: "#ef4444", emoji: "🏋️", gradient: "linear-gradient(135deg, #450a0a, #b91c1c)" },
  beauty: { name: "Beauty", count: 2110, color: "#a855f7", emoji: "💄", gradient: "linear-gradient(135deg, #2e1065, #7e22ce)" },
  books: { name: "Books & Literature", count: 4500, color: "#06b6d4", emoji: "📚", gradient: "linear-gradient(135deg, #083344, #0e7490)" },
  grocery: { name: "Groceries & Essentials", count: 7200, color: "#84cc16", emoji: "🛒", gradient: "linear-gradient(135deg, #1a2e05, #3f6212)" }
};

// MOCK DATA: Perfectly customized to match every available active category
const MOCK_PRODUCTS = [
  // Electronics
  { id: "e1", name: "Pro Wireless Headphones", price: 8999, rating: "4.8", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500", category: "electronics", tags: ["New", "Best Seller"] },
  { id: "e2", name: "Mechanical Gaming Keyboard", price: 4499, rating: "4.7", image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500", category: "electronics", tags: ["RGB", "Hot"] },
  { id: "e3", name: "UltraWide Gaming Monitor 34\"", price: 32999, rating: "4.9", image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=500", category: "electronics", tags: ["4K", "IPS"] },
  
  // Fashion
  { id: "f1", name: "Premium Slim-Fit Leather Jacket", price: 2999, rating: "4.5", image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500", category: "fashion", tags: ["Trending"] },
  { id: "f2", name: "Classic Cotton Knit Hoodie", price: 1799, rating: "4.6", image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500", category: "fashion", tags: ["Cozy"] },
  { id: "f3", name: "Urban Streetwear Sneakers", price: 4200, rating: "4.4", image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500", category: "fashion", tags: ["Unisex"] },
  
  // Accessories
  { id: "a1", name: "Minimalist Gold Plated Ring", price: 12499, rating: "4.9", image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=500", category: "accessories", tags: ["Luxury"] },
  { id: "a2", name: "Chronograph Matte Black Watch", price: 6800, rating: "4.7", image: "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?w=500", category: "accessories", tags: ["Premium"] },
  
  // Home & Living
  { id: "h1", name: "Modern Nordic Velvet Sofa", price: 45999, rating: "4.8", image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=500", category: "home", tags: ["Furniture"] },
  { id: "h2", name: "Aromatic Ceramic Diffuser Set", price: 1499, rating: "4.3", image: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=500", category: "home", tags: ["Decor"] },
  
  // Sports
  { id: "s1", name: "Ergonomic Adjustable Dumbbell Pair", price: 8499, rating: "4.7", image: "https://images.unsplash.com/photo-1638536532686-d610adfc8e5c?w=500", category: "sports", tags: ["Home Gym"] },
  { id: "s2", name: "Pro Grip Anti-Slip Yoga Mat", price: 1299, rating: "4.5", image: "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=500", category: "sports", tags: ["Eco-Friendly"] },
  
  // Beauty
  { id: "b1", name: "Hydrating Vitamin C Face Serum", price: 899, rating: "4.6", image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=500", category: "beauty", tags: ["Organic"] },
  { id: "b2", name: "Matte Liquid Lipstick Trio Collection", price: 1590, rating: "4.8", image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=500", category: "beauty", tags: ["Cruelty Free"] },

  // Books
  { id: "bk1", name: "Atomic Habits - Hardcover", price: 540, rating: "4.9", image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=500", category: "books", tags: ["Self-Help"] },
  { id: "bk2", name: "The Cyberpunk Art Design Book", price: 2450, rating: "4.7", image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=500", category: "books", tags: ["Special Edition"] },

  // Grocery
  { id: "g1", name: "Organic Cold Pressed Almond Oil", price: 650, rating: "4.6", image: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=500", category: "grocery", tags: ["Fresh"] },
  { id: "g2", name: "Premium Roasted Arabica Coffee Beans", price: 890, rating: "4.8", image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=500", category: "grocery", tags: ["Imports"] }
];

export default function CategoryInnerPage() {
  const { slug } = useParams();
  const [sortBy, setSortBy] = useState("popular");

  // Fallback structural safety layout
  const currentCategory = CATEGORIES_DATA[slug as string] || {
    name: "Products Collection",
    count: 1200,
    color: "#3b82f6",
    emoji: "📦",
    gradient: "linear-gradient(135deg, #0f172a, #1e293b)"
  };

  // Memoized sorting processing 
  const processedProducts = useMemo(() => {
    const products = MOCK_PRODUCTS.filter(p => p.category === slug);
    
    // In case user hits an unmapped custom subsegment fallback array
    const baseline = products.length > 0 ? products : MOCK_PRODUCTS;

    return [...baseline].sort((a, b) => {
      if (sortBy === "lowHigh") return a.price - b.price;
      if (sortBy === "highLow") return b.price - a.price;
      return parseFloat(b.rating) - parseFloat(a.rating); // Popularity Sort tracking higher ratings
    });
  }, [slug, sortBy]);

  return (
    <div className="categoryPage">
      <div className="blurBlob" style={{ background: currentCategory.color }} />

      {/* Mini Breadcrumb Navbar */}
      <nav className="miniNav">
        <Link href="/categories" className="backBtn">← All Categories</Link>
        <span className="divider">/</span>
        <span className="current">{currentCategory.name}</span>
      </nav>

      {/* Category Banner Hero */}
      <header className="catHero" style={{ backgroundImage: currentCategory.gradient }}>
        <div className="heroContent">
          <span className="heroEmoji">{currentCategory.emoji}</span>
          <h1 className="heroTitle">{currentCategory.name}</h1>
          <p className="heroMeta">{currentCategory.count.toLocaleString()} Items available right now</p>
        </div>
      </header>

      {/* Control Strip */}
      <section className="controlStrip">
        <div className="resultsCount">
          Showing <strong>{processedProducts.length}</strong> products matching filters
        </div>
        <div className="sortDropdown">
          <label>Sort By: </label>
          <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
            <option value="popular">Most Popular (Rating)</option>
            <option value="lowHigh">Price: Low to High</option>
            <option value="highLow">Price: High to Low</option>
          </select>
        </div>
      </section>

      {/* Products Grid */}
      <main className="gridContainer">
        {processedProducts.map((product) => (
          <ProductCard key={product.id} product={product} color={currentCategory.color} />
        ))}
      </main>

      <style jsx>{`
        .categoryPage {
          min-height: 100vh;
          background: #020617;
          color: white;
          padding: 40px 60px;
          font-family: system-ui, -apple-system, sans-serif;
          position: relative;
          overflow: hidden;
        }
        .blurBlob {
          position: absolute;
          width: 500px; height: 500px;
          top: -200px; right: -100px;
          opacity: 0.12;
          filter: blur(140px);
          border-radius: 50%;
          pointer-events: none;
        }
        .miniNav {
          display: flex; align-items: center; gap: 10px;
          margin-bottom: 30px; position: relative; z-index: 10;
        }
        .backBtn {
          color: #94a3b8; text-decoration: none; font-size: 14px; transition: color 0.25s;
        }
        .backBtn:hover { color: white; }
        .divider { color: #334155; }
        .current { color: #64748b; font-size: 14px; }

        .catHero {
          border-radius: 24px; padding: 60px;
          position: relative; overflow: hidden;
          box-shadow: 0 20px 40px rgba(0,0,0,0.4);
          border: 1px solid rgba(255,255,255,0.05);
          margin-bottom: 40px;
        }
        .heroContent { position: relative; z-index: 2; }
        .heroEmoji { font-size: 48px; display: block; margin-bottom: 12px; }
        .heroTitle { font-size: 42px; font-weight: 800; letter-spacing: -1px; margin-bottom: 8px; }
        .heroMeta { color: rgba(255,255,255,0.7); font-size: 15px; }

        .controlStrip {
          display: flex; justify-content: space-between; align-items: center;
          margin-bottom: 30px; padding-bottom: 16px;
          border-bottom: 1px solid rgba(255,255,255,0.06);
        }
        .resultsCount { color: #94a3b8; font-size: 15px; }
        .resultsCount strong { color: white; }
        .sortDropdown label { color: #64748b; font-size: 14px; }
        .sortDropdown select {
          background: #0f172a; color: white; border: 1px solid rgba(255,255,255,0.1);
          padding: 8px 16px; border-radius: 10px; outline: none; font-size: 14px;
          cursor: pointer; transition: 0.25s;
        }
        .sortDropdown select:focus { border-color: ${currentCategory.color}; }

        .gridContainer {
          display: grid; grid-template-columns: repeat(4, 1fr); gap: 24px;
        }

        @media (max-width: 1200px) { .gridContainer { grid-template-columns: repeat(3, 1fr); } }
        @media (max-width: 900px) { .gridContainer { grid-template-columns: repeat(2, 1fr); } }
        @media (max-width: 600px) {
          .categoryPage { padding: 20px; }
          .catHero { padding: 35px 20px; text-align: center; }
          .heroTitle { font-size: 32px; }
          .controlStrip { flex-direction: column; gap: 16px; align-items: flex-start; }
          .gridContainer { grid-template-columns: 1fr; }
        }
      `}</style>
    </div>
  );
}

// Sub Component: Clean Premium Product Grid Template
function ProductCard({ product, color }: { product: any; color: string }) {
  return (
    <div className="prodCard">
      <Link href={`/products/${product.id}`} className="cardInner">
        <div className="imgBox">
          <img src={product.image} alt={product.name} />
          <div className="tagRow">
            {product.tags.map((t: string) => (
              <span key={t} className="badge">{t}</span>
            ))}
          </div>
        </div>
        <div className="infoBox">
          <div className="rating">⭐ {product.rating}</div>
          <h3 className="title">{product.name}</h3>
          <div className="footerRow">
            <span className="price">₹{product.price.toLocaleString("en-IN")}</span>
            <span className="buyBtn" style={{ color: color, background: `${color}15` }}>View Details</span>
          </div>
        </div>
      </Link>
      <style jsx>{`
        .prodCard {
          background: rgba(15,23,42,0.6); border: 1px solid rgba(255,255,255,0.06);
          border-radius: 18px; overflow: hidden; transition: 0.35s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .prodCard:hover {
          transform: translateY(-6px); border-color: rgba(255,255,255,0.15);
          box-shadow: 0 15px 35px rgba(0,0,0,0.4);
        }
        .cardInner { text-decoration: none; color: white; display: block; }
        .imgBox { height: 220px; position: relative; overflow: hidden; background: #0b0f19; }
        .imgBox img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.5s ease; }
        .prodCard:hover .imgBox img { transform: scale(1.05); }
        .tagRow { position: absolute; top: 12px; left: 12px; display: flex; gap: 6px; }
        .badge {
          background: rgba(2,6,23,0.75); backdrop-filter: blur(8px);
          font-size: 11px; font-weight: 600; padding: 4px 10px; border-radius: 6px; border: 1px solid rgba(255,255,255,0.1);
        }
        .infoBox { padding: 18px; }
        .rating { font-size: 12px; color: #f59e0b; margin-bottom: 6px; font-weight: 600; }
        .title { font-size: 15px; font-weight: 600; line-height: 1.4; height: 42px; overflow: hidden; margin-bottom: 12px; color: #f1f5f9; }
        .footerRow { display: flex; justify-content: space-between; align-items: center; }
        .price { font-size: 17px; font-weight: 700; color: white; }
        .buyBtn { font-size: 12px; font-weight: 600; padding: 6px 14px; border-radius: 8px; transition: 0.25s; border: 1px solid transparent; }
        .prodCard:hover .buyBtn { background: ${color} !important; color: white !important; box-shadow: 0 4px 12px ${color}40; }
      `}</style>
    </div>
  );
}