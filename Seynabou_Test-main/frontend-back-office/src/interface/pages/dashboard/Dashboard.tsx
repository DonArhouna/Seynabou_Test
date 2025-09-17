import React from "react";
import StatCard from "../../components/ui/StatCard";
import { FaUsers, FaClock, FaEye, FaShoppingBag } from "react-icons/fa";
import Dropdown from "../../components/ui/Dropdown";

const Dashboard: React.FC = () => {
  const stats = [
    {
      title: "Visiteurs uniques",
      value: "7,234",
      color: "blue" as const,
      icon: <FaUsers />,
    },
    {
      title: "Temps moyen sur le site",
      value: "3m 42s",
      color: "green" as const,
      icon: <FaClock />,
    },
    {
      title: "Pages vues par session",
      value: "2.8",
      color: "orange" as const,
      icon: <FaEye />,
    },
    {
      title: "Boutiques actives",
      value: "101",
      color: "red" as const,
      icon: <FaShoppingBag />,
    },
  ];

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h1 className="text-2xl font-bold mb-6">Tableau de bord (vue d'ensemble)</h1>

      {/* Cartes statistiques */}
      <div className="bg-[#E6F0FA] p-4 rounded-2xl grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, idx) => (
          <StatCard
            key={idx}
            icon={stat.icon}
            title={stat.title}
            value={stat.value}
            color={stat.color}
            size="medium"
          />
        ))}
      </div>

      {/* Graphiques simplifiés */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <section className="bg-white rounded-xl p-4 shadow relative">
          <div className="flex justify-between items-center mb-4">
            <h2 className="font-semibold text-gray-700">Évolution du trafic</h2>
            <Dropdown
              options={[{ label: "Tous les filtres", value: "all" }]}
              value="all"
              onChange={() => {}}
              placeholder="Tous les filtres"
            />
          </div>
          <div className="h-48 bg-gray-100 rounded flex items-center justify-center">
            <p className="text-gray-500">Graphique du trafic - Données fictives</p>
          </div>
        </section>

        <section className="bg-white rounded-xl p-4 shadow relative">
          <div className="flex justify-between items-center mb-4">
            <h2 className="font-semibold text-gray-700">Pages les plus vues</h2>
            <Dropdown
              options={[{ label: "Tous les filtres", value: "all" }]}
              value="all"
              onChange={() => {}}
              placeholder="Tous les filtres"
            />
          </div>
          <div className="h-48 bg-gray-100 rounded flex items-center justify-center">
            <p className="text-gray-500">Graphique des pages - Données fictives</p>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Dashboard;
