import React from "react";
import { useDispatch } from "react-redux";
import { deleteStartup } from "../store/startupsSlice";

const StartupCard = ({ startup }) => {
  const dispatch = useDispatch();

  const handleDelete = () => {
    if (window.confirm(`Voulez-vous supprimer "${startup.name}" ?`)) {
      dispatch(deleteStartup(startup.id));
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-md p-4 flex flex-col justify-between hover:shadow-lg transition">
      <img
        src={startup.image}
        alt={startup.name}
        className="rounded-lg w-full h-40 object-cover mb-4"
      />
      <div>
        <h3 className="text-lg font-semibold">{startup.name}</h3>
        <p className="text-sm text-gray-500">{startup.sector}</p>
        <p className="text-gray-700 text-sm mt-2">{startup.description}</p>
      </div>

      {/* 🔘 Bouton Supprimer */}
      <button
        onClick={handleDelete}
        className="mt-4 bg-red-600 text-white px-3 py-1 rounded-md hover:bg-red-600 transition"
      >
        Supprimer
      </button>
    </div>
  );
};

export default StartupCard;
