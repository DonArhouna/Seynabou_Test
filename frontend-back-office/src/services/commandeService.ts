import apiFetch from "./api";
import type { Commande, StatsCommandes, CreateCommandeInput } from "../interface/models/commande-models";

export async function getCommandes(): Promise<Commande[]> {
  const response = await apiFetch<Commande[]>("/orders/");
  if (!response.success) {
    throw new Error(response.error || response.message || "Erreur lors du chargement des commandes");
  }
  return response.data ?? [];
}

export async function getStatsCommandes(): Promise<StatsCommandes> {
  const response = await apiFetch<StatsCommandes>("/orders/stats");
  if (!response.success) {
    throw new Error(response.error || response.message || "Erreur lors du chargement des statistiques");
  }
  return response.data ?? {
    commandes_du_jour: 0,
    commandes_en_attente: 0,
    commandes_en_livraison: 0,
    livrees: 0,
    commandes_annulees: 0,
    revenus_du_mois: 0,
  };
}

export async function createCommande(commandeData: CreateCommandeInput): Promise<Commande> {
  const response = await apiFetch<Commande>("/orders/", {
    method: "POST",
    body: JSON.stringify(commandeData),
  });
  if (!response.success) {
    throw new Error(response.error || response.message || "Erreur lors de la création de la commande");
  }
  return response.data!;
}

export async function getOrderById(orderId: string): Promise<Commande> {
  const response = await apiFetch<Commande>(`/orders/${orderId}`);
  if (!response.success) {
    throw new Error(response.error || response.message || "Erreur lors du chargement de la commande");
  }
  return response.data!;
}

export async function updateOrderStatus(orderId: string, statut: string): Promise<Commande> {
  const response = await apiFetch<Commande>(`/orders/${orderId}/status`, {
    method: "PATCH",
    body: JSON.stringify({ statut }),
  });
  if (!response.success) {
    throw new Error(response.error || response.message || "Erreur lors de la mise à jour du statut");
  }
  return response.data!;
}

export async function updateOrder(orderId: string, commandeData: CreateCommandeInput): Promise<Commande> {
  const response = await apiFetch<Commande>(`/orders/${orderId}`, {
    method: "PUT",
    body: JSON.stringify(commandeData),
  });
  if (!response.success) {
    throw new Error(response.error || response.message || "Erreur lors de la mise à jour de la commande");
  }
  return response.data!;
}
