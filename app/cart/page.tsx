"use client";

import { useEffect, useState, useRef } from "react";
import { useRouter } from "next/navigation";

type CartItem = {
  _id: string;
  title: string;
  price: number;
  image?: string;
  quantity: number;
};

type PaymentForm = {
  name: string;
  email: string;
  phone: string;
  address: string;
  cardNumber: string;
  expiry: string;
  cvv: string;
};

// --- Sound helpers using Web Audio API ---
function useSound() {
  const ctx = useRef<AudioContext | null>(null);

  const getCtx = () => {
    if (!ctx.current) ctx.current = new AudioContext();
    return ctx.current;
  };

  const playPop = () => {
    try {
      const ac = getCtx();
      const o = ac.createOscillator();
      const g = ac.createGain();
      o.connect(g); g.connect(ac.destination);
      o.type = "sine";
      o.frequency.setValueAtTime(600, ac.currentTime);
      o.frequency.exponentialRampToValueAtTime(900, ac.currentTime + 0.08);
      g.gain.setValueAtTime(0.25, ac.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + 0.15);
      o.start(); o.stop(ac.currentTime + 0.15);
    } catch {}
  };

  const playRemove = () => {
    try {
      const ac = getCtx();
      const o = ac.createOscillator();
      const g = ac.createGain();
      o.connect(g); g.connect(ac.destination);
      o.type = "sawtooth";
      o.frequency.setValueAtTime(300, ac.currentTime);
      o.frequency.exponentialRampToValueAtTime(100, ac.currentTime + 0.18);
      g.gain.setValueAtTime(0.15, ac.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + 0.18);
      o.start(); o.stop(ac.currentTime + 0.18);
    } catch {}
  };

  const playClick = () => {
    try {
      const ac = getCtx();
      const o = ac.createOscillator();
      const g = ac.createGain();
      o.connect(g); g.connect(ac.destination);
      o.type = "square";
      o.frequency.setValueAtTime(440, ac.currentTime);
      g.gain.setValueAtTime(0.08, ac.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + 0.07);
      o.start(); o.stop(ac.currentTime + 0.07);
    } catch {}
  };

  const playSuccess = () => {
    try {
      const ac = getCtx();
      const notes = [523, 659, 784, 1046];
      notes.forEach((freq, i) => {
        const o = ac.createOscillator();
        const g = ac.createGain();
        o.connect(g); g.connect(ac.destination);
        o.type = "sine";
        o.frequency.value = freq;
        const t = ac.currentTime + i * 0.13;
        g.gain.setValueAtTime(0, t);
        g.gain.linearRampToValueAtTime(0.25, t + 0.04);
        g.gain.exponentialRampToValueAtTime(0.001, t + 0.35);
        o.start(t); o.stop(t + 0.35);
      });
    } catch {}
  };

  const playProcessing = () => {
    try {
      const ac = getCtx();
      [0, 0.3, 0.6].forEach((delay) => {
        const o = ac.createOscillator();
        const g = ac.createGain();
        o.connect(g); g.connect(ac.destination);
        o.type = "sine";
        o.frequency.value = 440 + delay * 100;
        const t = ac.currentTime + delay;
        g.gain.setValueAtTime(0.1, t);
        g.gain.exponentialRampToValueAtTime(0.001, t + 0.2);
        o.start(t); o.stop(t + 0.2);
      });
    } catch {}
  };

  return { playPop, playRemove, playClick, playSuccess, playProcessing };
}

