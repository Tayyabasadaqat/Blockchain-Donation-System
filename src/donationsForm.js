import { useState } from "react";

const categories = [
  { value: "Chippa Welfare Trust", label: "Pakistani NGOs" },
  { value: "Edhi Foundation", label: "Education" },
  { value: "Flood Relief", label: "Health" },
  { value: "Sweet Home", label: "Emergency Relief" },
  { value: "International NGOs", label: "International NGOs" },
];

export default function DonationForm({ onDonate }) {
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!amount || !category) return alert("Please select category & amount");
    onDonate(amount, category);
    setAmount("");
    setCategory("");
  };

  return (
    <form onSubmit={handleSubmit} className="donation-form">
      <input
        type="number"
        placeholder="Enter donation amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        required
      />

      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        required
      >
        <option value="">Select Category</option>
        {categories.map((c) => (
          <option key={c.value} value={c.value}>
            {c.label}
          </option>
        ))}
      </select>

      <button type="submit">Donate</button>
    </form>
  );
}
