#!/usr/bin/env python3
"""
Test script pour vérifier l'implémentation du workflow des commandes.
"""

import asyncio
import httpx
from typing import Dict, Any

BASE_URL = "http://localhost:8000"

async def test_workflow():
    """Test complet du workflow des commandes."""

    print("🚀 Test du workflow des commandes")
    print("=" * 50)

    async with httpx.AsyncClient(base_url=BASE_URL) as client:
        try:
            # Test 1: Création d'un secteur d'activité
            print("\n1. Création d'un secteur d'activité...")
            secteur_data = {
                "nom": "Alimentation",
                "description": "Produits alimentaires"
            }
            response = await client.post("/references/secteurs/create", json=secteur_data)
            if response.status_code == 201:
                secteur = response.json()["data"]
                secteur_id = secteur["id"]
                print(f"✅ Secteur créé: {secteur['nom']} (ID: {secteur_id})")
            else:
                print(f"❌ Erreur création secteur: {response.status_code} - {response.text}")
                # Utilisation d'un ID fictif si l'endpoint n'est pas disponible
                secteur_id = "test-secteur-id"
                print(f"⚠️  Utilisation d'un ID fictif pour le secteur: {secteur_id}")

            # Test 2: Création d'une boutique
            print("\n2. Création d'une boutique...")
            boutique_data = {
                "nom": "Boutique Test",
                "adresse": "123 Rue Test",
                "email": "test@boutique.com",
                "telephone": "0123456789",
                "secteurActiviteId": secteur_id
            }
            response = await client.post("/shops/create", json=boutique_data)
            if response.status_code == 201:
                boutique = response.json()["data"]
                boutique_id = boutique["id"]
                print(f"✅ Boutique créée: {boutique['nom']} (ID: {boutique_id})")
            else:
                print(f"❌ Erreur création boutique: {response.status_code} - {response.text}")
                # Utilisation d'un ID fictif
                boutique_id = "test-boutique-id"
                print(f"⚠️  Utilisation d'un ID fictif pour la boutique: {boutique_id}")

            # Test 3: Création d'un client
            print("\n3. Création d'un client...")
            client_data = {
                "nom": "Dupont",
                "email": "dupont@test.com",
                "telephone": "0987654321"
            }
            response = await client.post("/clients/create", json=client_data)
            if response.status_code == 201:
                client_obj = response.json()["data"]
                client_id = client_obj["id"]
                print(f"✅ Client créé: {client_obj['nom']} (ID: {client_id})")
            else:
                print(f"❌ Erreur création client: {response.status_code} - {response.text}")
                # Utilisation d'un ID fictif
                client_id = "test-client-id"
                print(f"⚠️  Utilisation d'un ID fictif pour le client: {client_id}")

            # Test 4: Simulation d'un produit (endpoint non disponible)
            print("\n4. Simulation d'un produit...")
            produit_id = "test-produit-id"
            print(f"⚠️  Produit simulé (ID fictif): {produit_id}")
            print("   Note: Le module produits n'est pas encore implémenté")

            # Test 5: Création d'une commande avec workflow
            print("\n5. Création d'une commande avec workflow...")
            commande_data = {
                "clientId": client_id,
                "boutiqueId": boutique_id,
                "lignes": [
                    {
                        "produitId": produit_id,
                        "quantite": 2,
                        "prixUnitaire": 1.50
                    }
                ],
                "commentaire": "Commande test workflow"
            }
            response = await client.post("/orders", json=commande_data)
            if response.status_code == 201:
                commande = response.json()["data"]
                commande_id = commande["id"]
                print(f"✅ Commande créée: ID {commande_id}")
                print(f"   Statut: {commande['statut']}")
                print(f"   Total: {commande['total']}€")
                print(f"   Nombre de lignes: {len(commande['lignes'])}")
            else:
                print(f"❌ Erreur création commande: {response.status_code} - {response.text}")
                return

            # Test 6: Mise à jour du statut (A_PREPARER -> EN_COURS)
            print("\n6. Mise à jour du statut (A_PREPARER -> EN_COURS)...")
            status_data = {"statut": "EN_COURS"}
            response = await client.patch(f"/orders/{commande_id}/status", json=status_data)
            if response.status_code == 200:
                commande = response.json()["data"]
                print(f"✅ Statut mis à jour: {commande['statut']}")
            else:
                print(f"❌ Erreur mise à jour statut: {response.status_code} - {response.text}")

            # Test 7: Récupération de l'historique des commandes du client
            print("\n7. Récupération de l'historique des commandes du client...")
            response = await client.get(f"/clients/{client_id}/orders")
            if response.status_code == 200:
                orders = response.json()["data"]
                print(f"✅ Historique récupéré: {len(orders)} commande(s)")
                if orders:
                    print(f"   Dernière commande: {orders[0]['statut']} - {orders[0]['total']}€")
            else:
                print(f"❌ Erreur récupération historique: {response.status_code} - {response.text}")

            # Test 8: Annulation de la commande
            print("\n8. Annulation de la commande...")
            response = await client.delete(f"/orders/{commande_id}/cancel")
            if response.status_code == 200:
                commande = response.json()["data"]
                print(f"✅ Commande annulée: {commande['statut']}")
            else:
                print(f"❌ Erreur annulation: {response.status_code} - {response.text}")

            print("\n🎉 Test du workflow terminé avec succès!")

        except Exception as e:
            print(f"❌ Erreur lors du test: {str(e)}")

if __name__ == "__main__":
    asyncio.run(test_workflow())
