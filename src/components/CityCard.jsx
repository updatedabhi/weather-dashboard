import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { WiDaySunny, WiCloudy, WiRain, WiSnow, WiFog } from "react-icons/wi";
import { FaStar, FaRegStar } from "react-icons/fa";
import toast from "react-hot-toast";

import useWeather from "../hooks/useWeather";
import Loader from "./Loader";
import { toggleFavorite } from "../app/weatherSlice";

function getWeatherIcon(type) {
  switch (type) {
    case "Clouds":
      return <WiCloudy size={40} />;
    case "Rain":
      return <WiRain size={40} />;
    case "Snow":
      return <WiSnow size={40} />;
    case "Fog":
      return <WiFog size={40} />;
    default:
      return <WiDaySunny size={40} />;
  }
}

export default function CityCard({ city }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const unit = useSelector((state) => state.settings.unit);
  const favorites = useSelector((state) => state.weather.favorites);
  const isFavorite = favorites.includes(city);

  const { weather, loading, loadWeather } = useWeather(city);

  useEffect(() => {
    if (!weather && !loading) {
      loadWeather();
    }
  }, [city]);

  if (loading) return <Loader />;
  if (!weather) return null;

  return (
    <div
      onClick={() => navigate(`/city/${city}`)}
      className="relative bg-slate-800 p-4 sm:p-5 rounded-xl cursor-pointer hover:scale-[1.02] transition"
    >
      <button
        onClick={(e) => {
          e.stopPropagation();
          dispatch(toggleFavorite(city));

          if (isFavorite) {
            toast("Removed from favorites");
          } else {
            toast.success("Added to favorites");
          }
        }}
        className="absolute top-3 right-3 text-yellow-400"
      >
        {isFavorite ? <FaStar /> : <FaRegStar />}
      </button>

      <h2 className="text-lg sm:text-xl mb-2">{weather.name}</h2>

      <div className="flex items-center gap-3">
        {getWeatherIcon(weather.weather[0].main)}
        <p className="text-2xl sm:text-3xl text-sky-400">
          {Math.round(weather.main.temp)}°{unit === "metric" ? "C" : "F"}
        </p>
      </div>

      <div className="mt-3 text-sm text-slate-300 flex justify-between">
        <span>💧 {weather.main.humidity}%</span>
        <span>
          🌬 {weather.wind.speed} {unit === "metric" ? "m/s" : "mph"}
        </span>
      </div>
    </div>
  );
}
