import React from "react";
import banniere from "../../assets/Banniere.png";
import { Link } from "react-router-dom";

const Carousel: React.FC = () => {
  return (
    <section
      className="relative text-white pt-24 pb-16 w-full"
      style={{
        minHeight: "500px",
        backgroundImage: `url(${banniere})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className="w-full text-left flex flex-col items-start justify-center h-full px-8 md:px-24">
        {/* Titre */}
        <h1 className="text-2xl md:text-5xl font-bold mb-4">
          Gérez vos <span className="text-blue-300">commandes</span>, paiements
          <br />
          et <span className="text-blue-300">livraisons</span> en un seul
          endroit
        </h1>

        {/* Sous-titre */}
        <p className="text-lg md:text-xl mb-8">
          Une solution simple et rapide pour les commerçants et entrepreneurs au
          Sénégal
        </p>

        {/* Boutons */}
        <div className="flex space-x-4">
          <Link
            to="/formulaire"
            className="px-6 py-3 rounded-lg font-medium transition-colors 
                   bg-[#389EBF] text-white 
                   hover:bg-white hover:text-[#002183]"
          >
            Essayer gratuitement
          </Link>
          <button
            className="px-6 py-3 rounded-lg font-medium transition-colors 
             bg-white text-[#002183] border border-[#389EBF] 
             hover:bg-[#389EBF] hover:text-white"
          >
            Voir la vidéo de Démo
          </button>
        </div>
      </div>
    </section>
  );
};

export default Carousel;
