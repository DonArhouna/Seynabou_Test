// src/interface/pages/produit/ProduitDetails.tsx
import React from "react";
import type { Produit } from "../../models/produit-models";
import { Calendar, Tag, CheckCircle, XCircle } from "lucide-react";

interface ProduitDetailsProps {
  produit: Produit;
  onClose: () => void;
}

const ProduitDetails: React.FC<ProduitDetailsProps> = ({ produit, onClose }) => {
  const getPromoBadge = (enPromo?: boolean) => {
    if (enPromo) {
      return <span className="inline-flex items-center gap-1 px-2 py-1 text-sm font-semibold rounded bg-green-100 text-green-800"><CheckCircle className="w-4 h-4" /> En promotion</span>;
    }
    return <span className="inline-flex items-center gap-1 px-2 py-1 text-sm font-semibold rounded bg-gray-100 text-gray-600"><XCircle className="w-4 h-4" /> Non promo</span>;
  };

  return (
    <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-lg overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-4">
        <div className="flex items-center gap-4">
          {produit.image && (
            <img
              src={produit.image}
              alt={produit.nom}
              className="w-16 h-16 object-contain bg-white rounded-lg p-2"
            />
          )}
          <div>
            <h1 className="text-2xl font-bold text-white">{produit.nom}</h1>
            <p className="text-blue-100">ID: {produit.id}</p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Informations générales */}
          <div className="space-y-4">
            <h2 className="text-lg font-semibold text-gray-800 border-b pb-2">Informations générales</h2>

            <div className="space-y-3">
              <div>
                <p className="text-sm text-gray-500">Description</p>
                <p className="font-medium">{produit.description}</p>
              </div>

              <div>
                <p className="text-sm text-gray-500">Prix</p>
                <p className="font-medium">{produit.prix} FCFA</p>
              </div>

              <div>
                <p className="text-sm text-gray-500">Quantité</p>
                <p className="font-medium">{produit.quantite}</p>
              </div>

              <div>
                <p className="text-sm text-gray-500">Catégorie</p>
                <p className="font-medium">{produit.categorieId}</p>
              </div>

              <div>
                <p className="text-sm text-gray-500">Statut promotion</p>
                {getPromoBadge(produit.enPromo)}
              </div>
            </div>
          </div>

          {/* Dates */}
          <div className="space-y-4">
            <h2 className="text-lg font-semibold text-gray-800 border-b pb-2">Dates</h2>
            <div className="space-y-3">
              <div>
                <p className="text-sm text-gray-500">Date de création</p>
                <p className="font-medium">
                  {new Date(produit.dateCreation).toLocaleDateString("fr-FR", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                    hour: "2-digit",
                    minute: "2-digit"
                  })}
                </p>
              </div>

              {produit.dateModification && (
                <div>
                  <p className="text-sm text-gray-500">Dernière modification</p>
                  <p className="font-medium">
                    {new Date(produit.dateModification).toLocaleDateString("fr-FR", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                      hour: "2-digit",
                      minute: "2-digit"
                    })}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Image section */}
        {produit.image && (
          <div className="mt-6 pt-6 border-t">
            <h2 className="text-lg font-semibold text-gray-800 mb-4">Image du produit</h2>
            <div className="flex justify-center">
              <img
                src={produit.image}
                alt={`Image de ${produit.nom}`}
                className="max-w-xs max-h-48 object-contain bg-gray-50 rounded-lg p-4 border"
              />
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="mt-8 pt-6 border-t flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors"
          >
            Fermer
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProduitDetails;
