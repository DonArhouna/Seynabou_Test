import React, { useEffect, useState } from "react";
import { getBoutiques, getBoutiqueStats, createBoutique, getSecteursActivite, updateBoutique, deleteBoutique } from "../../../services/boutiqueService";
import type { Boutique, BoutiqueStats } from "../../models/boutique-models";
import type { SecteurActivite } from "../../../services/boutiqueService";
import Card from "../../components/ui/Card";
import Table from "../../components/ui/Table";
import Dropdown from "../../components/ui/Dropdown";
import Button from "../../components/ui/Button";
import Loading from "../../components/ui/Loading";
import StatCard from "../../components/ui/StatCard";
import Modal from "../../components/ui/Modal";
import BoutiqueForm from "./AjoutBoutique";
import ConfirmationToast from "../../components/ui/ConfirmationToast";
import { FaEye, FaEdit, FaTrash } from "react-icons/fa";

interface BoutiqueFormData {
  nom: string;
  adresse: string;
  email: string;
  telephone: string;
  secteurActiviteId: string;
  abonnementId?: string | null;
  logo?: File | null;
}

const statusOptions = [
  { label: "Tous les statuts", value: "all" },
  { label: "Actif", value: "ACTIF" },
  { label: "En attente", value: "EN_ATTENTE_PAIEMENT" },
  { label: "Suspendu", value: "SUSPENDU" },
];

const sectorOptions = [
  { label: "Tous les secteurs", value: "all" },
  { label: "Mode", value: "mode" },
  { label: "Électronique", value: "electronique" },
  { label: "Alimentation", value: "alimentation" },
];

