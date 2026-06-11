"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import api from "@/lib/api";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState("");

  const login = async () => {
    if (!email || !password) {
      setError("Please fill in both fields.");
      return;
    }
    setError("");
    setLoading(true);
    try {
      const res = await api.post("/auth/login", { email, password });
      localStorage.setItem("token", res.data.token);
      router.push("/");
    } catch (err) {
      setError("Invalid email or password. Please try again.");
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  const handleKey = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") login();
  };

  return (
    <div className="root">
      <div className="orb orb1" />
      <div className="orb orb2" />

      <nav className="navbar">
        <Link href="/" className="logo">
          <span className="logoMark">S</span>ShopNova
        </Link>
        <Link href="/register" className="navLink">
          No account? <span className="navHl">Register</span>
        </Link>
      </nav>

      <div className="page">
        <div className="card">
          <div className="cardTop">
            <div className="cardBadge">Welcome back</div>
            <h1 className="cardTitle">Sign in to ShopNova</h1>
            <p className="cardSub">Enter your credentials to continue shopping.</p>
          </div>

          <div className="fields">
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
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onKeyDown={handleKey}
                />
              </div>
            </div>

            <div className="field">
              <div className="labelRow">
                <label className="label">Password</label>
                <span className="forgotLink">Forgot password?</span>
              </div>
              <div className="inputWrap">
                <svg className="inputIcon" width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <rect x="3" y="7" width="10" height="7" rx="2" stroke="#475569" strokeWidth="1.5"/>
                  <path d="M5 7V5a3 3 0 0 1 6 0v2" stroke="#475569" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
                <input
                  className="input"
                  type={showPass ? "text" : "password"}
                  placeholder="Your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onKeyDown={handleKey}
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

          {error && (
            <div className="errorBox">
              <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
                <circle cx="7.5" cy="7.5" r="6.5" stroke="#f87171" strokeWidth="1.4"/>
                <path d="M7.5 4.5v3.5" stroke="#f87171" strokeWidth="1.4" strokeLinecap="round"/>
                <circle cx="7.5" cy="10.5" r="0.75" fill="#f87171"/>
              </svg>
              {error}
            </div>
          )}

          <button className="submitBtn" onClick={login} disabled={loading}>
            {loading ? (
              <span className="spinner" />
            ) : (
              <>
                Sign In
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </>
            )}
          </button>

          <div className="divider"><span>or</span></div>

          <div className="socialRow">
            <button className="socialBtn">
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                <path d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844a4.14 4.14 0 0 1-1.796 2.716v2.259h2.908c1.702-1.567 2.684-3.875 2.684-6.615z" fill="#4285F4"/>
                <path d="M9 18c2.43 0 4.467-.806 5.956-2.18l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 0 0 9 18z" fill="#34A853"/>
                <path d="M3.964 10.71A5.41 5.41 0 0 1 3.682 9c0-.593.102-1.17.282-1.71V4.958H.957A8.996 8.996 0 0 0 0 9c0 1.452.348 2.827.957 4.042l3.007-2.332z" fill="#FBBC05"/>
                <path d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A8.997 8.997 0 0 0 .957 4.958L3.964 7.29C4.672 5.163 6.656 3.58 9 3.58z" fill="#EA4335"/>
              </svg>
              Continue with Google
            </button>
          </div>

          <p className="bottomText">
            New to ShopNova?{" "}
            <Link href="/register" className="bottomLink">Create an account</Link>
          </p>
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
        .orb1 { width: 480px; height: 480px; background: #3b82f6; top: -120px; right: -100px; }
        .orb2 { width: 420px; height: 420px; background: #8b5cf6; bottom: -80px; left: -80px; }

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
        .navLink { font-size: 14px; color: #475569; text-decoration: none; }
        .navHl { color: #60a5fa; font-weight: 600; }

        .page {
          position: relative;
          z-index: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          min-height: calc(100vh - 65px);
          padding: 40px 20px;
        }

        .card {
          background: rgba(15, 23, 42, 0.75);
          border: 1px solid rgba(255,255,255,0.07);
          border-radius: 24px;
          padding: 44px 40px;
          width: 100%;
          max-width: 420px;
          backdrop-filter: blur(24px);
          box-shadow: 0 24px 64px rgba(0,0,0,0.5);
        }

        .cardTop { margin-bottom: 32px; }
        .cardBadge {
          display: inline-block;
          background: rgba(59,130,246,0.12);
          border: 1px solid rgba(59,130,246,0.25);
          color: #93c5fd;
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
          margin: 0 0 8px;
        }
        .cardSub { color: #475569; font-size: 14px; margin: 0; }

        .fields { display: flex; flex-direction: column; gap: 18px; margin-bottom: 20px; }
        .field { display: flex; flex-direction: column; gap: 7px; }
        .labelRow { display: flex; justify-content: space-between; align-items: center; }
        .label { font-size: 13px; font-weight: 500; color: #94a3b8; }
        .forgotLink { font-size: 12px; color: #475569; cursor: pointer; }
        .forgotLink:hover { color: #60a5fa; }

        .inputWrap { position: relative; display: flex; align-items: center; }
        .inputIcon { position: absolute; left: 14px; pointer-events: none; }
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
        .input:focus { border-color: #3b82f6; background: rgba(30, 41, 59, 1); }
        .eyeBtn {
          position: absolute; right: 14px;
          background: transparent; border: none;
          cursor: pointer; padding: 4px;
          display: flex; align-items: center;
        }

        .errorBox {
          display: flex;
          align-items: center;
          gap: 8px;
          background: rgba(239, 68, 68, 0.08);
          border: 1px solid rgba(239, 68, 68, 0.2);
          border-radius: 10px;
          padding: 11px 14px;
          font-size: 13px;
          color: #fca5a5;
          margin-bottom: 18px;
        }

        .submitBtn {
          width: 100%;
          background: linear-gradient(135deg, #3b82f6, #6366f1);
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
          box-shadow: 0 4px 20px rgba(59,130,246,0.3);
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

        .divider {
          display: flex;
          align-items: center;
          gap: 12px;
          margin: 22px 0;
          color: #1e293b;
          font-size: 12px;
        }
        .divider::before, .divider::after {
          content: '';
          flex: 1;
          height: 1px;
          background: #1e293b;
        }
        .divider span { color: #334155; white-space: nowrap; }

        .socialRow { margin-bottom: 6px; }
        .socialBtn {
          width: 100%;
          background: rgba(30,41,59,0.8);
          border: 1px solid #1e293b;
          color: #94a3b8;
          font-size: 14px;
          font-weight: 500;
          padding: 12px;
          border-radius: 12px;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          transition: background 0.2s, border-color 0.2s, color 0.2s;
        }
        .socialBtn:hover { background: rgba(30,41,59,1); border-color: #334155; color: white; }

        .bottomText { text-align: center; margin: 20px 0 0; font-size: 14px; color: #475569; }
        .bottomLink { color: #60a5fa; text-decoration: none; font-weight: 600; }
        .bottomLink:hover { text-decoration: underline; }

        @media (max-width: 480px) {
          .card { padding: 32px 24px; }
          .navbar { padding: 18px 20px; }
        }
      `}</style>
    </div>
  );
}