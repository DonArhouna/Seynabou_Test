import React, { useState, type ChangeEvent, type FormEvent } from "react";
import Button from "../ui/Button";

export interface ProduitFormData {
  nom: string;
  description: string;
  prix: number;
  quantite: number;
  categorieId: string;
  image?: string;
  enPromo: boolean;
}

interface ProduitFormProps {
  initialData?: Partial<ProduitFormData>;
  onSubmit: (data: ProduitFormData) => Promise<void>;
  onCancel: () => void;
}

// Exemples de catégories, tu peux les remplacer par une récupération depuis ton service
const categorieOptions = [
  { label: "Mode", value: "mode" },
  { label: "Électronique", value: "electronique" },
  { label: "Alimentation", value: "alimentation" },
];

// Cloudinary config
const CLOUDINARY_UPLOAD_PRESET = "your_upload_preset";
const CLOUDINARY_CLOUD_NAME = "your_cloud_name";
const CLOUDINARY_API_URL = `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/upload`;

const ProduitForm: React.FC<ProduitFormProps> = ({ initialData = {}, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState<ProduitFormData>({
    nom: initialData.nom || "",
    description: initialData.description || "",
    prix: initialData.prix || 0,
    quantite: initialData.quantite || 0,
    categorieId: initialData.categorieId || "",
    image: initialData.image || "",
    enPromo: initialData.enPromo || false,
  });

  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);

  const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;

    const val = type === "checkbox"
      ? (e.target as HTMLInputElement).checked
      : type === "number"
      ? Number(value)
      : value;

    setFormData((prev) => ({ ...prev, [name]: val }));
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
      const res = await fetch(CLOUDINARY_API_URL, {
        method: "POST",
        body: data,
      });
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
      
      {/* Boutons en haut */}
      <div className="flex justify-end gap-4 mb-4">
        <Button variant="secondary" onClick={onCancel}>Annuler</Button>
        <Button variant="primary" disabled={uploading}>Enregistrer</Button>
      </div>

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
        <textarea
          id="description"
          name="description"
          value={formData.description}
          onChange={handleInputChange}
          required
          className="w-full border border-gray-300 rounded px-3 py-2"
        />
      </div>

      <div>
        <label htmlFor="prix" className="block font-semibold mb-1">Prix</label>
        <input
          type="number"
          id="prix"
          name="prix"
          value={formData.prix}
          onChange={handleInputChange}
          required
          min={0}
          className="w-full border border-gray-300 rounded px-3 py-2"
        />
      </div>

      <div>
        <label htmlFor="quantite" className="block font-semibold mb-1">Quantité</label>
        <input
          type="number"
          id="quantite"
          name="quantite"
          value={formData.quantite}
          onChange={handleInputChange}
          required
          min={0}
          className="w-full border border-gray-300 rounded px-3 py-2"
        />
      </div>

      <div>
        <label htmlFor="categorieId" className="block font-semibold mb-1">Catégorie</label>
        <select
          id="categorieId"
          name="categorieId"
          value={formData.categorieId}
          onChange={handleInputChange}
          required
          className="w-full border border-gray-300 rounded px-3 py-2"
        >
          <option value="">Sélectionnez une catégorie</option>
          {categorieOptions.map((option) => (
            <option key={option.value} value={option.value}>{option.label}</option>
          ))}
        </select>
      </div>

      <div className="flex items-center gap-2">
        <input
          type="checkbox"
          id="enPromo"
          name="enPromo"
          checked={formData.enPromo}
          onChange={handleInputChange}
          className="w-4 h-4"
        />
        <label htmlFor="enPromo">En promotion</label>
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
          <img src={formData.image} alt="Produit" className="mt-2 w-20 h-20 object-contain" />
        )}
      </div>

      {/* Boutons en bas */}
      <div className="flex justify-end gap-4 mt-6">
        <Button variant="secondary" onClick={onCancel}>Annuler</Button>
        <Button variant="primary" disabled={uploading}>Enregistrer</Button>
      </div>
    </form>
  );
};

export default ProduitForm;
