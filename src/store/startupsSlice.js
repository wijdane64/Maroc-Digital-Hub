import { createSlice } from "@reduxjs/toolkit";

// 🧠 نجيب البيانات من localStorage
const savedStartups = JSON.parse(localStorage.getItem("startups")) || [];
const savedFilter = localStorage.getItem("filterSector") || "Tous";

const startupsSlice = createSlice({
  name: "startups",
  initialState: {
    list: savedStartups.length
      ? savedStartups
      : [
          {
            id: 1,
            name: "FinTech Maroc",
            sector: "Finance",
            description:
              "Solution numérique pour la gestion des paiements au Maroc.",
            image: "https://picsum.photos/400/200?1",
          },
          {
            id: 2,
            name: "HealthConnect",
            sector: "Santé",
            description:
              "Application qui connecte patients et médecins via téléconsultation.",
            image: "https://picsum.photos/400/200?2",
          },
        ],
    filterSector: savedFilter, // 🔹 نجيب آخر فيلتر مختار
  },
  reducers: {
    addStartup: (state, action) => {
      state.list.push(action.payload);
      localStorage.setItem("startups", JSON.stringify(state.list));
    },
    deleteStartup: (state, action) => {
      state.list = state.list.filter(
        (startup) => startup.id !== action.payload
      );
      localStorage.setItem("startups", JSON.stringify(state.list));
    },
    setFilterSector: (state, action) => {
      state.filterSector = action.payload;
      localStorage.setItem("filterSector", action.payload); // ✅ نحفظ الفيلتر فـ localStorage
    },
  },
});

export const { addStartup, deleteStartup, setFilterSector } =
  startupsSlice.actions;
export default startupsSlice.reducer;
