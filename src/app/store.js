import { configureStore } from "@reduxjs/toolkit";
import weatherReducer from "./weatherSlice";
import authReducer from "./authSlice";
import settingsReducer from "./settingsSlice";

export const store = configureStore({
  reducer: {
    weather: weatherReducer,
    auth: authReducer,
    settings: settingsReducer,
  },
});
