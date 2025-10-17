import React from "react";
import { useSelector } from "react-redux";
import Hero from "../components/Hero";
import Filters from "../components/Filters";
import StartupCard from "../components/StartupCard";
import EventsSlider from "../components/EventsSlider";
import StartupOfMonth from "../components/StartupOfMonth";
import AddStartupForm from "../components/AddStartupForm";

const Home = () => {
  // 🧠 نجيب لائحة startups والفيلتر من Redux
  const startups = useSelector((state) => state.startups.list);
  const selectedSector = useSelector((state) => state.startups.filterSector);

  // 🧩 نطبّق الفيلتر
  const filteredStartups =
    selectedSector === "Tous"
      ? startups
      : startups.filter(
          (startup) =>
            startup.sector.toLowerCase() === selectedSector.toLowerCase()
        );

  return (
    <div
      className="min-h-screen bg-cover bg-center"
      style={{ backgroundImage: "url('seo.webp')" }}
    >
      <main>
        {/* Section Hero */}
        <Hero />

        {/* Filtres */}
        <Filters />

        {/* Dernières Startups */}
        <section className="latest-startups py-12 bg-gray-50">
          <div className="container mx-auto px-4">
            <h2 className="text-2xl font-bold text-center mb-8">
              🚀 Dernières startups ajoutées
            </h2>

            {/* Grille des startups */}
            {filteredStartups.length > 0 ? (
              <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                {filteredStartups.map((startup) => (
                  <StartupCard key={startup.id} startup={startup} />
                ))}
              </div>
            ) : (
              <p className="text-center text-gray-500">
                Aucune startup trouvée pour ce secteur.
              </p>
            )}
          </div>
        </section>

        {/* Événements */}
        <EventsSlider />

        {/* Startup du Mois */}
        <StartupOfMonth />

        {/* Formulaire pour ajouter une startup */}
        <AddStartupForm />
      </main>
    </div>
  );
};

export default Home;
