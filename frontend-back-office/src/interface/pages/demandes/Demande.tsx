import { useState, useEffect } from "react";
import Card from "../../components/ui/Card";
import Table from "../../components/ui/Table";
import Loading from "../../components/ui/Loading";
import SuccessMessage from "../../components/ui/SuccessMessage";
import ErrorMessage from "../../components/ui/ErrorMessage";
import { Eye, Edit, X } from "lucide-react";
import type { ModelDemande } from "../../models/demande-model";
import { getDemande, updateDemandeStatus } from "../../../services/demandeService";

export default function Demande() {
  const [demandes, setDemandes] = useState<ModelDemande[]>([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [success, setSuccess] = useState<boolean | null>(null);


    // Pour le popup
  const [openModal, setOpenModal] = useState(false);
  const [selectedDemande, setSelectedDemande] = useState<ModelDemande | null>(null);
  const [newStatus, setNewStatus] = useState<string>("");

  // Mapping couleur statut
  const statutColors: Record<string, string> = {
    EN_ATTENTE: "bg-yellow-100 text-yellow-800",
    VALIDEE: "bg-green-100 text-green-800",
    REJETEE: "bg-red-100 text-red-800",
  };

  //liste des demandes
  useEffect(() => {
    const fetchDemandes = async () => {
      setLoading(true);
      try {
        const data = await getDemande();
        setDemandes(data);
        console.log('======================DATA======================',data);
        
      } catch (error) {
        console.error(error);
        setMessage("Impossible de charger les demandes");
        setSuccess(false);
      } finally {
        setLoading(false);
      }
    };

    fetchDemandes();
  }, []);


    const openUpdateModal = (demande: ModelDemande) => {
    setSelectedDemande(demande);
    setNewStatus(demande.statut!);
    setOpenModal(true);
  };
  // Mettre à jour le statut
  const handleUpdateStatus = async (demande: ModelDemande, newStatus: string) => {
    setActionLoading(true);
    try {
      const updated = await updateDemandeStatus(demande.id!, newStatus);
      setDemandes((prev) =>
        prev.map((d) => (d.id === demande.id ? { ...d, statut: updated.statut } : d))
      );
      setMessage(`Statut de ${demande.nomResponsable} mis à jour !`);
      setSuccess(true);
    } catch (error) {
      console.error(error);
      setMessage("Impossible de mettre à jour le statut");
      setSuccess(false);
    } finally {
      setActionLoading(false);
    }
  };

  if (loading) return <Loading message="Chargement des demandes..." />;

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold">📋 Liste des demandes</h1>

      {message && success && <SuccessMessage>{message}</SuccessMessage>}
      {message && success === false && <ErrorMessage>{message}</ErrorMessage>}

      <Card title="Toutes les demandes">
        {actionLoading && <Loading message="Traitement en cours..." />}

        <Table
          headers={[
            "ID",
            "Responsable",
            "Boutique",
            "Statut",
            "Date de création",
            "Actions",
          ]}
          rows={demandes.map((d) => [
            d.id,
            d.nomResponsable,
            d.nomBoutique,
            <span
              className={`px-2 py-1 rounded ${statutColors[d.statut!] ?? "bg-gray-100 text-gray-800"}`}
            >
              {d.statut}
            </span>,
            new Date(d.createdAt!).toLocaleDateString(),
             <div className="flex gap-3" key={d.id}>
              <Eye
                className="w-5 h-5 text-gray-600 hover:text-blue-500 cursor-pointer"
                onClick={() => console.log("Voir détail :", d)}
              />
              <Edit
                className="w-5 h-5 text-gray-600 hover:text-green-500 cursor-pointer"
                onClick={() => openUpdateModal(d)}
              />
            </div>
          ])}
        />
      </Card>

{/*A utiliser après dans les autres composants */}
 {/* <Card title="">
        <div className="flex items-center justify-end">
          <Button
            variant="primary"
            onClick={() =>
              handleAction("create", {
                id: "0",
                name: "",
                status: "",
                date: "",
              })
            }
            className="flex items-center gap-2"
          >
            <span className="flex items-center justify-center w-6 h-6 rounded-full bg-white text-[#389EBF]">
              <PlusCircleIcon />
            </span>
            Nouvelle demande
          </Button>
        </div>
      </Card> */}

   {/* Popup Modal */}
      {openModal && selectedDemande && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
          <div className="bg-white p-6 rounded-lg w-96 relative">
            <button
              className="absolute top-2 right-2 text-gray-500 hover:text-gray-800"
              onClick={() => setOpenModal(false)}
            >
              <X />
            </button>
            <h2 className="text-xl font-bold mb-4">Modifier le statut</h2>
            <p className="mb-2">Demande de : {selectedDemande.nomResponsable}</p>
            <select
              value={newStatus}
              onChange={(e) => setNewStatus(e.target.value)}
              className="w-full border rounded px-3 py-2 mb-4"
            >
              <option value="EN_ATTENTE">EN_ATTENTE</option>
              <option value="APPROUVEE">VALIDEE</option>
              <option value="REJETEE">REJETEE</option>
            </select>
            <div className="flex justify-end gap-2">
              <button
                className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
                onClick={() => setOpenModal(false)}
              >
                Annuler
              </button>
              <button
                className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                onClick={() => handleUpdateStatus}
              >
                Enregistrer
              </button>
            </div>
          </div>
        </div>
      )}

    
    </div>
  );
}



