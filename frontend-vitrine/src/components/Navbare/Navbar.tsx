
import React from "react";
import logoPaps from "../../assets/logo-paps.png";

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
  return (
    <nav className="bg-white shadow-md fixed top-0 left-0 w-full z-50">
      <div className="container mx-auto flex justify-between items-center py-4 px-6">
        {/* Logo */}
        <div className="flex items-center space-x-2">
          <button onClick={reloadToAccueil} className="focus:outline-none">
            <img src={logoPaps} alt="Paps Logo" className="h-8" />
          </button>
        </div>

        {/* Menu */}
        <ul className="hidden md:flex space-x-6 font-medium text-gray-700">
          <li><button onClick={() => scrollToSection('accueil')} className="text-blue-900 font-bold bg-transparent">Accueil</button></li>
          <li><button onClick={() => scrollToSection('modules')} className="hover:text-blue-600 bg-transparent">Modules</button></li>
          <li><button onClick={() => scrollToSection('features')} className="hover:text-blue-600 bg-transparent">Fonctionnalités</button></li>
          <li><button onClick={() => scrollToSection('testimonials')} className="hover:text-blue-600 bg-transparent">Témoignages</button></li>
          <li><button onClick={() => scrollToSection('pricing')} className="hover:text-blue-600 bg-transparent">Abonnements</button></li>
          <li><button onClick={() => scrollToSection('contact')} className="hover:text-blue-600 bg-transparent">Contact</button></li>
        </ul>

        {/* Boutons */}
        <div className="flex items-center space-x-4">
          <button className="px-4 py-2 border rounded-lg">🌐 FR</button>
          <button className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600">
            Commencer maintenant
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
