import React, { useState } from "react";
import logoPaps from "../../assets/logo-paps.png";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react"; 

const scrollToSection = (id: string) => {
  const section = document.getElementById(id);
  if (section) {
    section.scrollIntoView({ behavior: "smooth" });
  }
};

const reloadToAccueil = () => {
  window.location.reload();
};

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white shadow-md fixed top-0 left-0 w-full z-50">
      <div className="container mx-auto flex justify-between items-center py-4 px-6">
        <div className="flex items-center space-x-2">
          <button onClick={reloadToAccueil} className="focus:outline-none">
            <img src={logoPaps} alt="Paps Logo" className="h-8" />
          </button>
        </div>

        {/* Menu desktop */}
        <ul className="hidden md:flex space-x-6 font-medium text-gray-700">
          {[
            { id: "accueil", label: "Accueil" },
            { id: "modules", label: "Modules" },
            { id: "features", label: "Fonctionnalités" },
            { id: "testimonials", label: "Témoignages" },
            { id: "pricing", label: "Abonnements" },
            { id: "contact", label: "Contact" },
          ].map((item) => (
            <li key={item.id}>
              <button
                onClick={() => scrollToSection(item.id)}
                className={`hover:text-blue-600 bg-transparent ${
                  item.id === "accueil" ? "text-blue-900 font-bold" : ""
                }`}
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>

        {/* Boutons */}
        <div className="hidden md:flex items-center space-x-4">
          <button className="px-4 py-2 border rounded-lg">🌐 FR</button>
          <Link
            to="/formulaire"
            className="px-4 py-2 rounded-lg font-medium transition-colors 
             bg-[#389EBF] text-white 
             hover:bg-[#2F7FA0]"
          >
            Commencer maintenant
          </Link>
        </div>

        {/* Menu mobile button */}
        <button
          className="md:hidden focus:outline-none"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-white shadow-lg">
          <ul className="flex flex-col space-y-4 px-6 py-4 font-medium text-gray-700">
            {[
              { id: "accueil", label: "Accueil" },
              { id: "modules", label: "Modules" },
              { id: "features", label: "Fonctionnalités" },
              { id: "testimonials", label: "Témoignages" },
              { id: "pricing", label: "Abonnements" },
              { id: "contact", label: "Contact" },
            ].map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => {
                    scrollToSection(item.id);
                    setIsOpen(false);
                  }}
                  className="w-full text-left hover:text-[#389EBF]"
                >
                  {item.label}
                </button>
              </li>
            ))}
            <li>
              <button className="px-4 py-2 border rounded-lg w-full text-left">
                🌐 FR
              </button>
            </li>
            <li>
              <Link
                to="/formulaire"
                className="block px-4 py-2 rounded-lg font-medium text-center 
                bg-[#389EBF] text-white hover:bg-[#2F7FA0]"
                onClick={() => setIsOpen(false)}
              >
                Commencer maintenant
              </Link>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
