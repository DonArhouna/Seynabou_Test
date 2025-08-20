import React from "react";
import backgroundIcon from "../../assets/Section-APP.png";
import AppStore from "../../assets/icons/App-Store.svg";
import PlayStore from "../../assets/icons/Play-Store.svg";

const HeroSection: React.FC = () => {
  return (
    <section className="py-16 px-4">
      <div className="container mx-auto max-w-6xl">
        {/* Titre principal */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-[#262F5A] mb-4">
            Gérez votre activité partout, à tout moment
          </h1>
          <p
            className="text-center text-black font-normal"
            style={{
              fontFamily: "Poppins, sans-serif",
              fontSize: "14px",
              lineHeight: "22.4px",
              letterSpacing: "0px",
            }}
          >
            Découvrez BernLink depuis votre smartphone ou tablette, où que vous
            soyez.
          </p>
        </div>

        <div
          className="rounded-2xl  p-8 md:p-12 relative overflow-hidden flex flex-col items-center text-center"
          style={{
            backgroundImage: `url(${backgroundIcon})`,
            backgroundSize: "auto 100%",
            backgroundPosition: "right",
            backgroundRepeat: "no-repeat",
            borderRadius: "20px",
          }}
        >
    
          <div className="relative z-10 max-w-3xl ml-auto text-right">
            <h2 className="text-2xl md:text-2xl font-bold mb-6 text-white">
              Téléchargez l'application Pap's Market dès maintenant !
            </h2>
            <p className="text-white mb-8 text-[14px] leading-[22.4px] opacity-60 font-poppins text-left">
              Pap's Market est une plateforme innovante conçue pour faciliter
              les échanges et la gestion <br />
              des activités commerciales au Sénégal. Son objectif est de créer
              un lien unique entre <br />
              vendeurs, livreurs et clients, en centralisant tous les outils
              nécessaires : suivi des <br />
              transactions, communication instantanée, gestion
              multi-utilisateurs et accès sécurisé depuis <br />
              n'importe quel appareil.
            </p>

            <div className="flex flex-col md:flex-row justify-end gap-6">
              <img
                src={PlayStore}
                alt="Google Play"
                className="h-12 cursor-pointer"
              />
              <img
                src={AppStore}
                alt="App Store"
                className="h-12 cursor-pointer"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
