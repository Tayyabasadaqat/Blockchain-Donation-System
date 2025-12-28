import axios from "axios";
import { useState, useEffect } from "react";

export default function ChainView({ token }) {
  const [chain, setChain] = useState([]);
  const [error, setError] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");

  const fetchChain = async () => {
    try {
      const res = await axios.get("http://127.0.0.1:5000/donations");
      setChain(res.data.chain || []);
      setError("");
    } catch (err) {
      setError("Failed to load blockchain");
    }
  };

  useEffect(() => {
    fetchChain();
  }, []);

  const filteredChain = selectedCategory
    ? chain.filter((b) => b.category === selectedCategory)
    : chain;

  return (
    <div className="chain-container">
      <h1>Donation Blockchain</h1>

      <select
        value={selectedCategory}
        onChange={(e) => setSelectedCategory(e.target.value)}
      >
        <option value="">All NGOs</option>
        <option value="Flood Relief">Flood Relief</option>
        <option value="Chippa Welfare Trust">Chippa Welfare Trust</option>
        <option value="Edhi Foundation">Edhi Foundation</option>
        <option value="Sweet Home">Sweet Home</option>
        <option value="International NGOs">International NGOs</option>
      </select>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <table className="donation-table">
        <thead>
          <tr>
            <th>Index</th>
            <th>Donor</th>
            <th>Amount</th>
            <th>NGO</th>
            <th>Timestamp</th>
            <th>Prev Hash</th>
            <th>Hash</th>
          </tr>
        </thead>

        <tbody>
          {filteredChain.map((b) => (
            <tr key={b.idx}>
              <td>{b.idx}</td>
              <td>{b.donor || "GENESIS"}</td>
              <td>{b.amount}</td>
              <td>{b.category}</td>
              <td>{b.timestamp}</td>
              <td style={{ wordBreak: "break-all", fontSize: "11px" }}>
                {b.prev_hash || "0"}
              </td>
              <td style={{ wordBreak: "break-all", fontSize: "11px" }}>
                {b.hash}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
