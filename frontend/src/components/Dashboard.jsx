import {
  Chart as ChartJS,
  LineElement,
  BarElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend
} from "chart.js";

import { Line, Bar } from "react-chartjs-2";

// 🔥 VERY IMPORTANT (without this → blank chart)
ChartJS.register(
  LineElement,
  BarElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend
);

export default function Dashboard() {

  const lineData = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May"],
    datasets: [
      {
        label: "Scans",
        data: [12, 19, 8, 15, 22],
        borderColor: "#6c5ce7",
        backgroundColor: "#a29bfe",
      },
    ],
  };

  const barData = {
    labels: ["Mild", "Moderate", "Severe"],
    datasets: [
      {
        label: "Cases",
        data: [30, 50, 20],
        backgroundColor: ["#6c5ce7", "#a29bfe", "#dfe6e9"],
      },
    ],
  };

  return (
    <div style={{ background: "#f5f7fb", minHeight: "100vh", padding: "40px" }}>
      
      <h2 style={{ marginBottom: "20px" }}>Analytics Dashboard</h2>

      {/* CARDS */}
      <div style={{ display: "flex", gap: "20px", marginBottom: "20px" }}>
        {[1, 2, 3, 4].map((i) => (
          <div key={i} style={{
            background: "white",
            padding: "20px",
            borderRadius: "10px",
            boxShadow: "0 2px 10px rgba(0,0,0,0.05)"
          }}>
            <p style={{ color: "gray" }}>Metric</p>
            <h3>28,600</h3>
          </div>
        ))}
      </div>

      {/* LINE GRAPH */}
      <div style={{
        background: "white",
        padding: "20px",
        borderRadius: "10px",
        marginBottom: "20px"
      }}>
        <h3>Scan Trends</h3>
        <Line data={lineData} />
      </div>

      {/* BAR GRAPH */}
      <div style={{
        background: "white",
        padding: "20px",
        borderRadius: "10px"
      }}>
        <h3>Severity Distribution</h3>
        <Bar data={barData} />
      </div>

    </div>
  );
}