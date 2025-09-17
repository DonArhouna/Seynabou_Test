// src/interface/pages/categorie/AjoutCategorie.tsx
import React, { useState, type ChangeEvent, type FormEvent } from "react";
import Button from "../../../interface/components/ui/Button";
import type { CategorieProduit } from "../../models/categorie-models";
import { createCategorie } from "../../../services/categoriesService";

interface AjoutCategorieProps {
  onCancel: () => void;
  onSuccess?: () => void;
  initialData?: Partial<CategorieProduit>;
}

const AjoutCategorie: React.FC<AjoutCategorieProps> = ({
  onCancel,
  onSuccess,
  initialData = {},
}) => {
  const [formData, setFormData] = useState<CategorieProduit>({
    id: initialData.id || "",
    nom: initialData.nom || "",
    description: initialData.description || "",
    produits: initialData.produits || [],
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      await createCategorie(formData);
      if (onSuccess) onSuccess();
    } catch (err: any) {
      setError(err.message || "Erreur lors de la création de la catégorie");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white shadow-lg rounded-xl p-6 space-y-6 max-w-2xl mx-auto"
    >
      <h2 className="text-xl font-bold text-gray-800">
        {initialData.id ? "Modifier la Catégorie" : "Créer une Catégorie"}
      </h2>

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
          {error}
        </div>
      )}

      <div>
        <label className="block text-gray-700 font-semibold mb-1">Nom</label>
        <input
          type="text"
          name="nom"
          value={formData.nom}
          onChange={handleChange}
          required
          className="w-full border border-gray-300 rounded px-3 py-2"
          placeholder="Nom de la catégorie"
        />
      </div>

      <div>
        <label className="block text-gray-700 font-semibold mb-1">Description</label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          className="w-full border border-gray-300 rounded px-3 py-2"
          placeholder="Description de la catégorie"
        />
      </div>

      <div className="flex justify-end gap-4 mt-4">
        <Button variant="secondary" type="button" onClick={onCancel}>
          Annuler
        </Button>
        <Button variant="primary" type="submit" className={loading ? "opacity-50 cursor-not-allowed" : ""}>
          {loading ? "Enregistrement..." : "Enregistrer"}
        </Button>
      </div>
    </form>
  );
};

export default AjoutCategorie;
