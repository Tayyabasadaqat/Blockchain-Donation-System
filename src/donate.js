import axios from "axios";
import { useEffect, useState } from "react";

export default function Donate({ token }) {
  const [chain, setChain] = useState([]);
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");

  const fetchChain = async () => {
    const res = await axios.get("http://127.0.0.1:5000/donations");
    setChain(res.data.chain || []);
  };

  useEffect(() => {
    fetchChain();
  }, []);

  const handleDonate = async () => {
    if (!amount || !category) {
      alert("Please enter amount and select NGO");
      return;
    }

    try {
      await axios.post(
        "http://127.0.0.1:5000/donate",
        { amount, category },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setAmount("");
      setCategory("");
      fetchChain();
    } catch (err) {
      alert("Donation failed (login again if needed)");
    }
  };

  return (
    <div className="donate-page">
      <h2>Make a Donation</h2>

      {/* ---- Donation Form ---- */}
      <div className="donation-form">
        <input
          type="number"
          placeholder="Enter donation amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />

        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="">Select NGO</option>
          <option value="Flood Relief">Flood Relief</option>
          <option value="Edhi Foundation">Edhi Foundation</option>
          <option value="Chippa Welfare Trust">Chippa Welfare Trust</option>
          <option value="Sweet Home">Sweet Home</option>
          <option value="International NGOs">International NGOs</option>
        </select>

        <button onClick={handleDonate}>Donate</button>
      </div>

      {/* ---- Blockchain ---- */}
      <h2>Blockchain Donations</h2>

      <div className="donation-list">
        {chain.map((b) => (
          <div key={b.hash} className="donation-card">
            <p><strong>Index:</strong> {b.idx}</p>
            <p><strong>Donor:</strong> {b.donor || "GENESIS"}</p>
            <p><strong>Amount:</strong> {b.amount}</p>
            <p><strong>NGO:</strong> {b.category}</p>
            <p><strong>Timestamp:</strong> {b.timestamp}</p>

            <p><strong>Previous Hash:</strong></p>
            <small style={{ wordBreak: "break-all" }}>
              {b.prev_hash || "0"}
            </small>

            <p><strong>Current Hash:</strong></p>
            <small style={{ wordBreak: "break-all" }}>
              {b.hash}
            </small>
          </div>
        ))}
      </div>
    </div>
  );
}
