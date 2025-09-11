import React, { useState, useEffect, useMemo } from "react";
import Dropdown from "../../components/ui/Dropdown";
import Table from "../../components/ui/Table";
import Button from "../../components/ui/Button";
import Card from "../../components/ui/Card";
import StatCard from "../../components/ui/StatCard";
import Loading from "../../components/ui/Loading";
import Modal from "../../components/ui/Modal";
import AjoutCommande from "./AjoutCommande";
import DetailCommandeModal from "./DetailCommandeModal";
import { getCommandes, getStatsCommandes, getOrderById } from "../../../services/commandeService";
import type { Commande, StatsCommandes } from "../../models/commande-models";
import { FaBox, FaClock, FaTruck, FaCheckCircle, FaTimesCircle, FaMoneyBillWave, FaEye, FaEdit, FaPhone, FaWhatsapp } from "react-icons/fa";

const statusDisplayMap: { [key: string]: { text: string; color: string; bgColor: string } } = {
  A_PREPARER: { text: "En préparation", color: "text-blue-600", bgColor: "bg-blue-100" },
  EN_COURS: { text: "En livraison", color: "text-orange-700", bgColor: "bg-orange-100" },
  LIVREE: { text: "Livrée", color: "text-green-600", bgColor: "bg-green-100" },
  ANNULEE: { text: "Annulée", color: "text-red-600", bgColor: "bg-red-100" },
  CONFIRMEE: { text: "Confirmée", color: "text-blue-600", bgColor: "bg-blue-100" },
  EN_ATTENTE: { text: "En attente", color: "text-yellow-600", bgColor: "bg-yellow-100" },
};

const getInitials = (name: string) => {
  const names = name.split(" ");
  const initials = names.map((n) => n[0]).join("");
  return initials.toUpperCase();
};

