// import React, { useState } from "react";
// import { Link, useLocation } from "react-router-dom";
// import {
//   ChevronDown,
//   ChevronRight,
//   Menu,
//   MessageCircleCode,
// } from "lucide-react";
// import logoPaps from "../../../assets/logo_paps.png";
// import logoSidebar from "../../../assets/logo-sidebar.png";

// import dahsboard from "../../../assets/images/icons/ep_menu.svg";
// import boutique from "../../../assets/images/icons/ant-design_shopping-filled.svg";
// import product from "../../../assets/images/icons/ix_product.svg";
// import order from "../../../assets/images/icons/lets-icons_order-fill.svg";
// import customer from "../../../assets/images/icons/material-symbols-light_contacts-product.svg";
// import demande from "../../../assets/images/icons/mingcute_task-fill.svg";
// import subscript from "../../../assets/images/icons/eos-icons_subscriptions-created.svg";
// import users from "../../../assets/images/icons/mdi_user-group.svg";
// import analytics from "../../../assets/images/icons/material-symbols_analytics.svg";
// import support from "../../../assets/images/icons/bx_support.svg";

// const Sidebar: React.FC = () => {
//   const location = useLocation();
//   const [openMenus, setOpenMenus] = useState<{ [key: string]: boolean }>({});
//   const [isOpen, setIsOpen] = useState(true);

//   const toggleMenu = (menu: string) => {
//     setOpenMenus((prev) => ({ ...prev, [menu]: !prev[menu] }));
//   };

//   const closeSidebar = () => {
//     setIsOpen(false);
//     setOpenMenus({});
//   };

//   const menu = [
//     {
//       name: "Dashboard",
//       path: "/",
//       icon: <img src={dahsboard} alt="Dashboard" className="w-5 h-5" />,
//     },
//     {
//       name: "Boutique",
//       path: "/boutique",
//       icon: <img src={boutique} alt="Boutique" className="w-5 h-5" />,
//     },
//     {
//       name: "Produits",
//       path: "/produits",
//       icon: <img src={product} alt="Produits" className="w-5 h-5" />,
//     },
//     {
//       name: "Commandes",
//       path: "/commandes",
//       icon: <img src={order} alt="Commandes" className="w-5 h-5" />,
//     },
//     {
//       name: "Clients",
//       path: "/clients",
//       icon: <img src={customer} alt="Clients" className="w-5 h-5" />,
//     },
//     {
//       name: "Messages",
//       path: "/messages",
//       icon: <MessageCircleCode className="w-5 h-5" />,
//     },
//     {
//       name: "Demandes",
//       icon: <img src={demande} alt="Demandes" className="w-5 h-5" />,

//       sub: [
//         { name: "Toutes", path: "/dashboard/demandes/list" },
//         { name: "En attente", path: "/demandes/attente" },
//         { name: "Validées", path: "/demandes/validees" },
//       ],
//     },
//     {
//       name: "Abonnements",
//       path: "/abonnements",
//       icon: <img src={subscript} alt="Abonnements" className="w-5 h-5" />,
//     },
//     {
//       name: "Utilisateurs",
//       icon: <img src={users} alt="Utilisateurs" className="w-5 h-5" />,
//       sub: [
//         { name: "Liste", path: "/utilisateurs" },
//         { name: "Rôles & Permissions", path: "/utilisateurs/roles" },
//       ],
//     },
//     {
//       name: "Analytique",
//       path: "/analytique",
//       icon: <img src={analytics} alt="Analytique" className="w-5 h-5" />,
//     },
//     {
//       name: "Support",
//       path: "/support",
//       icon: <img src={support} alt="Support" className="w-5 h-5" />,
//     },
//   ];

//   return (
//     <div
//       className={`flex flex-col min-h-screen transition-all duration-300 ${
//         isOpen ? "w-64" : "w-16"
//       }`}
//       style={{
//         backgroundColor: "#262F5A",
//         backgroundImage: `url(${logoSidebar})`,
//         backgroundSize: "cover",
//         backgroundRepeat: "no-repeat",
//         backgroundPosition: "center",
//       }}
//     >
//       {/* Toggle bouton */}
//       <div className="flex justify-end p-2">
//         <button
//           onClick={() => (isOpen ? closeSidebar() : setIsOpen(true))}
//           className="p-1 hover:bg-[#389EBF] rounded"
//         >
//           <Menu size={20} />
//         </button>
//       </div>

//       <div className="flex flex-col items-center mt-2 flex-shrink-0  justify-start">
//         <img
//           src={logoPaps}
//           alt="Logo Paps"
//           className={`object-contain rounded-full transition-all duration-300 ${
//             isOpen ? "w-20 h-12 p-1" : "w-8 h-8 p-0.5"
//           }`}
//         />
//       </div>

