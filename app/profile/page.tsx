"use client";

import Link from "next/link";
import router from "next/navigation";
import { useEffect, useState } from "react";

type User = {
  name: string;
  email: string;
  phone: string;
  role: string;
  avatar: string;
};

export default function ProfilePage() {
  const defaultUser: User = {
    name: "Virat Maidh",
    email: "virat@gmail.com",
    phone: "+91 9876543210",
    role: "Customer",
    avatar: "https://i.pravatar.cc/300?img=12",
  };

  const [user, setUser] = useState<User>(defaultUser);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");

    if (storedUser) {
      try {
        const parsedUser = JSON.parse(storedUser);

        setUser({
          name: parsedUser.name || defaultUser.name,
          email: parsedUser.email || defaultUser.email,
          phone: parsedUser.phone || defaultUser.phone,
          role: parsedUser.role || defaultUser.role,
          avatar: parsedUser.avatar || defaultUser.avatar,
        });
      } catch (error) {
        console.error("Invalid user data", error);
      }
    }
  }, []);

  return (
    <div className="container">
      <div className="profileCard">
        <div className="profileHeader">
          <img
            src={user.avatar}
            alt={user.name}
            className="avatar"
            onError={(e) => {
              e.currentTarget.src =
                "https://i.pravatar.cc/300?img=12";
            }}
          />

          <h1>{user.name}</h1>
          <p>{user.email}</p>

          <span className="badge">{user.role}</span>
        </div>

        <div className="details">
          <div className="detailCard">
            <h3>Full Name</h3>
            <p>{user.name}</p>
          </div>

          <div className="detailCard">
            <h3>Email</h3>
            <p>{user.email}</p>
          </div>

          <div className="detailCard">
            <h3>Phone</h3>
            <p>{user.phone}</p>
          </div>

          <div className="detailCard">
            <h3>Account Type</h3>
            <p>{user.role}</p>
          </div>
        </div>

        <div className="actions">
          <Link href="/orders" className="btn">
            My Orders
          </Link>

          <Link href="/products" className="btn secondary">
            Continue Shopping
          </Link>
           <button
  onClick={() => window.history.back()}
  className="btn backBtn"
>
  ← Back
</button>
        </div>
      </div>

      <style jsx>{`
        .container {
          min-height: 100vh;
          background: linear-gradient(
            135deg,
            #020617,
            #0f172a,
            #111827
          );
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 40px;
        }

        .profileCard {
          width: 100%;
          max-width: 900px;
          background: rgba(15, 23, 42, 0.9);
          border: 1px solid #1e293b;
          border-radius: 24px;
          padding: 40px;
          backdrop-filter: blur(20px);
          box-shadow: 0 20px 50px rgba(0, 0, 0, 0.4);
        }

        .profileHeader {
          text-align: center;
          margin-bottom: 40px;
        }

        .avatar {
          width: 130px;
          height: 130px;
          border-radius: 50%;
          object-fit: cover;
          border: 4px solid #3b82f6;
          margin-bottom: 20px;
        }

        .profileHeader h1 {
          color: white;
          font-size: 32px;
          margin-bottom: 8px;
        }

        .profileHeader p {
          color: #94a3b8;
          margin-bottom: 15px;
        }

        .badge {
          background: rgba(59, 130, 246, 0.15);
          color: #60a5fa;
          padding: 8px 16px;
          border-radius: 30px;
          border: 1px solid rgba(59, 130, 246, 0.3);
        }

        .details {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 20px;
        }

        .detailCard {
          background: #0f172a;
          border: 1px solid #1e293b;
          padding: 20px;
          border-radius: 16px;
        }

        .detailCard h3 {
          color: #60a5fa;
          margin-bottom: 10px;
        }

        .detailCard p {
          color: white;
        }

        .actions {
          margin-top: 35px;
          display: flex;
          gap: 15px;
          justify-content: center;
        }

        .btn {
          padding: 14px 24px;
          background: #3b82f6;
          color: white;
          border-radius: 12px;
          text-decoration: none;
          font-weight: 600;
        }

        .secondary {
          background: transparent;
          border: 1px solid #334155;
        }

        .secondary:hover {
          background: #1e293b;
        }

        @media (max-width: 768px) {
          .details {
            grid-template-columns: 1fr;
          }

          .actions {
            flex-direction: column;
          }
        }
      `}</style>
    </div>
  );
}