const Commandes: React.FC = () => {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string | number | null>("all");
  const [paymentFilter, setPaymentFilter] = useState<string | number | null>("all");
  const [deliveryFilter, setDeliveryFilter] = useState<string | number | null>("all");
  const [commandes, setCommandes] = useState<Commande[]>([]);
  const [statsData, setStatsData] = useState<StatsCommandes | null>(null);
  const [loadingCommandes, setLoadingCommandes] = useState(true);
  const [loadingStats, setLoadingStats] = useState(true);
  const [errorCommandes, setErrorCommandes] = useState<string | null>(null);
  const [errorStats, setErrorStats] = useState<string | null>(null);

  // Modal states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedCommande, setSelectedCommande] = useState<Commande | null>(null);
  const [loadingCommande, setLoadingCommande] = useState(false);
  const [errorCommande, setErrorCommande] = useState<string | null>(null);

  const statusOptions = [
    { label: "Tous les statuts", value: "all" },
    { label: "En attente", value: "A_PREPARER" },
    { label: "En livraison", value: "EN_COURS" },
    { label: "Livrée", value: "LIVREE" },
    { label: "Annulée", value: "ANNULEE" },
  ];

  const paymentOptions = [
    { label: "Tous les paiements", value: "all" },
    { label: "Commentaire", value: "commentaire" },
  ];

  const deliveryOptions = [
    { label: "Tous les livreurs", value: "all" },
    { label: "Baba Diop", value: "baba_diop" },
    { label: "Beatrice Morgan", value: "beatrice_morgan" },
    { label: "Carlos Ramirez", value: "carlos_ramirez" },
    { label: "Diana Wong", value: "diana_wong" },
    { label: "Elena Martinez", value: "elena_martinez" },
    { label: "Femi Okafor", value: "femi_okafor" },
    { label: "Gustav Lindström", value: "gustav_lindstrom" },
  ];

  useEffect(() => {
    const loadStats = async () => {
      try {
        setLoadingStats(true);
        setErrorStats(null);
        const statsRes = await getStatsCommandes();
        setStatsData(statsRes);
      } catch (err) {
        setErrorStats("Erreur lors du chargement des statistiques. Veuillez réessayer.");
        console.error(err);
      } finally {
        setLoadingStats(false);
      }
    };

    const loadCommandes = async () => {
      try {
        setLoadingCommandes(true);
        setErrorCommandes(null);
        const commandesRes = await getCommandes();
        setCommandes(commandesRes);
      } catch (err) {
        setErrorCommandes("Erreur lors du chargement des commandes. Veuillez réessayer.");
        console.error(err);
      } finally {
        setLoadingCommandes(false);
      }
    };

    loadStats();
    loadCommandes();
  }, []);

  const filteredCommandes = useMemo(() => {
    return commandes.filter((cmd) => {
      const searchLower = search.toLowerCase();

      const matchesSearch =
        searchLower === "" ||
        cmd.id.toLowerCase().includes(searchLower) ||
        cmd.client.nom.toLowerCase().includes(searchLower) ||
        cmd.client.telephone.includes(searchLower);

      const matchesStatus = statusFilter === "all" || cmd.statut === statusFilter;

      const matchesPayment =
        paymentFilter === "all" ||
        (cmd.commentaire ? cmd.commentaire.toLowerCase().replace(/ /g, "_") === paymentFilter : false);

      const matchesDelivery =
        deliveryFilter === "all" ||
        (cmd.livreur ? cmd.livreur.nom.toLowerCase().replace(/ /g, "_") === deliveryFilter : false);

      return matchesSearch && matchesStatus && matchesPayment && matchesDelivery;
    });
  }, [search, statusFilter, paymentFilter, deliveryFilter, commandes]);

  const stats = [
    {
      title: "Commandes du jour",
      value: statsData?.commandes_du_jour ?? 0,
      icon: <FaBox />,
      color: "blue" as const,
    },
    {
      title: "Commandes en attente",
      value: statsData?.commandes_en_attente ?? 0,
      icon: <FaClock />,
      color: "orange" as const,
    },
    {
      title: "Commandes en livraison",
      value: statsData?.commandes_en_livraison ?? 0,
      icon: <FaTruck />,
      color: "red" as const,
    },
    {
      title: "Livrées",
      value: statsData?.livrees ?? 0,
      icon: <FaCheckCircle />,
      color: "green" as const,
    },
    {
      title: "Commandes Annulées",
      value: statsData?.commandes_annulees ?? 0,
      icon: <FaTimesCircle />,
      color: "red" as const,
    },
    {
      title: "Revenus du mois",
      value: `${(statsData?.revenus_du_mois ?? 0).toLocaleString('fr-FR')} FCFA`,
      icon: <FaMoneyBillWave />,
      color: "purple" as const,
    },
  ];

  const headers = [
    "ID Commande",
    "Client",
    "Produits",
    "Montant",
    "Paiement",
    "Statut livraison",
    "Livreur",
    "Date",
    "Actions",
  ];

  const refreshCommandes = async () => {
    try {
      setLoadingCommandes(true);
      setErrorCommandes(null);
      const commandesRes = await getCommandes();
      setCommandes(commandesRes);
    } catch (err) {
      setErrorCommandes("Erreur lors du chargement des commandes. Veuillez réessayer.");
      console.error(err);
    } finally {
      setLoadingCommandes(false);
    }
  };

  const handleView = async (id: string) => {
    try {
      setLoadingCommande(true);
      setErrorCommande(null);
      const commande = await getOrderById(id);
      setSelectedCommande(commande);
      setIsDetailModalOpen(true);
    } catch (err) {
      setErrorCommande("Erreur lors du chargement de la commande");
      console.error(err);
    } finally {
      setLoadingCommande(false);
    }
  };

  const handleEdit = async (id: string) => {
    try {
      setLoadingCommande(true);
      setErrorCommande(null);
      const commande = await getOrderById(id);
      setSelectedCommande(commande);
      setIsEditModalOpen(true);
    } catch (err) {
      setErrorCommande("Erreur lors du chargement de la commande");
      console.error(err);
    } finally {
      setLoadingCommande(false);
    }
  };

  const closeDetailModal = () => {
    setIsDetailModalOpen(false);
    setSelectedCommande(null);
    setErrorCommande(null);
  };

  const closeEditModal = () => {
    setIsEditModalOpen(false);
    setSelectedCommande(null);
    setErrorCommande(null);
  };

  const handleEditSuccess = () => {
    closeEditModal();
    refreshCommandes();
  };

  return (
    <div className="p-6 bg-white min-h-screen">
      <h1 className="text-2xl font-bold mb-4">Gestion des Commandes</h1>

      <div className="flex flex-wrap gap-4 mb-6 items-center">
        <input
          type="text"
          placeholder="Rechercher nom, commande, téléphone ..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-grow max-w-md px-4 py-2 border border-gray-300 rounded shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <Dropdown
          options={statusOptions}
          value={statusFilter}
          onChange={setStatusFilter}
          placeholder="Tous les statuts"
        />
        <Dropdown
          options={paymentOptions}
          value={paymentFilter}
          onChange={setPaymentFilter}
          placeholder="Tous les paiements"
        />
        <Dropdown
          options={deliveryOptions}
          value={deliveryFilter}
          onChange={setDeliveryFilter}
          placeholder="Tous les livreurs"
        />
        <Button variant="primary" className="ml-auto rounded-md shadow-md" onClick={() => setIsModalOpen(true)}>
          Nouvelle commande
        </Button>
      </div>

      <div className="bg-[#E6F0FA] p-4 rounded-2xl mb-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {loadingStats ? (
          <Loading message="Chargement des statistiques..." size="medium" />
        ) : errorStats ? (
          <p className="col-span-full text-center text-red-600">{errorStats}</p>
        ) : (
          stats.map((stat, idx) => (
            <StatCard
              key={idx}
              title={stat.title}
              value={stat.value}
              icon={stat.icon}
              color={stat.color}
              size="medium"
            />
          ))
        )}
      </div>

      <Card title="Liste des commandes">
        {loadingCommandes ? (
          <Loading message="Chargement des commandes..." size="medium" />
        ) : errorCommandes ? (
          <p className="p-4 text-center text-red-600">{errorCommandes}</p>
        ) : filteredCommandes.length > 0 ? (
          <Table
            headers={headers}
            rows={filteredCommandes.map((cmd) => [
              `CMD-${new Date(cmd.date_creation).getFullYear()}-${cmd.id.substring(0, 5)}`,
              <div key="client" className="flex flex-col">
                <span className="font-semibold">{cmd.client.nom}</span>
                <span className="text-gray-500 text-sm">{cmd.client.telephone}</span>
              </div>,
              cmd.lignes && cmd.lignes.length > 0 ? cmd.lignes.map((l) => l.produit.nom).join(", ") : "Aucun produit",
              `${cmd.total.toLocaleString("fr-FR")} FCFA`,
              cmd.commentaire || "N/A",
              <span
                key="statut"
                className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-semibold ${statusDisplayMap[cmd.statut]?.color || "text-gray-600"} ${statusDisplayMap[cmd.statut]?.bgColor || "bg-gray-200"}`}
              >
                <span
                  className={`w-3 h-3 rounded-full ${statusDisplayMap[cmd.statut]?.color || "bg-gray-600"}`}
                />
                {statusDisplayMap[cmd.statut]?.text || cmd.statut}
              </span>,
              <div key="livreur" className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-gray-300 flex items-center justify-center font-semibold text-sm text-gray-700">
                  {cmd.livreur ? getInitials(cmd.livreur.nom) : "N/A"}
                </div>
                <span>{cmd.livreur?.nom || "N/A"}</span>
              </div>,
              <div key="date" className="flex flex-col text-sm text-gray-600">
                <span>{new Date(cmd.date_creation).toLocaleDateString("fr-FR")}</span>
              </div>,
              <div key="actions" className="flex gap-3 text-gray-600">
                <button title="Voir" className="hover:text-blue-600" onClick={() => handleView(cmd.id)}><FaEye /></button>
                <button title="Modifier" className="hover:text-green-600" onClick={() => handleEdit(cmd.id)}><FaEdit /></button>
                <button title="Appeler" className="hover:text-yellow-600"><FaPhone /></button>
                <button title="WhatsApp" className="hover:text-green-500"><FaWhatsapp /></button>
              </div>,
            ])}
          />
        ) : (
          <p className="p-4 text-center">Aucune commande ne correspond à vos critères de recherche.</p>
        )}
      </Card>

      {/* Add new command modal */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Ajouter une nouvelle commande">
        <AjoutCommande onClose={() => setIsModalOpen(false)} onSuccess={() => refreshCommandes()} />
      </Modal>

      {/* Detail modal */}
      <Modal isOpen={isDetailModalOpen} onClose={closeDetailModal} title="Détails de la commande">
        {loadingCommande ? (
          <Loading message="Chargement des détails..." size="medium" />
        ) : errorCommande ? (
          <p className="text-center text-red-600">{errorCommande}</p>
        ) : selectedCommande ? (
          <DetailCommandeModal commande={selectedCommande} onClose={closeDetailModal} />
        ) : null}
      </Modal>

      {/* Edit modal */}
      <Modal isOpen={isEditModalOpen} onClose={closeEditModal} title="Modifier la commande">
        {loadingCommande ? (
          <Loading message="Chargement de la commande..." size="medium" />
        ) : errorCommande ? (
          <p className="text-center text-red-600">{errorCommande}</p>
        ) : selectedCommande ? (
          <AjoutCommande
            isEditMode={true}
            orderId={selectedCommande.id}
            initialData={{
              clientId: selectedCommande.client_id,
              boutiqueId: selectedCommande.boutique_id,
              lignes: selectedCommande.lignes && selectedCommande.lignes.length > 0 ? selectedCommande.lignes.map(ligne => ({
                produitId: ligne.produit_id,
                quantite: ligne.quantite,
                prixUnitaire: ligne.prix_unitaire,
              })) : [],
              commentaire: selectedCommande.commentaire || undefined,
            }}
            onClose={closeEditModal}
            onSuccess={handleEditSuccess}
          />
        ) : null}
      </Modal>
    </div>
  );
};

export default Commandes;

