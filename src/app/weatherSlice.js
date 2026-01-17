import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { fetchWeather } from "../services/weatherApi";

export const fetchCityWeather = createAsyncThunk(
  "weather/fetch",
  async ({ city, unit }, { rejectWithValue }) => {
    try {
      const res = await fetchWeather(city, unit);

      if (res.cod && res.cod !== 200) {
        return rejectWithValue(res.message);
      }

      return res;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  },
);

const weatherSlice = createSlice({
  name: "weather",
  initialState: {
    data: {},
    favorites: JSON.parse(localStorage.getItem("favorites")) || [],
    loading: {},
    error: {},
  },
  reducers: {
    addFavorite: (state, action) => {
      if (!state.favorites.includes(action.payload)) {
        state.favorites.push(action.payload);
        localStorage.setItem("favorites", JSON.stringify(state.favorites));
      }
    },

    toggleFavorite: (state, action) => {
      const city = action.payload;

      if (state.favorites.includes(city)) {
        state.favorites = state.favorites.filter((c) => c !== city);
      } else {
        state.favorites.push(city);
      }

      localStorage.setItem("favorites", JSON.stringify(state.favorites));
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCityWeather.pending, (state, action) => {
        state.loading[action.meta.arg.city] = true;
        state.error[action.meta.arg.city] = null;
      })
      .addCase(fetchCityWeather.fulfilled, (state, action) => {
        state.loading[action.meta.arg.city] = false;
        state.data[action.meta.arg.city] = action.payload;
      })
      .addCase(fetchCityWeather.rejected, (state, action) => {
        state.loading[action.meta.arg.city] = false;
        state.error[action.meta.arg.city] =
          action.payload || "Failed to fetch weather";
      });
  },
});

export const { addFavorite, toggleFavorite } = weatherSlice.actions;
export default weatherSlice.reducer;
