import React, { useState } from "react";
import Button from "../../components/ui/Button";
import FormWrapper from "../../components/ui/FormWrapper";

interface AdresseFormData {
  ligne1: string;
  ligne2?: string;
  ville: string;
  codePostal: string;
  pays: string;
  type: string;
}

interface ClientFormData {
  nom: string;
  email: string;
  telephone: string;
  notes?: string;
  adresse?: AdresseFormData;
}

interface ClientFormProps {
  onSubmit: (data: ClientFormData) => void;
  onCancel: () => void;
  initialData?: Partial<ClientFormData>;
  errorMessage?: string;
  isEditMode?: boolean;
}

const ClientForm: React.FC<ClientFormProps> = ({
  onSubmit,
  onCancel,
  initialData,
  errorMessage,
  isEditMode = false,
}) => {
  const [formData, setFormData] = useState<ClientFormData>({
    nom: initialData?.nom || "",
    email: initialData?.email || "",
    telephone: initialData?.telephone || "",
    notes: initialData?.notes || "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const title = isEditMode ? "Modifier le Client" : "Ajouter un Client";

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-gradient-to-br from-white to-blue-50 shadow-lg rounded-xl p-6 space-y-6 max-w-3xl mx-auto"
    >
      {/* Header */}
      <div className="bg-blue-100 px-4 py-3 rounded-lg flex justify-between items-center shadow-sm">
        <h2 className="text-xl font-bold text-blue-800">{title}</h2>
      </div>

      {errorMessage && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg shadow-sm">
          {errorMessage}
        </div>
      )}

      {/* Infos principales */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-gray-700 font-semibold mb-1">Nom</label>
          <input
            type="text"
            name="nom"
            value={formData.nom}
            onChange={handleChange}
            className="w-full border border-gray-200 rounded-lg px-3 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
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
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
            required
          />
        </div>

        <div>
          <label className="block text-gray-700 font-semibold mb-1">Notes</label>
          <textarea
            name="notes"
            value={formData.notes}
            onChange={handleChange}
            rows={3}
            className="w-full border border-gray-200 rounded-lg px-3 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
            placeholder="Notes supplémentaires sur le client..."
          />
        </div>
      </div>

      {/* Adresse */}
      <div className="bg-white border border-gray-200 rounded-lg p-5 shadow-sm">
        <h3 className="text-lg font-semibold text-gray-700 mb-4">
          Adresse du Client
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-gray-700 font-semibold mb-1">
              Ligne 1
            </label>
            <input
              type="text"
              name="ligne1"
              value={formData.adresse?.ligne1 || ""}
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  adresse: { ...prev.adresse, ligne1: e.target.value },
                }))
              }
              className="w-full border border-gray-200 rounded-lg px-3 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
              placeholder="Adresse ligne 1"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-semibold mb-1">
              Ligne 2 (optionnel)
            </label>
            <input
              type="text"
              name="ligne2"
              value={formData.adresse?.ligne2 || ""}
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  adresse: { ...prev.adresse, ligne2: e.target.value },
                }))
              }
              className="w-full border border-gray-200 rounded-lg px-3 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
              placeholder="Adresse ligne 2"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-semibold mb-1">
              Ville
            </label>
            <input
              type="text"
              name="ville"
              value={formData.adresse?.ville || ""}
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  adresse: { ...prev.adresse, ville: e.target.value },
                }))
              }
              className="w-full border border-gray-200 rounded-lg px-3 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
              placeholder="Ville"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-semibold mb-1">
              Code Postal
            </label>
            <input
              type="text"
              name="codePostal"
              value={formData.adresse?.codePostal || ""}
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  adresse: { ...prev.adresse, codePostal: e.target.value },
                }))
              }
              className="w-full border border-gray-200 rounded-lg px-3 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
              placeholder="Code postal"
            />
          </div>
        </div>
      </div>

      {/* Boutons */}
      <div className="flex justify-end gap-4 mt-6">
        <Button
          variant="secondary"
          onClick={onCancel}
          className="px-5 py-2 rounded-lg border border-gray-300 bg-gray-100 text-gray-700 hover:bg-gray-200 transition"
        >
          Annuler
        </Button>
        <Button
          type="submit"
          className="px-6 py-2 rounded-lg bg-blue-600 text-white font-semibold shadow hover:bg-blue-700 transition"
        >
          Enregistrer
        </Button>
      </div>
    </form>
  );
};

export default ClientForm;
