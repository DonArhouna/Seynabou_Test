import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const data = [
  { name: "Accueil", views: 70 },
  { name: "Produits", views: 60 },
  { name: "À propos", views: 120 },
  { name: "Contact", views: 80 },
  { name: "Blog", views: 75 },
];

const PagesChart = () => {
  return (
    <div className="bg-white p-4 rounded-2xl shadow">
      <h3 className="font-semibold text-gray-700 mb-2">Pages les plus vues</h3>
      <ResponsiveContainer width="100%" height={200}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="views" fill="#2563eb" radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default PagesChart;
