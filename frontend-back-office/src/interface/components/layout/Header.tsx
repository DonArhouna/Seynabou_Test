//import React from "react";
import { Bell, Search, Sun, Menu } from "lucide-react";

interface HeaderProps {
  toggleSidebar?: () => void; // optionnel si tu veux garder le header réutilisable
}

const Header: React.FC<HeaderProps> = ({ toggleSidebar }) => {
  return (
    <header className="flex justify-between items-center bg-white border-b px-6 py-3 shadow-sm">
      {/* Bouton menu mobile + recherche */}
      <div className="flex items-center gap-2">
        {toggleSidebar && (
          <button
            onClick={toggleSidebar}
            className="md:hidden p-1 hover:bg-gray-200 rounded"
          >
            <Menu size={20} />
          </button>
        )}
        <Search size={18} className="text-gray-500" />
        <input
          type="text"
          placeholder="Rechercher..."
          className="border-none outline-none text-sm"
        />
      </div>

      {/* Icônes & Profil */}
      <div className="flex items-center gap-4">
        <Sun size={20} className="text-gray-600 cursor-pointer" />
        <Bell size={20} className="text-gray-600 cursor-pointer" />
        <div className="flex items-center gap-2">
          <img
            src="https://i.pravatar.cc/40"
            alt="user"
            className="w-8 h-8 rounded-full"
          />
          <div>
            <p className="text-sm font-medium text-black">Birame Ndiaye</p>
            <p className="text-xs text-gray-500">Super admin</p>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
