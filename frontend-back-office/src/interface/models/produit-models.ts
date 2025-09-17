export interface Produit {
  id: string;
  nom: string;
  description: string;
  prix: number;
  quantite: number;
  categorieId: string;
  image?: string;
  enPromo?: boolean;
  dateCreation: string;
  dateModification?: string;
}

export interface ProduitStats {
  chiffreAffaire: number;          // Total du CA
  ventesTotales: number;           // Nombre total de ventes
  produitsEnPromoActif: number;    // Produits actuellement en promo
  produitsEnRupture: number;       // Produits en rupture de stock
  tauxRetoursClients: number;      // % des produits retournés par les clients
}
