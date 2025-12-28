import { useEffect, useState } from "react";
import axios from "axios";
import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar } from "react-chartjs-2";
import "./App.css";

ChartJS.register(
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend
);

export default function AdminStats() {
  const [stats, setStats] = useState([]);
  const [totalAmount, setTotalAmount] = useState(0);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await axios.get(
          "http://127.0.0.1:5000/total_donations_by_ngo"
        );

        const data = res.data || [];
        setStats(data);

        const sum = data.reduce(
          (acc, d) => acc + Number(d.total || 0),
          0
        );
        setTotalAmount(sum);
      } catch (err) {
        console.error("Failed to load admin stats", err);
      }
    };

    fetchStats();
  }, []);

  /* ---------- BAR CHART DATA ---------- */
  const barData = {
    labels: stats.map((s) => s.category),
    datasets: [
      {
        label: "Donations (Rs)",
        data: stats.map((s) => s.total),
        backgroundColor: [
          "#4e73df",
          "#1cc88a",
          "#36b9cc",
          "#f6c23e",
          "#e74a3b",
          "#858796",
        ],
        hoverBackgroundColor: [
          "#2e59d9",
          "#17a673",
          "#2c9faf",
          "#dda20a",
          "#be2617",
          "#6c757d",
        ],
        borderRadius: 6,
        borderSkipped: false,
      },
    ],
  };

  const barOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: true,
      },
    },
    scales: {
      y: {
        beginAtZero: true,
      },
    },
  };

  return (
    <div className="admin-content-box">
      <h2>Admin Stats</h2>

      {/* TOTAL */}
      <div className="total-donation-box">
        <h3>Total Donations Collected</h3>
        <p className="total-amount">Rs. {totalAmount.toFixed(2)}</p>
      </div>

      {/* NGO BOXES */}
      <div className="ngo-total-container">
        {stats.length === 0 ? (
          <p>No data available</p>
        ) : (
          stats.map((ngo, index) => (
            <div className="ngo-box" key={index}>
              <h3>{ngo.category}</h3>
              <p>Total Donations: Rs. {ngo.total}</p>
            </div>
          ))
        )}
      </div>

      {/* BAR CHART */}
      {stats.length > 0 && (
        <div className="chart-card" style={{ height: "380px" }}>
          <h4>Donations per NGO</h4>
          <Bar data={barData} options={barOptions} />
        </div>
      )}
    </div>
  );
}
