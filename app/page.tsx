

"use client";

import Link from "next/link";
import { useState, useEffect, useRef } from "react";

const SLIDES = [
  {
    id: 1,
    url: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=1200",
    alt: "Premium Watch",
    label: "Premium Watches",
    sub: "Luxury timepieces from top brands"
  },
  {
    id: 2,
    url: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=1200",
    alt: "Wireless Headphones",
    label: "Audio Gear",
    sub: "Immersive sound experience"
  },
  {
    id: 3,
    url: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=1200",
    alt: "Sports Shoes",
    label: "Sport Collection",
    sub: "Performance meets style"
  }
];

const PRODUCTS = [
  {
    id: 1,
    name: "Apex Pro Watch",
    price: "₹12,499",
    originalPrice: "₹18,000",
    badge: "Best Seller",
    badgeColor: "#3b82f6",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400",
    rating: 4.8,
    reviews: 2341
  },
  {
    id: 2,
    name: "SoundWave X Pro",
    price: "₹8,999",
    originalPrice: "₹14,000",
    badge: "36% Off",
    badgeColor: "#10b981",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400",
    rating: 4.7,
    reviews: 1892
  },
  {
    id: 3,
    name: "AirStride Runner",
    price: "₹5,499",
    originalPrice: "₹9,000",
    badge: "New",
    badgeColor: "#f59e0b",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400",
    rating: 4.9,
    reviews: 987
  },
  {
    id: 4,
    name: "LensMaster 4K",
    price: "₹32,999",
    originalPrice: "₹45,000",
    badge: "Hot",
    badgeColor: "#ef4444",
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400",
    rating: 4.6,
    reviews: 543
  }
];

const STATS = [
  { value: "50K+", label: "Happy Customers" },
  { value: "10K+", label: "Products" },
  { value: "99.9%", label: "Uptime" },
  { value: "4.9★", label: "App Rating" }
];

export default function Home() {
  const [isLoggedIn, setIsLoggedIn] = useState(true);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [wishlist, setWishlist] = useState<number[]>([]);
  const [cartCount, setCartCount] = useState(2);
  const [addedToCart, setAddedToCart] = useState<number | null>(null);
  const [visibleSections, setVisibleSections] = useState<Set<string>>(new Set());
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const heroRef = useRef<HTMLElement>(null);

  // Auto-slide
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev === SLIDES.length - 1 ? 0 : prev + 1));
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  // Scroll reveal
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleSections((prev) => new Set([...prev, entry.target.id]));
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll("[data-animate]").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Mouse parallax on hero
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!heroRef.current) return;
      const rect = heroRef.current.getBoundingClientRect();
      setMousePos({
        x: ((e.clientX - rect.left) / rect.width - 0.5) * 20,
        y: ((e.clientY - rect.top) / rect.height - 0.5) * 20
      });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const handleLogout = () => {
    setIsLoggedIn(false);
    setIsModalOpen(false);
    setIsDropdownOpen(false);
  };

  const nextSlide = () => setCurrentSlide((prev) => (prev === SLIDES.length - 1 ? 0 : prev + 1));
  const prevSlide = () => setCurrentSlide((prev) => (prev === 0 ? SLIDES.length - 1 : prev - 1));

  const toggleWishlist = (id: number) => {
    setWishlist((prev) => prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]);
  };
