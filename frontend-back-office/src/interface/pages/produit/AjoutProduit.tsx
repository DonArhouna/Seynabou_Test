// src/pages/produit/AjoutProduit.tsx

import Button from "../../../interface/components/ui/Button"
import { getCategories } from "../../../services/categoriesService" 
import type { CategorieProduit } from "../../../services/categoriesService";

import React, { useState, useEffect } from "react";
import type { ChangeEvent, FormEvent } from "react";


export interface ProduitFormData {
  nom: string;
  description: string;
  prix: number;
  quantite: number;
  categorieId: string;
  enPromo: boolean;
  image?: File | null;
}

const AjoutProduit: React.FC = () => {
  const [formData, setFormData] = useState<ProduitFormData>({
    nom: "",
    description: "",
    prix: 0,
    quantite: 0,
    categorieId: "",
    enPromo: false,
    image: null,
  });

  const [categories, setCategories] = useState<CategorieProduit[]>([]);
  const [loadingCategories, setLoadingCategories] = useState(true);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Charger les catégories
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        setLoadingCategories(true);
        const data = await getCategories();
        setCategories(data);
      } catch (err) {
        console.error(err);
        setError("Erreur lors du chargement des catégories");
      } finally {
        setLoadingCategories(false);
      }
    };
    fetchCategories();
  }, []);

  // Gestion des changements
  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target;
    let val: string | number | boolean = value;

    if (type === "checkbox") val = (e.target as HTMLInputElement).checked;
    if (type === "number") val = Number(value);

    setFormData((prev) => ({ ...prev, [name]: val }));
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    setFormData((prev) => ({ ...prev, image: file }));

    if (file) {
      const url = URL.createObjectURL(file);
      setImagePreview(url);
    } else {
      setImagePreview(null);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    try {
      // Ici tu peux appeler ton service pour envoyer le produit
      // await createProduit(formData);

      console.log("Produit envoyé :", formData);
      alert("Produit ajouté avec succès !");
      // Réinitialiser le formulaire
      setFormData({
        nom: "",
        description: "",
        prix: 0,
        quantite: 0,
        categorieId: "",
        enPromo: false,
        image: null,
      });
      setImagePreview(null);
    } catch (err) {
      console.error(err);
      setError("Erreur lors de l'ajout du produit");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-gradient-to-br from-white to-blue-50 shadow-lg rounded-xl p-6 space-y-6 max-w-3xl mx-auto"
    >
      {/* Header */}
      <div className="bg-blue-100 px-4 py-3 rounded-lg flex justify-between items-center shadow-sm">
        <h2 className="text-xl font-bold text-blue-800">Ajouter un produit</h2>
      </div>

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg shadow-sm">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label className="block text-gray-700 font-semibold mb-1">Nom</label>
          <input
            type="text"
            name="nom"
            value={formData.nom}
            onChange={handleChange}
            placeholder="Nom du produit"
            required
            className="w-full border border-gray-200 rounded-lg px-3 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
          />
        </div>

        <div>
          <label className="block text-gray-700 font-semibold mb-1">
            Catégorie
          </label>
          <select
            name="categorieId"
            value={formData.categorieId}
            onChange={handleChange}
            required
            className="w-full border border-gray-200 rounded-lg px-3 py-2 bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
            disabled={loadingCategories}
          >
            <option value="">
              {loadingCategories ? "Chargement..." : "-- Choisir une catégorie --"}
            </option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.nom}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label className="block text-gray-700 font-semibold mb-1">Description</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Description du produit"
            required
            className="w-full border border-gray-200 rounded-lg px-3 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
          />
        </div>

        <div>
          <label className="block text-gray-700 font-semibold mb-1">Prix</label>
          <input
            type="number"
            name="prix"
            value={formData.prix}
            onChange={handleChange}
            min={0}
            required
            className="w-full border border-gray-200 rounded-lg px-3 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
          />
        </div>

        <div>
          <label className="block text-gray-700 font-semibold mb-1">Quantité</label>
          <input
            type="number"
            name="quantite"
            value={formData.quantite}
            onChange={handleChange}
            min={0}
            required
            className="w-full border border-gray-200 rounded-lg px-3 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
          />
        </div>

        <div className="flex items-center gap-2 mt-4 sm:col-span-2">
          <input
            type="checkbox"
            name="enPromo"
            checked={formData.enPromo}
            onChange={handleChange}
            className="w-4 h-4"
          />
          <label className="text-gray-700 font-semibold">En promotion</label>
        </div>

        <div className="sm:col-span-2">
          <label className="block text-gray-700 font-semibold mb-1">Image</label>
          <input
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="w-full"
          />
          {imagePreview && (
            <img
              src={imagePreview}
              alt="Aperçu"
              className="mt-2 w-32 h-32 object-contain border border-gray-200 rounded"
            />
          )}
        </div>
      </div>

      {/* Boutons */}
      <div className="flex justify-end gap-4">
        <Button variant="secondary" onClick={() => console.log("Annuler")}>
          Annuler
        </Button>
        <Button variant="primary" type="submit" disabled={submitting}>
          {submitting ? "Enregistrement..." : "Enregistrer"}
        </Button>
      </div>
    </form>
  );
};

export default AjoutProduit;
