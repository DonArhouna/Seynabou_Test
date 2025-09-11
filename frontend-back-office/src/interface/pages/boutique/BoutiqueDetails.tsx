import React from "react";
import type { Boutique } from "../../models/boutique-models";
import { Calendar, Mail, MapPin, Phone, Building, CreditCard, CheckCircle, Clock, XCircle } from "lucide-react";

interface BoutiqueDetailsProps {
  boutique: Boutique;
  onClose: () => void;
}

const BoutiqueDetails: React.FC<BoutiqueDetailsProps> = ({ boutique, onClose }) => {
  const getStatusIcon = (status?: string) => {
    switch (status) {
      case "ACTIF":
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case "EN_ATTENTE_PAIEMENT":
        return <Clock className="w-5 h-5 text-yellow-500" />;
      case "SUSPENDU":
        return <XCircle className="w-5 h-5 text-red-500" />;
      default:
        return <Clock className="w-5 h-5 text-gray-500" />;
    }
  };

  const getStatusColor = (status?: string) => {
    switch (status) {
      case "ACTIF":
        return "text-green-600 bg-green-100";
      case "EN_ATTENTE_PAIEMENT":
        return "text-yellow-600 bg-yellow-100";
      case "SUSPENDU":
        return "text-red-600 bg-red-100";
      default:
        return "text-gray-600 bg-gray-100";
    }
  };

  return (
    <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-lg overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            {boutique.logo && (
              <img
                src={boutique.logo}
                alt={boutique.nom}
                className="w-16 h-16 object-contain bg-white rounded-lg p-2"
              />
            )}
            <div>
              <h1 className="text-2xl font-bold text-white">{boutique.nom}</h1>
              <p className="text-blue-100">ID: {boutique.id}</p>
            </div>
          </div>
          <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold ${getStatusColor(boutique.statut)}`}>
            {getStatusIcon(boutique.statut)}
            {boutique.statut || "Statut inconnu"}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Informations générales */}
          <div className="space-y-4">
            <h2 className="text-lg font-semibold text-gray-800 border-b pb-2">
              Informations générales
            </h2>

            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-gray-500" />
                <div>
                  <p className="text-sm text-gray-500">Email</p>
                  <p className="font-medium">{boutique.email}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-gray-500" />
                <div>
                  <p className="text-sm text-gray-500">Téléphone</p>
                  <p className="font-medium">{boutique.telephone}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-gray-500" />
                <div>
                  <p className="text-sm text-gray-500">Adresse</p>
                  <p className="font-medium">{boutique.adresse}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Building className="w-5 h-5 text-gray-500" />
                <div>
                  <p className="text-sm text-gray-500">Secteur d'activité</p>
                  <p className="font-medium">{boutique.secteurActiviteId}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Abonnement et dates */}
          <div className="space-y-4">
            <h2 className="text-lg font-semibold text-gray-800 border-b pb-2">
              Abonnement & Dates
            </h2>

            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <CreditCard className="w-5 h-5 text-gray-500" />
                <div>
                  <p className="text-sm text-gray-500">Abonnement</p>
                  <p className="font-medium">
                    {boutique.abonnementId || "Aucun abonnement"}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Calendar className="w-5 h-5 text-gray-500" />
                <div>
                  <p className="text-sm text-gray-500">Date de création</p>
                  <p className="font-medium">
                    {new Date(boutique.dateCreation).toLocaleDateString("fr-FR", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                      hour: "2-digit",
                      minute: "2-digit"
                    })}
                  </p>
                </div>
              </div>

              {boutique.dateModification && (
                <div className="flex items-center gap-3">
                  <Calendar className="w-5 h-5 text-gray-500" />
                  <div>
                    <p className="text-sm text-gray-500">Dernière modification</p>
                    <p className="font-medium">
                      {new Date(boutique.dateModification).toLocaleDateString("fr-FR", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                        hour: "2-digit",
                        minute: "2-digit"
                      })}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Logo section */}
        {boutique.logo && (
          <div className="mt-6 pt-6 border-t">
            <h2 className="text-lg font-semibold text-gray-800 mb-4">Logo</h2>
            <div className="flex justify-center">
              <img
                src={boutique.logo}
                alt={`Logo de ${boutique.nom}`}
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

export default BoutiqueDetails;
