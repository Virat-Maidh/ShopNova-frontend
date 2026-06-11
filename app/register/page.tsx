"use client";

import { useState } from "react";
import Link from "next/link";
import api from "@/lib/api";

export default function RegisterPage() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [showPass, setShowPass] = useState(false);
  const [done, setDone] = useState(false);

  const register = async () => {
    if (!form.name || !form.email || !form.password) {
      alert("Please fill all fields.");
      return;
    }
    setLoading(true);
    try {
      await api.post("/users/register", form);
      setDone(true);
    } catch (err) {
      console.log(err);
      alert("Registration failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="root">
      {/* Ambient orbs */}
      <div className="orb orb1" />
      <div className="orb orb2" />

      {/* Navbar */}
      <nav className="navbar">
        <Link href="/" className="logo">
          <span className="logoMark">S</span>ShopNova
        </Link>
        <Link href="/login" className="navLink">Already have an account? <span className="navLinkHl">Login</span></Link>
      </nav>

      <div className="page">
        <div className="card">
          {done ? (
            <div className="successState">
              <div className="successRing">
                <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
                  <path d="M8 18l7 7 13-13" stroke="#22c55e" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <h2 className="successTitle">You're in!</h2>
              <p className="successSub">Account created successfully. Start shopping now.</p>
              <Link href="/products" className="submitBtn" style={{ textDecoration: "none", display: "block", textAlign: "center" }}>
                Go to Products
              </Link>
              <Link href="/login" className="ghostLink">Login instead</Link>
            </div>
          ) : (
            <>
              <div className="cardTop">
                <div className="cardBadge">New account</div>
                <h1 className="cardTitle">Create your account</h1>
                <p className="cardSub">Join thousands of shoppers on ShopNova.</p>
              </div>

              <div className="fields">
                {/* Name */}
                <div className="field">
                  <label className="label">Full Name</label>
                  <div className="inputWrap">
                    <svg className="inputIcon" width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <circle cx="8" cy="5" r="3" stroke="#475569" strokeWidth="1.5"/>
                      <path d="M2 13c0-3 2-5 6-5s6 2 6 5" stroke="#475569" strokeWidth="1.5" strokeLinecap="round"/>
                    </svg>
                    <input
                      className="input"
                      type="text"
                      placeholder="Rahul Sharma"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                    />
                  </div>
                </div>

                {/* Email */}
                <div className="field">
                  <label className="label">Email Address</label>
                  <div className="inputWrap">
                    <svg className="inputIcon" width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <rect x="1" y="3" width="14" height="10" rx="2" stroke="#475569" strokeWidth="1.5"/>
                      <path d="M1 6l7 4 7-4" stroke="#475569" strokeWidth="1.5" strokeLinecap="round"/>
                    </svg>
                    <input
                      className="input"
                      type="email"
                      placeholder="rahul@email.com"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                    />
                  </div>
                </div>

                {/* Password */}
                <div className="field">
                  <label className="label">Password</label>
                  <div className="inputWrap">
                    <svg className="inputIcon" width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <rect x="3" y="7" width="10" height="7" rx="2" stroke="#475569" strokeWidth="1.5"/>
                      <path d="M5 7V5a3 3 0 0 1 6 0v2" stroke="#475569" strokeWidth="1.5" strokeLinecap="round"/>
                    </svg>
                    <input
                      className="input"
                      type={showPass ? "text" : "password"}
                      placeholder="Min. 8 characters"
                      value={form.password}
                      onChange={(e) => setForm({ ...form, password: e.target.value })}
                    />
                    <button className="eyeBtn" onClick={() => setShowPass(!showPass)} type="button" tabIndex={-1}>
                      {showPass ? (
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                          <path d="M1 8s2.5-5 7-5 7 5 7 5-2.5 5-7 5-7-5-7-5z" stroke="#475569" strokeWidth="1.5"/>
                          <circle cx="8" cy="8" r="2" stroke="#475569" strokeWidth="1.5"/>
                          <path d="M2 2l12 12" stroke="#475569" strokeWidth="1.5" strokeLinecap="round"/>
                        </svg>
                      ) : (
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                          <path d="M1 8s2.5-5 7-5 7 5 7 5-2.5 5-7 5-7-5-7-5z" stroke="#475569" strokeWidth="1.5"/>
                          <circle cx="8" cy="8" r="2" stroke="#475569" strokeWidth="1.5"/>
                        </svg>
                      )}
                    </button>
                  </div>
                </div>
              </div>

              <button className="submitBtn" onClick={register} disabled={loading}>
                {loading ? (
                  <span className="spinner" />
                ) : (
                  <>
                    Create Account
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <path d="M3 8h10M9 4l4 4-4 4" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </>
                )}
              </button>

              <p className="bottomText">
                Already have an account?{" "}
                <Link href="/login" className="bottomLink">Login</Link>
              </p>
            </>
          )}
        </div>
      </div>

      <style jsx>{`
        .root {
          min-height: 100vh;
          background: #03060f;
          font-family: 'Inter', -apple-system, sans-serif;
          position: relative;
          overflow: hidden;
        }
        .orb {
          position: fixed;
          border-radius: 50%;
          filter: blur(110px);
          pointer-events: none;
          z-index: 0;
          opacity: 0.15;
        }
        .orb1 { width: 500px; height: 500px; background: #6366f1; top: -150px; left: -100px; }
        .orb2 { width: 400px; height: 400px; background: #0ea5e9; bottom: -100px; right: -80px; }

        /* Navbar */
        .navbar {
          position: relative;
          z-index: 10;
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 20px 40px;
          border-bottom: 1px solid rgba(255,255,255,0.05);
        }
        .logo {
          font-size: 20px;
          font-weight: 800;
          color: white;
          text-decoration: none;
          display: flex;
          align-items: center;
          gap: 8px;
          letter-spacing: -0.5px;
        }
        .logoMark {
          width: 30px; height: 30px;
          background: linear-gradient(135deg, #3b82f6, #8b5cf6);
          border-radius: 7px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          font-size: 14px;
          font-weight: 900;
          color: white;
        }
        .navLink {
          font-size: 14px;
          color: #475569;
          text-decoration: none;
        }
        .navLinkHl { color: #60a5fa; font-weight: 600; }

        /* Page layout */
        .page {
          position: relative;
          z-index: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          min-height: calc(100vh - 65px);
          padding: 40px 20px;
        }

        /* Card */
        .card {
          background: rgba(15, 23, 42, 0.75);
          border: 1px solid rgba(255,255,255,0.07);
          border-radius: 24px;
          padding: 44px 40px;
          width: 100%;
          max-width: 440px;
          backdrop-filter: blur(24px);
          box-shadow: 0 24px 64px rgba(0,0,0,0.5);
        }

        .cardTop { margin-bottom: 32px; }
        .cardBadge {
          display: inline-block;
          background: rgba(99,102,241,0.12);
          border: 1px solid rgba(99,102,241,0.25);
          color: #a5b4fc;
          font-size: 11px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          padding: 5px 12px;
          border-radius: 20px;
          margin-bottom: 16px;
        }
        .cardTitle {
          color: white;
          font-size: 28px;
          font-weight: 800;
          letter-spacing: -0.8px;
          margin: 0 0 8px 0;
        }
        .cardSub { color: #475569; font-size: 14px; margin: 0; }

        /* Fields */
        .fields { display: flex; flex-direction: column; gap: 18px; margin-bottom: 28px; }
        .field { display: flex; flex-direction: column; gap: 7px; }
        .label { font-size: 13px; font-weight: 500; color: #94a3b8; }
        .inputWrap {
          position: relative;
          display: flex;
          align-items: center;
        }
        .inputIcon {
          position: absolute;
          left: 14px;
          pointer-events: none;
          flex-shrink: 0;
        }
        .input {
          width: 100%;
          background: rgba(30, 41, 59, 0.8);
          border: 1px solid #1e293b;
          border-radius: 12px;
          color: white;
          font-size: 15px;
          padding: 12px 44px 12px 42px;
          outline: none;
          transition: border-color 0.2s, background 0.2s;
          box-sizing: border-box;
        }
        .input::placeholder { color: #334155; }
        .input:focus {
          border-color: #6366f1;
          background: rgba(30, 41, 59, 1);
        }
        .eyeBtn {
          position: absolute;
          right: 14px;
          background: transparent;
          border: none;
          cursor: pointer;
          padding: 4px;
          display: flex;
          align-items: center;
        }
        .eyeBtn:hover svg path, .eyeBtn:hover svg circle { stroke: #94a3b8; }

        /* Submit */
        .submitBtn {
          width: 100%;
          background: linear-gradient(135deg, #6366f1, #3b82f6);
          border: none;
          color: white;
          font-size: 15px;
          font-weight: 700;
          padding: 14px;
          border-radius: 12px;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          transition: opacity 0.2s, transform 0.2s;
          box-shadow: 0 4px 20px rgba(99,102,241,0.35);
        }
        .submitBtn:hover:not(:disabled) { opacity: 0.9; transform: translateY(-1px); }
        .submitBtn:disabled { opacity: 0.6; cursor: not-allowed; }

        .spinner {
          width: 18px; height: 18px;
          border: 2px solid rgba(255,255,255,0.3);
          border-top-color: white;
          border-radius: 50%;
          animation: spin 0.7s linear infinite;
          display: inline-block;
        }
        @keyframes spin { to { transform: rotate(360deg); } }

        .bottomText { text-align: center; margin: 20px 0 0; font-size: 14px; color: #475569; }
        .bottomLink { color: #60a5fa; text-decoration: none; font-weight: 600; }
        .bottomLink:hover { text-decoration: underline; }

        /* Success */
        .successState {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          gap: 14px;
          padding: 20px 0;
        }
        .successRing {
          width: 72px; height: 72px;
          border-radius: 50%;
          background: rgba(34,197,94,0.1);
          border: 1px solid rgba(34,197,94,0.3);
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 6px;
        }
        .successTitle { font-size: 26px; font-weight: 800; color: white; margin: 0; }
        .successSub { font-size: 14px; color: #64748b; margin: 0 0 8px; }
        .ghostLink {
          font-size: 14px;
          color: #475569;
          text-decoration: none;
          margin-top: 4px;
        }
        .ghostLink:hover { color: #94a3b8; }
      `}</style>
    </div>
  );
}