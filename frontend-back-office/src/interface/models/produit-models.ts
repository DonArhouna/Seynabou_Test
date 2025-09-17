export interface Produit {
  id: string;
  nom: string;
  description: string;
  prix: number;
  quantite: number;
  categorieId: string;
  image: string;
  statut: 'actif' | 'inactif';
  createdAt: string;
  updatedAt: string;
}

export interface CreateProduitRequest {
  nom: string;
  description: string;
  prix: number;
  quantite: number;
  categorieId: string;
  imageUrl?: string;
}

export interface UpdateProduitRequest {
  nom?: string;
  description?: string;
  prix?: number;
  quantite?: number;
  categorieId?: string;
  imageUrl?: string;
  statut?: 'actif' | 'inactif';
}