const handleAddToCart = (id: number) => {
  setCartCount((prev) => prev + 1);
  setAddedToCart(id);

  setTimeout(() => {
    setAddedToCart(null);
  }, 1500);
};



  const isVisible = (id: string) => visibleSections.has(id);

  return (
    <div className="container">
      {/* Animated background orbs */}
      <div className="bgOrb orb1" />
      <div className="bgOrb orb2" />
      <div className="bgOrb orb3" />

      {/* Navbar */}
      <nav className="navbar">
        <div className="logo">
          <span className="logoIcon">✦</span> ShopNova
        </div>

        <div className="navActions">
          <div className="links">
            <Link href="/products">Products</Link>
            <Link href="/categories">Categories</Link>
            {!isLoggedIn && (
              <>
                <Link href="/login">Login</Link>
                <Link href="/register">Register</Link>
              </>
            )}
          </div>

          {isLoggedIn && (
            <>
              {/* Cart */}
           

              {/* Avatar */}
              <div className="avatarContainer">
                <button
                  className="avatarBtn"
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  aria-label="User menu"
                >
                  <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100" alt="User Avatar" />
                </button>

                {isDropdownOpen && (
                  <div className="dropdown">
                    <div className="dropdownHeader">
                      <div className="dropdownAvatar">👤</div>
                      <div>
                        <p className="userName">Arjun Sharma</p>
                        <p className="userEmail">arjun@email.com</p>
                      </div>
                    </div>
                    <hr className="dropdownDivider" />
                    <div className="dropdown">
                    <Link href="/profile" className="dropdownItem">👤 My Profile</Link>
                    <Link href="/orders" className="dropdownItem">📦 Orders</Link>
                    <Link href="/wishlist" className="dropdownItem">❤️ Wishlist</Link>
                    <Link href="/products" className="dropdownItem">🛍️ Products</Link>
                   
                    <button onClick={() => setIsModalOpen(true)} className="dropdownItem logoutBtn">
                      🚪 Logout
                    </button>
                    </div>
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero" ref={heroRef}>
        <div className="heroContent">
          <span className="badge">🚀 Modern E-Commerce Platform</span>
          <h1>
            Discover
            <br />
            <span className="gradientText">Amazing Products</span>
            <br />
            Online
          </h1>
          <p>
            Premium shopping experience with secure authentication, fast delivery
            and modern design. Shop from 10,000+ products.
          </p>
          <div className="buttons">
            <Link href="/products" className="primaryBtn">
              <span>Shop Now</span>
              <span className="btnArrow">→</span>
            </Link>
            {!isLoggedIn && (
              <Link href="/register" className="secondaryBtn">Create Account</Link>
            )}
          </div>

          {/* Mini Stats */}
          <div className="miniStats">
            {STATS.map((s, i) => (
              <div className="miniStat" key={i}>
                <span className="miniStatValue">{s.value}</span>
                <span className="miniStatLabel">{s.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Slider */}
        <div className="sliderContainer" style={{
          transform: `perspective(1000px) rotateY(${mousePos.x * 0.3}deg) rotateX(${-mousePos.y * 0.3}deg)`
        }}>
          <div className="sliderWindow">
            <div className="sliderTrack" style={{ transform: `translateX(-${currentSlide * 100}%)` }}>
              {SLIDES.map((slide) => (
                <div className="slide" key={slide.id}>
                  <img src={slide.url} alt={slide.alt} />
                  <div className="slideOverlay">
                    <span className="slideLabel">{slide.label}</span>
                    <span className="slideSub">{slide.sub}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button className="sliderNavBtn prevBtn" onClick={prevSlide} aria-label="Previous slide">‹</button>
          <button className="sliderNavBtn nextBtn" onClick={nextSlide} aria-label="Next slide">›</button>

          <div className="sliderDots">
            {SLIDES.map((_, index) => (
              <button
                key={index}
                className={`dot ${index === currentSlide ? "activeDot" : ""}`}
                onClick={() => setCurrentSlide(index)}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>

          {/* Floating product tag */}
          <div className="floatingTag">
            <span className="floatingTagIcon">⚡</span>
            <div>
              <p>Flash Sale Live</p>
              <p>Up to 60% off</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section
        className={`features ${isVisible("features") ? "sectionVisible" : "sectionHidden"}`}
        id="features"
        data-animate
      >
        {[
          { icon: "⚡", title: "Fast Delivery", desc: "Get your products delivered in 24 hours across India.", color: "#f59e0b" },
          { icon: "🔒", title: "Secure Payments", desc: "100% safe with UPI, Cards & Net Banking.", color: "#3b82f6" },
          { icon: "🎁", title: "Premium Quality", desc: "Hand-picked products from top global brands.", color: "#10b981" }
        ].map((f, i) => (
          <div className="card" key={i} style={{ animationDelay: `${i * 0.15}s` }}>
            <div className="cardIcon" style={{ background: `${f.color}20`, color: f.color }}>{f.icon}</div>
            <h2>{f.title}</h2>
            <p>{f.desc}</p>
          </div>
        ))}
      </section>

      {/* Featured Products */}
      <section
        className={`productsSection ${isVisible("products") ? "sectionVisible" : "sectionHidden"}`}
        id="products"
        data-animate
      >
        <div className="sectionHeader">
          <span className="sectionBadge">✦ Trending Now</span>
          <h2>Featured Products</h2>
          <p>Handpicked items loved by thousands</p>
        </div>

        <div className="productsGrid">
          {PRODUCTS.map((product, i) => (
            <div
              className="productCard"
              key={product.id}
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div className="productImageWrapper">
                <img src={product.image} alt={product.name} className="productImage" />
                <span className="productBadge" style={{ background: product.badgeColor }}>{product.badge}</span>
                <button
                  className={`wishlistBtn ${wishlist.includes(product.id) ? "wishlisted" : ""}`}
                  onClick={() => toggleWishlist(product.id)}
                  aria-label="Add to wishlist"
                >
                  {wishlist.includes(product.id) ? "❤️" : "🤍"}
                </button>
                <div className="productOverlay">
                 
                </div>
              </div>
              <div className="productInfo">
                <h3>{product.name}</h3>
                <div className="productRating">
                  <span className="stars">{"★".repeat(Math.floor(product.rating))}{"☆".repeat(5 - Math.floor(product.rating))}</span>
                  <span className="reviewCount">({product.reviews.toLocaleString()})</span>
                </div>
                <div className="productPricing">
                  <span className="productPrice">{product.price}</span>
                  <span className="productOriginal">{product.originalPrice}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div style={{ textAlign: "center", marginTop: "40px" }}>
          <Link href="/products" className="viewAllBtn">View All Products →</Link>
        </div>
      </section>

      {/* Banner */}
      <section
        className={`promoBanner ${isVisible("promo") ? "sectionVisible" : "sectionHidden"}`}
        id="promo"
        data-animate
      >
        <div className="promoContent">
          <span className="promoBadge">Limited Time</span>
          <h2>Get 20% off your first order</h2>
          <p>Use code <strong>NOVA20</strong> at checkout. New users only.</p>
          <Link href="/register" className="primaryBtn" style={{ display: "inline-flex" }}>
            <span>Claim Offer</span><span className="btnArrow">→</span>
          </Link>
        </div>
        <div className="promoDecor">🎉</div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footerGrid">
          <div className="footerBrand">
            <h2>✦ ShopNova</h2>
            <p>Premium online shopping experience with secure payments, fast delivery and top-quality products.</p>
            <div className="socials">
              <a href="#" aria-label="Facebook">📘</a>
              <a href="#" aria-label="Instagram">📸</a>
              <a href="#" aria-label="Twitter">🐦</a>
              <a href="#" aria-label="LinkedIn">💼</a>
            </div>
          </div>

          <div>
            <h4>Quick Links</h4>
            <ul>
              <li><Link href="/">Home</Link></li>
              <li><Link href="/products">Products</Link></li>
              {!isLoggedIn && (
                <>
                  <li><Link href="/login">Login</Link></li>
                  <li><Link href="/register">Register</Link></li>
                </>
              )}
            </ul>
          </div>

          <div>
            <h4>Categories</h4>
            <ul>
              <li>Electronics</li>
              <li>Fashion</li>
              <li>Accessories</li>
              <li>Premium Items</li>
            </ul>
          </div>

          <div>
            <h4>Newsletter</h4>
            <p className="newsletterText">Subscribe for latest products, offers and updates.</p>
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
            <div className="modalIcon">🚪</div>
            <h3>Confirm Logout</h3>
            <p>Are you sure you want to log out of your ShopNova account?</p>
            <div className="modalActions">
              <button className="cancelModalBtn" onClick={() => setIsModalOpen(false)}>Cancel</button>
              <button className="confirmLogoutBtn" onClick={handleLogout}>Logout</button>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        /* ─── Global ─── */
        * { box-sizing: border-box; }

        .container {
          min-height: 100vh;
          background: linear-gradient(135deg, #020617, #0f172a, #111827);
          font-family: system-ui, -apple-system, sans-serif;
          overflow-x: hidden;
          position: relative;
        }

        /* ─── Animated Background Orbs ─── */
        .bgOrb {
          position: fixed;
          border-radius: 50%;
          filter: blur(80px);
          pointer-events: none;
          z-index: 0;
          animation: orbFloat 8s ease-in-out infinite;
        }
        .orb1 {
          width: 500px; height: 500px;
          background: rgba(59, 130, 246, 0.07);
          top: -100px; left: -100px;
          animation-delay: 0s;
        }
        .orb2 {
          width: 400px; height: 400px;
          background: rgba(139, 92, 246, 0.06);
          top: 40%; right: -100px;
          animation-delay: 2s;
        }
        .orb3 {
          width: 350px; height: 350px;
          background: rgba(16, 185, 129, 0.05);
          bottom: 10%; left: 30%;
          animation-delay: 4s;
        }
        @keyframes orbFloat {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-30px); }
        }

        /* ─── Navbar ─── */
        .navbar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 18px 60px;
          border-bottom: 1px solid rgba(255,255,255,0.06);
          backdrop-filter: blur(20px);
          background: rgba(2, 6, 23, 0.6);
          position: sticky;
          top: 0;
          z-index: 50;
          animation: slideDown 0.6s ease-out;
        }
        @keyframes slideDown {
          from { transform: translateY(-100%); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }

        .logo {
          color: white;
          font-size: 26px;
          font-weight: 700;
          display: flex;
          align-items: center;
          gap: 8px;
          letter-spacing: -0.5px;
        }
        .logoIcon {
          color: #3b82f6;
          font-size: 18px;
          animation: spin 4s linear infinite;
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        .navActions { display: flex; align-items: center; gap: 20px; }

        .links { display: flex; gap: 22px; align-items: center; }
        .links a {
          color: #94a3b8;
          text-decoration: none;
          font-weight: 500;
          font-size: 15px;
          transition: color 0.25s;
          position: relative;
        }
        .links a::after {
          content: '';
          position: absolute;
          bottom: -3px; left: 0;
          width: 0; height: 1.5px;
          background: #3b82f6;
          transition: width 0.3s;
        }
        .links a:hover { color: white; }
        .links a:hover::after { width: 100%; }

        /* Cart */
        .cartBtn {
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.1);
          color: white;
          width: 42px; height: 42px;
          border-radius: 12px;
          font-size: 18px;
          cursor: pointer;
          position: relative;
          transition: 0.25s;
        }
        .cartBtn:hover { background: rgba(59,130,246,0.15); border-color: #3b82f6; transform: scale(1.05); }
        .cartBadge {
          position: absolute;
          top: -6px; right: -6px;
          background: #ef4444;
          color: white;
          font-size: 11px;
          font-weight: 700;
          width: 18px; height: 18px;
          border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
          animation: popIn 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        }
        @keyframes popIn {
          from { transform: scale(0); }
          to { transform: scale(1); }
        }

        /* Avatar */
        .avatarContainer { position: relative; }
        .avatarBtn {
          background: none;
          border: 2px solid rgba(255,255,255,0.12);
          padding: 0; cursor: pointer;
          border-radius: 50%;
          width: 42px; height: 42px;
          overflow: hidden;
          transition: 0.3s;
        }
        .avatarBtn:hover { border-color: #3b82f6; transform: scale(1.05); }
        .avatarBtn img { width: 100%; height: 100%; object-fit: cover; }

        .dropdown {
          position: absolute;
          right: 0; top: 52px;
          background: #0d1526;
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 16px;
          width: 230px;
          padding: 10px;
          box-shadow: 0 20px 40px rgba(0,0,0,0.6);
          z-index: 60;
          animation: fadeInDown 0.2s ease-out;
        }
        @keyframes fadeInDown {
          from { opacity: 0; transform: translateY(-8px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .dropdownHeader { display: flex; align-items: center; gap: 10px; padding: 10px 12px 6px; }
        .dropdownAvatar {
          width: 36px; height: 36px;
          background: rgba(59,130,246,0.15);
          border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
          font-size: 16px;
        }
        .userName { color: white; font-weight: 600; font-size: 14px; margin: 0; }
        .userEmail { color: #64748b; font-size: 12px; margin: 2px 0 0; }
        .dropdownDivider { border: 0; border-top: 1px solid rgba(255,255,255,0.06); margin: 6px 0; }
        .dropdownItem {
          color: #cbd5e1; padding: 10px 12px;
          text-decoration: none; font-size: 14px;
          border-radius: 10px; display: block;
          background: none; border: none;
          cursor: pointer; width: 100%; text-align: left;
          transition: 0.2s;
        }
        .dropdownItem:hover { background: rgba(255,255,255,0.05); color: white; transform: translateX(3px); }
        .logoutBtn { color: #f87171; }
        .logoutBtn:hover { background: rgba(239,68,68,0.1); color: #f87171; }

        /* ─── Animations for sections ─── */
        .sectionHidden { opacity: 0; transform: translateY(40px); }
        .sectionVisible {
          opacity: 1; transform: translateY(0);
          transition: opacity 0.7s ease, transform 0.7s ease;
        }

        /* ─── Hero ─── */
        .hero {
          max-width: 1400px;
          margin: auto;
          padding: 90px 60px 80px;
          display: grid;
          grid-template-columns: 1fr 1fr;
          align-items: center;
          gap: 70px;
          position: relative;
          z-index: 1;
        }

        .heroContent { animation: heroFadeIn 0.8s ease-out; }
        @keyframes heroFadeIn {
          from { opacity: 0; transform: translateX(-40px); }
          to { opacity: 1; transform: translateX(0); }
        }

        .badge {
          background: rgba(59, 130, 246, 0.12);
          color: #60a5fa;
          padding: 9px 18px;
          border-radius: 30px;
          display: inline-block;
          margin-bottom: 25px;
          border: 1px solid rgba(59, 130, 246, 0.25);
          font-size: 14px;
          font-weight: 500;
          animation: pulseBadge 2s ease-in-out infinite;
        }
        @keyframes pulseBadge {
          0%, 100% { box-shadow: 0 0 0 0 rgba(59,130,246,0); }
          50% { box-shadow: 0 0 0 6px rgba(59,130,246,0.08); }
        }

        .heroContent h1 {
          color: white;
          font-size: 62px;
          line-height: 1.1;
          font-weight: 700;
          margin-bottom: 20px;
          letter-spacing: -1px;
        }
        .gradientText {
          background: linear-gradient(135deg, #3b82f6, #8b5cf6, #06b6d4);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          background-size: 200%;
          animation: gradientShift 3s ease-in-out infinite;
        }
        @keyframes gradientShift {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }

        .heroContent p {
          color: #94a3b8;
          font-size: 17px;
          line-height: 1.8;
          margin-bottom: 35px;
          max-width: 480px;
        }

        .buttons { display: flex; gap: 15px; margin-bottom: 40px; }
        .primaryBtn {
          background: linear-gradient(135deg, #3b82f6, #2563eb);
          color: white;
          padding: 14px 28px;
          border-radius: 12px;
          text-decoration: none;
          font-weight: 600;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          transition: 0.3s;
          position: relative;
          overflow: hidden;
        }
        .primaryBtn::before {
          content: '';
          position: absolute;
          inset: 0;
          background: rgba(255,255,255,0.1);
          transform: translateX(-100%);
          transition: transform 0.3s;
        }
        .primaryBtn:hover::before { transform: translateX(0); }
        .primaryBtn:hover { transform: translateY(-2px); box-shadow: 0 8px 25px rgba(59,130,246,0.4); }
        .btnArrow { transition: transform 0.3s; }
        .primaryBtn:hover .btnArrow { transform: translateX(4px); }

        .secondaryBtn {
          border: 1px solid rgba(255,255,255,0.12);
          color: white;
          padding: 14px 28px;
          border-radius: 12px;
          text-decoration: none;
          font-weight: 600;
          transition: 0.3s;
        }
        .secondaryBtn:hover { background: rgba(255,255,255,0.06); transform: translateY(-2px); }

        /* Mini Stats */
        .miniStats {
          display: flex;
          gap: 28px;
          padding-top: 10px;
          border-top: 1px solid rgba(255,255,255,0.07);
        }
        .miniStat { display: flex; flex-direction: column; gap: 3px; }
        .miniStatValue { color: white; font-size: 20px; font-weight: 700; }
        .miniStatLabel { color: #64748b; font-size: 12px; }

        /* ─── Slider ─── */
        .sliderContainer {
          position: relative;
          width: 100%;
          height: 520px;
          transition: transform 0.1s ease-out;
          animation: sliderFadeIn 0.8s 0.2s both;
        }
        @keyframes sliderFadeIn {
          from { opacity: 0; transform: translateX(40px); }
          to { opacity: 1; transform: translateX(0); }
        }

        .sliderWindow {
          width: 100%; height: 100%;
          border-radius: 24px;
          overflow: hidden;
          box-shadow: 0 25px 60px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.05);
        }
        .sliderTrack {
          display: flex;
          width: 100%; height: 100%;
          transition: transform 0.6s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .slide { min-width: 100%; height: 100%; position: relative; }
        .slide img { width: 100%; height: 100%; object-fit: cover; }
        .slideOverlay {
          position: absolute;
          bottom: 0; left: 0; right: 0;
          background: linear-gradient(to top, rgba(2,6,23,0.85) 0%, transparent 100%);
          padding: 30px 25px 20px;
          display: flex;
          flex-direction: column;
          gap: 4px;
        }
        .slideLabel { color: white; font-size: 20px; font-weight: 700; }
        .slideSub { color: rgba(255,255,255,0.65); font-size: 14px; }

        .sliderNavBtn {
          position: absolute;
          top: 50%; transform: translateY(-50%);
          background: rgba(15,23,42,0.75);
          border: 1px solid rgba(255,255,255,0.1);
          color: white;
          width: 44px; height: 44px;
          border-radius: 50%;
          font-size: 26px;
          cursor: pointer;
          display: flex; align-items: center; justify-content: center;
          transition: 0.25s;
          z-index: 5;
        }
        .sliderNavBtn:hover { background: #3b82f6; border-color: #3b82f6; transform: translateY(-50%) scale(1.1); }
        .prevBtn { left: 15px; }
        .nextBtn { right: 15px; }

        .sliderDots {
          position: absolute;
          bottom: 20px; left: 50%;
          transform: translateX(-50%);
          display: flex; gap: 8px; z-index: 5;
        }
        .dot {
          width: 8px; height: 8px;
          border-radius: 50%;
          background: rgba(255,255,255,0.35);
          border: none; cursor: pointer;
          transition: 0.3s; padding: 0;
        }
        .activeDot { background: #3b82f6; width: 22px; border-radius: 4px; }

        .floatingTag {
          position: absolute;
          top: 25px; right: -15px;
          background: #0d1526;
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 14px;
          padding: 12px 16px;
          display: flex; align-items: center; gap: 10px;
          animation: floatAnim 3s ease-in-out infinite;
          box-shadow: 0 10px 30px rgba(0,0,0,0.4);
          z-index: 6;
        }
        @keyframes floatAnim {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-8px); }
        }
        .floatingTagIcon { font-size: 22px; }
        .floatingTag p:first-child { color: white; font-weight: 600; font-size: 13px; margin: 0; }
        .floatingTag p:last-child { color: #10b981; font-size: 12px; margin: 2px 0 0; }

        /* ─── Features ─── */
        .features {
          max-width: 1400px;
          margin: auto;
          padding: 20px 60px 80px;
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 24px;
          position: relative; z-index: 1;
        }
        .card {
          background: rgba(15,23,42,0.7);
          border: 1px solid rgba(255,255,255,0.06);
          padding: 32px;
          border-radius: 20px;
          transition: 0.35s;
          animation: cardFadeIn 0.6s ease both;
        }
        @keyframes cardFadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .card:hover {
          transform: translateY(-8px);
          border-color: rgba(59,130,246,0.25);
          box-shadow: 0 20px 40px rgba(0,0,0,0.3), 0 0 0 1px rgba(59,130,246,0.1);
        }
        .cardIcon {
          width: 52px; height: 52px;
          border-radius: 14px;
          display: flex; align-items: center; justify-content: center;
          font-size: 24px;
          margin-bottom: 18px;
        }
        .card h2 { color: white; margin-bottom: 10px; font-size: 18px; font-weight: 600; }
        .card p { color: #64748b; line-height: 1.7; font-size: 15px; }

        /* ─── Products Section ─── */
        .productsSection {
          max-width: 1400px;
          margin: auto;
          padding: 20px 60px 80px;
          position: relative; z-index: 1;
        }
        .sectionHeader { text-align: center; margin-bottom: 50px; }
        .sectionBadge {
          color: #3b82f6;
          font-size: 14px; font-weight: 600;
          letter-spacing: 1px; text-transform: uppercase;
          display: block; margin-bottom: 12px;
        }
        .sectionHeader h2 { color: white; font-size: 38px; font-weight: 700; margin-bottom: 10px; }
        .sectionHeader p { color: #64748b; font-size: 16px; }

        .productsGrid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
          gap: 24px;
        }
        .productCard {
          background: rgba(15,23,42,0.8);
          border: 1px solid rgba(255,255,255,0.06);
          border-radius: 20px;
          overflow: hidden;
          transition: 0.35s;
          animation: cardFadeIn 0.6s ease both;
          cursor: pointer;
        }
        .productCard:hover {
          transform: translateY(-8px);
          border-color: rgba(59,130,246,0.2);
          box-shadow: 0 25px 50px rgba(0,0,0,0.4);
        }
        .productImageWrapper {
          position: relative;
          height: 220px;
          overflow: hidden;
        }
        .productImage {
          width: 100%; height: 100%;
          object-fit: cover;
          transition: transform 0.5s ease;
        }
        .productCard:hover .productImage { transform: scale(1.08); }
        .productBadge {
          position: absolute; top: 12px; left: 12px;
          color: white; font-size: 11px; font-weight: 700;
          padding: 4px 10px; border-radius: 20px;
          text-transform: uppercase; letter-spacing: 0.5px;
        }
        .wishlistBtn {
          position: absolute; top: 10px; right: 12px;
          background: rgba(15,23,42,0.7);
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 50%;
          width: 36px; height: 36px;
          font-size: 16px;
          cursor: pointer;
          transition: 0.25s;
          display: flex; align-items: center; justify-content: center;
        }
        .wishlistBtn:hover { transform: scale(1.15); }
        .wishlisted { background: rgba(239,68,68,0.15); border-color: rgba(239,68,68,0.3); }

        .productOverlay {
          position: absolute;
          bottom: 0; left: 0; right: 0;
          background: linear-gradient(to top, rgba(2,6,23,0.9), transparent);
          padding: 20px 16px 12px;
          transform: translateY(100%);
          transition: transform 0.35s ease;
        }
        .productCard:hover .productOverlay { transform: translateY(0); }
        .quickAddBtn {
          width: 100%;
          background: #3b82f6;
          color: white;
          border: none;
          padding: 10px 0;
          border-radius: 10px;
          font-weight: 600;
          font-size: 14px;
          cursor: pointer;
          transition: 0.25s;
        }
        .quickAddBtn:hover { background: #2563eb; }
        .quickAddBtn.added { background: #10b981; }

        .productInfo { padding: 16px; }
        .productInfo h3 { color: white; font-size: 16px; font-weight: 600; margin-bottom: 8px; }
        .productRating { display: flex; align-items: center; gap: 6px; margin-bottom: 10px; }
        .stars { color: #f59e0b; font-size: 13px; }
        .reviewCount { color: #64748b; font-size: 12px; }
        .productPricing { display: flex; align-items: center; gap: 10px; }
        .productPrice { color: white; font-size: 18px; font-weight: 700; }
        .productOriginal { color: #475569; font-size: 13px; text-decoration: line-through; }

        .viewAllBtn {
          display: inline-block;
          border: 1px solid rgba(59,130,246,0.4);
          color: #60a5fa;
          padding: 12px 30px;
          border-radius: 12px;
          text-decoration: none;
          font-weight: 600;
          transition: 0.3s;
        }
        .viewAllBtn:hover { background: rgba(59,130,246,0.1); transform: translateY(-2px); }

        /* ─── Promo Banner ─── */
        .promoBanner {
          max-width: 1400px;
          margin: 0 auto 80px;
          padding: 0 60px;
          position: relative; z-index: 1;
        }
        .promoContent {
          background: linear-gradient(135deg, rgba(59,130,246,0.12), rgba(139,92,246,0.12));
          border: 1px solid rgba(59,130,246,0.2);
          border-radius: 24px;
          padding: 50px 60px;
          text-align: center;
          position: relative;
          overflow: hidden;
        }
        .promoContent::before {
          content: '';
          position: absolute;
          inset: 0;
          background: radial-gradient(ellipse at center, rgba(59,130,246,0.08) 0%, transparent 70%);
          pointer-events: none;
        }
        .promoBadge {
          background: rgba(59,130,246,0.15);
          color: #60a5fa;
          padding: 6px 14px; border-radius: 20px;
          font-size: 13px; font-weight: 600;
          display: inline-block; margin-bottom: 15px;
          border: 1px solid rgba(59,130,246,0.25);
        }
        .promoContent h2 { color: white; font-size: 32px; font-weight: 700; margin-bottom: 10px; }
        .promoContent p { color: #94a3b8; font-size: 16px; margin-bottom: 25px; }
        .promoContent strong { color: #60a5fa; }
        .promoDecor {
          position: absolute;
          right: 40px; top: 50%;
          transform: translateY(-50%);
          font-size: 80px;
          opacity: 0.15;
          animation: floatAnim 3s ease-in-out infinite;
        }

        /* ─── Footer ─── */
        .footer {
          background: rgba(2,6,23,0.95);
          border-top: 1px solid rgba(255,255,255,0.05);
          padding: 80px 60px 30px;
          position: relative; z-index: 1;
        }
        .footerGrid {
          max-width: 1400px;
          margin: auto;
          display: grid;
          grid-template-columns: 2fr 1fr 1fr 1.5fr;
          gap: 50px;
        }
        .footerBrand h2 { color: white; font-size: 28px; margin-bottom: 14px; }
        .footerBrand p { color: #64748b; line-height: 1.8; max-width: 350px; }
        .socials { display: flex; gap: 12px; margin-top: 22px; }
        .socials a {
          width: 44px; height: 44px;
          display: flex; align-items: center; justify-content: center;
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 12px;
          text-decoration: none; font-size: 18px;
          transition: 0.3s;
        }
        .socials a:hover { transform: translateY(-4px); border-color: #3b82f6; box-shadow: 0 6px 20px rgba(59,130,246,0.25); }
        .footer h4 { color: white; margin-bottom: 18px; font-size: 16px; font-weight: 600; }
        .footer ul { list-style: none; padding: 0; }
        .footer ul li { margin-bottom: 10px; color: #64748b; }
        .footer ul li a { color: #64748b; text-decoration: none; transition: 0.25s; }
        .footer ul li a:hover { color: white; }
        .newsletterText { color: #64748b; margin-bottom: 14px; line-height: 1.7; font-size: 14px; }
        .newsletter { display: flex; gap: 10px; }
        .newsletter input {
          flex: 1;
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.08);
          color: white;
          padding: 12px 14px;
          border-radius: 10px;
          outline: none;
          font-size: 14px;
          transition: 0.25s;
        }
        .newsletter input:focus { border-color: #3b82f6; background: rgba(59,130,246,0.05); }
        .newsletter button {
          background: linear-gradient(135deg, #3b82f6, #2563eb);
          border: none; color: white;
          padding: 12px 18px; border-radius: 10px;
          cursor: pointer; font-weight: 600; font-size: 14px;
          transition: 0.25s;
        }
        .newsletter button:hover { opacity: 0.9; transform: scale(1.02); }
        .footerBottom {
          max-width: 1400px;
          margin: 50px auto 0;
          padding-top: 20px;
          border-top: 1px solid rgba(255,255,255,0.05);
          display: flex;
          justify-content: space-between;
          color: #475569;
          font-size: 13px;
        }

        /* ─── Modal ─── */
        .modalOverlay {
          position: fixed; inset: 0;
          background: rgba(2,6,23,0.8);
          backdrop-filter: blur(6px);
          display: flex; align-items: center; justify-content: center;
          z-index: 100;
          animation: fadeIn 0.2s ease;
        }
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        .modalContent {
          background: #0d1526;
          border: 1px solid rgba(255,255,255,0.08);
          padding: 36px;
          border-radius: 20px;
          max-width: 380px; width: 90%;
          text-align: center;
          animation: modalScale 0.25s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        }
        @keyframes modalScale {
          from { transform: scale(0.85); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
        .modalIcon { font-size: 40px; margin-bottom: 16px; }
        .modalContent h3 { color: white; margin: 0 0 10px; font-size: 20px; font-weight: 700; }
        .modalContent p { color: #94a3b8; font-size: 15px; line-height: 1.6; margin: 0 0 26px; }
        .modalActions { display: flex; gap: 12px; justify-content: center; }
        .cancelModalBtn {
          background: rgba(255,255,255,0.06);
          color: white;
          border: 1px solid rgba(255,255,255,0.1);
          padding: 10px 22px; border-radius: 10px;
          cursor: pointer; font-weight: 600; transition: 0.2s;
        }
        .cancelModalBtn:hover { background: rgba(255,255,255,0.1); }
        .confirmLogoutBtn {
          background: #ef4444;
          color: white; border: none;
          padding: 10px 22px; border-radius: 10px;
          cursor: pointer; font-weight: 600; transition: 0.2s;
        }
        .confirmLogoutBtn:hover { background: #dc2626; transform: scale(1.02); }

        /* ─── Responsive ─── */
        @media (max-width: 1024px) {
          .hero { grid-template-columns: 1fr; padding: 60px 40px; gap: 40px; }
          .heroContent h1 { font-size: 48px; }
          .sliderContainer { height: 380px; }
          .floatingTag { display: none; }
        }
        @media (max-width: 768px) {
          .navbar { padding: 16px 20px; }
          .links { gap: 14px; font-size: 14px; }
          .hero { padding: 50px 20px; }
          .heroContent h1 { font-size: 38px; }
          .miniStats { gap: 16px; flex-wrap: wrap; }
          .features, .productsSection, .promoBanner { padding-left: 20px; padding-right: 20px; }
          .footerGrid { grid-template-columns: 1fr; gap: 30px; }
          .footer { padding: 50px 20px 30px; }
          .footerBottom { flex-direction: column; text-align: center; gap: 8px; }
          .promoContent { padding: 35px 25px; }
          .promoContent h2 { font-size: 24px; }
          .promoDecor { display: none; }
          .newsletter { flex-direction: column; }
        }
      `}</style>
    </div>
  );
}