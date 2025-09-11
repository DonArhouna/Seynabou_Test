import React, { useState, type ChangeEvent, type FormEvent } from "react";
import Button from "../ui/Button";

interface BoutiqueFormData {
  nom: string;
  adresse: string;
  email: string;
  telephone: string;
  secteurActiviteId: string;
  abonnementId?: string | null;
  logo?: string;
}

interface BoutiqueFormProps {
  initialData?: Partial<BoutiqueFormData>;
  onSubmit: (data: BoutiqueFormData) => Promise<void>;
  onCancel: () => void;
}

const secteurOptions = [
  { label: "Mode", value: "mode" },
  { label: "Électronique", value: "electronique" },
  { label: "Alimentation", value: "alimentation" },
];

const abonnementOptions = [
  { label: "Premium", value: "premium" },
  { label: "Free", value: "free" },
  { label: "Pro", value: "pro" },
  { label: "Standard", value: "standard" },
];

// Cloudinary config - replace with your actual values or environment variables
const CLOUDINARY_UPLOAD_PRESET = "your_upload_preset";
const CLOUDINARY_CLOUD_NAME = "your_cloud_name";
const CLOUDINARY_API_URL = `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/upload`;

const BoutiqueForm: React.FC<BoutiqueFormProps> = ({ initialData = {}, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState<BoutiqueFormData>({
    nom: initialData.nom || "",
    adresse: initialData.adresse || "",
    email: initialData.email || "",
    telephone: initialData.telephone || "",
    secteurActiviteId: initialData.secteurActiviteId || "",
    abonnementId: initialData.abonnementId || null,
    logo: initialData.logo || "",
  });

  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);

  const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleLogoChange = async (e: ChangeEvent<HTMLInputElement>) => {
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
        setFormData((prev) => ({ ...prev, logo: json.secure_url }));
      } else {
        setUploadError("Erreur lors de l'upload du logo.");
      }
    } catch {
      setUploadError("Erreur lors de l'upload du logo.");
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
        <label htmlFor="adresse" className="block font-semibold mb-1">Adresse</label>
        <input
          type="text"
          id="adresse"
          name="adresse"
          value={formData.adresse}
          onChange={handleInputChange}
          required
          className="w-full border border-gray-300 rounded px-3 py-2"
        />
      </div>

      <div>
        <label htmlFor="email" className="block font-semibold mb-1">Email</label>
        <input
          type="email"
          id="email"
          name="email"
          value={formData.email}
          onChange={handleInputChange}
          required
          className="w-full border border-gray-300 rounded px-3 py-2"
        />
      </div>

      <div>
        <label htmlFor="telephone" className="block font-semibold mb-1">Téléphone</label>
        <input
          type="tel"
          id="telephone"
          name="telephone"
          value={formData.telephone}
          onChange={handleInputChange}
          required
          className="w-full border border-gray-300 rounded px-3 py-2"
        />
      </div>

      <div>
        <label htmlFor="secteurActiviteId" className="block font-semibold mb-1">Secteur d'activité</label>
        <select
          id="secteurActiviteId"
          name="secteurActiviteId"
          value={formData.secteurActiviteId}
          onChange={handleInputChange}
          required
          className="w-full border border-gray-300 rounded px-3 py-2"
        >
          <option value="">Sélectionnez un secteur</option>
          {secteurOptions.map((option) => (
            <option key={option.value} value={option.value}>{option.label}</option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="abonnementId" className="block font-semibold mb-1">Abonnement</label>
        <select
          id="abonnementId"
          name="abonnementId"
          value={formData.abonnementId || ""}
          onChange={handleInputChange}
          className="w-full border border-gray-300 rounded px-3 py-2"
        >
          <option value="">Aucun</option>
          {abonnementOptions.map((option) => (
            <option key={option.value} value={option.value}>{option.label}</option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="logo" className="block font-semibold mb-1">Logo</label>
        <input
          type="file"
          id="logo"
          name="logo"
          accept="image/*"
          onChange={handleLogoChange}
          className="w-full"
        />
        {uploading && <p>Uploading...</p>}
        {uploadError && <p className="text-red-600">{uploadError}</p>}
        {formData.logo && (
          <img src={formData.logo} alt="Logo" className="mt-2 w-20 h-20 object-contain" />
        )}
      </div>

      <div className="flex justify-end gap-4">
        <Button variant="secondary" onClick={onCancel}>Annuler</Button>
        <Button variant="primary" disabled={uploading}>Enregistrer</Button>
      </div>
    </form>
  );
};

export default BoutiqueForm;
