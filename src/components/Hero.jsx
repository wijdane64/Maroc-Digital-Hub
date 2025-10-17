import React from "react";

const Hero = () => {
  return (
    <section className=" text-white py-16 text-center">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold mb-4">🚀 Maroc Digital Hub</h1>
        <p className="text-lg mb-6">
          La plateforme qui connecte les startups, investisseurs et acteurs de
          l’écosystème numérique marocain.
        </p>

        <div className="flex justify-center gap-6">
          <input
            type="text"
            placeholder="Rechercher une startup..."
            className=" bg-white p-2 rounded text-black w-64"
          /> 
          <button className="bg-white text-blue-600 px-4 py-2 rounded font-semibold hover:bg-gray-200 transition">
            Publier ma startup
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
