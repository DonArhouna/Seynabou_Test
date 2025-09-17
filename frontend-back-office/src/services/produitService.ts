import axios from 'axios';
import { Produit, CreateProduitRequest, UpdateProduitRequest } from '../interface/models/produit-models';

const API_BASE_URL = '/api/produits';

export const getProduits = async (): Promise<Produit[]> => {
  const response = await axios.get(`${API_BASE_URL}/`);
  return response.data.data.map((produit: any) => ({
    ...produit,
    imageUrl: produit.image,
    prix: Number(produit.prix_unitaire),
    quantite: produit.stock,
    categorieId: produit.categorie_id,
    statut: produit.actif ? 'actif' : 'inactif',
    createdAt: produit.date_creation,
    updatedAt: produit.date_creation, // assuming no updatedAt in backend
  }));
};

export const getProduitById = async (id: string): Promise<Produit> => {
  const response = await axios.get(`${API_BASE_URL}/${id}`);
  const produit = response.data.data;
  return {
    ...produit,
    imageUrl: produit.image,
    prix: Number(produit.prix_unitaire),
    quantite: produit.stock,
    categorieId: produit.categorie_id,
    statut: produit.actif ? 'actif' : 'inactif',
    createdAt: produit.date_creation,
    updatedAt: produit.date_creation,
  };
};

export const createProduit = async (produit: CreateProduitRequest): Promise<Produit> => {
  // The backend expects form data with image file, so we need to handle that here
  const formData = new FormData();
  formData.append('nom', produit.nom);
  formData.append('description', produit.description || '');
  formData.append('prix_unitaire', produit.prix.toString());
  formData.append('stock', produit.quantite.toString());
  formData.append('seuil_alerte', '0'); // default or adjust as needed
  formData.append('actif', 'true'); // default or adjust as needed
  formData.append('categorie_id', produit.categorieId);
  formData.append('boutique_id', ''); // set boutique id if available
  if (produit.imageUrl) {
    // Note: imageUrl is a string URL, but backend expects UploadFile, so image upload handling may need adjustment
  }

  const response = await axios.post(`${API_BASE_URL}/create`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return response.data.data;
};

export const updateProduit = async (id: string, produit: UpdateProduitRequest): Promise<Produit> => {
  const formData = new FormData();
  if (produit.nom) formData.append('nom', produit.nom);
  if (produit.description) formData.append('description', produit.description);
  if (produit.prix !== undefined) formData.append('prix_unitaire', produit.prix.toString());
  if (produit.quantite !== undefined) formData.append('stock', produit.quantite.toString());
  formData.append('seuil_alerte', '0'); // default or adjust as needed
  formData.append('actif', produit.statut === 'actif' ? 'true' : 'false');
  if (produit.categorieId) formData.append('categorie_id', produit.categorieId);
  formData.append('boutique_id', ''); // set boutique id if available

  const response = await axios.put(`${API_BASE_URL}/${id}`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return response.data.data;
};

export const deleteProduit = async (id: string): Promise<void> => {
  await axios.delete(`${API_BASE_URL}/${id}`);
};
