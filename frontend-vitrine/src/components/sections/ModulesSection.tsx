import React from "react";
import { FaClipboardList, FaMoneyCheckAlt, FaTruck, FaWarehouse, FaChartBar, FaBell } from "react-icons/fa";

const ModulesSection: React.FC = () => {
  const modules = [
    {
  icon: <FaClipboardList className="text-[#36A9CE] text-3xl" />,
      title: "Gestion des commandes",
      description:
        "Lorem ipsum dolor sit amet consectetur. Diam id ac donec nibh dolor condimentum sit quis. Tincidunt condimentum at et.",
    },
    {
  icon: <FaMoneyCheckAlt className="text-[#36A9CE] text-3xl" />,
      title: "Suivi des paiements",
      description:
        "Lorem ipsum dolor sit amet consectetur. Diam id ac donec nibh dolor condimentum sit quis. Tincidunt condimentum at et.",
    },
    {
  icon: <FaTruck className="text-[#36A9CE] text-3xl" />,
      title: "Suivi des livraisons",
      description:
        "Lorem ipsum dolor sit amet consectetur. Diam id ac donec nibh dolor condimentum sit quis. Tincidunt condimentum at et.",
    },
    {
  icon: <FaWarehouse className="text-[#36A9CE] text-3xl" />,
      title: "Gestion du stock",
      description:
        "Lorem ipsum dolor sit amet consectetur. Diam id ac donec nibh dolor condimentum sit quis. Tincidunt condimentum at et.",
    },
    {
  icon: <FaChartBar className="text-[#36A9CE] text-3xl" />,
      title: "Rapports et statistiques",
      description:
        "Lorem ipsum dolor sit amet consectetur. Diam id ac donec nibh dolor condimentum sit quis. Tincidunt condimentum at et.",
    },
    {
  icon: <FaBell className="text-[#36A9CE] text-3xl" />,
      title: "Notifications automatiques clients",
      description:
        "Lorem ipsum dolor sit amet consectetur. Diam id ac donec nibh dolor condimentum sit quis. Tincidunt condimentum at et.",
    },
  ];

  return (
    <section className="bg-gray-50 py-16 px-6 md:px-12 text-center">
      {/* Titre */}
      <h2 className="text-3xl font-bold text-gray-800 mb-2">
        Modules principaux de la plateforme
      </h2>
      <p className="text-gray-600 mb-12">
        Des modules pensés pour répondre à vos besoins
      </p>

      {/* Cartes */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {modules.map((mod, index) => (
          <div
            key={index}
            tabIndex={0}
            className="cursor-pointer bg-white rounded-2xl p-8 flex flex-col items-center text-center
                       transition-transform duration-400 ease-in-out hover:scale-105 shadow-md
                       hover:shadow-blue-700/30 hover:ring-2 hover:ring-blue-700/40
                       focus:outline-none focus:ring-2 focus:ring-blue-400 focus:shadow-xl"
          >
            <div className="bg-gray-100 p-4 rounded-full shadow-md mb-4">
              {mod.icon}
            </div>
            <h3 className="font-semibold text-lg mb-2">{mod.title}</h3>
            <p className="text-gray-600 text-sm">{mod.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ModulesSection;
