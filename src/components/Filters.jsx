import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { setFilterSector } from "../store/startupsSlice";

const Filters = () => {
  // 🧠 نجيب الفيلتر الحالي من Redux
  const selectedSector = useSelector((state) => state.startups.filterSector);

  // 🔧 باش نبدلو القيمة
  const dispatch = useDispatch();

  const sectors = ["Tous", "IA", "Fintech", "E-commerce", "Santé", "Tourisme", "Finance"];

  // 🌀 منين المستخدم يبدّل الخيار
  const handleChange = (e) => {
    dispatch(setFilterSector(e.target.value));
  };

  return (
    <section className="my-8 text-center">
      <h2 className="text-2xl font-bold mb-3">🔍 Filtrer les startups</h2>
      <select
        value={selectedSector}
        onChange={handleChange}
        className="border rounded p-2"
      >
        {sectors.map((sector) => (
          <option key={sector} value={sector}>
            {sector}
          </option>
        ))}
      </select>
    </section>
  );
};

export default Filters;
