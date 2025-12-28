import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

export default function DonationsOverview() {
  const [donations, setDonations] = useState([]);
  const [totalAmount, setTotalAmount] = useState(0);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDonations = async () => {
      try {
        const res = await axios.get(
          "http://127.0.0.1:5000/admin/user-donations"
        );

        const data = res.data.data || [];
        setDonations(data);

        // calculate grand total only
        const sum = data.reduce(
          (acc, d) => acc + (parseFloat(d.amount) || 0),
          0
        );
        setTotalAmount(sum);
      } catch (err) {
        console.error(err);
        setError("Failed to fetch donations");
      }
    };

    fetchDonations();
  }, []);

  return (
    <div className="admin-content-box">
      <h2>All Donations Overview</h2>

      {error && <p style={{ color: "red" }}>{error}</p>}

      {/* GRAND TOTAL ONLY */}
      <div className="total-donation-box">
        <h3>Total Donations Collected</h3>
        <p className="total-amount">Rs. {totalAmount.toFixed(2)}</p>
      </div>

      {/* TABLE */}
      <table className="donation-table">
        <thead>
          <tr>
            <th>Donor</th>
            <th>NGO</th>
            <th>Amount</th>
          </tr>
        </thead>
        <tbody>
          {donations.length === 0 ? (
            <tr>
              <td colSpan="3" style={{ textAlign: "center" }}>
                No donations found
              </td>
            </tr>
          ) : (
            donations.map((d, idx) => (
              <tr key={idx}>
                <td>{d.name || "Anonymous"}</td>
                <td>{d.ngo}</td>
                <td>Rs. {d.amount}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
