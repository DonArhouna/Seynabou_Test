// src/services/categorieService.ts
import axios from "axios";
import type { CategorieProduit as CategorieProduitModel } from "../interface/models/categorie-models";

// ✅ Exporter le type pour pouvoir l'utiliser dans d'autres fichiers
export type CategorieProduit = CategorieProduitModel;

const API_BASE_URL = "/api/categories";

// Récupérer toutes les catégories
export const getCategories = async (): Promise<CategorieProduit[]> => {
  const response = await axios.get<{ success: boolean; message: string; data: CategorieProduit[] }>(
    API_BASE_URL
  );
  return response.data.data || [];
};

// Récupérer une catégorie par ID
export const getCategorieById = async (id: string): Promise<CategorieProduit> => {
  const response = await axios.get<{ success: boolean; message: string; data: CategorieProduit }>(
    `${API_BASE_URL}/${id}`
  );
  return response.data.data;
};

// Créer une nouvelle catégorie
export const createCategorie = async (categorie: Partial<CategorieProduit>): Promise<CategorieProduit> => {
  const response = await axios.post<{ success: boolean; message: string; data: CategorieProduit }>(
    `${API_BASE_URL}/create`,
    categorie
  );
  return response.data.data;
};

// Mettre à jour une catégorie
export const updateCategorie = async (id: string, categorie: Partial<CategorieProduit>): Promise<CategorieProduit> => {
  const response = await axios.put<{ success: boolean; message: string; data: CategorieProduit }>(
    `${API_BASE_URL}/${id}`,
    categorie
  );
  return response.data.data;
};

// Supprimer une catégorie
export const deleteCategorie = async (id: string): Promise<void> => {
  await axios.delete(`${API_BASE_URL}/${id}`);
};
