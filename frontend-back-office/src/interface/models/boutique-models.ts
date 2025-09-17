export interface Boutique {
  id: string;
  nom: string;
  adresse: string;
  email: string;
  telephone: string;
  secteurActiviteId: string;
  logo: string;
  dateCreation: string;
  abonnementId: string | null;
  statut?: string;
}

export interface BoutiqueStats {
  total_boutiques: number;
  boutiques_actives: number;
  boutiques_en_attente: number;
  boutiques_suspendues: number;
  boutiques_ce_mois: number;
  total_revenus: number;
}