//       <div className="flex-1 flex flex-col justify-start">
//         {/* Menu */}
//         <nav className="flex-1 p-2 space-y-2 mt-4">
//           {menu.map((item) =>
//             item.sub ? (
//               <div key={item.name}>
//                 <button
//                   onClick={() => toggleMenu(item.name)}
//                   className="flex items-center justify-between w-full px-3 py-2 rounded-md hover:bg-[#389EBF]"
//                   disabled={!isOpen}
//                 >
//                   <div className="flex items-center gap-2">
//                     {item.icon}
//                     {isOpen && item.name}
//                   </div>
//                   {isOpen &&
//                     (openMenus[item.name] ? (
//                       <ChevronDown size={16} />
//                     ) : (
//                       <ChevronRight size={16} />
//                     ))}
//                 </button>

//                 {isOpen && openMenus[item.name] && (
//                   <div className="ml-6 mt-1 space-y-1">
//                     {item.sub.map((subItem) => (
//                       <Link
//                         key={subItem.name}
//                         to={subItem.path}
//                         className={`block px-3 py-1 text-sm rounded-md ${
//                           location.pathname === subItem.path
//                             ? "bg-[#389EBF]"
//                             : "hover:bg-[#389EBF]"
//                         }`}
//                       >
//                         {subItem.name}
//                       </Link>
//                     ))}
//                   </div>
//                 )}
//               </div>
//             ) : (
//               <Link
//                 key={item.name}
//                 to={item.path}
//                 className={`flex items-center gap-2 px-3 py-2 rounded-md transition ${
//                   location.pathname === item.path
//                     ? "bg-[#389EBF]"
//                     : "hover:bg-[#389EBF]"
//                 }`}
//               >
//                 {item.icon} {isOpen && item.name}
//               </Link>
//             )
//           )}
//         </nav>

//         {/* Section paramètres + déconnexion fixée en bas */}
//         <div className="mt-auto p-2 border-t border-gray-600 flex flex-col gap-2">
//           <Link
//             to="/settings"
//             className={`flex items-center gap-2 px-3 py-2 rounded-md hover:bg-[#389EBF] ${
//               !isOpen ? "justify-center" : ""
//             }`}
//           >
//             {isOpen ? "⚙ Paramètres" : "⚙"}
//           </Link>
//           <button
//             onClick={() => console.log("Déconnexion")}
//             className={`flex items-center gap-2 px-3 py-2 w-full rounded-md hover:bg-red-600 ${
//               !isOpen ? "justify-center" : ""
//             }`}
//           >
//             {isOpen ? "🔓 Déconnexion" : "🔓"}
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Sidebar;

import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  ChevronDown,
  ChevronRight,
  Menu,
  MessageCircleCode,
  X,
} from "lucide-react";
import logoPaps from "../../../assets/logo_paps.png";
import logoSidebar from "../../../assets/logo-sidebar.png";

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

const Sidebar: React.FC = () => {
  const location = useLocation();
  const [openMenus, setOpenMenus] = useState<{ [key: string]: boolean }>({});
  const [isOpen, setIsOpen] = useState(true);

  const toggleMenu = (menu: string) => {
    setOpenMenus((prev) => ({ ...prev, [menu]: !prev[menu] }));
  };

  const closeSidebar = () => {
    setIsOpen(false);
    setOpenMenus({});
  };

  const menu = [
    {
      name: "Dashboard",
      path: "/",
      icon: <img src={dahsboard} alt="Dashboard" className="w-5 h-5" />,
    },
    {
      name: "Boutique",
      path: "/boutique",
      icon: <img src={boutique} alt="Boutique" className="w-5 h-5" />,
    },
    {
      name: "Produits",
      path: "/produits",
      icon: <img src={product} alt="Produits" className="w-5 h-5" />,
    },
    {
      name: "Commandes",
      path: "/commandes",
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
        backgroundImage: `linear-gradient(rgba(38,47,90,0.85), rgba(38,47,90,0.85)), url(${logoSidebar})`,
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
      }}
    >
      {/* Toggle sidebar */}
      <div className="flex justify-end p-2">
        <button
          onClick={() => (isOpen ? closeSidebar() : setIsOpen(true))}
          className="p-1 hover:bg-[#389EBF] rounded"
        >
          <Menu size={20} />
        </button>
      </div>

      {/* Logo en haut */}
      <div className="flex flex-col items-center flex-shrink-0 justify-start p-2">
        <img
          src={logoPaps}
          alt="Logo Paps"
          className={`object-contain rounded-full transition-all duration-300 ${
            isOpen ? "w-20 h-12 p-1" : "w-8 h-8 p-0.5"
          }`}
        />
      </div>

      {/* Menu */}
      <div className="flex-1 flex flex-col justify-start">
        <nav className="flex-1 p-2 space-y-2">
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
            className={`flex items-center gap-2 px-3 py-2 w-full rounded-md hover:bg-red-600 ${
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
