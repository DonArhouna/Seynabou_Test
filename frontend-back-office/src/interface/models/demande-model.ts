export interface ModelDemande {
  id?: string;
  nomResponsable?: string;
  email?: string;
  telephone?: string;
  adresseResidence?: string;
  nomBoutique?: string;
  localisationBoutique?: string;
  descriptionActivite?: string;
  statut?: string; // 👈 dynamique depuis l’API
  accepteCGU?: boolean;
  utilisateurId?: string;
  secteurActiviteId?: string;
  typeAbonnementId?: string;
  createdAt?: string;
  updatedAt?: string;

  canauxVente?: { canal?: string }[];
}
