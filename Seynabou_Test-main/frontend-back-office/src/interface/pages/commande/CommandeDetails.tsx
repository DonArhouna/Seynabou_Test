import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getOrderById } from "../../../services/commandeService";
import type { Commande } from "../../models/commande-models";
import Loading from "../../components/ui/Loading";
import Button from "../../components/ui/Button";

const CommandeDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [commande, setCommande] = useState<Commande | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) {
      setError("ID de commande manquant");
      setLoading(false);
      return;
    }
    const fetchCommande = async () => {
      try {
        setLoading(true);
        const data = await getOrderById(id);
        setCommande(data);
      } catch {
        setError("Erreur lors du chargement de la commande");
      } finally {
        setLoading(false);
      }
    };
    fetchCommande();
  }, [id]);

  if (loading) {
    return <Loading message="Chargement de la commande..." size="medium" />;
  }

  if (error) {
    return <div className="text-red-600 text-center p-4">{error}</div>;
  }

  if (!commande) {
    return <div className="text-center p-4">Commande introuvable</div>;
  }

  return (
    <div className="p-6 bg-white rounded shadow max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Détails de la commande</h1>
      <div className="mb-4">
        <strong>ID:</strong> {commande.id}
      </div>
      <div className="mb-4">
        <strong>Client:</strong> {commande.client?.nom || "N/A"} - {commande.client?.telephone || "N/A"}
      </div>
      <div className="mb-4">
        <strong>Boutique:</strong> {commande.boutique_id}
      </div>
      <div className="mb-4">
        <strong>Statut:</strong> {commande.statut}
      </div>
      <div className="mb-4">
        <strong>Date de création:</strong> {new Date(commande.date_creation).toLocaleString()}
      </div>
      <div className="mb-4">
        <strong>Commentaire:</strong> {commande.commentaire || "Aucun"}
      </div>
      <div className="mb-4">
        <strong>Lignes de commande:</strong>
        <ul className="list-disc list-inside">
          {commande.lignes.map((line) => (
            <li key={line.id}>
              {line.produit?.nom || line.produit_id} - Quantité: {line.quantite} - Prix unitaire: {line.prix_unitaire.toLocaleString()} FCFA - Total: {(line.quantite * line.prix_unitaire).toLocaleString()} FCFA
            </li>
          ))}
        </ul>
      </div>
      <div className="mb-4">
        <strong>Total:</strong> {commande.total.toLocaleString()} FCFA
      </div>
      <Button onClick={() => navigate(-1)}>Retour</Button>
    </div>
  );
};

export default CommandeDetails;
