import axios from "axios";
import type { Produit, ProduitStats } from "../interface/models/produit-models";

// Interface pour la réponse du backend
interface BackendProduit {
  id: string;
  nom: string;
  description: string;
  prix_unitaire: number;
  stock: number;
  categorie_id: string;
  image?: string;
  actif: boolean;
  date_creation: string;
  date_modification?: string;
}

const API_BASE_URL = "/api/produits";

// Récupérer tous les produits
export const getProduits = async (): Promise<Produit[]> => {
  const response = await axios.get<{ success: boolean; message: string; data: BackendProduit[] }>(
    `${API_BASE_URL}/`
  );
  // Mapper les champs du backend vers le modèle frontend
  const produits = (response.data.data || []).map((item: BackendProduit) => ({
    id: item.id,
    nom: item.nom,
    description: item.description,
    prix: item.prix_unitaire, // Backend: prix_unitaire -> Frontend: prix
    quantite: item.stock, // Backend: stock -> Frontend: quantite
    categorieId: item.categorie_id,
    image: item.image,
    enPromo: item.actif, // Peut-être mapper actif à enPromo si nécessaire
    dateCreation: item.date_creation,
    dateModification: item.date_modification,
  }));
  return produits;
};

// Récupérer un produit par ID
export const getProduitById = async (id: string): Promise<Produit> => {
  const response = await axios.get<{ success: boolean; message: string; data: Produit }>(
    `${API_BASE_URL}/${id}`
  );
  return response.data.data;
};

// Créer un nouveau produit avec possibilité d'upload d'image
export const createProduit = async (produit: Partial<Produit>, imageFile?: File): Promise<Produit> => {
  const formData = new FormData();
  formData.append("nom", produit.nom || "");
  formData.append("description", produit.description || "");
  formData.append("prix", produit.prix?.toString() || "0");
  formData.append("quantite", produit.quantite?.toString() || "0");
  formData.append("categorieId", produit.categorieId || "");
  if (produit.enPromo !== undefined) {
    formData.append("enPromo", produit.enPromo.toString());
  }
  if (imageFile) {
    formData.append("image", imageFile);
  }

  const response = await axios.post<{ success: boolean; message: string; data: Produit }>(
    `${API_BASE_URL}/create`,
    formData,
    { headers: { "Content-Type": "multipart/form-data" } }
  );

  return response.data.data;
};

// Mettre à jour un produit
export const updateProduit = async (id: string, produit: Partial<Produit>, imageFile?: File): Promise<Produit> => {
  if (imageFile) {
    const formData = new FormData();
    formData.append("nom", produit.nom || "");
    formData.append("description", produit.description || "");
    formData.append("prix", produit.prix?.toString() || "0");
    formData.append("quantite", produit.quantite?.toString() || "0");
    formData.append("categorieId", produit.categorieId || "");
    if (produit.enPromo !== undefined) {
      formData.append("enPromo", produit.enPromo.toString());
    }
    formData.append("image", imageFile);

    const response = await axios.put<{ success: boolean; message: string; data: Produit }>(
      `${API_BASE_URL}/${id}`,
      formData,
      { headers: { "Content-Type": "multipart/form-data" } }
    );
    return response.data.data;
  } else {
    const response = await axios.put<{ success: boolean; message: string; data: Produit }>(
      `${API_BASE_URL}/${id}`,
      produit
    );
    return response.data.data;
  }
};

// Supprimer un produit
export const deleteProduit = async (id: string): Promise<void> => {
  await axios.delete(`${API_BASE_URL}/${id}`);
};

// Récupérer les statistiques produits
export const getProduitStats = async (): Promise<ProduitStats> => {
  const response = await axios.get<{ success: boolean; message: string; data: ProduitStats }>(
    `${API_BASE_URL}/stats`
  );
  return response.data.data;
};
