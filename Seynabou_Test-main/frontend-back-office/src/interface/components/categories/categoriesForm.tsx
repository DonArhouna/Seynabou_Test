import React, { useState, type ChangeEvent, type FormEvent } from "react";
import Button from "../ui/Button";
import type { CategorieProduit } from "../../models/categorie-models";

interface CategorieFormProps {
  initialData?: Partial<CategorieProduit>;
  onSubmit: (data: CategorieProduit) => Promise<void>;
  onCancel: () => void;
}

const CategorieForm: React.FC<CategorieFormProps> = ({
  initialData = {},
  onSubmit,
  onCancel,
}) => {
  const [formData, setFormData] = useState<CategorieProduit>({
    id: initialData.id || "",
    nom: initialData.nom || "",
    description: initialData.description || "",
    produits: initialData.produits || [],
  });

  const [submitting, setSubmitting] = useState(false);

  const handleInputChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await onSubmit(formData);
    } catch (error) {
      console.error("Erreur lors de la soumission :", error);
    } finally {
      setSubmitting(false);
    }
  };

  const title = formData.id ? "Modifier la catégorie" : "Créer une catégorie";

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white shadow-lg rounded-xl p-6 space-y-6 max-w-2xl mx-auto"
    >
      {/* Header */}
      <div className="bg-blue-100 px-4 py-3 rounded-lg flex justify-between items-center shadow-sm">
        <h2 className="text-xl font-bold text-blue-800">{title}</h2>
      </div>

      {/* Champs */}
      <div className="space-y-4">
        <div>
          <label className="block text-gray-700 font-semibold mb-1">Nom</label>
          <input
            type="text"
            name="nom"
            value={formData.nom}
            onChange={handleInputChange}
            placeholder="Entrez le nom de la catégorie"
            required
            className="w-full border border-gray-200 rounded-lg px-3 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
          />
        </div>

        <div>
          <label className="block text-gray-700 font-semibold mb-1">
            Description
          </label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleInputChange}
            placeholder="Entrez une description (facultatif)"
            className="w-full border border-gray-200 rounded-lg px-3 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
          />
        </div>
      </div>

      {/* Boutons */}
      <div className="flex justify-end gap-4">
        <Button variant="secondary" onClick={onCancel} type="button">
          Annuler
        </Button>
        <Button variant="primary" type="submit" className="" disabled={submitting}>
          {formData.id ? "Mettre à jour" : "Créer"}
        </Button>
      </div>
    </form>
  );
};

export default CategorieForm;
