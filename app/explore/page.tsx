"use client";

import Link from "next/link";
import { useState, useMemo } from "react";

const EXPLORE_CATEGORIES = [
  { id: 1, name: "Electronics", slug: "electronics", count: 2840, emoji: "💻", color: "#3b82f6", bgGlow: "rgba(59, 130, 246, 0.25)", taglines: "Next-gen tech & gadgets" },
  { id: 2, name: "Fashion", slug: "fashion", count: 5120, emoji: "👗", color: "#ec4899", bgGlow: "rgba(236, 72, 153, 0.25)", taglines: "Trending apparel & streetwear" },
  { id: 3, name: "Accessories", slug: "accessories", count: 1340, emoji: "⌚", color: "#f59e0b", bgGlow: "rgba(245, 158, 11, 0.25)", taglines: "Luxury timepieces & jewelry" },
  { id: 4, name: "Home & Living", slug: "home", count: 3670, emoji: "🏡", color: "#10b981", bgGlow: "rgba(16, 185, 129, 0.25)", taglines: "Minimalist decor & comfort" },
  { id: 5, name: "Sports", slug: "sports", count: 980, emoji: "🏋️", color: "#ef4444", bgGlow: "rgba(239, 68, 68, 0.25)", taglines: "High-performance gear" },
  { id: 6, name: "Beauty", slug: "beauty", count: 2110, emoji: "💄", color: "#a855f7", bgGlow: "rgba(168, 85, 247, 0.25)", taglines: "Organic skincare & cosmetics" },
  { id: 7, name: "Books", slug: "books", count: 4500, emoji: "📚", color: "#06b6d4", bgGlow: "rgba(6, 182, 212, 0.25)", taglines: "Knowledge & masterpieces" },
  { id: 8, name: "Grocery", slug: "grocery", count: 7200, emoji: "🛒", color: "#84cc16", bgGlow: "rgba(132, 204, 22, 0.25)", taglines: "Fresh organic essentials" }
];

