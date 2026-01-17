import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import toast from "react-hot-toast";

import SearchBar from "../components/SearchBar";
import CityCard from "../components/CityCard";
import { fetchCityWeather } from "../app/weatherSlice";

export default function Dashboard() {
  const dispatch = useDispatch();
  const unit = useSelector((state) => state.settings.unit);
  const favorites = useSelector((state) => state.weather.favorites);

  const [cities, setCities] = useState(() => {
    const saved = localStorage.getItem("cities");
    return saved ? JSON.parse(saved) : ["Delhi", "London", "New York"];
  });

  useEffect(() => {
    localStorage.setItem("cities", JSON.stringify(cities));
  }, [cities]);

  const orderedCities = [
    ...favorites,
    ...cities.filter((c) => !favorites.includes(c)),
  ];

  const addCity = async (city) => {
    if (cities.some((c) => c.toLowerCase() === city.toLowerCase())) {
      toast("City already added");
      return;
    }

    try {
      await dispatch(fetchCityWeather({ city, unit })).unwrap();

      setCities((prev) => {
        const nonFavorites = prev.filter((c) => !favorites.includes(c));
        return [...favorites, city, ...nonFavorites];
      });

      toast.success("City added");
    } catch {
      toast.error("City not found. Check spelling.");
    }
  };

  return (
    <div className="p-6 text-white">
      <div className="mb-6">
        <SearchBar onSearch={addCity} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        {orderedCities.map((city) => (
          <CityCard key={city} city={city} />
        ))}
      </div>
    </div>
  );
}
