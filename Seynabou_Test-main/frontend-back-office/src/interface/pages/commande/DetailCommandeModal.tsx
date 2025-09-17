import React from "react";
import Button from "../../components/ui/Button";
import type { Commande } from "../../models/commande-models";

interface DetailCommandeModalProps {
  commande: Commande | null;
  onClose: () => void;
}

const DetailCommandeModal: React.FC<DetailCommandeModalProps> = ({ commande, onClose }) => {
  if (!commande) {
    return null;
  }

  return (
    <div className="space-y-4">
      <div>
        <label className="block text-gray-700 font-semibold mb-1">ID Commande</label>
        <p className="p-2 bg-gray-50 rounded">{commande.id}</p>
      </div>

      <div>
        <label className="block text-gray-700 font-semibold mb-1">Client</label>
        <p className="p-2 bg-gray-50 rounded">{commande.client?.nom || "N/A"}</p>
      </div>

      <div>
        <label className="block text-gray-700 font-semibold mb-1">Téléphone Client</label>
        <p className="p-2 bg-gray-50 rounded">{commande.client?.telephone || "N/A"}</p>
      </div>

      <div>
        <label className="block text-gray-700 font-semibold mb-1">Boutique</label>
        <p className="p-2 bg-gray-50 rounded">ID: {commande.boutique_id}</p>
      </div>

      <div>
        <label className="block text-gray-700 font-semibold mb-1">Statut</label>
        <p className="p-2 bg-gray-50 rounded">
          <span className={`px-2 py-1 rounded-full text-sm font-semibold ${
            commande.statut === "LIVREE" ? "text-green-600 bg-green-100" :
            commande.statut === "EN_COURS" ? "text-orange-600 bg-orange-100" :
            commande.statut === "ANNULEE" ? "text-red-600 bg-red-100" :
            "text-blue-600 bg-blue-100"
          }`}>
            {commande.statut}
          </span>
        </p>
      </div>

      <div>
        <label className="block text-gray-700 font-semibold mb-1">Date de création</label>
        <p className="p-2 bg-gray-50 rounded">{new Date(commande.date_creation).toLocaleString("fr-FR")}</p>
      </div>

      <div>
        <label className="block text-gray-700 font-semibold mb-1">Produits</label>
        <div className="space-y-2 max-h-32 overflow-y-auto">
          {commande.lignes && commande.lignes.length > 0 ? (
            commande.lignes.map((line) => (
              <div key={line.id} className="p-2 bg-gray-50 rounded text-sm">
                <div className="flex justify-between items-center">
                  <span className="font-medium">{line.produit?.nom || line.produit_id}</span>
                  <span>Qty: {line.quantite}</span>
                </div>
                <div className="text-right text-gray-600">
                  {(line.prix_unitaire || 0).toLocaleString()} FCFA × {line.quantite} = {((line.quantite || 0) * (line.prix_unitaire || 0)).toLocaleString()} FCFA
                </div>
              </div>
            ))
          ) : (
            <p className="p-2 bg-gray-50 rounded text-gray-500">Aucun produit dans cette commande</p>
          )}
        </div>
      </div>

      <div>
        <label className="block text-gray-700 font-semibold mb-1">Total</label>
        <p className="p-2 bg-gray-50 rounded font-bold text-lg">{(commande.total || 0).toLocaleString()} FCFA</p>
      </div>

      {commande.commentaire && (
        <div>
          <label className="block text-gray-700 font-semibold mb-1">Commentaire</label>
          <p className="p-2 bg-gray-50 rounded">{commande.commentaire}</p>
        </div>
      )}

      <div className="flex justify-end pt-4">
        <Button onClick={onClose}>Fermer</Button>
      </div>
    </div>
  );
};

export default DetailCommandeModal;
