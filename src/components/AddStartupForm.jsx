import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addStartup } from "../store/startupsSlice";

const AddStartupForm = () => {
  const dispatch = useDispatch(); // 🧠 باش نقدر نرسل البيانات للـ store

  const [formData, setFormData] = useState({
    name: "",
    sector: "",
    description: "",
    image: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // ✅ نجهزو البيانات الجديدة
    const newStartup = {
      id: Date.now(), // رقم مميز
      ...formData,
    };

    // 🧠 نرسل البيانات لـ Redux
    dispatch(addStartup(newStartup));

    // 🩵 نرجع الفورم فارغة
    setFormData({ name: "", sector: "", description: "", image: "" });

    alert("✅ Startup ajoutée avec succès !");
  };

  return (
    <section className="add-startup  py-10">
      <div className="container mx-auto px-4 max-w-lg">
        <h2 className="text-2xl font-bold mb-6 text-center">
          ➕ Ajouter une nouvelle Startup
        </h2>

        <form
          onSubmit={handleSubmit}
          className="bg-white shadow rounded-lg p-6 flex flex-col gap-4"
        >
          <input
            type="text"
            name="name"
            placeholder="Nom de la startup"
            value={formData.name}
            onChange={handleChange}
            required
            className="border p-2 rounded"
          />
          <input
            type="text"
            name="sector"
            placeholder="Secteur"
            value={formData.sector}
            onChange={handleChange}
            required
            className="border p-2 rounded"
          />
          <textarea
            name="description"
            placeholder="Description"
            value={formData.description}
            onChange={handleChange}
            required
            className="border p-2 rounded"
          />
          <input
            type="text"
            name="image"
            placeholder="URL de l’image"
            value={formData.image}
            onChange={handleChange}
            className="border p-2 rounded"
          />
          <button
            type="submit"
            className="bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
          >
            Ajouter
          </button>
        </form>
      </div>
    </section>
  );
};

export default AddStartupForm;
