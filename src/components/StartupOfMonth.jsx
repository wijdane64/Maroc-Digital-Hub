import React from "react";

const StartupOfMonth = () => {
  const startup = {
    name: "EcoEnergy",
    sector: "Énergie verte",
    description:
      "Startup marocaine innovante qui développe des solutions solaires pour les foyers et entreprises.",
    image: "/img/ecoenergy.jpg",
  };

  return (
    <section className="startup-of-month py-12 text-center">
      <h2 className="text-2xl font-bold mb-8">🌟 Startup du Mois</h2>
      <div className="max-w-3xl mx-auto flex flex-col md:flex-row items-center bg-gray-50 rounded-lg shadow p-6">
        <img
          src={startup.image}
          alt={startup.name}
          className="w-64 h-40 object-cover rounded-md mb-4 md:mb-0 md:mr-6"
        />
        <div className="text-left">
          <h3 className="text-xl font-semibold mb-2">{startup.name}</h3>
          <p className="text-gray-600 mb-2">
            <strong>Secteur :</strong> {startup.sector}
          </p>
          <p className="text-gray-700">{startup.description}</p>
        </div>
      </div>
    </section>
  );
};

export default StartupOfMonth;
