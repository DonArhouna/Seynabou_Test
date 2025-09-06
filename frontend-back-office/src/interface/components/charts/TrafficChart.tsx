import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const data = [
  { name: "Lun", value: 20 },
  { name: "Mar", value: 40 },
  { name: "Mer", value: 60 },
  { name: "Jeu", value: 45 },
  { name: "Ven", value: 80 },
  { name: "Sam", value: 65 },
  { name: "Dim", value: 50 },
];

const TrafficChart = () => {
  return (
    <div className="bg-white p-4 rounded-2xl shadow">
      <h3 className="font-semibold text-gray-700 mb-2">Évolution du trafic</h3>
      <ResponsiveContainer width="100%" height={200}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="value" stroke="#3b82f6" strokeWidth={2} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default TrafficChart;
