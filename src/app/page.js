"use client";
import { useState } from "react";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

// Register Chart.js components
ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

export default function StatWars() {
  const [query1, setQuery1] = useState("");
  const [query2, setQuery2] = useState("");
  const [p1, setP1] = useState(null);
  const [p2, setP2] = useState(null);
  const [loading1, setLoading1] = useState(false);
  const [loading2, setLoading2] = useState(false);

  const fetchPlayer = async (name, setPlayerFunc, setLoadingFunc) => {
    if (!name) return;
    setLoadingFunc(true);

    try {
      // Direct API call to your Backend Route (we will create this in Step 4)
      const res = await fetch(`/api/player?name=${name}`);
      const data = await res.json();

      if (data.error) {
        alert("Error: " + data.error);
      } else {
        setPlayerFunc(data);
      }
    } catch (err) {
      console.error(err);
      alert("Failed to fetch data.");
    }
    setLoadingFunc(false);
  };

  const chartData = {
    labels: ["Matches", "Runs (÷100)", "Average", "Strike Rate"],
    datasets: [
      {
        label: p1 ? p1.name : "Player 1",
        data: p1 ? [p1.stats.matches, p1.stats.runs / 100, p1.stats.average, p1.stats.strikeRate] : [0, 0, 0, 0],
        backgroundColor: "rgba(34, 197, 94, 0.8)",
      },
      {
        label: p2 ? p2.name : "Player 2",
        data: p2 ? [p2.stats.matches, p2.stats.runs / 100, p2.stats.average, p2.stats.strikeRate] : [0, 0, 0, 0],
        backgroundColor: "rgba(59, 130, 246, 0.8)",
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { position: "top", labels: { color: "white" } },
      title: { display: true, text: "Career Stats Comparison", color: "white" },
    },
    scales: {
      y: { ticks: { color: "gray" }, grid: { color: "#333" } },
      x: { ticks: { color: "gray" }, grid: { color: "#333" } },
    },
  };

  return (
    <div className="min-h-screen bg-black text-white p-8 flex flex-col items-center">
      <h1 className="text-4xl font-bold mb-8 text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-500">
        Stat Wars: Live Edition 🏏
      </h1>

      <div className="flex flex-col md:flex-row gap-8 mb-12 w-full max-w-5xl">
        {/* Player 1 */}
        <div className="flex-1 bg-zinc-900 p-6 rounded-2xl border border-zinc-800">
          <label className="text-green-400 font-bold mb-2 block uppercase text-sm">Player 1</label>
          <div className="flex gap-2">
            <input
              className="flex-1 bg-black border border-zinc-700 p-3 rounded-lg text-white"
              placeholder="e.g. Babar Azam"
              value={query1}
              onChange={(e) => setQuery1(e.target.value)}
            />
            <button
              onClick={() => fetchPlayer(query1, setP1, setLoading1)}
              className="bg-green-600 px-6 py-2 rounded-lg font-bold hover:bg-green-500 disabled:opacity-50"
              disabled={loading1}
            >
              {loading1 ? "..." : "Search"}
            </button>
          </div>
        </div>

        {/* Player 2 */}
        <div className="flex-1 bg-zinc-900 p-6 rounded-2xl border border-zinc-800">
          <label className="text-blue-400 font-bold mb-2 block uppercase text-sm">Player 2</label>
          <div className="flex gap-2">
            <input
              className="flex-1 bg-black border border-zinc-700 p-3 rounded-lg text-white"
              placeholder="e.g. Virat Kohli"
              value={query2}
              onChange={(e) => setQuery2(e.target.value)}
            />
            <button
              onClick={() => fetchPlayer(query2, setP2, setLoading2)}
              className="bg-blue-600 px-6 py-2 rounded-lg font-bold hover:bg-blue-500 disabled:opacity-50"
              disabled={loading2}
            >
              {loading2 ? "..." : "Search"}
            </button>
          </div>
        </div>
      </div>

      <div className="w-full max-w-5xl bg-zinc-900 p-6 rounded-2xl border border-zinc-800">
        <Bar data={chartData} options={options} />
      </div>
    </div>
  );
}