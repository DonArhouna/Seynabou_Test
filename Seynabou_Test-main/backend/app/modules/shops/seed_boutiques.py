# import asyncio
# import sys
# import os

# # Adjust sys.path to allow imports from app
# sys.path.append(os.path.abspath(os.path.join(os.path.dirname(__file__), '../../../')))

# from app.modules.shops.service import create_boutique
# from app.modules.shops.schemas import BoutiqueCreate
# from app.database import get_prisma

# sample_boutiques = [
#     {
#         "nom": "Boutique Mode Chic",
#         "adresse": "123 Rue de la Mode, Paris",
#         "email": "contact@modechic.fr",
#         "telephone": "0123456789",
#         "secteurActiviteId": "mode",
#         "logo": "https://example.com/logos/modechic.png",
#         "dateCreation": "2023-01-15",
#         "abonnementId": None,
#         "statut": "ACTIF"
#     },
#     {
#         "nom": "Électronique Plus",
#         "adresse": "45 Avenue Tech, Lyon",
#         "email": "info@electroniqueplus.fr",
#         "telephone": "0987654321",
#         "secteurActiviteId": "electronique",
#         "logo": "https://example.com/logos/electroniqueplus.png",
#         "dateCreation": "2022-11-20",
#         "abonnementId": None,
#         "statut": "EN_ATTENTE_PAIEMENT"
#     },
#     {
#         "nom": "Saveurs Gourmandes",
#         "adresse": "78 Boulevard Alimentaire, Marseille",
#         "email": "contact@saveursgourmandes.fr",
#         "telephone": "0147852369",
#         "secteurActiviteId": "alimentation",
#         "logo": "https://example.com/logos/saveursgourmandes.png",
#         "dateCreation": "2023-03-10",
#         "abonnementId": None,
#         "statut": "SUSPENDU"
#     }
# ]

# async def seed_boutiques():
#     prisma = await get_prisma()
#     try:
#         for boutique_data in sample_boutiques:
#             try:
#                 # Convert dict to BoutiqueCreate object
#                 boutique_create = BoutiqueCreate(**boutique_data)
#                 await create_boutique(prisma, boutique_create)
#                 print(f"Inserted boutique: {boutique_data['nom']}")
#             except Exception as e:
#                 print(f"Failed to insert boutique {boutique_data['nom']}: {e}")
#     finally:
#         await prisma.disconnect()

# if __name__ == "__main__":
#     asyncio.run(seed_boutiques())
