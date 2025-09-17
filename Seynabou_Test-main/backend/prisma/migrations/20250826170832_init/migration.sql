-- CreateEnum
CREATE TYPE "public"."StatutCommande" AS ENUM ('A_PREPARER', 'EN_COURS', 'LIVREE', 'ANNULEE');

-- CreateEnum
CREATE TYPE "public"."StatutFacture" AS ENUM ('EN_ATTENTE', 'PAYEE', 'ANNULEE');

-- CreateEnum
CREATE TYPE "public"."StatutPaiement" AS ENUM ('EN_ATTENTE', 'RECU', 'REFUSE');

-- CreateEnum
CREATE TYPE "public"."StatutDemande" AS ENUM ('EN_ATTENTE', 'APPROUVEE', 'REJETEE', 'COMPLETEE');

-- CreateEnum
CREATE TYPE "public"."StatutAbonnement" AS ENUM ('ACTIF', 'EN_ATTENTE_PAIEMENT', 'SUSPENDU', 'EXPIRE');

-- CreateEnum
CREATE TYPE "public"."CanauxVente" AS ENUM ('WHATSAPP', 'INSTAGRAM', 'FACEBOOK', 'MARKETPLACE', 'BOUTIQUE_PHYSIQUE', 'AUTRES');

-- CreateTable
CREATE TABLE "public"."utilisateurs" (
    "id" TEXT NOT NULL,
    "nom" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "mot_de_passe" TEXT NOT NULL,
    "telephone" TEXT NOT NULL,
    "dernier_acces" TIMESTAMP(3),
    "actif" BOOLEAN NOT NULL DEFAULT true,
    "role_id" TEXT NOT NULL,
    "boutique_id" TEXT,
    "date_creation" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "utilisateurs_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."roles" (
    "id" TEXT NOT NULL,
    "nom" TEXT NOT NULL,
    "description" TEXT,

    CONSTRAINT "roles_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."boutiques" (
    "id" TEXT NOT NULL,
    "nom" TEXT NOT NULL,
    "adresse" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "telephone" TEXT NOT NULL,
    "logo" TEXT,
    "date_creation" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "secteur_activite_id" TEXT NOT NULL,
    "abonnement_id" TEXT,

    CONSTRAINT "boutiques_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."parametres" (
    "id" TEXT NOT NULL,
    "notifications_actives" BOOLEAN NOT NULL DEFAULT true,
    "langue" TEXT NOT NULL DEFAULT 'fr',
    "timezone" TEXT NOT NULL DEFAULT 'UTC',
    "boutique_id" TEXT NOT NULL,

    CONSTRAINT "parametres_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."logs_connexion" (
    "id" TEXT NOT NULL,
    "date" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "adresse_ip" TEXT NOT NULL,
    "reussi" BOOLEAN NOT NULL,
    "boutique_id" TEXT NOT NULL,
    "utilisateur_id" TEXT,

    CONSTRAINT "logs_connexion_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."logs_action" (
    "id" TEXT NOT NULL,
    "date" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "action" TEXT NOT NULL,
    "details" TEXT,
    "boutique_id" TEXT NOT NULL,
    "utilisateur_id" TEXT,

    CONSTRAINT "logs_action_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."produits" (
    "id" TEXT NOT NULL,
    "nom" TEXT NOT NULL,
    "description" TEXT,
    "prix_unitaire" DECIMAL(10,2) NOT NULL,
    "image" TEXT,
    "stock" INTEGER NOT NULL DEFAULT 0,
    "seuil_alerte" INTEGER NOT NULL DEFAULT 5,
    "actif" BOOLEAN NOT NULL DEFAULT true,
    "date_creation" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "categorie_id" TEXT NOT NULL,
    "boutique_id" TEXT NOT NULL,

    CONSTRAINT "produits_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."categories_produit" (
    "id" TEXT NOT NULL,
    "nom" TEXT NOT NULL,
    "description" TEXT,

    CONSTRAINT "categories_produit_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."historique_stock" (
    "id" TEXT NOT NULL,
    "date" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "variation" INTEGER NOT NULL,
    "motif" TEXT NOT NULL,
    "produit_id" TEXT NOT NULL,

    CONSTRAINT "historique_stock_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."clients" (
    "id" TEXT NOT NULL,
    "nom" TEXT NOT NULL,
    "email" TEXT,
    "telephone" TEXT NOT NULL,
    "date_inscription" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "notes" TEXT,

    CONSTRAINT "clients_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."adresses" (
    "id" TEXT NOT NULL,
    "ligne1" TEXT NOT NULL,
    "ligne2" TEXT,
    "ville" TEXT NOT NULL,
    "code_postal" TEXT NOT NULL,
    "pays" TEXT NOT NULL,
    "type" TEXT NOT NULL,
    "client_id" TEXT NOT NULL,

    CONSTRAINT "adresses_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."commandes" (
    "id" TEXT NOT NULL,
    "date_creation" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "statut" "public"."StatutCommande" NOT NULL,
    "total" DECIMAL(10,2) NOT NULL DEFAULT 0,
    "commentaire" TEXT,
    "client_id" TEXT NOT NULL,
    "boutique_id" TEXT NOT NULL,

    CONSTRAINT "commandes_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."lignes_commande" (
    "id" TEXT NOT NULL,
    "quantite" INTEGER NOT NULL,
    "prix_unitaire" DECIMAL(10,2) NOT NULL,
    "remise" DECIMAL(10,2) NOT NULL DEFAULT 0,
    "total_ligne" DECIMAL(10,2) NOT NULL,
    "commande_id" TEXT NOT NULL,
    "produit_id" TEXT NOT NULL,

    CONSTRAINT "lignes_commande_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."historique_commandes" (
    "id" TEXT NOT NULL,
    "date" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "statut" "public"."StatutCommande" NOT NULL,
    "commentaire" TEXT,
    "commande_id" TEXT NOT NULL,

    CONSTRAINT "historique_commandes_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."factures" (
    "id" TEXT NOT NULL,
    "date_emission" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "date_echeance" TIMESTAMP(3),
    "statut" "public"."StatutFacture" NOT NULL,
    "total_ht" DECIMAL(10,2) NOT NULL DEFAULT 0,
    "total_ttc" DECIMAL(10,2) NOT NULL DEFAULT 0,
    "tva" DECIMAL(10,2) NOT NULL DEFAULT 0,
    "remise_globale" DECIMAL(10,2) NOT NULL DEFAULT 0,
    "commande_id" TEXT,
    "client_id" TEXT NOT NULL,
    "boutique_id" TEXT NOT NULL,

    CONSTRAINT "factures_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."lignes_facture" (
    "id" TEXT NOT NULL,
    "designation" TEXT NOT NULL,
    "quantite" INTEGER NOT NULL,
    "prix_unitaire" DECIMAL(10,2) NOT NULL,
    "total_ligne" DECIMAL(10,2) NOT NULL,
    "tva_ligne" DECIMAL(10,2) NOT NULL DEFAULT 0,
    "remise_ligne" DECIMAL(10,2) NOT NULL DEFAULT 0,
    "facture_id" TEXT NOT NULL,
    "produit_id" TEXT NOT NULL,

    CONSTRAINT "lignes_facture_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."paiements" (
    "id" TEXT NOT NULL,
    "montant" DECIMAL(10,2) NOT NULL,
    "date" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "mode" TEXT NOT NULL,
    "statut" "public"."StatutPaiement" NOT NULL,
    "reference" TEXT,
    "facture_id" TEXT NOT NULL,
    "commande_id" TEXT,

    CONSTRAINT "paiements_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."historique_paiements" (
    "id" TEXT NOT NULL,
    "date" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "statut" "public"."StatutPaiement" NOT NULL,
    "commentaire" TEXT,
    "paiement_id" TEXT NOT NULL,

    CONSTRAINT "historique_paiements_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."messages" (
    "id" TEXT NOT NULL,
    "contenu" TEXT NOT NULL,
    "type" TEXT NOT NULL,
    "date" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "canal" TEXT NOT NULL,
    "statut" TEXT NOT NULL,
    "utilisateur_id" TEXT,
    "template_id" TEXT,
    "commande_id" TEXT,

    CONSTRAINT "messages_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."notifications" (
    "id" TEXT NOT NULL,
    "type" TEXT NOT NULL,
    "contenu" TEXT NOT NULL,
    "date" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "statut" TEXT NOT NULL,
    "message_id" TEXT NOT NULL,

    CONSTRAINT "notifications_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."templates_message" (
    "id" TEXT NOT NULL,
    "nom" TEXT NOT NULL,
    "contenu" TEXT NOT NULL,
    "canal" TEXT NOT NULL,

    CONSTRAINT "templates_message_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."livreurs" (
    "id" TEXT NOT NULL,
    "telephone" TEXT NOT NULL,
    "statut" TEXT NOT NULL,
    "user_id" TEXT NOT NULL,

    CONSTRAINT "livreurs_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."livraisons" (
    "id" TEXT NOT NULL,
    "date_livraison" TIMESTAMP(3) NOT NULL,
    "lieu" TEXT NOT NULL,
    "statut" TEXT NOT NULL,
    "commande_id" TEXT NOT NULL,
    "livreur_id" TEXT,

    CONSTRAINT "livraisons_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."suivi_livraisons" (
    "id" TEXT NOT NULL,
    "statut" TEXT NOT NULL,
    "date" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "commentaire" TEXT,
    "livraison_id" TEXT NOT NULL,

    CONSTRAINT "suivi_livraisons_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."demandes_abonnement" (
    "id" TEXT NOT NULL,
    "date_soumission" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "statut" "public"."StatutDemande" NOT NULL,
    "nom_responsable" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "telephone" TEXT NOT NULL,
    "adresse_residence" TEXT NOT NULL,
    "nom_boutique" TEXT NOT NULL,
    "localisation_boutique" TEXT NOT NULL,
    "description_activite" TEXT NOT NULL,
    "accepte_cgu" BOOLEAN NOT NULL DEFAULT false,
    "utilisateur_id" TEXT NOT NULL,
    "secteur_activite_id" TEXT NOT NULL,
    "type_abonnement_id" TEXT NOT NULL,
    "boutique_id" TEXT,

    CONSTRAINT "demandes_abonnement_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."secteurs_activite" (
    "id" TEXT NOT NULL,
    "nom" TEXT NOT NULL,
    "description" TEXT,

    CONSTRAINT "secteurs_activite_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."types_abonnement" (
    "id" TEXT NOT NULL,
    "nom" TEXT NOT NULL,
    "description" TEXT,
    "prix_mensuel" DECIMAL(10,2) NOT NULL,
    "prix_annuel" DECIMAL(10,2),
    "limite_produits" INTEGER NOT NULL DEFAULT 10,
    "limite_commandes" INTEGER NOT NULL DEFAULT 50,
    "support_prioritaire" BOOLEAN NOT NULL DEFAULT false,
    "actif" BOOLEAN NOT NULL DEFAULT true,

    CONSTRAINT "types_abonnement_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."abonnements" (
    "id" TEXT NOT NULL,
    "date_debut" TIMESTAMP(3) NOT NULL,
    "date_fin" TIMESTAMP(3) NOT NULL,
    "statut" "public"."StatutAbonnement" NOT NULL,
    "mode_paiement" TEXT NOT NULL,
    "boutique_id" TEXT NOT NULL,
    "type_abonnement_id" TEXT NOT NULL,

    CONSTRAINT "abonnements_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."canaux_vente" (
    "id" TEXT NOT NULL,
    "canal" "public"."CanauxVente" NOT NULL,
    "demande_abonnement_id" TEXT NOT NULL,

    CONSTRAINT "canaux_vente_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."historique_demandes" (
    "id" TEXT NOT NULL,
    "date" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "ancien_statut" "public"."StatutDemande" NOT NULL,
    "nouveau_statut" "public"."StatutDemande" NOT NULL,
    "commentaire" TEXT,
    "demande_abonnement_id" TEXT NOT NULL,

    CONSTRAINT "historique_demandes_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."documents_justificatifs" (
    "id" TEXT NOT NULL,
    "type" TEXT NOT NULL,
    "url" TEXT NOT NULL,
    "date_upload" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "demande_abonnement_id" TEXT NOT NULL,

    CONSTRAINT "documents_justificatifs_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "utilisateurs_email_key" ON "public"."utilisateurs"("email");

-- CreateIndex
CREATE UNIQUE INDEX "boutiques_abonnement_id_key" ON "public"."boutiques"("abonnement_id");

-- CreateIndex
CREATE UNIQUE INDEX "parametres_boutique_id_key" ON "public"."parametres"("boutique_id");

-- CreateIndex
CREATE UNIQUE INDEX "clients_email_key" ON "public"."clients"("email");

-- CreateIndex
CREATE UNIQUE INDEX "clients_telephone_key" ON "public"."clients"("telephone");

-- CreateIndex
CREATE UNIQUE INDEX "factures_commande_id_key" ON "public"."factures"("commande_id");

-- CreateIndex
CREATE UNIQUE INDEX "paiements_reference_key" ON "public"."paiements"("reference");

-- CreateIndex
CREATE UNIQUE INDEX "livreurs_user_id_key" ON "public"."livreurs"("user_id");

-- CreateIndex
CREATE UNIQUE INDEX "livraisons_commande_id_key" ON "public"."livraisons"("commande_id");

-- CreateIndex
CREATE UNIQUE INDEX "demandes_abonnement_boutique_id_key" ON "public"."demandes_abonnement"("boutique_id");

-- CreateIndex
CREATE UNIQUE INDEX "abonnements_boutique_id_key" ON "public"."abonnements"("boutique_id");

-- AddForeignKey
ALTER TABLE "public"."utilisateurs" ADD CONSTRAINT "utilisateurs_role_id_fkey" FOREIGN KEY ("role_id") REFERENCES "public"."roles"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."utilisateurs" ADD CONSTRAINT "utilisateurs_boutique_id_fkey" FOREIGN KEY ("boutique_id") REFERENCES "public"."boutiques"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."boutiques" ADD CONSTRAINT "boutiques_secteur_activite_id_fkey" FOREIGN KEY ("secteur_activite_id") REFERENCES "public"."secteurs_activite"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."parametres" ADD CONSTRAINT "parametres_boutique_id_fkey" FOREIGN KEY ("boutique_id") REFERENCES "public"."boutiques"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."logs_connexion" ADD CONSTRAINT "logs_connexion_boutique_id_fkey" FOREIGN KEY ("boutique_id") REFERENCES "public"."boutiques"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."logs_connexion" ADD CONSTRAINT "logs_connexion_utilisateur_id_fkey" FOREIGN KEY ("utilisateur_id") REFERENCES "public"."utilisateurs"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."logs_action" ADD CONSTRAINT "logs_action_boutique_id_fkey" FOREIGN KEY ("boutique_id") REFERENCES "public"."boutiques"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."logs_action" ADD CONSTRAINT "logs_action_utilisateur_id_fkey" FOREIGN KEY ("utilisateur_id") REFERENCES "public"."utilisateurs"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."produits" ADD CONSTRAINT "produits_categorie_id_fkey" FOREIGN KEY ("categorie_id") REFERENCES "public"."categories_produit"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."produits" ADD CONSTRAINT "produits_boutique_id_fkey" FOREIGN KEY ("boutique_id") REFERENCES "public"."boutiques"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."historique_stock" ADD CONSTRAINT "historique_stock_produit_id_fkey" FOREIGN KEY ("produit_id") REFERENCES "public"."produits"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."adresses" ADD CONSTRAINT "adresses_client_id_fkey" FOREIGN KEY ("client_id") REFERENCES "public"."clients"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."commandes" ADD CONSTRAINT "commandes_client_id_fkey" FOREIGN KEY ("client_id") REFERENCES "public"."clients"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."commandes" ADD CONSTRAINT "commandes_boutique_id_fkey" FOREIGN KEY ("boutique_id") REFERENCES "public"."boutiques"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."lignes_commande" ADD CONSTRAINT "lignes_commande_commande_id_fkey" FOREIGN KEY ("commande_id") REFERENCES "public"."commandes"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."lignes_commande" ADD CONSTRAINT "lignes_commande_produit_id_fkey" FOREIGN KEY ("produit_id") REFERENCES "public"."produits"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."historique_commandes" ADD CONSTRAINT "historique_commandes_commande_id_fkey" FOREIGN KEY ("commande_id") REFERENCES "public"."commandes"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."factures" ADD CONSTRAINT "factures_commande_id_fkey" FOREIGN KEY ("commande_id") REFERENCES "public"."commandes"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."factures" ADD CONSTRAINT "factures_client_id_fkey" FOREIGN KEY ("client_id") REFERENCES "public"."clients"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."factures" ADD CONSTRAINT "factures_boutique_id_fkey" FOREIGN KEY ("boutique_id") REFERENCES "public"."boutiques"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."lignes_facture" ADD CONSTRAINT "lignes_facture_facture_id_fkey" FOREIGN KEY ("facture_id") REFERENCES "public"."factures"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."lignes_facture" ADD CONSTRAINT "lignes_facture_produit_id_fkey" FOREIGN KEY ("produit_id") REFERENCES "public"."produits"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."paiements" ADD CONSTRAINT "paiements_facture_id_fkey" FOREIGN KEY ("facture_id") REFERENCES "public"."factures"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."paiements" ADD CONSTRAINT "paiements_commande_id_fkey" FOREIGN KEY ("commande_id") REFERENCES "public"."commandes"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."historique_paiements" ADD CONSTRAINT "historique_paiements_paiement_id_fkey" FOREIGN KEY ("paiement_id") REFERENCES "public"."paiements"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."messages" ADD CONSTRAINT "messages_utilisateur_id_fkey" FOREIGN KEY ("utilisateur_id") REFERENCES "public"."utilisateurs"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."messages" ADD CONSTRAINT "messages_template_id_fkey" FOREIGN KEY ("template_id") REFERENCES "public"."templates_message"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."messages" ADD CONSTRAINT "messages_commande_id_fkey" FOREIGN KEY ("commande_id") REFERENCES "public"."commandes"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."notifications" ADD CONSTRAINT "notifications_message_id_fkey" FOREIGN KEY ("message_id") REFERENCES "public"."messages"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."livreurs" ADD CONSTRAINT "livreurs_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "public"."utilisateurs"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."livraisons" ADD CONSTRAINT "livraisons_commande_id_fkey" FOREIGN KEY ("commande_id") REFERENCES "public"."commandes"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."livraisons" ADD CONSTRAINT "livraisons_livreur_id_fkey" FOREIGN KEY ("livreur_id") REFERENCES "public"."livreurs"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."suivi_livraisons" ADD CONSTRAINT "suivi_livraisons_livraison_id_fkey" FOREIGN KEY ("livraison_id") REFERENCES "public"."livraisons"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."demandes_abonnement" ADD CONSTRAINT "demandes_abonnement_utilisateur_id_fkey" FOREIGN KEY ("utilisateur_id") REFERENCES "public"."utilisateurs"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."demandes_abonnement" ADD CONSTRAINT "demandes_abonnement_secteur_activite_id_fkey" FOREIGN KEY ("secteur_activite_id") REFERENCES "public"."secteurs_activite"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."demandes_abonnement" ADD CONSTRAINT "demandes_abonnement_type_abonnement_id_fkey" FOREIGN KEY ("type_abonnement_id") REFERENCES "public"."types_abonnement"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."demandes_abonnement" ADD CONSTRAINT "demandes_abonnement_boutique_id_fkey" FOREIGN KEY ("boutique_id") REFERENCES "public"."boutiques"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."abonnements" ADD CONSTRAINT "abonnements_boutique_id_fkey" FOREIGN KEY ("boutique_id") REFERENCES "public"."boutiques"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."abonnements" ADD CONSTRAINT "abonnements_type_abonnement_id_fkey" FOREIGN KEY ("type_abonnement_id") REFERENCES "public"."types_abonnement"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."canaux_vente" ADD CONSTRAINT "canaux_vente_demande_abonnement_id_fkey" FOREIGN KEY ("demande_abonnement_id") REFERENCES "public"."demandes_abonnement"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."historique_demandes" ADD CONSTRAINT "historique_demandes_demande_abonnement_id_fkey" FOREIGN KEY ("demande_abonnement_id") REFERENCES "public"."demandes_abonnement"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."documents_justificatifs" ADD CONSTRAINT "documents_justificatifs_demande_abonnement_id_fkey" FOREIGN KEY ("demande_abonnement_id") REFERENCES "public"."demandes_abonnement"("id") ON DELETE CASCADE ON UPDATE CASCADE;