const Boutiques = () => {
  const [boutiques, setBoutiques] = useState<Boutique[]>([]);
  const [secteurs, setSecteurs] = useState<SecteurActivite[]>([]);
  const [stats, setStats] = useState<BoutiqueStats | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [sectorFilter, setSectorFilter] = useState<string>("all");

  const [modalTitle, setModalTitle] = useState("");
  const [selectedBoutique, setSelectedBoutique] = useState<Boutique | null>(null);

  const [formError, setFormError] = useState<string | undefined>(undefined);
  const [toast, setToast] = useState<{ type: "success" | "error" | "info" | "warning"; message: string } | null>(null);

  useEffect(() => {
    fetchData();
    fetchSecteurs();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError(null);
      const [boutiquesData, statsData] = await Promise.all([
        getBoutiques(),
        getBoutiqueStats()
      ]);
      setBoutiques(boutiquesData);
      setStats(statsData);
    } catch {
      setError("Erreur lors du chargement des données.");
    } finally {
      setLoading(false);
    }
  };

  const fetchSecteurs = async () => {
    try {
      const secteursData = await getSecteursActivite();
      setSecteurs(secteursData);
    } catch (err) {
      console.error("Erreur lors du chargement des secteurs:", err);
    }
  };

  const secteurMap = React.useMemo(() => {
    const map: Record<string, string> = {};
    secteurs.forEach((secteur) => {
      map[secteur.id] = secteur.nom;
    });
    return map;
  }, [secteurs]);

  const filteredBoutiques = boutiques.filter((b) => {
    const matchesSector = sectorFilter === "all" || b.secteurActiviteId === sectorFilter;
    const matchesStatus = statusFilter === "all" || b.statut?.toUpperCase() === statusFilter.toUpperCase();
    return matchesSector && matchesStatus;
  });

  const handleCreateClick = () => {
    setSelectedBoutique(null);
    setModalTitle("Ajouter une nouvelle boutique");
    setIsEditModalOpen(true);
  };

  const [isViewModalOpen, setIsViewModalOpen] = React.useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = React.useState(false);

  const handleViewClick = (boutique: Boutique) => {
    setSelectedBoutique(boutique);
    setModalTitle("Détail de la boutique");
    setIsViewModalOpen(true);
  };

  const handleEditClick = (boutique: Boutique) => {
    setSelectedBoutique(boutique);
    setModalTitle("Modifier la boutique");
    setIsEditModalOpen(true);
  };

  const handleDeleteClick = (boutique: Boutique) => {
    if (window.confirm(`Confirmez-vous la suppression de la boutique "${boutique.nom}" ?`)) {
      deleteBoutique(boutique.id)
        .then(() => {
          setToast({ type: "success", message: "Boutique supprimée avec succès !" });
          fetchData();
        })
        .catch((err) => {
          console.error(err);
          setToast({ type: "error", message: "Erreur lors de la suppression de la boutique." });
        });
    }
  };

  const handleSubmit = async (data: BoutiqueFormData) => {
    setFormError(undefined);
    try {
      const { logo, ...boutiqueData } = data;
      if (selectedBoutique) {
        // For editing, we need to handle logo updates separately
        if (logo) {
          // If a new logo is provided, we need to update the boutique with the logo
          // This might require a different API call or handling in the backend
          await updateBoutique(selectedBoutique.id, boutiqueData, logo);
        } else {
          // No new logo, just update the other data
          await updateBoutique(selectedBoutique.id, boutiqueData);
        }
        setToast({ type: "success", message: "Boutique modifiée avec succès !" });
      } else {
        await createBoutique(boutiqueData, logo || undefined);
        setToast({ type: "success", message: "Boutique créée avec succès !" });
      }
      fetchData();
      setIsEditModalOpen(false);
    } catch (err: unknown) {
      const error = err as { response?: { data?: { message?: string } } };
      setFormError(error?.response?.data?.message || "Erreur lors de la sauvegarde de la boutique.");
      setToast({ type: "error", message: "Erreur lors de la sauvegarde de la boutique." });
    }
  };

  return (
    <div className="p-6 bg-white min-h-screen">
      <div className="flex flex-wrap gap-4 mb-6 items-center">
        <input
          type="text"
          placeholder="Rechercher une boutique ..."
          className="flex-grow max-w-md px-4 py-2 border border-gray-300 rounded shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <Dropdown
          options={statusOptions}
          value={statusFilter}
          onChange={(value) => setStatusFilter(value?.toString() || "all")}
          placeholder="Tous les statuts"
        />
        <Dropdown
          options={sectorOptions}
          value={sectorFilter}
          onChange={(value) => setSectorFilter(value?.toString() || "all")}
          placeholder="Tous les secteurs"
        />
        <Button
          variant="primary"
          className="ml-auto rounded-md shadow-md"
          onClick={handleCreateClick}
        >
          Nouvelle boutique
        </Button>
      </div>

      {loading ? (
        <Loading message="Chargement des boutiques..." size="medium" />
      ) : error ? (
        <p className="text-red-600 text-center">{error}</p>
      ) : (
        <>
          <div className="bg-[#E6F0FA] p-4 rounded-2xl mb-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-6 ">
            <StatCard
              title="Total boutiques"
              value={stats?.total_boutiques ?? "-"}
              color="blue"
              size="medium"
              icon={
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V7"></path>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16 3v4M8 3v4m-5 4h18"></path>
                </svg>
              }
            />
            <StatCard
              title="Actives"
              value={stats?.boutiques_actives ?? "-"}
              color="green"
              size="medium"
              icon={
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7"></path>
                </svg>
              }
            />
            <StatCard
              title="En validation"
              value={stats?.boutiques_en_attente ?? "-"}
              color="orange"
              size="medium"
              icon={
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4m0 4h.01"></path>
                </svg>
              }
            />
            <StatCard
              title="Suspendues"
              value={stats?.boutiques_suspendues ?? "-" }
              color="red"
              size="medium"
              icon={
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12"></path>
                </svg>
              }
            />
            <StatCard
              title="Revenus totaux"
              value={`${stats?.total_revenus.toFixed(2) ?? "-"} Fr CFA`}
              color="purple"
              size="medium"
              icon={
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 1.343-3 3s1.343 3 3 3 3-1.343 3-3-1.343-3-3-3z"></path>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 1v2m0 18v2m9-9h-2M5 12H3m15.364-6.364l-1.414 1.414M6.05 17.95l-1.414 1.414m12.728 0l1.414-1.414M6.05 6.05L4.636 4.636"></path>
                </svg>
              }
            />
          </div>

          <Card title="Liste des boutiques">
            <Table
              headers={["Boutique", "Propriétaire", "Secteur", "Localisation", "Inscription", "Abonnement", "Statut", "Actions"]}
              rows={filteredBoutiques.map((b) => [
                <div className="flex items-center gap-2" key="boutique">
                  {b.logo && (
                    <img src={b.logo} alt={b.nom} className="w-8 h-8 object-contain" />
                  )}
                  <div>
                    <div className="font-semibold">{b.nom}</div>
                  </div>
                </div>,
                b.email,
                // Replace secteurActiviteId with secteur name if available
                secteurMap[b.secteurActiviteId] || b.secteurActiviteId || "N/A",
                b.adresse,
                new Date(b.dateCreation).toLocaleDateString("fr-FR"),
                b.abonnementId || "N/A",
                <span
                  key="statut"
                  className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-semibold ${
                    b.statut === "ACTIF"
                      ? "text-green-600 bg-green-100"
                      : b.statut === "EN_ATTENTE_PAIEMENT"
                      ? "text-yellow-600 bg-yellow-100"
                      : b.statut === "SUSPENDU"
                      ? "text-red-600 bg-red-100"
                      : "text-gray-600 bg-gray-100"
                  }`}
                >
                  {b.statut || "Inconnu"}
                </span>,
                <div key="actions" className="flex gap-3 text-gray-600">
                  <button title="Voir" className="hover:text-blue-600" onClick={() => handleViewClick(b)}>
                    <FaEye />
                  </button>
                  <button title="Modifier" className="hover:text-green-600" onClick={() => handleEditClick(b)}>
                    <FaEdit />
                  </button>
                  <button title="Supprimer" className="hover:text-red-600" onClick={() => handleDeleteClick(b)}>
                    <FaTrash />
                  </button>
                </div>,
              ])}
            />
          </Card>

          <Modal isOpen={isEditModalOpen} onClose={() => setIsEditModalOpen(false)} title={modalTitle}>
            {selectedBoutique ? (
              <BoutiqueForm
                initialData={{
                  nom: selectedBoutique.nom,
                  adresse: selectedBoutique.adresse,
                  email: selectedBoutique.email,
                  telephone: selectedBoutique.telephone,
                  secteurActiviteId: selectedBoutique.secteurActiviteId,
                  abonnementId: selectedBoutique.abonnementId,
                }}
                existingLogoUrl={selectedBoutique.logo || undefined}
                isEditMode={true}
                onSubmit={handleSubmit}
                onCancel={() => setIsEditModalOpen(false)}
                errorMessage={formError}
              />
            ) : (
              <BoutiqueForm
                onSubmit={handleSubmit}
                onCancel={() => setIsEditModalOpen(false)}
                errorMessage={formError}
              />
            )}
          </Modal>

          {toast && (
            <ConfirmationToast
              type={toast.type}
              message={toast.message}
              onClose={() => setToast(null)}
            />
          )}

          {/* View Boutique Modal */}
          <Modal isOpen={isViewModalOpen} onClose={() => setIsViewModalOpen(false)} title="Détail de la boutique">
            {selectedBoutique ? (
              <div className="space-y-4">
                {selectedBoutique.logo && (
                  <div className="flex justify-center">
                    <img src={selectedBoutique.logo} alt={`Logo de ${selectedBoutique.nom}`} className="w-32 h-32 rounded-full shadow-lg object-cover border-4 border-gray-200" />
                  </div>
                )}
                <div className="space-y-2">
                  <p><strong>Nom:</strong> {selectedBoutique.nom}</p>
                  <p><strong>Email:</strong> {selectedBoutique.email}</p>
                  <p><strong>Téléphone:</strong> {selectedBoutique.telephone}</p>
                  <p><strong>Adresse:</strong> {selectedBoutique.adresse}</p>
                  <p><strong>Secteur:</strong> {secteurMap[selectedBoutique.secteurActiviteId] || selectedBoutique.secteurActiviteId}</p>
                  <p><strong>Abonnement:</strong> {selectedBoutique.abonnementId || "N/A"}</p>
                  <p><strong>Statut:</strong> {selectedBoutique.statut}</p>
                </div>
              </div>
            ) : (
              <p>Aucune boutique sélectionnée.</p>
            )}
          </Modal>
        </>
      )}
    </div>
  );
};

export default Boutiques;

