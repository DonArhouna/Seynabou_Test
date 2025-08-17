
import React from "react";
import banniere from "../../assets/Banniere.png";

const Carousel: React.FC = () => {
  return (
    <section
      className="relative text-white pt-24 pb-16 w-full"
      style={{
        minHeight: "500px",
        backgroundImage: `url(${banniere})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat"
      }}
    >
  <div className="w-full text-left flex flex-col items-start justify-center h-full px-8 md:px-24">
        {/* Titre */}
        <h1 className="text-2xl md:text-5xl font-bold mb-4">
          Gérez vos <span className="text-blue-300">commandes</span>, paiements<br />
          et <span className="text-blue-300">livraisons</span> en un seul endroit
        </h1>
        
        {/* Sous-titre */}
        <p className="text-lg md:text-xl mb-8">
          Une solution simple et rapide pour les commerçants et entrepreneurs au Sénégal
        </p>

        {/* Boutons */}
  <div className="flex space-x-4">
          <button className="bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600">
            Essayer gratuitement
          </button>
          <button className="bg-white text-blue-700 px-6 py-3 rounded-lg hover:bg-gray-200">
            Voir la vidéo de Démo
          </button>
        </div>
      </div>
    </section>
  );
};

export default Carousel;
