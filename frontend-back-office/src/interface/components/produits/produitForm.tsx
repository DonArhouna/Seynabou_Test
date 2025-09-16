import React, { useState, type ChangeEvent, type FormEvent } from "react";
import Button from "../ui/Button";

interface ProduitFormData {
  nom: string;
  description?: string;
  prix_unitaire: number;
  stock: number;
  seuil_alerte: number;
  actif: boolean;
  categorie_id: string;
  boutique_id: string;
  image?: string;
}

interface ProduitFormProps {
  initialData?: Partial<ProduitFormData>;
  onSubmit: (data: ProduitFormData) => Promise<void>;
  onCancel: () => void;
  categories: { label: string; value: string }[];
  boutiques: { label: string; value: string }[];
}

const CLOUDINARY_UPLOAD_PRESET = "your_upload_preset";
const CLOUDINARY_CLOUD_NAME = "your_cloud_name";
const CLOUDINARY_API_URL = `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/upload`;

const ProduitForm: React.FC<ProduitFormProps> = ({
  initialData = {},
  onSubmit,
  onCancel,
  categories,
  boutiques,
}) => {
  const [formData, setFormData] = useState<ProduitFormData>({
    nom: initialData.nom || "",
    description: initialData.description || "",
    prix_unitaire: initialData.prix_unitaire || 0,
    stock: initialData.stock || 0,
    seuil_alerte: initialData.seuil_alerte || 5,
    actif: initialData.actif ?? true,
    categorie_id: initialData.categorie_id || "",
    boutique_id: initialData.boutique_id || "",
    image: initialData.image || "",
  });

  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);

  const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleImageChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setUploadError(null);

    const data = new FormData();
    data.append("file", file);
    data.append("upload_preset", CLOUDINARY_UPLOAD_PRESET);

    try {
      const res = await fetch(CLOUDINARY_API_URL, { method: "POST", body: data });
      const json = await res.json();
      if (json.secure_url) {
        setFormData((prev) => ({ ...prev, image: json.secure_url }));
      } else {
        setUploadError("Erreur lors de l'upload de l'image.");
      }
    } catch {
      setUploadError("Erreur lors de l'upload de l'image.");
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    await onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 p-4 bg-white rounded shadow-md max-w-md">
      <div>
        <label htmlFor="nom" className="block font-semibold mb-1">Nom</label>
        <input
          type="text"
          id="nom"
          name="nom"
          value={formData.nom}
          onChange={handleInputChange}
          required
          className="w-full border border-gray-300 rounded px-3 py-2"
        />
      </div>

      <div>
        <label htmlFor="description" className="block font-semibold mb-1">Description</label>
        <input
          type="text"
          id="description"
          name="description"
          value={formData.description}
          onChange={handleInputChange}
          className="w-full border border-gray-300 rounded px-3 py-2"
        />
      </div>

      <div>
        <label htmlFor="prix_unitaire" className="block font-semibold mb-1">Prix unitaire</label>
        <input
          type="number"
          id="prix_unitaire"
          name="prix_unitaire"
          value={formData.prix_unitaire}
          onChange={handleInputChange}
          step="0.01"
          required
          className="w-full border border-gray-300 rounded px-3 py-2"
        />
      </div>

      <div>
        <label htmlFor="stock" className="block font-semibold mb-1">Stock</label>
        <input
          type="number"
          id="stock"
          name="stock"
          value={formData.stock}
          onChange={handleInputChange}
          required
          className="w-full border border-gray-300 rounded px-3 py-2"
        />
      </div>

      <div>
        <label htmlFor="seuil_alerte" className="block font-semibold mb-1">Seuil d'alerte</label>
        <input
          type="number"
          id="seuil_alerte"
          name="seuil_alerte"
          value={formData.seuil_alerte}
          onChange={handleInputChange}
          required
          className="w-full border border-gray-300 rounded px-3 py-2"
        />
      </div>

      <div>
        <label htmlFor="actif" className="inline-flex items-center gap-2">
          <input
            type="checkbox"
            id="actif"
            name="actif"
            checked={formData.actif}
            onChange={handleInputChange}
            className="form-checkbox"
          />
          Actif
        </label>
      </div>

      <div>
        <label htmlFor="categorie_id" className="block font-semibold mb-1">Catégorie</label>
        <select
          id="categorie_id"
          name="categorie_id"
          value={formData.categorie_id}
          onChange={handleInputChange}
          required
          className="w-full border border-gray-300 rounded px-3 py-2"
        >
          <option value="">Sélectionnez une catégorie</option>
          {categories.map((option) => (
            <option key={option.value} value={option.value}>{option.label}</option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="boutique_id" className="block font-semibold mb-1">Boutique</label>
        <select
          id="boutique_id"
          name="boutique_id"
          value={formData.boutique_id}
          onChange={handleInputChange}
          required
          className="w-full border border-gray-300 rounded px-3 py-2"
        >
          <option value="">Sélectionnez une boutique</option>
          {boutiques.map((option) => (
            <option key={option.value} value={option.value}>{option.label}</option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="image" className="block font-semibold mb-1">Image</label>
        <input
          type="file"
          id="image"
          name="image"
          accept="image/*"
          onChange={handleImageChange}
          className="w-full"
        />
        {uploading && <p>Uploading...</p>}
        {uploadError && <p className="text-red-600">{uploadError}</p>}
        {formData.image && (
          <img src={formData.image} alt="Produit" className="mt-2 w-32 h-32 object-contain" />
        )}
      </div>

      <div className="flex justify-end gap-4">
        <Button variant="secondary" onClick={onCancel}>Annuler</Button>
        <Button variant="primary" disabled={uploading}>Enregistrer</Button>
      </div>
    </form>
  );
};

export default ProduitForm;
