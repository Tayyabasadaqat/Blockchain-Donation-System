// src/MyDonations.js
import axios from "axios";
import { useEffect, useState } from "react";

export default function MyDonations() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("token"); // Get token from localStorage
    if (!token) {
      setError("You are not logged in.");
      setLoading(false);
      return;
    }

    const fetchDonations = async () => {
      try {
        const res = await axios.post(
          "http://127.0.0.1:5000/my_donations",
          {},
          { headers: { Authorization: `Bearer ${token}` } }
        );
        setHistory(res.data.history || []);
      } catch (err) {
        console.error(err);
        if (err.response && err.response.status === 401) {
          setError("Session expired or invalid token. Please log in again.");
        } else {
          setError("Failed to fetch donations.");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchDonations();
  }, []);

  if (loading) return <p>Loading your donations...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;

  if (history.length === 0) return <p>You have no donations yet.</p>;

  return (
    <div className="my-donations">
      <h2>My Donations</h2>
      {history.map((d) => (
        <div key={d.hash} className="donation-item">
          <p>
            <strong>Category:</strong> {d.category} | <strong>Amount:</strong>{" "}
            Rs. {d.amount} | <strong>Date:</strong>{" "}
            {new Date(d.timestamp).toLocaleString()}
          </p>
        </div>
      ))}
    </div>
  );
}
