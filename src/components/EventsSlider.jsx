import React from "react";

const EventsSlider = () => {
  const events = [
    { id: 1, title: "Hackathon Casablanca", date: "20 Oct 2025" },
    { id: 2, title: "AI Forum Rabat", date: "25 Oct 2025" },
    { id: 3, title: "Fintech Expo Marrakech", date: "30 Oct 2025" },
  ];

  return (
    <section className="events  py-10">
      <div className="container mx-auto px-4">
        <h2 className="text-2xl font-bold mb-6 text-center">
          📅 Événements à venir
        </h2>
        <div className="flex gap-6 overflow-x-auto scrollbar-hide">
          {events.map((event) => (
            <div
              key={event.id}
              className="min-w-[250px] bg-white border rounded-lg shadow p-4 flex-shrink-0 text-center"
            >
              <h3 className="text-lg font-semibold mb-2">{event.title}</h3>
              <p className="text-gray-500 mb-3">{event.date}</p>
              <button className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700">
                S’inscrire
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EventsSlider;
