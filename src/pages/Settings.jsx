import { useDispatch, useSelector } from "react-redux";
import { toggleUnit } from "../app/settingsSlice";
import { FiRefreshCw } from "react-icons/fi";

export default function Settings() {
  const dispatch = useDispatch();
  const unit = useSelector((state) => state.settings.unit);

  return (
    <div className="p-4 sm:p-6 text-white">
      <h1 className="text-xl sm:text-2xl mb-4">Settings</h1>

      <div className="bg-slate-800 p-4 sm:p-5 rounded flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
        <span>
          Temperature Unit:{" "}
          <b>{unit === "metric" ? "Celsius" : "Fahrenheit"}</b>
        </span>

        <button
          onClick={() => dispatch(toggleUnit())}
          className="bg-sky-500 px-4 py-2 rounded flex items-center gap-2"
        >
          <FiRefreshCw />
          Toggle
        </button>
      </div>
    </div>
  );
}
