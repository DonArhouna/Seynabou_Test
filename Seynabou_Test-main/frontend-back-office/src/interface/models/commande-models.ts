export interface Client {
  nom: string;
  telephone: string;
}

export interface Produit {
  nom: string;
}

export interface LigneCommande {
  id: string;
  produit_id: string;
  quantite: number;
  prix_unitaire: number;
  total_ligne: number;
  produit: Produit;
}

export interface Livreur {
  nom: string;
}

export interface Commande {
  id: string;
  client_id: string;
  boutique_id: string;
  statut: string;
  total: number;
  date_creation: string;
  commentaire?: string;
  lignes: LigneCommande[];
  client: Client;
  livreur?: Livreur;
}

export interface StatsCommandes {
  commandes_du_jour: number;
  commandes_en_attente: number;
  commandes_en_livraison: number;
  livrees: number;
  commandes_annulees: number;
  revenus_du_mois: number;
}

export interface CreateOrderLineInput {
  produitId: string;
  quantite: number;
  prixUnitaire: number;
}

export interface CreateCommandeInput {
  clientId: string;
  boutiqueId: string;
  lignes: CreateOrderLineInput[];
  commentaire?: string;
}
