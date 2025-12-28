import React from "react";

export default function LandingPage({ onAction }) {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        padding: "20px",
        backgroundColor: "#1e3a8a", // blue background
        color: "#fff",
      }}
    >
      <img
        src={process.env.PUBLIC_URL + "/logo.png"}
        alt="Blockchain Donation System Logo"
        style={{ width: "120px", marginBottom: "20px" }}
      />

      {/* Updated main heading */}
      <h1 style={{ fontSize: "2.5em", marginBottom: "10px" }}>
        Blockchain Donation System
      </h1>

      {/* New lines under the heading */}
      <p style={{ fontSize: "1.2em", marginBottom: "5px" }}>
        Make donations with confidence.
      </p>
      <p style={{ fontSize: "1.2em", marginBottom: "20px" }}>
        Every transaction is recorded securely on a blockchain ledger, ensuring full transparency.
      </p>

      <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", justifyContent: "center" }}>
        <button
          style={{ padding: "10px 20px", borderRadius: "6px", border: "none", cursor: "pointer" }}
          onClick={() => onAction("user-login")}
        >
          Login as User
        </button>
        <button
          style={{
            padding: "10px 20px",
            borderRadius: "6px",
            border: "none",
            cursor: "pointer",
            backgroundColor: "#3498db",
            color: "#fff",
          }}
          onClick={() => onAction("admin-login")}
        >
          Login as Admin
        </button>
        <button
          style={{
            padding: "10px 20px",
            borderRadius: "6px",
            border: "2px solid #fff",
            cursor: "pointer",
            backgroundColor: "transparent",
            color: "#fff",
          }}
          onClick={() => onAction("signup")}
        >
          Sign Up
        </button>
      </div>
    </div>
  );
}
