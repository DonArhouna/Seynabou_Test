import { Facebook, Instagram, X } from "lucide-react";
import footerBg from "../../assets/Footer.png";
import logoPapsBg from "../../assets/logo-paps.png";
import googlePlay from "../../assets/googlePlay.png";
import appStore from "../../assets/appStore.png";

const Footer = () => {
  return (
    <footer
      className="text-white bg-cover bg-center"
      style={{ backgroundImage: `url(${footerBg})` }}
    >
      {/* Contenu principal */}
      <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          
          {/* Logo + description + stores */}
          <div className="flex flex-col">
            <div className="flex items-center mb-4">
              <img src={logoPapsBg} alt="Paps logo" className="h-10 mr-2" />
              <span className="text-2xl font-bold leading-none">Paps</span>
            </div>
            <p className="text-gray-300 text-sm mb-6 leading-relaxed">
              Lorem ipsum dolor sit amet consectetur. Nibh erat adipiscing ipsum a. 
              Lacus sem rhoncus sit sit velit praesent dolor venenatis. 
              Fermentum ullamcorper.
            </p>
            <div className="flex items-center gap-3">
              <img src={googlePlay} alt="Google Play" className="h-15 w-auto object-contain" />
              <img src={appStore} alt="App Store" className="h-10 w-auto object-contain" />
            </div>
          </div>

          {/* Navigation rapide */}
          <div className="flex flex-col w-max">
            <h3 className="text-lg font-semibold relative mb-3">
              Navigation rapide
              <span className="absolute -bottom-1 left-0 w-16 h-0.5 bg-teal-500"></span>
            </h3>
          <ul className="mt-2 space-y-2 text-gray-300 text-left ml-0 pl-0">
  <li><a href="#" className="hover:text-teal-400">Lorem</a></li>
  <li><a href="#" className="hover:text-teal-400">Donec</a></li>
  <li><a href="#" className="hover:text-teal-400">Lorem</a></li>
  <li><a href="#" className="hover:text-teal-400">Lorem</a></li>
  <li><a href="#" className="hover:text-teal-400">Lorem ipsum</a></li>
</ul>

          </div>

          {/* À propos */}
          <div className="flex flex-col w-max">
            <h3 className="text-lg font-semibold relative mb-3">
              A propos
              <span className="absolute -bottom-1 left-0 w-16 h-0.5 bg-teal-500"></span>
            </h3>
          <ul className="mt-2 space-y-2 text-gray-300 text-left ml-0 pl-0">
  <li><a href="#" className="hover:text-teal-400">Lorem </a></li>
  <li><a href="#" className="hover:text-teal-400">Donec </a></li>
  <li><a href="#" className="hover:text-teal-400">Lorem </a></li>
  <li><a href="#" className="hover:text-teal-400">Lorem </a></li>
  <li><a href="#" className="hover:text-teal-400">Lorem </a></li>
</ul>

          </div>

          {/* Contact + réseaux sociaux */}
        {/* Contact + réseaux sociaux */}
<div className="flex flex-col w-full">
  <h3 className="text-lg font-semibold relative mb-3 text-left">
    Contact
    <span className="absolute -bottom-1 left-0 w-10 h-0.5 bg-teal-500"></span>
  </h3>

  {/* Liste contact alignée à gauche */}
  <ul className="mt-2 space-y-2 text-gray-300 text-left ml-0 pl-0">
    <li>Lorem ipsum</li>
    <li>Nam</li>
    <li>Lorem</li>
  </ul>

  {/* Réseaux sociaux alignés */}
  <div className="mt-4 text-left">
    <p className="text-sm font-medium mb-2">Suivez-nous</p>
    <div className="flex space-x-3">
      <a className="bg-gray-800/50 hover:bg-gray-700/60 w-10 h-10 rounded-full flex items-center justify-center">
        <X className="w-4 h-4" />
      </a>
      <a className="bg-gray-800/50 hover:bg-gray-700/60 w-10 h-10 rounded-full flex items-center justify-center">
        <Facebook className="w-4 h-4" />
      </a>
      <a className="bg-gray-800/50 hover:bg-gray-700/60 w-10 h-10 rounded-full flex items-center justify-center">
        <Instagram className="w-4 h-4" />
      </a>
      <a className="bg-gray-800/50 hover:bg-gray-700/60 w-10 h-10 rounded-full flex items-center justify-center">
        <span className="text-white text-lg">♪</span> {/* TikTok */}
      </a>
    </div>
  </div>
</div>


        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8 text-center text-gray-400 text-sm">
          © 2025 Pap's Market - Tous droits réservés.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
