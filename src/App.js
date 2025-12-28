import { useState } from "react";
import AdminDashboard from "./AdminDashboard";
import Register from "./register";
import Login from "./login";
import Donate from "./donate";
import ChainView from "./chainView";
import Users from "./users";
import MyDonations from "./myDonations";
import TotalDonations from "./totalDonations";
import "./App.css";

function App() {
  const [showUserUI, setShowUserUI] = useState(false);
  const [showAdminUI, setShowAdminUI] = useState(false);
  const [tab, setTab] = useState("login");
  const [token, setToken] = useState(localStorage.getItem("token"));

  const onAuthenticated = (t) => {
    localStorage.setItem("token", t);
    setToken(t);
    setTab("donate");
  };

  const logout = () => {
    localStorage.removeItem("token");
    setToken(null);
    setShowUserUI(false);
    setTab("login");
  };

  const backToLanding = () => {
    setShowUserUI(false);
    setShowAdminUI(false);
    setTab("login");
    setToken(null);
  };

  // --- ADMIN DASHBOARD ---
  if (showAdminUI) {
    return <AdminDashboard onLogout={logout} onBack={backToLanding} />;
  }

  // --- LANDING PAGE ---
  if (!showUserUI) {
    return (
      <div className="landing">
        <img src="/logo.png" alt="Logo" className="landing-logo" />
        <h1>Welcome to Our Donation Platform</h1>
        <p style={{ fontSize: "1.2rem", margin: "10px 0" }}>
          Making donations transparent and secure
        </p>
        <p style={{ fontSize: "1rem", margin: "10px 0" }}>
          Track your contributions in real time and ensure every donation reaches the right hands.
        </p>

        <div style={{ display: "flex", gap: "10px", marginTop: "20px" }}>
          <button
            onClick={() => {
              setShowUserUI(true);
              setTab("login");
            }}
          >
            Login as User
          </button>

          <button onClick={() => setShowAdminUI(true)}>Login as Admin</button>

          <button
            onClick={() => {
              setShowUserUI(true);
              setTab("register");
            }}
          >
            Sign Up
          </button>
        </div>
      </div>
    );
  }

  // --- USER UI ---
  return (
    <div className="container">
      <h1>Blockchain Donation Tracker</h1>

      {/* TOP LEFT Back button */}
      <div className="user-top-back">
        <button className="back-btn" onClick={backToLanding}>
          ← Back to Landing
        </button>
      </div>

      {/* Navbar */}
      <div className="navbar">
        <button onClick={() => setTab("register")}>Register</button>
        <button onClick={() => setTab("login")}>Login</button>
        <button onClick={() => setTab("donate")} disabled={!token}>
          Donate
        </button>
        <button onClick={() => setTab("chain")}>View Chain</button>
        <button onClick={() => setTab("users")}>Users</button>
        <button onClick={() => setTab("total")}>Total</button>
        <button onClick={() => setTab("mydon")} disabled={!token}>
          My Donations
        </button>
        {token && (
          <button onClick={logout} className="danger">
            Logout
          </button>
        )}
      </div>

      {/* Tab content */}
      <div className="content">
        {tab === "register" && <Register />}
        {tab === "login" && <Login onAuthenticated={onAuthenticated} />}
        {tab === "donate" && <Donate token={token} />}
        {tab === "chain" && <ChainView token={token} />}
        {tab === "users" && <Users />}
        {tab === "total" && <TotalDonations />}
        {tab === "mydon" && <MyDonations token={token} />}
      </div>
    </div>
  );
}

export default App;
