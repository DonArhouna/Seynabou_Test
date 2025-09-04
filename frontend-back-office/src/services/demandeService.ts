import type { ModelDemande } from "../interface/models/demande-model";
import apiFetch from "./api";

/**
 * Récupérer toutes les demandes
 */
export async function getDemande(): Promise<ModelDemande[]> {
  const res = await apiFetch<{ data: ModelDemande[] }>("/demandes/");
  return res.data?.data ?? [];
}

/**
 * Mettre à jour le statut d'une demande
 */
export async function updateDemandeStatus(
  demandeId: string,
  statut: string
): Promise<ModelDemande> {
  const res = await apiFetch<{ data: ModelDemande | any }>(`/demandes/${demandeId}`, {
    method: "PATCH",
    body: JSON.stringify({ statut }),
    headers: {
      "Content-Type": "application/json",
    },
  });

  return res.data?.data;
}