const CURATED_COLLECTIONS = [
  { id: "c1", title: "Cyberpunk Setup Essentials", items: "12 Items", image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=600", gradient: "linear-gradient(to top, rgba(15,23,42,0.95), transparent)" },
  { id: "c2", title: "Minimalist Autumn Fits", items: "18 Items", image: "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=600", gradient: "linear-gradient(to top, rgba(15,23,42,0.95), transparent)" },
  { id: "c3", title: "Smart Home Workspace", items: "9 Items", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600", gradient: "linear-gradient(to top, rgba(15,23,42,0.95), transparent)" },
];

export default function ExplorePage() {
  const [search, setSearch] = useState("");
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const filteredExplore = useMemo(() => {
    return EXPLORE_CATEGORIES.filter(cat => 
      cat.name.toLowerCase().includes(search.toLowerCase()) ||
      cat.taglines.toLowerCase().includes(search.toLowerCase())
    );
  }, [search]);

  return (
    <div className="exploreCanvas">
      {/* Aurora Ambient Animated Lights */}
      <div className="ambientGlow glowBlue" />
      <div className="ambientGlow glowPurple" />
      <div className="ambientGlow glowPink" />

      {/* Navbar with Entrance Animation */}
      <nav className="glassNavbar animateFadeDown">
        <Link href="/" className="navLogo">✦ ShopNova</Link>
        <div className="navLinks">
          <Link href="/" className="navLink">Home</Link>
          <Link href="/products" className="navLink">Products</Link>
          <Link href="/" className="navLink active">Home</Link>
        </div>
        <div className="navProfileZone">
          <button className="bagIcon">🛒 <span className="bagBadge animatePulse">2</span></button>
          <div className="userAvatar">
            <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80" alt="Profile" />
          </div>
        </div>
      </nav>

      {/* Hero Section with Staggered Entrance */}
      <header className="exploreHero">
        <span className="eyebrowBadge animateSlideUp">✨ Discover The Future</span>
        <h1 className="mainHeading animateSlideUp delay-1">
          Explore Our <span className="gradientText">Curated Universe</span>
        </h1>
        <p className="subHeading animateSlideUp delay-2">
          Dive into handpicked premium products built around modern aesthetics and vibrant colors.
        </p>

        {/* Animated Search Bar Container */}
        <div className="searchContainer animateScaleUp">
          <span className="lensIcon">🔍</span>
          <input 
            type="text" 
            placeholder="Search departments, tags, aesthetics..." 
            value={search} 
            onChange={(e) => setSearch(e.target.value)}
            className="searchField"
          />
          {search && <button className="clearInput" onClick={() => setSearch("")}>✕</button>}
        </div>
      </header>

      {/* Main Grid Mesh */}
      <main className="exploreMain">
        {filteredExplore.length === 0 ? (
          <div className="nullState animateFadeIn">
            <p className="nullEmoji animateBounce">🕳️</p>
            <h3>No dynamic universes found</h3>
            <button onClick={() => setSearch("")} className="clearSearchBtn">Reset Portal</button>
          </div>
        ) : (
          <section className="departmentsGrid">
            {filteredExplore.map((cat, index) => (
              <div 
                key={cat.id}
                className="departmentCard animateGridItem"
                onMouseEnter={() => setHoveredIndex(cat.id)}
                onMouseLeave={() => setHoveredIndex(null)}
                style={{
                  animationDelay: `${index * 60}ms`,
                  border: hoveredIndex === cat.id ? `1px solid ${cat.color}` : "1px solid rgba(255, 255, 255, 0.06)",
                  boxShadow: hoveredIndex === cat.id ? `0 20px 50px ${cat.bgGlow}, inset 0 0 15px ${cat.color}20` : "none"
                }}
              >
                <Link href={`/categories/${cat.slug}`} className="cardAnchor">
                  <div className="cardHeader">
                    <span 
                      className="cardIcon" 
                      style={{ 
                        background: `${cat.color}15`, 
                        boxShadow: `inset 0 0 12px ${cat.color}30`,
                        transform: hoveredIndex === cat.id ? "scale(1.15) rotate(5deg)" : "none"
                      }}
                    >
                      {cat.emoji}
                    </span>
                    <span className="itemCounter" style={{ color: cat.color, background: `${cat.color}15` }}>
                      {cat.count.toLocaleString()} Items
                    </span>
                  </div>
                  <div className="cardBody">
                    <h3 className="cardTitle" style={{ color: hoveredIndex === cat.id ? cat.color : "#fff" }}>
                      {cat.name}
                    </h3>
                    <p className="cardTagline">{cat.taglines}</p>
                  </div>
                  <div className="cardFooter">
                    <span className="actionTrigger" style={{ color: cat.color }}>Enter Universe</span>
                    <span className="arrowStick" style={{ transform: hoveredIndex === cat.id ? "translateX(8px)" : "none", color: cat.color }}>→</span>
                  </div>
                </Link>
              </div>
            ))}
          </section>
        )}

        {/* Curated Mood-Board Section */}
        <section className="curatedSection animateSlideUp delay-3">
          <div className="sectionHeader">
            <div>
              <span className="sectionIndicator">✦ Experiential Styling</span>
              <h2 className="sectionTitle">Shop by Mood & Aesthetic</h2>
            </div>
          </div>

          <div className="curatedGrid">
            {CURATED_COLLECTIONS.map((col) => (
              <div key={col.id} className="curatedCard">
                <img src={col.image} alt={col.title} className="curatedBg" />
                <div className="curatedOverlay" style={{ background: col.gradient }} />
                <div className="curatedContent">
                  <span className="curatedCount">{col.items}</span>
                  <h4 className="curatedTitle">{col.title}</h4>
                  <Link href="/products" className="curatedLink">View Lookbook <span className="slideArrow">→</span></Link>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="footerZone">
        <div className="footerInner">
          <span className="fLogo">✦ ShopNova</span>
          <p className="fCopy">© 2026 ShopNova Studio Ecosystem. Pure CSS Fluid Graphics.</p>
        </div>
      </footer>

      <style jsx>{`
        .exploreCanvas {
          min-height: 100vh; background: #030712; color: #f8fafc;
          padding: 0 0 40px; font-family: system-ui, -apple-system, sans-serif;
          position: relative; overflow-x: hidden;
        }

        /* --- ANIMATED AURORA LIGHTS MESH --- */
        .ambientGlow { position: fixed; width: 600px; height: 600px; border-radius: 50%; filter: blur(140px); pointer-events: none; z-index: 0; opacity: 0.15; animation: auroraMotion 12s infinite alternate ease-in-out; }
        .glowBlue { background: #3b82f6; top: -150px; left: -100px; animation-duration: 14s; }
        .glowPurple { background: #a855f7; bottom: 10%; right: -150px; animation-duration: 18s; animation-delay: 2s; }
        .glowPink { background: #ec4899; top: 40%; left: 50%; width: 400px; height: 400px; animation-duration: 10s; }

        @keyframes auroraMotion {
          0% { transform: translate(0, 0) scale(1) rotate(0deg); }
          50% { transform: translate(60px, 40px) scale(1.1) rotate(180deg); opacity: 0.22; }
          100% { transform: translate(-40px, -60px) scale(0.9) rotate(360deg); }
        }

        /* --- CLASSIC LAYOUT GLASS NAVBAR --- */
        .glassNavbar {
          display: flex; justify-content: space-between; align-items: center;
          padding: 18px 60px; border-bottom: 1px solid rgba(255,255,255,0.05);
          background: rgba(3, 7, 18, 0.75); backdrop-filter: blur(24px);
          position: sticky; top: 0; z-index: 100;
        }
        .navLogo { color: #fff; font-size: 22px; font-weight: 700; text-decoration: none; letter-spacing: -0.5px; }
        .navLinks { display: flex; gap: 32px; }
        .navLink { color: #4b5563; text-decoration: none; font-size: 15px; font-weight: 500; transition: color 0.3s; position: relative; }
        .navLink:hover, .navLink.active { color: white; }
        .navLink::after { content: ''; position: absolute; bottom: -4px; left: 0; width: 0; height: 1.5px; background: linear-gradient(90deg, #60a5fa, #a78bfa); transition: width 0.3s ease; }
        .navLink.active::after, .navLink:hover::after { width: 100%; }
        
        .navProfileZone { display: flex; align-items: center; gap: 20px; }
        .bagIcon { background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.08); color: white; padding: 8px 16px; border-radius: 12px; cursor: pointer; display: flex; gap: 8px; font-size: 14px; transition: 0.25s; }
        .bagIcon:hover { background: rgba(255,255,255,0.08); transform: translateY(-2px); }
        .bagBadge { background: linear-gradient(135deg, #ef4444, #ec4899); font-size: 11px; font-weight: 700; padding: 1px 6px; border-radius: 20px; }

        .userAvatar { width: 36px; height: 36px; border-radius: 50%; border: 2px solid rgba(255,255,255,0.1); overflow: hidden; transition: transform 0.3s; }
        .userAvatar:hover { transform: scale(1.1) rotate(5deg); border-color: #60a5fa; }
        .userAvatar img { width: 100%; height: 100%; object-fit: cover; }

        /* --- HERO HEADER ZONE --- */
        .exploreHero { position: relative; z-index: 10; padding: 70px 20px 30px; text-align: center; max-width: 850px; margin: auto; }
        .eyebrowBadge { display: inline-block; background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.08); padding: 6px 14px; border-radius: 30px; font-size: 13px; color: #94a3b8; font-weight: 500; margin-bottom: 24px; }
        
        .mainHeading { font-size: 56px; font-weight: 800; letter-spacing: -2px; margin-bottom: 20px; line-height: 1.1; color: white; }
        .gradientText { 
          background: linear-gradient(135deg, #ff4e50, #f9d423, #0072ff, #00f2fe, #4a00e0, #8e2de2); 
          background-size: 400% 400%;
          -webkit-background-clip: text; -webkit-text-fill-color: transparent; 
          animation: fluidGradient 9s infinite alternate cubic-bezier(0.4, 0, 0.2, 1);
        }

        @keyframes fluidGradient {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }

        .subHeading { color: #94a3b8; font-size: 18px; line-height: 1.6; margin-bottom: 36px; }

        /* --- NEON INPUT BOX DESIGN --- */
        .searchContainer { display: flex; align-items: center; background: rgba(255,255,255,0.02); border: 1px solid rgba(255,255,255,0.07); border-radius: 18px; padding: 0 22px; height: 58px; max-width: 580px; margin: auto; transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1); }
        .searchContainer:focus-within { border-color: rgba(168, 85, 247, 0.5); background: rgba(15,23,42,0.6); box-shadow: 0 0 30px rgba(168, 85, 247, 0.15), 0 0 0 1px rgba(168, 85, 247, 0.4); transform: scale(1.02); }
        .lensIcon { font-size: 16px; margin-right: 12px; }
        .searchField { flex: 1; background: none; border: none; outline: none; color: white; font-size: 16px; }
        .searchField::placeholder { color: #4b5563; }
        .clearInput { background: rgba(255,255,255,0.08); border: none; color: #94a3b8; width: 22px; height: 22px; border-radius: 50%; font-size: 10px; cursor: pointer; transition: background 0.2s; }
        .clearInput:hover { background: rgba(255,255,255,0.15); color: white; }

        /* --- CORE DEPARTMENTS MESH GRID --- */
        .exploreMain { max-width: 1440px; margin: auto; padding: 40px 60px; position: relative; z-index: 10; }
        .departmentsGrid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 24px; margin-bottom: 80px; }
        
        .departmentCard { 
          background: rgba(17, 24, 39, 0.35); backdrop-filter: blur(8px);
          border-radius: 22px; padding: 26px; 
          transition: all 0.4s cubic-bezier(0.25, 1, 0.5, 1); 
          cursor: pointer;
        }
        .departmentCard:hover {
          transform: translateY(-8px) scale(1.01);
        }
        .cardAnchor { text-decoration: none; color: inherit; display: flex; flex-direction: column; height: 100%; }
        
        .cardHeader { display: flex; justify-content: space-between; align-items: center; margin-bottom: 30px; }
        .cardIcon { width: 50px; height: 50px; border-radius: 14px; display: flex; align-items: center; justify-content: center; font-size: 24px; transition: transform 0.4s ease; }
        .itemCounter { font-size: 11px; font-weight: 700; padding: 4px 10px; border-radius: 8px; letter-spacing: 0.3px; }
        
        .cardBody { flex: 1; margin-bottom: 24px; }
        .cardTitle { font-size: 20px; font-weight: 700; margin-bottom: 8px; transition: color 0.3s; }
        .cardTagline { color: #6b7280; font-size: 13px; line-height: 1.5; }
        
        .cardFooter { display: flex; align-items: center; justify-content: space-between; padding-top: 14px; border-top: 1px solid rgba(255,255,255,0.04); }
        .actionTrigger { font-size: 13px; font-weight: 600; letter-spacing: 0.2px; }
        .arrowStick { font-size: 16px; transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1); }

        /* --- MOOD BOARD COLLECTIONS SYSTEM --- */
        .curatedSection { margin-bottom: 40px; }
        .sectionIndicator { font-size: 11px; font-weight: 700; color: #a78bfa; text-transform: uppercase; letter-spacing: 1.5px; display: block; margin-bottom: 6px; }
        .sectionTitle { font-size: 30px; font-weight: 800; margin-bottom: 32px; letter-spacing: -0.5px; }
        
        .curatedGrid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; }
        .curatedCard { position: relative; height: 300px; border-radius: 22px; overflow: hidden; border: 1px solid rgba(255,255,255,0.05); }
        .curatedBg { width: 100%; height: 100%; object-fit: cover; transition: transform 0.7s cubic-bezier(0.25, 1, 0.5, 1); }
        .curatedCard:hover .curatedBg { transform: scale(1.06); }
        .curatedOverlay { position: absolute; inset: 0; opacity: 0.85; transition: opacity 0.3s; }
        .curatedCard:hover .curatedOverlay { opacity: 0.95; }
        
        .curatedContent { position: absolute; bottom: 0; left: 0; right: 0; padding: 26px; display: flex; flex-direction: column; align-items: flex-start; z-index: 5; }
        .curatedCount { background: rgba(255,255,255,0.08); backdrop-filter: blur(12px); border: 1px solid rgba(255,255,255,0.1); font-size: 11px; font-weight: 600; padding: 4px 10px; border-radius: 7px; margin-bottom: 12px; color: #e2e8f0; }
        .curatedTitle { font-size: 22px; font-weight: 700; margin-bottom: 14px; color: white; letter-spacing: -0.2px; }
        
        .curatedLink { color: #60a5fa; text-decoration: none; font-size: 13px; font-weight: 600; display: flex; align-items: center; gap: 4px; }
        .slideArrow { transition: transform 0.3s; }
        .curatedCard:hover .slideArrow { transform: translateX(5px); }

        /* --- SYSTEM NATIVE ANIMATIONS STRUCTS --- */
        .animateFadeDown { animation: fadeDown 0.6s cubic-bezier(0.16, 1, 0.3, 1) both; }
        .animateSlideUp { animation: slideUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) both; }
        .animateScaleUp { animation: scaleUp 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) both; }
        .animateGridItem { opacity: 0; animation: slideUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) both; }
        .animateFadeIn { animation: fadeIn 0.5s ease both; }

        .delay-1 { animation-delay: 100ms; }
        .delay-2 { animation-delay: 200ms; }
        .delay-3 { animation-delay: 350ms; }

        @keyframes fadeDown { 0% { opacity: 0; transform: translateY(-16px); } 100% { opacity: 1; transform: translateY(0); } }
        @keyframes slideUp { 0% { opacity: 0; transform: translateY(24px); } 100% { opacity: 1; transform: translateY(0); } }
        @keyframes scaleUp { 0% { opacity: 0; transform: scale(0.92); } 100% { opacity: 1; transform: scale(1); } }
        @keyframes fadeIn { 0% { opacity: 0; } 100% { opacity: 1; } }
        @keyframes animatePulse { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.08); } }

        /* --- NULL ARCHITECTURE AND FOOTER --- */
        .nullState { text-align: center; padding: 80px 0; color: #4b5563; }
        .nullEmoji { font-size: 44px; margin-bottom: 16px; display: inline-block; }
        .nullState h3 { color: white; margin-bottom: 18px; font-size: 20px; font-weight: 600; }
        .clearSearchBtn { background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.08); color: white; padding: 10px 24px; border-radius: 12px; cursor: pointer; transition: 0.25s; }
        .clearSearchBtn:hover { background: rgba(255,255,255,0.1); border-color: rgba(255,255,255,0.2); }

        .footerZone { border-top: 1px solid rgba(255,255,255,0.04); padding: 32px 60px; background: #030712; position: relative; z-index: 10; }
        .footerInner { max-width: 1440px; margin: auto; display: flex; justify-content: space-between; align-items: center; color: #475569; font-size: 13px; }
        .fLogo { color: white; font-weight: 700; font-size: 16px; }

        /* --- RESPONSIVE BREAKPOINTS ENGINE --- */
        @media (max-width: 1200px) { .departmentsGrid { grid-template-columns: repeat(3, 1fr); } .curatedGrid { grid-template-columns: repeat(2, 1fr); } }
        @media (max-width: 900px) { .glassNavbar { padding: 18px 20px; } .navLinks { display: none; } .exploreMain { padding: 40px 20px; } .departmentsGrid { grid-template-columns: repeat(2, 1fr); } .mainHeading { font-size: 42px; } }
        @media (max-width: 600px) { .departmentsGrid { grid-template-columns: 1fr; } .curatedGrid { grid-template-columns: 1fr; } .mainHeading { font-size: 34px; } .footerInner { flex-direction: column; gap: 14px; text-align: center; } }
      `}</style>
    </div>
  );
}