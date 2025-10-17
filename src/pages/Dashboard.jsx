import React from "react";
import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";

const Dashboard = () => {
  // --- Données simulées ---
  const startups = [
    { id: 1, name: "TechNova", sector: "IA" },
    { id: 2, name: "FinBoost", sector: "Fintech" },
    { id: 3, name: "ShopEase", sector: "E-commerce" },
    { id: 4, name: "TouriaGo", sector: "Tourisme" },
    { id: 5, name: "Greenify", sector: "Environnement" },
  ];

  const events = [
    { id: 1, title: "Startup Weekend", participants: 30 },
    { id: 2, title: "Tech Summit", participants: 50 },
    { id: 3, title: "Digital Expo", participants: 20 },
  ];

  // --- Statistiques ---
  const totalStartups = startups.length;
  const totalEvents = events.length;
  const totalParticipants = events.reduce((acc, e) => acc + e.participants, 0);

  // --- Données du graphique ---
  const sectorData = [
    { name: "IA", value: 1 },
    { name: "Fintech", value: 1 },
    { name: "E-commerce", value: 1 },
    { name: "Tourisme", value: 1 },
    { name: "Environnement", value: 1 },
  ];

  const COLORS = ["#8884d8", "#82ca9d", "#ffc658", "#ff8042", "#00C49F"];

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">Tableau de bord</h1>

      {/* --- Statistiques principales --- */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-2xl shadow p-6 text-center">
          <h2 className="text-xl font-semibold text-gray-600">Startups</h2>
          <p className="text-3xl font-bold text-blue-600 mt-2">{totalStartups}</p>
        </div>

        <div className="bg-white rounded-2xl shadow p-6 text-center">
          <h2 className="text-xl font-semibold text-gray-600">Événements</h2>
          <p className="text-3xl font-bold text-green-600 mt-2">{totalEvents}</p>
        </div>

        <div className="bg-white rounded-2xl shadow p-6 text-center">
          <h2 className="text-xl font-semibold text-gray-600">Participants</h2>
          <p className="text-3xl font-bold text-orange-600 mt-2">{totalParticipants}</p>
        </div>
      </div>

      {/* --- Graphique --- */}
      <div className="bg-white rounded-2xl shadow p-6 max-w-xl mx-auto">
        <h2 className="text-xl font-semibold text-gray-700 mb-4 text-center">
          Répartition des startups par secteur
        </h2>

        <PieChart width={400} height={300}>
          <Pie
            data={sectorData}
            cx="50%"
            cy="50%"
            outerRadius={100}
            fill="#8884d8"
            dataKey="value"
            label
          >
            {sectorData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip />
          <Legend />
        </PieChart>
      </div>
    </div>
  );
};

export default Dashboard;
