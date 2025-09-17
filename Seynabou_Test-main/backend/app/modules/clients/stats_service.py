from prisma import Prisma
from app.core.exceptions import CustomException
from app.core.responses import success_response
from datetime import datetime, timedelta

async def get_client_stats(prisma: Prisma):
    try:
        # Compter le nombre total de clients
        total_clients = await prisma.client.count()

        # Compter les clients actifs (ceux qui ont passé des commandes récemment)
        # Pour simplifier, on considère comme actifs les clients créés dans les 30 derniers jours
        thirty_days_ago = datetime.now() - timedelta(days=30)
        clients_actifs = await prisma.client.count(
            where={
                "dateInscription": {
                    "gte": thirty_days_ago
                }
            }
        )

        # Compter les nouveaux clients ce mois
        first_day_of_month = datetime.now().replace(day=1, hour=0, minute=0, second=0, microsecond=0)
        nouveaux_ce_mois = await prisma.client.count(
            where={
                "dateInscription": {
                    "gte": first_day_of_month
                }
            }
        )

        # Calculer le panier moyen (moyenne des montants de commandes)
        commandes = await prisma.commande.find_many(
            select={"montantTotal": True}
        )
        if commandes:
            total_montant = sum(cmd.montantTotal for cmd in commandes if cmd.montantTotal)
            panier_moyen = total_montant / len(commandes) if commandes else 0
        else:
            panier_moyen = 0

        # Compter les gros acheteurs (clients avec plus de 5 commandes)
        gros_acheteurs = await prisma.client.count(
            where={
                "commandes": {
                    "_count": {
                        "gt": 5
                    }
                }
            }
        )

        # Calculer le taux d'attrition (simplifié - clients sans commande depuis 90 jours)
        ninety_days_ago = datetime.now() - timedelta(days=90)
        clients_inactifs = await prisma.client.count(
            where={
                "commandes": {
                    "none": {
                        "dateCreation": {
                            "gte": ninety_days_ago
                        }
                    }
                }
            }
        )
        taux_attrition = (clients_inactifs / total_clients * 100) if total_clients > 0 else 0

        stats = {
            "total_clients": total_clients,
            "clients_actifs": clients_actifs,
            "nouveaux_ce_mois": nouveaux_ce_mois,
            "panier_moyen": round(panier_moyen, 2),
            "gros_acheteurs": gros_acheteurs,
            "taux_attrition": round(taux_attrition, 2)
        }

        return success_response(stats, message="Statistiques clients récupérées avec succès")
    except Exception as e:
        raise CustomException(status_code=500, detail=f"Erreur lors de la récupération des statistiques : {str(e)}")
