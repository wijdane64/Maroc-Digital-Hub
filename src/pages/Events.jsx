import React, { useState } from "react";

const Events = () => {
  // -----------------------------
  // ⚙️ Données fictives
  // -----------------------------
  const [events, setEvents] = useState([
    {
      id: 1,
      title: "Hackathon Casablanca",
      date: "20 Oct 2025",
      location: "Casablanca",
      participants: ["Ali", "Sara"],
    },
    {
      id: 2,
      title: "Forum IA Rabat",
      date: "25 Oct 2025",
      location: "Rabat",
      participants: ["Wijdane"],
    },
  ]);

  const [newEvent, setNewEvent] = useState({
    title: "",
    date: "",
    location: "",
  });

  // Rôle utilisateur (tu pourras le gérer plus tard avec Redux/Auth)
  const userRole = "Startup"; // Exemple : "Visiteur" | "Startup" | "Investisseur" | "Admin"
  const userName = "Wijdane";

  // -----------------------------
  // ⚙️ Ajouter un événement
  // -----------------------------
  const handleAddEvent = (e) => {
    e.preventDefault();
    if (newEvent.title && newEvent.date && newEvent.location) {
      setEvents([
        ...events,
        { ...newEvent, id: Date.now(), participants: [] },
      ]);
      setNewEvent({ title: "", date: "", location: "" });
      alert("✅ Événement ajouté avec succès !");
    }
  };

  // -----------------------------
  // ⚙️ Participer à un événement
  // -----------------------------
  const handleParticipate = (id) => {
    setEvents((prev) =>
      prev.map((event) =>
        event.id === id && !event.participants.includes(userName)
          ? {
              ...event,
              participants: [...event.participants, userName],
            }
          : event
      )
    );
    alert(`🎉 ${userName} est inscrit à l’événement !`);
  };

  return (
    <section className="events-page py-12 bg-gray-50">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold text-center mb-8">
          📅 Événements à venir
        </h1>

        {/* Liste des événements */}
        <div className="grid gap-6 md:grid-cols-2">
          {events.map((event) => (
            <div
              key={event.id}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition"
            >
              <h3 className="text-xl font-semibold mb-2">{event.title}</h3>
              <p className="text-gray-600">
                📆 {event.date} • 📍 {event.location}
              </p>
              <p className="mt-2 text-sm text-gray-500">
                Participants : {event.participants.length}
              </p>

              <button
                onClick={() => handleParticipate(event.id)}
                className="mt-3 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
              >
                Participer
              </button>
            </div>
          ))}
        </div>

        {/* Ajouter un événement (uniquement Startup / Investisseur / Admin) */}
        {(userRole === "Startup" ||
          userRole === "Investisseur" ||
          userRole === "Admin") && (
          <div className="add-event mt-12 bg-white p-6 rounded-lg shadow max-w-lg mx-auto">
            <h2 className="text-2xl font-bold mb-4 text-center">
              ➕ Ajouter un événement
            </h2>
            <form
              onSubmit={handleAddEvent}
              className="flex flex-col gap-4"
            >
              <input
                type="text"
                placeholder="Titre de l’événement"
                value={newEvent.title}
                onChange={(e) =>
                  setNewEvent({ ...newEvent, title: e.target.value })
                }
                className="border p-2 rounded"
                required
              />
              <input
                type="date"
                value={newEvent.date}
                onChange={(e) =>
                  setNewEvent({ ...newEvent, date: e.target.value })
                }
                className="border p-2 rounded"
                required
              />
              <input
                type="text"
                placeholder="Lieu"
                value={newEvent.location}
                onChange={(e) =>
                  setNewEvent({ ...newEvent, location: e.target.value })
                }
                className="border p-2 rounded"
                required
              />
              <button
                type="submit"
                className="bg-green-600 text-white py-2 rounded hover:bg-green-700"
              >
                Ajouter l’événement
              </button>
            </form>
          </div>
        )}
      </div>
    </section>
  );
};

export default Events;
