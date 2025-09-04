import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";

const data = [
  { name: "SEO", value: 35 },
  { name: "Social", value: 25 },
  { name: "Direct", value: 20 },
  { name: "Références", value: 20 },
];

const COLORS = ["#22c55e", "#3b82f6", "#a855f7", "#f59e0b"];

const TrafficSourceChart = () => {
  return (
    <div className="bg-white p-4 rounded-2xl shadow">
      <h3 className="font-semibold text-gray-700 mb-2">Répartition du trafic</h3>
      <ResponsiveContainer width="100%" height={200}>
        <PieChart>
          <Pie data={data} dataKey="value" nameKey="name" outerRadius={80} innerRadius={50} fill="#8884d8">
            {data.map((_, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default TrafficSourceChart;
