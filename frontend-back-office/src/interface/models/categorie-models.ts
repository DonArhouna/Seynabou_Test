// src/interface/models/categorie-models.ts

export interface Produit {
  id: string;
  nom: string;
  description?: string;
  prix?: number;
  quantite?: number;
  enPromo?: boolean;
  image?: string;
  categorieId?: string;
}

export interface CategorieProduit {
  id: string;
  nom: string;
  description?: string;
  produits: Produit[]; // Tableau des produits appartenant à la catégorie
}
