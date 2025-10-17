import React, { useState } from "react";
import StartupCard from "../components/StartupCard";
import AddStartupForm from "../components/AddStartupForm";
import Filters from "../components/Filters";

const Startups = () => {
  // --- Simulation d’un utilisateur connecté ---
  const [userRole] = useState("startup"); // "visitor" | "startup" | "investor" | "admin"

  // --- Liste des startups (données simulées) ---
  const [startups, setStartups] = useState([
    {
      id: 1,
      name: "Tech4Morocco",
      sector: "IA",
      description: "Solutions d’intelligence artificielle pour l’industrie marocaine.",
      image: "https://via.placeholder.com/300x200?text=Tech4Morocco",
    },
    {
      id: 2,
      name: "PayLink",
      sector: "Fintech",
      description: "Simplifie les paiements en ligne pour les PME.",
      image: "https://via.placeholder.com/300x200?text=PayLink",
    },
    {
      id: 3,
      name: "ShopEasy",
      sector: "E-commerce",
      description: "Plateforme marocaine pour petits commerçants.",
      image: "https://via.placeholder.com/300x200?text=ShopEasy",
    },
  ]);

  // --- Filtre par secteur ---
  const [selectedSector, setSelectedSector] = useState("Tous");

  const filteredStartups =
    selectedSector === "Tous"
      ? startups
      : startups.filter((s) => s.sector === selectedSector);

  // --- Ajouter une startup ---
  const addStartup = (newStartup) => {
    setStartups([{ id: Date.now(), ...newStartup }, ...startups]);
  };

  // --- Supprimer une startup (admin ou auteur) ---
  const deleteStartup = (id) => {
    if (userRole === "admin" || userRole === "startup") {
      setStartups(startups.filter((s) => s.id !== id));
    }
  };

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Annuaire des Startups 🚀</h1>

      {/* --- Filtres --- */}
      <Filters
        selectedSector={selectedSector}
        setSelectedSector={setSelectedSector}
      />

      {/* --- Formulaire d’ajout (si connecté) --- */}
      {userRole !== "visitor" && (
        <div className="my-8">
          <AddStartupForm addStartup={addStartup} />
        </div>
      )}

      {/* --- Liste des startups --- */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredStartups.map((startup) => (
          <StartupCard
            key={startup.id}
            startup={startup}
            userRole={userRole}
            onDelete={deleteStartup}
          />
        ))}
      </div>

      {/* --- Si aucune startup --- */}
      {filteredStartups.length === 0 && (
        <p className="text-center text-gray-500 mt-6">
          Aucune startup trouvée dans ce secteur.
        </p>
      )}
    </div>
  );
};

export default Startups;