export default function CartPage() {
  const router = useRouter();
  const sound = useSound();

  const [cart, setCart] = useState<CartItem[]>([]);
  const [showPayment, setShowPayment] = useState(false);
  const [showCartoonSuccess, setShowCartoonSuccess] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [form, setForm] = useState<PaymentForm>({
    name: "", email: "", phone: "", address: "",
    cardNumber: "", expiry: "", cvv: "",
  });

  useEffect(() => { loadCart(); }, []);

  const loadCart = () => {
    const data = JSON.parse(localStorage.getItem("cart") || "[]");
    setCart(data);
  };

  const removeItem = (id: string) => {
    sound.playRemove();
    const updated = cart.filter((item) => item._id !== id);
    localStorage.setItem("cart", JSON.stringify(updated));
    setCart(updated);
  };

  const increaseQty = (id: string) => {
    sound.playPop();
    const updated = cart.map((item) =>
      item._id === id ? { ...item, quantity: item.quantity + 1 } : item
    );
    localStorage.setItem("cart", JSON.stringify(updated));
    setCart(updated);
  };

  const decreaseQty = (id: string) => {
    sound.playClick();
    const updated = cart.map((item) =>
      item._id === id ? { ...item, quantity: Math.max(1, item.quantity - 1) } : item
    );
    localStorage.setItem("cart", JSON.stringify(updated));
    setCart(updated);
  };

  const formatCard = (val: string) =>
    val.replace(/\D/g, "").slice(0, 16).replace(/(.{4})/g, "$1 ").trim();

  const formatExpiry = (val: string) => {
    const cleaned = val.replace(/\D/g, "").slice(0, 4);
    if (cleaned.length >= 3) return cleaned.slice(0, 2) + "/" + cleaned.slice(2);
    return cleaned;
  };

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    if (name === "cardNumber") setForm({ ...form, cardNumber: formatCard(value) });
    else if (name === "expiry") setForm({ ...form, expiry: formatExpiry(value) });
    else if (name === "cvv") setForm({ ...form, cvv: value.replace(/\D/g, "").slice(0, 3) });
    else setForm({ ...form, [name]: value });
  };

  const handlePayment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.cardNumber || !form.expiry || !form.cvv) {
      alert("Please fill all required fields.");
      return;
    }
    setProcessing(true);
    sound.playProcessing();
    
    // Simulate transaction delay
    await new Promise((res) => setTimeout(res, 2000));
    
    localStorage.removeItem("cart");
    setCart([]);
    setProcessing(false);
    setShowPayment(false);
    
    // Trigger Cartoon Animation Modal
    setShowCartoonSuccess(true);
    sound.playSuccess();
  };

  const closeSuccessModal = () => {
    sound.playClick();
    setShowCartoonSuccess(false);
    router.push("/");
  };

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="pageWrapper">
      <div className="pageContent">
        <nav className="navbar">
          <div className="navLeft">
            <button className="backBtn" onClick={() => { sound.playClick(); router.back(); }}>
              <span className="arrow">←</span> Back
            </button>
            <span className="logo">Shop<span className="logoAccent">Nova</span></span>
          </div>
          <span className="navTitle">Secure Checkout Portal</span>
        </nav>

        <div className="container">
          {cart.length === 0 ? (
            <div className="emptyBox">
              <div className="emptyIcon">🛒</div>
              <h2>Your bag is currently empty</h2>
              <p>Looks like you haven't added anything yet. Explore our latest drops.</p>
              <button className="shopBtn" onClick={() => { sound.playClick(); router.push("/products"); }}>
                Browse Products
              </button>
            </div>
          ) : (
            <div className="layout">
              <div className="cartItems">
                <h3 className="sectionTitle">Your Cart ({itemCount} item{itemCount !== 1 ? "s" : ""})</h3>
                {cart.map((item) => (
                  <div key={item._id} className="card">
                    <div className="imgContainer">
                      <img src={item.image || "https://via.placeholder.com/120"} alt={item.title} />
                    </div>
                    <div className="info">
                      <h4>{item.title}</h4>
                      <div className="priceGroup">
                        <span className="itemPrice">₹{(item.price * item.quantity).toLocaleString()}</span>
                        <span className="unitPrice">₹{item.price.toLocaleString()} / unit</span>
                      </div>
                      <div className="qtyRow">
                        <button className="qtyBtn" onClick={() => decreaseQty(item._id)}>−</button>
                        <span className="qtyNum">{item.quantity}</span>
                        <button className="qtyBtn" onClick={() => increaseQty(item._id)}>+</button>
                      </div>
                    </div>
                    <button className="removeBtn" onClick={() => removeItem(item._id)} aria-label="Remove item">✕</button>
                  </div>
                ))}
              </div>

              <div className="summary">
                <h3 className="sectionTitle">Order Summary</h3>
                <div className="summaryRows">
                  {cart.map((item) => (
                    <div key={item._id} className="summaryRow">
                      <span className="summaryItemName">{item.title} <span className="itemQtyCount">× {item.quantity}</span></span>
                      <span>₹{(item.price * item.quantity).toLocaleString()}</span>
                    </div>
                  ))}
                  <div className="summaryRow">
                    <span>Shipping</span>
                    <span className="freeText">FREE</span>
                  </div>
                </div>
                <div className="divider" />
                <div className="summaryRow totalRow">
                  <span>Grand Total</span>
                  <span className="totalAmt">₹{total.toLocaleString()}</span>
                </div>
                <button className="checkoutBtn" onClick={() => { sound.playClick(); setShowPayment(true); }}>
                  Proceed to Secure Payment
                </button>
                <p className="secure">🔒 AES 256-bit Encrypted Checkout</p>
              </div>
            </div>
          )}
        </div>

        {/* --- Secure Payment Modal --- */}
        {showPayment && (
          <div className="overlay" onClick={() => !processing && setShowPayment(false)}>
            <div className="modal" onClick={(e) => e.stopPropagation()}>
              <div className="modalHeader">
                <div>
                  <h3>Payment Authorization</h3>
                  <p className="modalSub">Complete your transaction securely</p>
                </div>
                {!processing && (
                  <button className="closeBtn" onClick={() => { sound.playClick(); setShowPayment(false); }}>✕</button>
                )}
              </div>

              <form onSubmit={handlePayment}>
                <div className="formSection">
                  <p className="formLabel">1. Customer Information</p>
                  <div className="formRow">
                    <div className="field">
                      <label>Full Name *</label>
                      <input name="name" value={form.name} onChange={handleFormChange} placeholder="Rahul Sharma" required />
                    </div>
                    <div className="field">
                      <label>Email Address *</label>
                      <input name="email" type="email" value={form.email} onChange={handleFormChange} placeholder="rahul@email.com" required />
                    </div>
                  </div>
                  <div className="formRow">
                    <div className="field">
                      <label>Phone Number</label>
                      <input name="phone" value={form.phone} onChange={handleFormChange} placeholder="+91 98765 43210" />
                    </div>
                    <div className="field">
                      <label>Shipping Address</label>
                      <input name="address" value={form.address} onChange={handleFormChange} placeholder="Street, City, State" />
                    </div>
                  </div>
                </div>

                <div className="formSection">
                  <p className="formLabel">2. Credit / Debit Card Details</p>
                  <div className="field fullWidth">
                    <label>Card Number *</label>
                    <div className="inputWithIcon">
                      <input name="cardNumber" value={form.cardNumber} onChange={handleFormChange} placeholder="1234 5678 9012 3456" required />
                      <span className="cardIcon">💳</span>
                    </div>
                  </div>
                  <div className="formRow">
                    <div className="field">
                      <label>Expiry Date (MM/YY) *</label>
                      <input name="expiry" value={form.expiry} onChange={handleFormChange} placeholder="12/27" required />
                    </div>
                    <div className="field">
                      <label>Security Code (CVV) *</label>
                      <input name="cvv" type="password" value={form.cvv} onChange={handleFormChange} placeholder="•••" required />
                    </div>
                  </div>
                </div>

                <div className="modalTotal">
                  <span>Payable Amount</span>
                  <span className="modalTotalAmt">₹{total.toLocaleString()}</span>
                </div>

                <button type="submit" className={`payBtn ${processing ? 'btnProcessing' : ''}`} disabled={processing}>
                  {processing ? (
                    <div className="loaderRow">
                      <div className="spinner"></div>
                      <span>Authorizing Payment...</span>
                    </div>
                  ) : `Authorize & Pay ₹${total.toLocaleString()}`}
                </button>
              </form>
            </div>
          </div>
        )}

        {/* --- 🎁 Premium Cartoon Style Success Animation Modal --- */}
        {showCartoonSuccess && (
          <div className="cartoonOverlay">
            {/* Confetti Particles Effect */}
            <div className="confettiShower">
              {[...Array(20)].map((_, i) => (
                <div key={i} className={`confetti piece-${i}`} />
              ))}
            </div>

            <div className="cartoonCard">
              <div className="cartoonAnimationContainer">
                {/* 3D-Look Cartoon Box Wrap */}
                <div className="cartoonBox">
                  <div className="boxFlap flapLeft"></div>
                  <div className="boxFlap flapRight"></div>
                  <div className="boxBody">
                    <div className="boxFace">
                      <div className="boxEyes">
                        <div className="eye"></div>
                        <div className="eye"></div>
                      </div>
                      <div className="boxSmile"></div>
                    </div>
                  </div>
                  {/* Popping Checkmark Badge */}
                  <div className="cartoonCheckmark">✓</div>
                </div>
              </div>

              <h2 className="cartoonTitle">YAY! ORDER PLACED!</h2>
              <p className="cartoonText">Your payment was fully authorized. Our warehouse robots are already packing your awesome gear!</p>
              
              <button className="cartoonActionBtn" onClick={closeSuccessModal}>
                Awesome, Let's Go!
              </button>
            </div>
          </div>
        )}
      </div>

      {/* --- Premium Minimalist Footer --- */}
      <footer className="premiumFooter">
        <div className="footerContainer">
          <div className="footerGrid">
            <div className="footerBrandSection">
              <span className="footerLogo">Shop<span className="logoAccent">Nova</span></span>
              <p className="footerDescription">Elevating your digital shopping experience with sleek interfaces and lightning-fast transactional checkouts.</p>
              <div className="socialIcons">
                <span className="socialIcon">✦</span>
                <span className="socialIcon">✦</span>
                <span className="socialIcon">✦</span>
                <span className="socialIcon">✦</span>
              </div>
            </div>
            
            <div className="footerLinksColumn">
              <h4>Shop Experience</h4>
              <ul>
                <li><a href="#new">Latest Drops</a></li>
                <li><a href="#best">Best Sellers</a></li>
                <li><a href="#offers">Exclusive Offers</a></li>
              </ul>
            </div>

            <div className="footerLinksColumn">
              <h4>Customer Care</h4>
              <ul>
                <li><a href="#track">Track Order</a></li>
                <li><a href="#support">Help Desk Support</a></li>
                <li><a href="#returns">Returns & Exchanges</a></li>
              </ul>
            </div>

            <div className="footerLinksColumn">
              <h4>Legal & Safety</h4>
              <ul>
                <li><a href="#privacy">Privacy Policy</a></li>
                <li><a href="#terms">Terms of Service</a></li>
                <li><a href="#security">Security Specs</a></li>
              </ul>
            </div>
          </div>

          <div className="footerDivider" />

          <div className="footerBottom">
            <p>&copy; {new Date().getFullYear()} ShopNova Inc. All rights reserved.</p>
            <div className="paymentBadges">
              <span className="badge">Visa</span>
              <span className="badge">Mastercard</span>
              <span className="badge">UPI</span>
              <span className="badge">Apple Pay</span>
            </div>
          </div>
        </div>
      </footer>

      <style jsx>{`
        /* Core Dark Styling Setup */
        .pageWrapper { 
          min-height: 100vh; 
          background: #030712; 
          color: #f3f4f6; 
          font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
        }
        .pageContent { flex: 1; }
        
        /* Navbar Upgrades */
        .navbar {
          height: 80px; 
          background: rgba(17, 24, 39, 0.7);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border-bottom: 1px solid rgba(255, 255, 255, 0.06);
          display: flex; align-items: center;
          justify-content: space-between; padding: 0 40px;
          position: sticky; top: 0; z-index: 50;
        }
        .navLeft { display: flex; align-items: center; gap: 24px; }
        .logo { color: white; font-weight: 800; font-size: 22px; letter-spacing: -0.02em; }
        .logoAccent { color: #3b82f6; }
        .navTitle { color: #6b7280; font-size: 13px; font-weight: 500; letter-spacing: 0.05em; text-transform: uppercase; }
        
        .backBtn {
          background: rgba(255, 255, 255, 0.03); 
          border: 1px solid rgba(255, 255, 255, 0.08);
          color: #9ca3af; padding: 8px 16px;
          border-radius: 20px; cursor: pointer; font-size: 13px;
          display: flex; align-items: center; gap: 6px;
          transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .backBtn:hover { color: white; background: rgba(255, 255, 255, 0.08); border-color: rgba(255, 255, 255, 0.2); transform: translateX(-2px); }
        
        .container { max-width: 1200px; margin: 0 auto; padding: 50px 24px; }
        
        /* Empty Basket States */
        .emptyBox {
          display: flex; flex-direction: column;
          align-items: center; justify-content: center;
          padding: 100px 30px; text-align: center; gap: 16px;
          background: radial-gradient(circle at center, rgba(59, 130, 246, 0.05) 0%, transparent 70%);
        }
        .emptyIcon { font-size: 72px; filter: drop-shadow(0 10px 15px rgba(0,0,0,0.5)); animation: float 3s ease-in-out infinite; }
        @keyframes float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-10px); } }
        .emptyBox h2 { font-size: 28px; color: white; margin: 0; font-weight: 700; }
        .emptyBox p { color: #9ca3af; margin: 0; max-width: 440px; font-size: 15px; line-height: 1.6; }
        
        .shopBtn {
          margin-top: 24px; background: #3b82f6; color: white;
          border: none; padding: 14px 32px;
          border-radius: 12px; font-size: 15px; font-weight: 600; cursor: pointer;
          box-shadow: 0 4px 20px rgba(59, 130, 246, 0.25);
          transition: all 0.2s;
        }
        .shopBtn:hover { background: #2563eb; transform: translateY(-2px); }
        
        /* Premium Layout Architecture */
        .layout { display: grid; grid-template-columns: 1fr 380px; gap: 40px; align-items: start; }
        .sectionTitle {
          font-size: 14px; color: #6b7280; margin: 0 0 20px 0;
          text-transform: uppercase; letter-spacing: 0.1em; font-weight: 700;
        }
        
        /* Modern Glass-morphic Product Cards */
        .card {
          background: rgba(17, 24, 39, 0.5); 
          border: 1px solid rgba(255, 255, 255, 0.05);
          border-radius: 20px; padding: 20px; margin-bottom: 20px;
          display: flex; align-items: center; gap: 24px; position: relative;
          transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .card:hover { 
          border-color: rgba(255, 255, 255, 0.12); 
          background: rgba(17, 24, 39, 0.8);
          transform: translateY(-2px);
        }
        
        .imgContainer {
          width: 110px; height: 110px; border-radius: 14px; overflow: hidden;
          background: #1f2937; border: 1px solid rgba(255, 255, 255, 0.05); flex-shrink: 0;
        }
        img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.3s ease; }
        .card:hover img { transform: scale(1.05); }
        
        .info { flex: 1; display: flex; flex-direction: column; gap: 6px; }
        .info h4 { margin: 0; color: white; font-size: 17px; font-weight: 600; }
        .priceGroup { display: flex; align-items: baseline; gap: 10px; }
        .itemPrice { color: white; font-size: 19px; font-weight: 700; }
        .unitPrice { color: #6b7280; font-size: 12px; }
        
        /* Fluid Quantity Selector */
        .qtyRow { display: flex; align-items: center; background: rgba(255,255,255,0.03); width: fit-content; padding: 4px; border-radius: 10px; border: 1px solid rgba(255,255,255,0.05); margin-top: 10px; }
        .qtyBtn {
          width: 30px; height: 30px; border: none; background: transparent; color: #9ca3af; 
          border-radius: 8px; cursor: pointer; font-size: 16px; display: flex; align-items: center; justify-content: center;
        }
        .qtyBtn:hover { background: rgba(255,255,255,0.08); color: white; }
        .qtyNum { color: white; font-size: 14px; font-weight: 700; min-width: 30px; text-align: center; }
        
        .removeBtn {
          position: absolute; top: 20px; right: 20px;
          background: transparent; border: none; color: #4b5563; width: 28px; height: 28px;
          cursor: pointer; font-size: 13px; display: flex; align-items: center; justify-content: center;
        }
        .removeBtn:hover { background: rgba(239, 68, 68, 0.1); color: #ef4444; border-radius: 50%; }
        
        /* Sticky Order Sidebar */
        .summary {
          background: rgba(17, 24, 39, 0.5); border: 1px solid rgba(255, 255, 255, 0.05);
          border-radius: 24px; padding: 30px; position: sticky; top: 120px; backdrop-filter: blur(10px);
        }
        .summaryRows { display: flex; flex-direction: column; gap: 14px; }
        .summaryRow { display: flex; justify-content: space-between; font-size: 14px; color: #9ca3af; align-items: center; }
        .summaryItemName { max-width: 70%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
        .itemQtyCount { color: #4b5563; font-weight: 600; margin-left: 4px; }
        .freeText { color: #10b981; font-weight: 700; font-size: 12px; }
        
        .divider { height: 1px; background: rgba(255, 255, 255, 0.06); margin: 20px 0; }
        .totalRow { font-size: 15px; font-weight: 500; color: white; }
        .totalAmt { color: white; font-size: 26px; font-weight: 800; letter-spacing: -0.02em; }
        
        .checkoutBtn {
          width: 100%; background: linear-gradient(135deg, #3b82f6, #2563eb); border: none; color: white;
          padding: 16px; border-radius: 14px; font-size: 15px; font-weight: 600; cursor: pointer; margin-top: 24px;
        }
        .checkoutBtn:hover { transform: translateY(-1px); box-shadow: 0 6px 24px rgba(37, 99, 235, 0.35); }
        .secure { text-align: center; color: #4b5563; font-size: 12px; margin-top: 14px; }
        
        /* Input Payment Modals */
        .overlay {
          position: fixed; inset: 0; background: rgba(3, 7, 18, 0.85);
          backdrop-filter: blur(8px); display: flex; align-items: center; justify-content: center; z-index: 100; padding: 20px;
        }
        .modal {
          background: #0b0f19; border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 28px; width: 100%; max-width: 560px; max-height: 85vh; overflow-y: auto; padding: 36px;
        }
        .modalHeader { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 28px; }
        .modalHeader h3 { margin: 0; color: white; font-size: 22px; font-weight: 700; }
        .modalSub { color: #6b7280; font-size: 13px; margin: 4px 0 0 0; }
        
        .closeBtn {
          background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.06); color: #9ca3af;
          width: 34px; height: 34px; border-radius: 50%; cursor: pointer; display: flex; align-items: center; justify-content: center;
        }
        .closeBtn:hover { color: white; background: rgba(255,255,255,0.08); }
        
        /* Form Utilities */
        .formSection { margin-bottom: 26px; }
        .formLabel { font-size: 11px; font-weight: 700; color: #3b82f6; text-transform: uppercase; letter-spacing: 0.08em; margin: 0 0 16px 0; }
        .formRow { display: flex; gap: 16px; }
        .field { display: flex; flex-direction: column; gap: 8px; flex: 1; margin-bottom: 16px; }
        .fullWidth { width: 100%; }
        .field label { font-size: 12px; color: #9ca3af; }
        .field input {
          background: rgba(255, 255, 255, 0.02); border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 12px; color: white; padding: 12px 16px; font-size: 14px; outline: none;
        }
        .field input:focus { border-color: #3b82f6; background: rgba(255, 255, 255, 0.04); }
        .field input::placeholder { color: #4b5563; }
        .inputWithIcon { position: relative; display: flex; align-items: center; }
        .inputWithIcon input { width: 100%; padding-right: 44px; }
        .cardIcon { position: absolute; right: 16px; font-size: 18px; color: #4b5563; }
        
        .modalTotal {
          display: flex; justify-content: space-between; align-items: center;
          background: rgba(255, 255, 255, 0.02); border: 1px solid rgba(255, 255, 255, 0.05); border-radius: 14px;
          padding: 16px 20px; margin-bottom: 24px; font-size: 14px; color: #9ca3af;
        }
        .modalTotalAmt { color: white; font-size: 24px; font-weight: 800; }
        
        .payBtn {
          width: 100%; background: #10b981; border: none; color: white; padding: 16px; border-radius: 14px; font-size: 16px; font-weight: 700; cursor: pointer;
        }
        .payBtn:hover:not(:disabled) { background: #059669; }
        .payBtn:disabled { background: #1f2937; color: #4b5563; cursor: not-allowed; }
        
        .loaderRow { display: flex; align-items: center; justify-content: center; gap: 12px; }
        .spinner {
          width: 20px; height: 20px; border: 2.5px solid rgba(255,255,255,0.1); border-top-color: #3b82f6; border-radius: 50%; animation: spin 0.8s linear infinite;
        }
        @keyframes spin { to { transform: rotate(360deg); } }

        /* =========================================================
           🎁 DYNAMIC CARTOON SUCCESS ANIMATION MODAL CSS (NEW)
           ========================================================= */
        .cartoonOverlay {
          position: fixed; inset: 0; background: rgba(11, 15, 25, 0.96);
          display: flex; align-items: center; justify-content: center; z-index: 200; padding: 24px;
          overflow: hidden;
        }

        .cartoonCard {
          background: #ffffff;
          border: 4px solid #000000;
          box-shadow: 12px 12px 0px #000000;
          border-radius: 32px;
          padding: 40px 32px;
          width: 100%;
          max-width: 460px;
          text-align: center;
          color: #000000;
          position: relative;
          z-index: 10;
          animation: scaleInBox 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards;
        }
        @keyframes scaleInBox {
          0% { transform: scale(0.3) rotate(-8deg); opacity: 0; }
          100% { transform: scale(1) rotate(0deg); opacity: 1; }
        }

        .cartoonAnimationContainer {
          height: 160px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 24px;
          position: relative;
        }

        /* The Cartoon Package Box Base */
        .cartoonBox {
          width: 90px;
          height: 85px;
          background: #eab308; /* Yellow cardboard color */
          border: 4px solid #000000;
          border-radius: 12px;
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          animation: boxBounce 1.2s cubic-bezier(0.25, 0.46, 0.45, 0.94) infinite alternate;
        }
        @keyframes boxBounce {
          0% { transform: translateY(10px) scaleX(1.05) scaleY(0.9); }
          40% { transform: translateY(-15px) scaleX(0.95) scaleY(1.05); }
          100% { transform: translateY(-20px) rotate(5deg); }
        }

        /* Interactive Flaps */
        .boxFlap {
          position: absolute;
          top: -20px;
          width: 48px;
          height: 24px;
          background: #ca8a04;
          border: 4px solid #000000;
          border-radius: 6px;
          z-index: 2;
        }
        .flapLeft { left: -6px; transform: rotate(-25deg); animation: flapL 0.6s ease-in-out infinite alternate; }
        .flapRight { right: -6px; transform: rotate(25deg); animation: flapR 0.6s ease-in-out infinite alternate; }
        @keyframes flapL { 0% { transform: rotate(-20deg); } 100% { transform: rotate(-45deg); } }
        @keyframes flapR { 0% { transform: rotate(20deg); } 100% { transform: rotate(45deg); } }

        .boxBody { width: 100%; height: 100%; position: relative; }
        
        /* Cute Cute Face Configuration */
        .boxFace {
          display: flex; flex-direction: column; align-items: center; gap: 8px; margin-top: 24px;
        }
        .boxEyes { display: flex; gap: 16px; }
        .eye { width: 10px; height: 10px; background: #000; border-radius: 50%; animation: blink 2.5s infinite; }
        @keyframes blink { 0%, 90%, 100% { transform: scaleY(1); } 95% { transform: scaleY(0.1); } }
        .boxSmile { width: 20px; height: 10px; border-bottom: 4px solid #000000; border-radius: 0 0 14px 14px; }

        /* Bursting Giant Checkmark Badge */
        .cartoonCheckmark {
          position: absolute;
          top: -45px;
          background: #22c55e;
          border: 4px solid #000000;
          color: white;
          width: 54px;
          height: 54px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 28px;
          font-weight: 900;
          box-shadow: 4px 4px 0px #000000;
          z-index: 5;
          animation: popCheck 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.5) infinite alternate;
        }
        @keyframes popCheck {
          0% { transform: scale(0.7) rotate(-10deg); }
          100% { transform: scale(1.1) rotate(15deg); }
        }

        /* Bold Cartoon Typography */
        .cartoonTitle {
          font-size: 32px;
          font-weight: 900;
          letter-spacing: -0.03em;
          margin: 0 0 12px 0;
          color: #000000;
        }
        .cartoonText {
          font-size: 15px;
          color: #374151;
          line-height: 1.5;
          margin: 0 0 28px 0;
          font-weight: 500;
        }

        /* Neobrutalism Thick Styled Button */
        .cartoonActionBtn {
          width: 100%;
          background: #3b82f6;
          color: white;
          border: 4px solid #000000;
          box-shadow: 5px 5px 0px #000000;
          border-radius: 16px;
          padding: 16px;
          font-size: 16px;
          font-weight: 800;
          cursor: pointer;
          transition: all 0.15s ease;
        }
        .cartoonActionBtn:hover {
          transform: translate(-2px, -2px);
          box-shadow: 7px 7px 0px #000000;
          background: #2563eb;
        }
        .cartoonActionBtn:active {
          transform: translate(3px, 3px);
          box-shadow: 2px 2px 0px #000000;
        }

        /* Confetti Burst Mechanics */
        .confettiShower { position: absolute; inset: 0; pointer-events: none; }
        .confetti {
          position: absolute; width: 12px; height: 12px; top: -20px; border: 2px solid #000;
          animation: fall linear infinite;
        }
        @keyframes fall {
          0% { transform: translateY(-50px) rotate(0deg); opacity: 1; }
          100% { transform: translateY(105vh) rotate(720deg); opacity: 0; }
        }
        
        /* Generating dynamic variations for confetti fragments */
        .piece-0 { left: 5%; background: #ff4565; animation-duration: 3.2s; animation-delay: 0.1s; }
        .piece-1 { left: 15%; background: #3b82f6; animation-duration: 4.1s; animation-delay: 0.5s; }
        .piece-2 { left: 25%; background: #22c55e; animation-duration: 2.8s; animation-delay: 0.2s; }
        .piece-3 { left: 35%; background: #eab308; animation-duration: 3.7s; animation-delay: 0.8s; }
        .piece-4 { left: 45%; background: #a855f7; animation-duration: 3.1s; animation-delay: 0.3s; }
        .piece-5 { left: 55%; background: #ec4899; animation-duration: 4.5s; animation-delay: 0.6s; }
        .piece-6 { left: 65%; background: #3b82f6; animation-duration: 2.9s; animation-delay: 0.1s; }
        .piece-7 { left: 75%; background: #10b981; animation-duration: 3.4s; animation-delay: 0.4s; }
        .piece-8 { left: 85%; background: #f97316; animation-duration: 4.0s; animation-delay: 0.7s; }
        .piece-9 { left: 95%; background: #ef4444; animation-duration: 3.3s; animation-delay: 0.2s; }
        .piece-10 { left: 12%; background: #22c55e; animation-duration: 3.9s; animation-delay: 0.9s; }
        .piece-11 { left: 28%; background: #eab308; animation-duration: 2.7s; animation-delay: 0.3s; }
        .piece-12 { left: 42%; background: #ff4565; animation-duration: 4.3s; animation-delay: 0.5s; }
        .piece-13 { left: 58%; background: #a855f7; animation-duration: 3.5s; animation-delay: 0.1s; }
        .piece-14 { left: 70%; background: #f97316; animation-duration: 3.0s; animation-delay: 0.6s; }
        .piece-15 { left: 82%; background: #3b82f6; animation-duration: 4.2s; animation-delay: 0.2s; }

        /* --- Premium Footer CSS --- */
        .premiumFooter {
          background: #090d16; border-top: 1px solid rgba(255, 255, 255, 0.05);
          padding: 64px 0 32px 0; margin-top: auto;
        }
        .footerContainer { max-width: 1200px; margin: 0 auto; padding: 0 24px; }
        .footerGrid { display: grid; grid-template-columns: 2fr 1fr 1fr 1fr; gap: 40px; margin-bottom: 48px; }
        .footerBrandSection { display: flex; flex-direction: column; gap: 16px; }
        .footerLogo { color: white; font-weight: 800; font-size: 20px; }
        .footerDescription { color: #6b7280; font-size: 14px; line-height: 1.6; max-width: 320px; margin: 0; }
        
        .socialIcons { display: flex; gap: 12px; margin-top: 8px; }
        .socialIcon {
          width: 32px; height: 32px; background: rgba(255, 255, 255, 0.03); border: 1px solid rgba(255, 255, 255, 0.05);
          border-radius: 8px; display: flex; align-items: center; justify-content: center; font-size: 12px; color: #9ca3af; cursor: pointer;
        }
        .socialIcon:hover { background: rgba(59, 130, 246, 0.1); border-color: #3b82f6; color: #3b82f6; }
        
        .footerLinksColumn h4 { color: white; font-size: 14px; font-weight: 600; margin: 0 0 16px 0; }
        .footerLinksColumn ul { list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 12px; }
        .footerLinksColumn a { color: #6b7280; text-decoration: none; font-size: 14px; }
        .footerLinksColumn a:hover { color: #3b82f6; }
        
        .footerDivider { height: 1px; background: rgba(255, 255, 255, 0.05); margin-bottom: 24px; }
        .footerBottom { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 16px; }
        .footerBottom p { color: #4b5563; font-size: 13px; margin: 0; }
        
        .paymentBadges { display: flex; gap: 8px; }
        .badge {
          background: rgba(255, 255, 255, 0.02); border: 1px solid rgba(255, 255, 255, 0.05);
          padding: 4px 10px; border-radius: 6px; font-size: 11px; color: #9ca3af;
        }

        /* Responsive Breakpoints */
        @media (max-width: 968px) { .footerGrid { grid-template-columns: 1fr 1fr; gap: 32px; } }
        @media (max-width: 768px) {
          .layout { grid-template-columns: 1fr; gap: 30px; }
          .summary { position: static; }
          .formRow { flex-direction: column; gap: 0; }
          .navbar { padding: 0 20px; }
          .footerGrid { grid-template-columns: 1fr; gap: 32px; }
          .footerBottom { flex-direction: column; align-items: flex-start; }
        }
      `}</style>
    </div>
  );
}