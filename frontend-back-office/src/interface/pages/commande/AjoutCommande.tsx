import React, { useState, useEffect } from "react";
import Dropdown from "../../components/ui/Dropdown";
import Button from "../../components/ui/Button";
import Input from "../../components/ui/Input";
import { fetchClients } from "../../../services/clientService";
import { getBoutiques } from "../../../services/boutiqueService";
import { createCommande, updateOrder } from "../../../services/commandeService";
import type { CreateCommandeInput, CreateOrderLineInput } from "../../models/commande-models";

interface Client {
  id: string;
  nom: string;
  telephone: string;
}

interface Boutique {
  id: string;
  nom: string;
}

interface Product {
  id: string;
  nom: string;
  prix: number;
}

interface AjoutCommandeProps {
  onClose?: () => void;
  onSuccess?: (message: string) => void;
  onError?: (message: string) => void;
  isEditMode?: boolean;
  orderId?: string;
  initialData?: {
    clientId: string;
    boutiqueId: string;
    lignes: CreateOrderLineInput[];
    commentaire?: string;
  };
}

const AjoutCommande: React.FC<AjoutCommandeProps> = ({ onClose, onSuccess, onError, isEditMode = false, orderId, initialData }) => {
  const [clients, setClients] = useState<Client[]>([]);
  const [boutiques, setBoutiques] = useState<Boutique[]>([]);
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  // Form state
  const [selectedClient, setSelectedClient] = useState<string | null>(null);
  const [selectedBoutique, setSelectedBoutique] = useState<string | null>(null);
  const [comment, setComment] = useState<string>("");
  const [orderLines, setOrderLines] = useState<CreateOrderLineInput[]>([]);

  // Validation errors
  const [errors, setErrors] = useState<{[key: string]: string}>({});

  // Mock products
  const mockProducts: Product[] = [
    { id: "1", nom: "Produit A", prix: 1000 },
    { id: "2", nom: "Produit B", prix: 2000 },
    { id: "3", nom: "Produit C", prix: 1500 },
  ];

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        const [clientsData, boutiquesData] = await Promise.all([
          fetchClients(),
          getBoutiques()
        ]);
        setClients(clientsData);
        setBoutiques(boutiquesData);
      } catch (error) {
        console.error("Erreur lors du chargement des données:", error);
        onError?.("Erreur lors du chargement des données");
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [onError]);

  useEffect(() => {
    if (isEditMode && initialData) {
      setSelectedClient(initialData.clientId);
      setSelectedBoutique(initialData.boutiqueId);
      setOrderLines(initialData.lignes);
      setComment(initialData.commentaire || "");
    }
  }, [isEditMode, initialData]);

  const validateForm = (): boolean => {
    const newErrors: {[key: string]: string} = {};

    if (!selectedClient) {
      newErrors.client = "Veuillez sélectionner un client";
    }

    if (!selectedBoutique) {
      newErrors.boutique = "Veuillez sélectionner une boutique";
    }

    if (orderLines.length === 0) {
      newErrors.lines = "Veuillez ajouter au moins un produit";
    }

    orderLines.forEach((line, index) => {
      if (!line.produitId) {
        newErrors[`line_${index}_product`] = "Veuillez sélectionner un produit";
      }
      if (!line.quantite || line.quantite <= 0) {
        newErrors[`line_${index}_quantity`] = "La quantité doit être supérieure à 0";
      }
      if (!line.prixUnitaire || line.prixUnitaire <= 0) {
        newErrors[`line_${index}_price`] = "Le prix doit être supérieur à 0";
      }
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const addOrderLine = () => {
    setOrderLines([...orderLines, { produitId: "", quantite: 1, prixUnitaire: 0 }]);
  };

  const updateOrderLine = (index: number, field: keyof CreateOrderLineInput, value: string | number) => {
    const updatedLines = [...orderLines];
    updatedLines[index] = { ...updatedLines[index], [field]: value };
    setOrderLines(updatedLines);
  };

  const removeOrderLine = (index: number) => {
    setOrderLines(orderLines.filter((_, i) => i !== index));
  };

  const handleSubmit = async () => {
    if (!validateForm()) return;

    try {
      setSubmitting(true);

      const commandeData: CreateCommandeInput = {
        clientId: selectedClient!,
        boutiqueId: selectedBoutique!,
        lignes: orderLines,
        commentaire: comment || undefined,
      };

      if (isEditMode && orderId) {
        await updateOrder(orderId, commandeData);
        onSuccess?.("Commande mise à jour avec succès !");
      } else {
        await createCommande(commandeData);
        onSuccess?.("Commande créée avec succès !");
      }

      onClose?.();
    } catch (error) {
      console.error("Erreur lors de la soumission de la commande:", error);
      onError?.(error instanceof Error ? error.message : "Erreur lors de la soumission de la commande");
    } finally {
      setSubmitting(false);
    }
  };

  const handleCancel = () => {
    onClose?.();
  };

  const clientOptions = clients.map(client => ({
    label: `${client.nom} - ${client.telephone}`,
    value: client.id
  }));

  const boutiqueOptions = boutiques.map(boutique => ({
    label: boutique.nom,
    value: boutique.id
  }));

  const productOptions = mockProducts.map(product => ({
    label: `${product.nom} - ${product.prix} FCFA`,
    value: product.id
  }));

  if (loading) {
    return (
      <div className="p-6 bg-white rounded-lg shadow-md max-w-4xl mx-auto text-center">
        Chargement...
      </div>
    );
  }

  const title = isEditMode ? "Modifier la commande" : "Nouvelle Commande";

  return (
    <form
      onSubmit={(e) => { e.preventDefault(); handleSubmit(); }}
      className="bg-gradient-to-br from-white to-blue-50 shadow-lg rounded-xl p-10 space-y-4 max-w-12xl mx-auto"
    >
      {/* Header */}
      <div className="bg-blue-100 px-4 py-3 rounded-lg shadow-sm">
        <h2 className="text-xl font-bold text-blue-800">{title}</h2>
      </div>

      {/* Sélection Client */}
      <div>
        <label className="block font-semibold mb-1">
          Client <span className="text-red-600">*</span>
        </label>
        <Dropdown
          options={clientOptions}
          value={selectedClient}
          onChange={(value) => setSelectedClient(value as string | null)}
          placeholder="Sélectionner un client"
        />
        {errors.client && <p className="text-red-600 text-sm mt-1">{errors.client}</p>}
      </div>

      {/* Sélection Boutique */}
      <div>
        <label className="block font-semibold mb-1">
          Boutique <span className="text-red-600">*</span>
        </label>
        <Dropdown
          options={boutiqueOptions}
          value={selectedBoutique}
          onChange={(value) => setSelectedBoutique(value as string | null)}
          placeholder="Sélectionner une boutique"
        />
        {errors.boutique && <p className="text-red-600 text-sm mt-1">{errors.boutique}</p>}
      </div>

      {/* Produits */}
      <div>
        <div className="flex justify-between items-center mb-3">
          <label className="block font-semibold">
            Produits <span className="text-red-600">*</span>
          </label>
          <Button variant="secondary" onClick={addOrderLine}>
            + Ajouter un produit
          </Button>
        </div>

        {orderLines.length === 0 && (
          <p className="text-gray-500 text-sm">Aucun produit ajouté</p>
        )}

        {orderLines.map((line, index) => (
          <div key={index} className="bg-white border border-gray-200 rounded-lg p-4 mb-4 shadow-sm">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-end">
              <div>
                <label className="block font-medium text-sm mb-1">Produit</label>
                <Dropdown
                  options={productOptions}
                  value={line.produitId}
                  onChange={(value) => {
                    updateOrderLine(index, 'produitId', value as string);
                    const product = mockProducts.find(p => p.id === value);
                    if (product) {
                      updateOrderLine(index, 'prixUnitaire', product.prix);
                    }
                  }}
                  placeholder="Sélectionner un produit"
                />
                {errors[`line_${index}_product`] && (
                  <p className="text-red-600 text-xs mt-1">{errors[`line_${index}_product`]}</p>
                )}
              </div>

              <div>
                <label className="block font-medium text-sm mb-1">Quantité</label>
                <Input
                  type="number"
                  value={line.quantite.toString()}
                  onChange={(e) => updateOrderLine(index, 'quantite', parseInt(e.target.value) || 1)}
                />
                {errors[`line_${index}_quantity`] && (
                  <p className="text-red-600 text-xs mt-1">{errors[`line_${index}_quantity`]}</p>
                )}
              </div>

              <div>
                <label className="block font-medium text-sm mb-1">Prix unitaire</label>
                <Input
                  type="number"
                  value={line.prixUnitaire.toString()}
                  onChange={(e) => updateOrderLine(index, 'prixUnitaire', parseFloat(e.target.value) || 0)}
                />
                {errors[`line_${index}_price`] && (
                  <p className="text-red-600 text-xs mt-1">{errors[`line_${index}_price`]}</p>
                )}
              </div>
                
              {!isEditMode && (
                <div>
                  <Button
                    variant="danger"
                    onClick={() => removeOrderLine(index)}
                    className="w-full"
                  >
                    Supprimer
                  </Button>
                </div>
              )}
            </div>

            <div className="mt-2 text-sm text-gray-700 font-medium">
              Total ligne : {(line.quantite * line.prixUnitaire).toLocaleString('fr-FR')} FCFA
            </div>
          </div>
        ))}

        {errors.lines && <p className="text-red-600 text-sm mt-1">{errors.lines}</p>}
      </div>

      {/* Commentaire */}
      <div>
        <label className="block font-semibold mb-1">Commentaire</label>
        <Input
          placeholder="Ajouter un commentaire (optionnel)"
          value={comment}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setComment(e.target.value)}
        />
      </div>

      {/* Total global */}
      <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
        <div className="text-lg font-bold text-blue-700">
          Total Commande : {orderLines.reduce((total, line) => total + (line.quantite * line.prixUnitaire), 0).toLocaleString('fr-FR')} FCFA
        </div>
      </div>

      {/* Actions */}
      <div className="flex justify-end gap-4">
        <Button variant="secondary" onClick={handleCancel}>
          Annuler
        </Button>
        <Button variant="primary" type="submit">
          {submitting ? (isEditMode ? "Mise à jour..." : "Création...") : (isEditMode ? "Mettre à jour" : "Créer la commande")}
        </Button>
      </div>
    </form>
  );
};

export default AjoutCommande;
