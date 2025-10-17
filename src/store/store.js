import { configureStore } from "@reduxjs/toolkit";
import startupsReducer from "./startupsSlice";

export const store = configureStore({
  reducer: {
    startups : startupsReducer,
  },
});
