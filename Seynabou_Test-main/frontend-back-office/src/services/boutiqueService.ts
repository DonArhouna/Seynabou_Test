import axios from "axios";
import type { Boutique, BoutiqueStats } from "../interface/models/boutique-models";

const API_BASE_URL = "/api/boutiques";

export interface SecteurActivite {
  id: string;
  nom: string;
  description?: string;
}

export interface TypeAbonnement {
  id: string;
  nom: string;
  description?: string;
  prixMensuel: number;
  prixAnnuel?: number;
  limiteProduits: number;
  limiteCommandes: number;
  supportPrioritaire: boolean;
  actif: boolean;
}

export const getBoutiques = async (): Promise<Boutique[]> => {
  const response = await axios.get<{ success: boolean; message: string; data: Boutique[] }>(API_BASE_URL);
  return response.data.data || [];
};

export const createBoutique = async (boutique: Partial<Boutique>, logoFile?: File): Promise<Boutique> => {
  const formData = new FormData();

  // Ajouter les champs texte
  formData.append('nom', boutique.nom || '');
  formData.append('adresse', boutique.adresse || '');
  formData.append('email', boutique.email || '');
  formData.append('telephone', boutique.telephone || '');
  formData.append('secteurActiviteId', boutique.secteurActiviteId || '');

  // Ajouter le fichier logo si présent
  if (logoFile) {
    formData.append('logo', logoFile);
  }

  const response = await axios.post<{ success: boolean; message: string; data: Boutique }>(
    `${API_BASE_URL}/create`,
    formData,
    {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    }
  );
  return response.data.data;
};

export const updateBoutique = async (id: string, boutique: Partial<Boutique>, logoFile?: File): Promise<Boutique> => {
  if (logoFile) {
    // If logo is provided, use FormData for multipart upload
    const formData = new FormData();

    // Ajouter les champs texte
    formData.append('nom', boutique.nom || '');
    formData.append('adresse', boutique.adresse || '');
    formData.append('email', boutique.email || '');
    formData.append('telephone', boutique.telephone || '');
    formData.append('secteurActiviteId', boutique.secteurActiviteId || '');
    if (boutique.abonnementId) {
      formData.append('abonnementId', boutique.abonnementId);
    }

    // Ajouter le fichier logo
    formData.append('logo', logoFile);

    const response = await axios.put<{ success: boolean; message: string; data: Boutique }>(
      `${API_BASE_URL}/${id}`,
      formData,
      {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      }
    );
    return response.data.data;
  } else {
    // No logo, use regular JSON update
    const response = await axios.put<{ success: boolean; message: string; data: Boutique }>(`${API_BASE_URL}/${id}`, boutique);
    return response.data.data;
  }
};

export const deleteBoutique = async (id: string): Promise<void> => {
  await axios.delete(`${API_BASE_URL}/${id}`);
};

export const getBoutiqueStats = async (): Promise<BoutiqueStats> => {
  const response = await axios.get<{ success: boolean; message: string; data: BoutiqueStats }>(`${API_BASE_URL}/stats`);
  return response.data.data;
};

// Nouvelles fonctions pour récupérer les secteurs et abonnements
export const getSecteursActivite = async (): Promise<SecteurActivite[]> => {
  const response = await axios.get<{ success: boolean; message: string; data: SecteurActivite[] }>('/api/references/secteurs');
  return response.data.data || [];
};

export const getTypesAbonnement = async (): Promise<TypeAbonnement[]> => {
  const response = await axios.get<{ success: boolean; message: string; data: TypeAbonnement[] }>('/api/references/types-abonnement');
  return response.data.data || [];
};
