import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  ChevronDown,
  ChevronRight,
  MessageCircleCode,
} from "lucide-react";
import logoPaps from "../../../assets/logo_paps.png";
import logoSidebar from "../../../assets/images/Siderbarr.png";

import dahsboard from "../../../assets/images/icons/ep_menu.svg";
import boutique from "../../../assets/images/icons/ant-design_shopping-filled.svg";
import product from "../../../assets/images/icons/ix_product.svg";
import order from "../../../assets/images/icons/lets-icons_order-fill.svg";
import customer from "../../../assets/images/icons/material-symbols-light_contacts-product.svg";
import demande from "../../../assets/images/icons/mingcute_task-fill.svg";
import subscript from "../../../assets/images/icons/eos-icons_subscriptions-created.svg";
import users from "../../../assets/images/icons/mdi_user-group.svg";
import analytics from "../../../assets/images/icons/material-symbols_analytics.svg";
import support from "../../../assets/images/icons/bx_support.svg";

interface SidebarProps {
  isOpen: boolean;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen }) => {
  const location = useLocation();
  const [openMenus, setOpenMenus] = useState<{ [key: string]: boolean }>({});

  const toggleMenu = (menu: string) => {
    setOpenMenus((prev) => ({ ...prev, [menu]: !prev[menu] }));
  };


  const menu = [
    {
      name: "Dashboard",
      path: "/",
      icon: <img src={dahsboard} alt="Dashboard" className="w-5 h-5" />,
    },
    {
      name: "Boutique",
      path: "/dashboard/boutiques",
      icon: <img src={boutique} alt="Boutique" className="w-5 h-5" />,
    },
    {
      name: "Produits",
      path: "/dashboard/produits",
      icon: <img src={product} alt="Produits" className="w-5 h-5" />,
    },
    {
      name: "Commandes",
      path: "/dashboard/commandes",
      icon: <img src={order} alt="Commandes" className="w-5 h-5" />,
    },
    {
      name: "Clients",
      path: "/clients",
      icon: <img src={customer} alt="Clients" className="w-5 h-5" />,
    },
    {
      name: "Messages",
      path: "/messages",
      icon: <MessageCircleCode className="w-5 h-5" />,
    },
    {
      name: "Demandes",
      icon: <img src={demande} alt="Demandes" className="w-5 h-5" />,
      sub: [
        { name: "Toutes", path: "/dashboard/demandes/list" },
        { name: "En attente", path: "/demandes/attente" },
        { name: "Validées", path: "/demandes/validees" },
      ],
    },
    {
      name: "Abonnements",
      path: "/abonnements",
      icon: <img src={subscript} alt="Abonnements" className="w-5 h-5" />,
    },
    {
      name: "Utilisateurs",
      icon: <img src={users} alt="Utilisateurs" className="w-5 h-5" />,
      sub: [
        { name: "Liste", path: "/utilisateurs" },
        { name: "Rôles & Permissions", path: "/utilisateurs/roles" },
      ],
    },
    {
      name: "Analytique",
      path: "/analytique",
      icon: <img src={analytics} alt="Analytique" className="w-5 h-5" />,
    },
    {
      name: "Support",
      path: "/support",
      icon: <img src={support} alt="Support" className="w-5 h-5" />,
    },
  ];

  return (
    <div
      className={`flex flex-col min-h-screen transition-all duration-300 ${
        isOpen ? "w-64" : "w-16"
      }`}
      style={{
        backgroundColor: "#262F5A",
        backgroundImage: `url(${logoSidebar})`,
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
      }}
    >
      {/* Toggle sidebar */}
      <div className="flex justify-end p-2">
        {/* Removed menu button from sidebar */}
      </div>

      {/* Logo centered in sidebar */}
      <div className="flex flex-col items-center flex-shrink-0 justify-center col-md-4">
        <Link to="/">
          <img
            src={logoPaps}
            alt="Logo Paps"
            className={`object-contain rounded-full transition-all duration-300 ${
              isOpen ? "w-24 h-14 p-1" : "w-10 h-10 p-0.5"
            }`}
          />
        </Link>
      </div>

      {/* Logo en haut */}
      {/* Removed previous logo container */}

      {/* Menu */}
      <div className="flex-1 flex flex-col justify-start">
        <nav className="flex-1 p-2 space-y-2 text-white">
          {menu.map((item) =>
            item.sub ? (
              <div key={item.name}>
                <button
                  onClick={() => toggleMenu(item.name)}
                  className="flex items-center justify-between w-full px-3 py-2 rounded-md hover:bg-[#389EBF] transition"
                  disabled={!isOpen}
                >
                  <div className="flex items-center gap-2">
                    {item.icon} {isOpen && item.name}
                  </div>
                  {isOpen &&
                    (openMenus[item.name] ? (
                      <ChevronDown size={16} />
                    ) : (
                      <ChevronRight size={16} />
                    ))}
                </button>

                {isOpen && openMenus[item.name] && (
                  <div className="ml-6 mt-1 space-y-1">
                    {item.sub.map((subItem) => (
                      <Link  style={{ color: "white" }}
                        key={subItem.name}
                        to={subItem.path}
                        className={`block px-3 py-1 text-sm rounded-md ${
                          location.pathname === subItem.path
                            ? "bg-[#389EBF]"
                            : "hover:bg-[#389EBF]"
                        }`}
                      >
                        {subItem.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <Link
                key={item.name}
                to={item.path}
                className={`flex items-center gap-2 px-3 py-2 rounded-md transition ${
                  location.pathname === item.path
                    ? "bg-[#389EBF]"
                    : "hover:bg-[#389EBF]"
                }`}
              >
                {item.icon} {isOpen && item.name}
              </Link>
            )
          )}
        </nav>

        {/* Paramètres + Déconnexion en bas */}
        <div className="mt-auto p-2 border-t border-gray-600 flex flex-col gap-2">
          <Link
            to="/settings"
            className={`flex items-center gap-2 px-3 py-2 rounded-md hover:bg-[#389EBF] ${
              !isOpen ? "justify-center" : ""
            }`}
          >
            {isOpen ? "⚙ Paramètres" : "⚙"}
          </Link>
          <button
            onClick={() => console.log("Déconnexion")}
            className={`flex items-center gap-2 px-3 py-2 w-full rounded-md bg-[#E5533B] hover:bg-[#E5533B] text-white ${
              !isOpen ? "justify-center" : ""
            }`}
          >
            {isOpen ? "🔓 Déconnexion" : "🔓"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
