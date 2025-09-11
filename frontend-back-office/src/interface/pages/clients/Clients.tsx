import { useState, useEffect } from "react";
import StatCard from "../../components/ui/StatCard";
import Button from "../../components/ui/Button";
import Modal from "../../components/ui/Modal";
import Table from "../../components/ui/Table";
import Card from "../../components/ui/Card";
import Loading from "../../components/ui/Loading";
import ConfirmationToast from "../../components/ui/ConfirmationToast";
import ClientForm from "./ClientForm";
import { FaUser, FaUserCheck, FaTruck, FaCheckCircle, FaShoppingCart, FaUserTimes, FaEye, FaEdit, FaPhone, FaWhatsapp } from "react-icons/fa";
import { fetchClients, createClient, updateClient } from "../../../services/clientService";

interface Client {
  id: string;
  nom: string;
  email?: string;
  telephone: string;
  dateInscription: string;
  notes?: string;
}

const Clients = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedClient, setSelectedClient] = useState<Client | null>(null);
  const [modalMode, setModalMode] = useState<'create' | 'edit' | 'view'>('create');
  const [clients, setClients] = useState<Client[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | undefined>(undefined);
  const [toast, setToast] = useState<{ type: "success" | "error" | "info" | "warning"; message: string } | null>(null);


  // Fetch clients from backend
  useEffect(() => {
    const loadClients = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await fetchClients();
        // Ensure data is an array
        if (Array.isArray(data)) {
          setClients(data);
        } else {
          setError("Données clients invalides reçues.");
          setClients([]);
        }
      } catch {
        setError("Erreur lors du chargement des clients.");
        setClients([]);
      } finally {
        setLoading(false);
      }
    };
    loadClients();
  }, []);

  // Compute stats from clients data
  const totalClients = clients.length;
  const activeClients = clients.length; // All clients are considered active for now
  const newThisMonth = clients.filter(() => {
    // Assuming client has createdAt date field, else dummy 0
    return false;
  }).length;
  const averageBasket = 45600; // Placeholder, compute if data available
  const bigBuyers = 0; // Placeholder, compute if data available
  const attritionRate = 2.3; // Placeholder, compute if data available

  const stats = [
    { title: "Total Clients", value: totalClients, icon: <FaUser />, color: "blue" },
    { title: "Clients Actifs", value: activeClients, icon: <FaUserCheck />, color: "green" },
    { title: "Nouveaux ce mois", value: newThisMonth, icon: <FaTruck />, color: "purple" },
    { title: "Panier Moyen", value: averageBasket + " F", icon: <FaCheckCircle />, color: "orange" },
    { title: "Gros Acheteurs", value: bigBuyers, icon: <FaShoppingCart />, color: "orange" },
    { title: "Taux d'Attrition", value: attritionRate + "%", icon: <FaUserTimes />, color: "red" },
  ];

  const headers = ["Client", "Contact", "Statut", "Actions"];

  const getStatusBadge = (status: string) => {
    const statusMap: { [key: string]: { text: string; color: string; bgColor: string } } = {
      Actif: { text: "Actif", color: "text-green-600", bgColor: "bg-green-100" },
      Inactif: { text: "Inactif", color: "text-red-600", bgColor: "bg-red-100" },
      Suspendu: { text: "Suspendu", color: "text-yellow-600", bgColor: "bg-yellow-100" },
    };

    const statusInfo = statusMap[status] || { text: status, color: "text-gray-600", bgColor: "bg-gray-100" };

    return (
      <span
        className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-semibold ${statusInfo.color} ${statusInfo.bgColor}`}
      >
        <span
          className={`w-3 h-3 rounded-full ${statusInfo.color.replace('text-', 'bg-')}`}
        />
        {statusInfo.text}
      </span>
    );
  };

  const getInitials = (name: string) => {
    const names = name.split(" ");
    const initials = names.map((n) => n[0]).join("");
    return initials.toUpperCase();
  };

  const handleAddClient = async (data: { nom: string; email: string; telephone: string; notes?: string }) => {
    setFormError(undefined);
    try {
      console.log("Creating client with data:", data);
      await createClient(data);
      console.log("Client created successfully");
      setIsModalOpen(false);
      setToast({ type: "success", message: "Client créé avec succès !" });
      // Refresh client list
      setLoading(true);
      const updatedClients = await fetchClients();
      setClients(Array.isArray(updatedClients) ? updatedClients : []);
    } catch (error) {
      console.error("Error creating client:", error);
      setFormError("Erreur lors de la création du client.");
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateClient = async (data: { nom: string; email: string; telephone: string; notes?: string }) => {
    if (!selectedClient) return;
    setFormError(undefined);
    try {
      console.log("Updating client with data:", data);
      await updateClient(selectedClient.id, data);
      console.log("Client updated successfully");
      setIsModalOpen(false);
      setToast({ type: "success", message: "Client modifié avec succès !" });
      // Refresh client list
      setLoading(true);
      const updatedClients = await fetchClients();
      setClients(Array.isArray(updatedClients) ? updatedClients : []);
    } catch (error) {
      console.error("Error updating client:", error);
      setFormError("Erreur lors de la modification du client.");
    } finally {
      setLoading(false);
    }
  };

  const handleViewClient = (client: Client) => {
    setSelectedClient(client);
    setModalMode('view');
    setIsModalOpen(true);
  };

  const handleEditClient = (client: Client) => {
    setSelectedClient(client);
    setModalMode('edit');
    setIsModalOpen(true);
  };

  return (
    <div className="p-6 bg-white min-h-screen">
      <h1 className="text-2xl font-bold mb-4">Gestion des Clients</h1>

      <div className="flex flex-wrap gap-4 mb-6 items-center">
        <input
          type="text"
          placeholder="Rechercher nom, email ou téléphone ..."
          className="flex-grow max-w-md px-4 py-2 border border-gray-300 rounded shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
          disabled={loading}
        />
        <select className="border border-gray-300 rounded-lg px-4 py-2" disabled={loading}>
          <option>Tous les status</option>
          <option>Actif</option>
          <option>Inactif</option>
        </select>
        <div className="flex space-x-4">
          <Button variant="secondary">Exporter</Button>
          <Button variant="primary" className="ml-auto rounded-md shadow-md" onClick={() => setIsModalOpen(true)}>
            Nouveau client
          </Button>
        </div>
      </div>

      {error && <div className="text-red-600 mb-4">{error}</div>}

      <div className="bg-[#E6F0FA] p-4 rounded-2xl mb-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {loading ? (
          <Loading message="Chargement des statistiques..." size="medium" />
        ) : (
          stats.map(({ title, value, icon, color }) => (
            <StatCard
              key={title}
              title={title}
              value={value}
              icon={icon}
              color={color as "blue" | "green" | "purple" | "orange" | "red"}
              size="medium"
            />
          ))
        )}
      </div>

      <Card title="Liste des clients">
        {loading ? (
          <Loading message="Chargement des clients..." size="medium" />
        ) : error ? (
          <p className="p-4 text-center text-red-600">{error}</p>
        ) : clients.length > 0 ? (
          <Table
            headers={headers}
            rows={clients.map((client) => [
              <div key="client" className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-gray-300 flex items-center justify-center font-semibold text-sm text-gray-700">
                  {getInitials(client.nom)}
                </div>
                <div>
                  <div className="font-semibold">{client.nom}</div>
                </div>
              </div>,
              <div key="contact" className="flex flex-col">
                <span className="font-semibold">{client.email}</span>
                <span className="text-gray-500 text-sm">{client.telephone}</span>
              </div>,
              getStatusBadge("Actif"),
              <div key="actions" className="flex gap-3 text-gray-600">
                <button
                  title="Voir"
                  className="hover:text-blue-600"
                  onClick={() => handleViewClient(client)}
                >
                  <FaEye />
                </button>
                <button
                  title="Modifier"
                  className="hover:text-green-600"
                  onClick={() => handleEditClient(client)}
                >
                  <FaEdit />
                </button>
                <button
                  title="Appeler"
                  className="hover:text-yellow-600"
                  onClick={() => window.open(`tel:${client.telephone}`, '_self')}
                >
                  <FaPhone />
                </button>
                <button
                  title="WhatsApp"
                  className="hover:text-green-500"
                  onClick={() => window.open(`https://wa.me/${client.telephone.replace(/\s+/g, '')}`, '_blank')}
                >
                  <FaWhatsapp />
                </button>
              </div>,
            ])}
          />
        ) : (
          <p className="p-4 text-center">Aucun client ne correspond à vos critères de recherche.</p>
        )}
      </Card>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={
        modalMode === 'view' ? "Détails du Client" :
        modalMode === 'edit' ? "Modifier le Client" :
        "Nouveau Client"
      }>
        {modalMode === 'view' && selectedClient ? (
          <div className="space-y-4">
            <div>
              <label className="block text-gray-700 font-semibold mb-1">Nom</label>
              <p className="p-2 bg-gray-50 rounded">{selectedClient.nom}</p>
            </div>
            <div>
              <label className="block text-gray-700 font-semibold mb-1">Email</label>
              <p className="p-2 bg-gray-50 rounded">{selectedClient.email || "Non spécifié"}</p>
            </div>
            <div>
              <label className="block text-gray-700 font-semibold mb-1">Téléphone</label>
              <p className="p-2 bg-gray-50 rounded">{selectedClient.telephone}</p>
            </div>
            <div>
              <label className="block text-gray-700 font-semibold mb-1">Notes</label>
              <p className="p-2 bg-gray-50 rounded">{selectedClient.notes || "Aucune note"}</p>
            </div>
            <div className="flex justify-end">
              <Button onClick={() => setIsModalOpen(false)}>Fermer</Button>
            </div>
          </div>
        ) : (
<ClientForm
  initialData={selectedClient || undefined}
  onSubmit={modalMode === 'create' ? handleAddClient : handleUpdateClient}
  onCancel={() => setIsModalOpen(false)}
  errorMessage={formError}
  isEditMode={modalMode === 'edit'}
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
    </div>
  );
};

export default Clients;
