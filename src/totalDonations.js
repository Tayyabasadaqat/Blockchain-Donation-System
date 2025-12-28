import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

export default function TotalDonations() {
  const [totals, setTotals] = useState([]);

  useEffect(() => {
    const fetchTotals = async () => {
      try {
        const res = await axios.get(
          "http://127.0.0.1:5000/total_donations_by_ngo"
        );
        setTotals(res.data); // ✅ DIRECT ARRAY
      } catch (err) {
        console.error(err);
      }
    };
    fetchTotals();
  }, []);

  return (
    <div className="admin-content-box">
      <h2>Total Donations by NGO</h2>

      <div className="ngo-total-container">
        {totals.map((ngo, index) => (
          <div className="ngo-box" key={index}>
            <h3>{ngo.category}</h3>
            <p>Total Donations: Rs. {ngo.total}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
