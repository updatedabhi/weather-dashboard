import { useParams } from "react-router-dom";
import { useEffect } from "react";
import { useSelector } from "react-redux";
import {
  WiDaySunny,
  WiCloudy,
  WiRain,
  WiSnow,
  WiFog,
  WiThermometer,
  WiHumidity,
  WiBarometer,
  WiStrongWind,
} from "react-icons/wi";

import useWeather from "../hooks/useWeather";
import Loader from "../components/Loader";
import WeatherChart from "../components/WeatherChart";

function getWeatherIcon(type) {
  switch (type) {
    case "Clouds":
      return <WiCloudy size={48} />;
    case "Rain":
      return <WiRain size={48} />;
    case "Snow":
      return <WiSnow size={48} />;
    case "Fog":
      return <WiFog size={48} />;
    default:
      return <WiDaySunny size={48} />;
  }
}

export default function CityDetails() {
  const { cityName } = useParams();
  const { weather, loadWeather } = useWeather(cityName);
  const unit = useSelector((state) => state.settings.unit);

  useEffect(() => {
    loadWeather();
  }, [cityName]);

  if (!weather) return <Loader />;

  return (
    <div className="min-h-screen bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        <div className="flex items-center gap-4 mb-6">
          {getWeatherIcon(weather.weather[0].main)}
          <div>
            <h1 className="text-3xl font-semibold">{weather.name}</h1>
            <p className="text-slate-400 capitalize">
              {weather.weather[0].description}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-slate-800 p-6 rounded-xl space-y-4">
            <div className="flex items-center gap-3">
              <WiThermometer size={26} />
              <span>
                Temperature:{" "}
                <b>
                  {Math.round(weather.main.temp)}°
                  {unit === "metric" ? "C" : "F"}
                </b>
              </span>
            </div>

            <div className="flex items-center gap-3">
              <WiHumidity size={26} />
              <span>
                Humidity: <b>{weather.main.humidity}%</b>
              </span>
            </div>

            <div className="flex items-center gap-3">
              <WiBarometer size={26} />
              <span>
                Pressure: <b>{weather.main.pressure} hPa</b>
              </span>
            </div>

            <div className="flex items-center gap-3">
              <WiStrongWind size={26} />
              <span>
                Wind:{" "}
                <b>
                  {weather.wind.speed} {unit === "metric" ? "m/s" : "mph"}
                </b>
              </span>
            </div>
          </div>

          <div className="bg-slate-800 p-6 rounded-xl">
            <h2 className="text-lg mb-3 text-slate-300">Temperature Trend</h2>
            <WeatherChart
              data={[
                { time: "Now", temp: weather.main.temp },
                { time: "+1h", temp: weather.main.temp + 1 },
                { time: "+2h", temp: weather.main.temp + 2 },
              ]}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
