import { useEffect, useState } from "react";
import { getProduits, deleteProduit } from "../../../services/produitService";
import type { Produit } from "../../models/produit-models";
import Card from "../../components/ui/Card";
import Table from "../../components/ui/Table";
import Button from "../../components/ui/Button";
import Loading from "../../components/ui/Loading";
import Modal from "../../components/ui/Modal";
import ProduitForm from "../../components/produits/produitForm";
import ConfirmationToast from "../../components/ui/ConfirmationToast";
import { FaEye, FaEdit, FaTrash } from "react-icons/fa";
import type { ProduitFormData } from "../../components/produits/produitForm";

// Étendre le type toast pour inclure "info" et "warning"
type ToastType = "success" | "error" | "info" | "warning";

const Produits = () => {
  const [produits, setProduits] = useState<Produit[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const [selectedProduit, setSelectedProduit] = useState<Produit | null>(null);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  const [toast, setToast] = useState<{ type: ToastType; message: string } | null>(null);

  useEffect(() => {
    fetchProduits();
  }, []);

  const fetchProduits = async () => {
    try {
      setLoading(true);
      const produitsData = await getProduits();
      setProduits(produitsData);
    } catch {
      setError("Erreur lors du chargement des produits.");
    } finally {
      setLoading(false);
    }
  };

  const handleCreateClick = () => {
    setSelectedProduit(null);
    setIsEditModalOpen(true);
  };

  const handleViewClick = (produit: Produit) => {
    setSelectedProduit(produit);
    setIsViewModalOpen(true);
  };

  const handleEditClick = (produit: Produit) => {
    setSelectedProduit(produit);
    setIsEditModalOpen(true);
  };

  const handleDeleteClick = async (produit: Produit) => {
    if (window.confirm(`Confirmez-vous la suppression du produit "${produit.nom}" ?`)) {
      try {
        await deleteProduit(produit.id);
        setToast({ type: "success", message: "Produit supprimé avec succès !" });
        fetchProduits();
      } catch (err) {
        console.error(err);
        setToast({ type: "error", message: "Erreur lors de la suppression du produit." });
      }
    }
  };

  const handleSubmit = async (_data: ProduitFormData) => {
    // Ici tu peux transformer ProduitFormData en Produit pour l'envoyer à ton service
    // Exemple placeholder :
    if (selectedProduit) {
      // updateProduit(selectedProduit.id, _data)
    } else {
      // createProduit(_data)
    }

    setToast({ type: "info", message: "Fonction de création/modification non encore implémentée." });
    setIsEditModalOpen(false);
    fetchProduits();
  };

  return (
    <div className="p-6 bg-white min-h-screen">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Liste des produits</h2>
        <Button variant="primary" onClick={handleCreateClick}>
          Nouveau produit
        </Button>
      </div>

      {loading ? (
        <Loading message="Chargement des produits..." size="medium" />
      ) : error ? (
        <p className="text-red-600 text-center">{error}</p>
      ) : (
        <Card title="Produits">
          <Table
            headers={["Produit", "Prix", "Quantité", "Catégorie", "Actions"]}
            rows={produits.map((p) => [
              <div key={`produit-${p.id}`} className="flex items-center gap-3">
                <img
                  src={p.imageUrl || p.image}
                  alt={p.nom}
                  className="w-10 h-10 object-cover rounded"
                  onError={(e) => {
                    e.currentTarget.src = 'https://via.placeholder.com/40x40?text=No+Image';
                  }}
                />
                <span className="font-semibold">{p.nom}</span>
              </div>,
              `${Number(p.prix).toFixed(2)} Fr CFA`,
              p.quantite,
              p.categorieId,
              <div key={`actions-${p.id}`} className="flex gap-3 text-gray-600">
                <button title="Voir" className="hover:text-blue-600" onClick={() => handleViewClick(p)}>
                  <FaEye />
                </button>
                <button title="Modifier" className="hover:text-green-600" onClick={() => handleEditClick(p)}>
                  <FaEdit />
                </button>
                <button title="Supprimer" className="hover:text-red-600" onClick={() => handleDeleteClick(p)}>
                  <FaTrash />
                </button>
              </div>,
            ])}
          />
        </Card>
      )}

      <Modal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        title={selectedProduit ? "Modifier le produit" : "Ajouter un produit"}
      >
        <ProduitForm
          initialData={selectedProduit || undefined}
          onSubmit={handleSubmit}
          onCancel={() => setIsEditModalOpen(false)}
        />
      </Modal>

      <Modal isOpen={isViewModalOpen} onClose={() => setIsViewModalOpen(false)} title="Détail du produit">
        {selectedProduit ? (
          <div className="space-y-2">
            <p><strong>Nom:</strong> {selectedProduit.nom}</p>
            <p><strong>Description:</strong> {selectedProduit.description}</p>
            <p><strong>Prix:</strong> {Number(selectedProduit.prix).toFixed(2)} Fr CFA</p>
            <p><strong>Quantité:</strong> {selectedProduit.quantite}</p>
            <p><strong>Catégorie:</strong> {selectedProduit.categorieId}</p>
            {selectedProduit.enPromo && <p className="text-green-600 font-semibold">En promotion</p>}
          </div>
        ) : (
          <p>Aucun produit sélectionné.</p>
        )}
      </Modal>

      {toast && (
        <ConfirmationToast
          type={toast.type}
          message={toast.message}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
};

export default Produits;
