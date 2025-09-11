import React, { useState, useEffect } from "react";
import {
  getSecteursActivite,
  getTypesAbonnement,
} from "../../../services/boutiqueService";
import type {
  SecteurActivite,
  TypeAbonnement,
} from "../../../services/boutiqueService";

interface BoutiqueFormData {
  nom: string;
  adresse: string;
  email: string;
  telephone: string;
  secteurActiviteId: string;
  abonnementId?: string | null;
  logo?: File | null;
}

interface BoutiqueFormProps {
  onSubmit: (data: BoutiqueFormData) => void;
  onCancel: () => void;
  initialData?: Partial<BoutiqueFormData>;
  existingLogoUrl?: string;
  isEditMode?: boolean;
  errorMessage?: string;
}

const BoutiqueForm: React.FC<BoutiqueFormProps> = ({
  onSubmit,
  onCancel,
  initialData,
  existingLogoUrl,
  isEditMode = false,
  errorMessage,
}) => {
  const [formData, setFormData] = useState<BoutiqueFormData>({
    nom: initialData?.nom || "",
    adresse: initialData?.adresse || "",
    email: initialData?.email || "",
    telephone: initialData?.telephone || "",
    secteurActiviteId: initialData?.secteurActiviteId || "",
    abonnementId: initialData?.abonnementId || null,
    logo: null,
  });

  const [logoPreview, setLogoPreview] = useState<string | null>(
    existingLogoUrl || null
  );

  const [secteurs, setSecteurs] = useState<SecteurActivite[]>([]);
  const [abonnements, setAbonnements] = useState<TypeAbonnement[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Charger secteurs et abonnements
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [secteursData, abonnementsData] = await Promise.all([
          getSecteursActivite(),
          getTypesAbonnement(),
        ]);
        setSecteurs(secteursData);
        setAbonnements(abonnementsData);
      } catch (err) {
        setError("Erreur lors du chargement des données");
        console.error("Erreur:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Mettre à jour formData si initialData change
  useEffect(() => {
    if (initialData) {
      setFormData({
        nom: initialData.nom || "",
        adresse: initialData.adresse || "",
        email: initialData.email || "",
        telephone: initialData.telephone || "",
        secteurActiviteId: initialData.secteurActiviteId || "",
        abonnementId: initialData.abonnementId || null,
        logo: null,
      });
    }
  }, [initialData]);

  // Mettre à jour l’aperçu du logo
  useEffect(() => {
    if (formData.logo) {
      const objectUrl = URL.createObjectURL(formData.logo);
      setLogoPreview(objectUrl);
      return () => URL.revokeObjectURL(objectUrl);
    } else if (!isEditMode) {
      setLogoPreview(null);
    }
  }, [formData.logo, isEditMode]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setFormData((prev) => ({ ...prev, logo: e.target.files![0] }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const title = isEditMode ? "Modifier la Boutique" : "Créer une Boutique";

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-gradient-to-br from-white to-blue-50 shadow-lg rounded-xl p-6 space-y-6 max-w-3xl mx-auto"
    >
      {/* Header */}
      <div className="bg-blue-100 px-4 py-3 rounded-lg flex justify-between items-center shadow-sm">
        <h2 className="text-xl font-bold text-blue-800">{title}</h2>
      </div>

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg shadow-sm">
          {error}
        </div>
      )}
      {errorMessage && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg shadow-sm">
          {errorMessage}
        </div>
      )}

      {/* Champs principaux */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label className="block text-gray-700 font-semibold mb-1">
            Nom de la boutique
          </label>
          <input
            type="text"
            name="nom"
            value={formData.nom}
            onChange={handleChange}
            className="w-full border border-gray-200 rounded-lg px-3 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
            placeholder="Entrez le nom de la boutique"
            required
          />
        </div>

        <div>
          <label className="block text-gray-700 font-semibold mb-1">
            Adresse
          </label>
          <input
            type="text"
            name="adresse"
            value={formData.adresse}
            onChange={handleChange}
            className="w-full border border-gray-200 rounded-lg px-3 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
            placeholder="Ex: Dakar, Sénégal"
            required
          />
        </div>

        <div>
          <label className="block text-gray-700 font-semibold mb-1">Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className="w-full border border-gray-200 rounded-lg px-3 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
            placeholder="contact@boutique.com"
            required
          />
        </div>

        <div>
          <label className="block text-gray-700 font-semibold mb-1">
            Téléphone
          </label>
          <input
            type="tel"
            name="telephone"
            value={formData.telephone}
            onChange={handleChange}
            className="w-full border border-gray-200 rounded-lg px-3 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
            placeholder="+221 77 123 45 67"
            required
          />
        </div>

        <div>
          <label className="block text-gray-700 font-semibold mb-1">
            Secteur d’activité
          </label>
          <select
            name="secteurActiviteId"
            value={formData.secteurActiviteId}
            onChange={handleChange}
            className="w-full border border-gray-200 rounded-lg px-3 py-2 bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
            required
            disabled={loading}
          >
            <option value="">
              {loading ? "Chargement..." : "-- Choisir un secteur --"}
            </option>
            {secteurs.map((secteur) => (
              <option key={secteur.id} value={secteur.id}>
                {secteur.nom}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-gray-700 font-semibold mb-1">
            Abonnement
          </label>
          <select
            name="abonnementId"
            value={formData.abonnementId || ""}
            onChange={handleChange}
            className="w-full border border-gray-200 rounded-lg px-3 py-2 bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
            disabled={loading}
          >
            <option value="">
              {loading ? "Chargement..." : "-- Choisir un abonnement --"}
            </option>
            {abonnements.map((abonnement) => (
              <option key={abonnement.id} value={abonnement.id}>
                {abonnement.nom}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Section logo */}
      <div className="bg-white border border-gray-200 rounded-lg p-5 shadow-sm">
        <label className="block text-gray-700 font-semibold mb-2">
          Logo de la boutique
        </label>

        {logoPreview && (
          <div className="mb-4 flex items-center gap-4 p-4 bg-gray-50 rounded-lg border border-gray-200">
            <img
              src={logoPreview}
              alt="Logo actuel"
              className="w-16 h-16 object-contain border border-gray-200 rounded"
            />
            <div className="flex-1">
              <p className="text-sm text-gray-600">
                {isEditMode ? "Logo actuel" : "Logo sélectionné"}
              </p>
              {formData.logo && (
                <p className="text-sm text-green-600 font-medium">
                  Nouveau fichier: {formData.logo.name}
                </p>
              )}
            </div>
          </div>
        )}

        <div
          className="border-2 border-dashed border-gray-300 rounded-lg p-6 flex flex-col items-center justify-center text-gray-500 hover:border-blue-400 cursor-pointer transition"
          onClick={() =>
            (document.getElementById("logo-input") as HTMLInputElement)?.click()
          }
        >
          <svg
            className="w-10 h-10 mb-2 text-gray-400"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
          </svg>
          <p className="text-sm">
            {logoPreview
              ? "Cliquez pour changer ou glissez-déposez"
              : "Cliquez pour télécharger ou glissez-déposez"}
          </p>
          <p className="text-xs text-gray-400">PNG, JPG, WEBP jusqu'à 10MB</p>
          <input
            id="logo-input"
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
          />
        </div>
      </div>

      {/* Boutons */}
      <div className="flex justify-end gap-4">
        <button
          type="button"
          onClick={onCancel}
          className="px-5 py-2 border border-gray-300 rounded-lg bg-gray-100 text-gray-700 hover:bg-gray-200 transition"
        >
          Annuler
        </button>
        <button
          type="submit"
          className="px-6 py-2 rounded-lg bg-blue-600 text-white font-semibold shadow hover:bg-blue-700 transition"
        >
          Enregistrer
        </button>
      </div>
    </form>
  );
};

export default BoutiqueForm;
