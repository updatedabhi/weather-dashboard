import { LineChart, Line, XAxis, Tooltip, ResponsiveContainer } from "recharts";

export default function WeatherChart({ data }) {
  return (
    <div className="w-full h-64 sm:h-72 md:h-80">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <XAxis dataKey="time" />
          <Tooltip />
          <Line type="monotone" dataKey="temp" stroke="#38bdf8" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
