import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { fetchCityWeather } from "../app/weatherSlice";

export default function useWeather(city) {
  const dispatch = useDispatch();

  const weather = useSelector((state) => state.weather.data[city]);
  const loading = useSelector((state) => state.weather.loading[city]);
  const error = useSelector((state) => state.weather.error[city]);
  const unit = useSelector((state) => state.settings.unit);

  const loadWeather = () => {
    dispatch(fetchCityWeather({ city, unit }));
  };

  useEffect(() => {
    if (city) {
      dispatch(fetchCityWeather({ city, unit }));
    }
  }, [city, unit, dispatch]);

  return { weather, loading, error, loadWeather };
}
