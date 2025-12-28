import { useState } from "react";
import UsersManagement from "./UsersManagement";
import DonationsOverview from "./DonationsOverview";
import AdminStats from "./AdminStats";
import ChainView from "./chainView";

function AdminDashboard({ onLogout, onBack }) {
  const [tab, setTab] = useState("users");

  return (
    <div className="admin-layout">
      <div className="admin-sidebar">
        <h2 className="admin-logo">Admin</h2>

        <div className="sidebar-buttons">
          <button onClick={() => setTab("users")}>Manage Users</button>
          <button onClick={() => setTab("donations")}>All Donations</button>
          <button onClick={() => setTab("stats")}>Admin Stats</button>
          <button onClick={() => setTab("chain")}>Blockchain</button>
        </div>

        <div className="sidebar-bottom-buttons">
          <button className="back-btn" onClick={onBack}>
            ← Back to Landing
          </button>
        </div>
      </div>

      <div className="admin-content">
        {tab === "users" && <UsersManagement />}
        {tab === "donations" && <DonationsOverview />}
        {tab === "stats" && <AdminStats />}
        {tab === "chain" && <ChainView />}
      </div>
    </div>
  );
}

export default AdminDashboard;
