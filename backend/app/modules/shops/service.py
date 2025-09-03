
from prisma import Prisma
from .schemas import BoutiqueCreate, BoutiqueUpdate, BoutiqueResponse
from app.core.exceptions import CustomException
from app.core.responses import success_response
from typing import List, Optional
import logging

logger = logging.getLogger(__name__)

async def create_boutique(prisma: Prisma, data: BoutiqueCreate):
    """
    Crée une nouvelle boutique
    """
    try:
        boutique_data = {
            "nom": data.nom,
            "adresse": data.adresse,
            "email": data.email,
            "telephone": data.telephone,
            "logo": data.logo,
            "secteurActiviteId": data.secteur_activite_id
        }
        
        boutique = await prisma.boutique.create(
            data=boutique_data,
            include={
                "secteurActivite": True,
                "abonnement": True
            }
        )
        
        boutique_response = BoutiqueResponse.model_validate(boutique, from_attributes=True)
        return success_response(boutique_response, message="Boutique créée avec succès")
    except Exception as e:
        raise CustomException(status_code=500, detail=f"Erreur lors de la création de la boutique : {str(e)}")

async def get_boutique_by_id(prisma: Prisma, boutique_id: str):
    """
    Récupère une boutique par son ID
    """
    try:
        boutique = await prisma.boutique.find_unique(
            where={"id": boutique_id},
            include={
                "secteurActivite": True,
                "abonnement": True
            }
        )
        
        if not boutique:
            raise CustomException(status_code=404, detail=f"Aucune boutique trouvée avec l'id {boutique_id}")
        
        boutique_response = BoutiqueResponse.model_validate(boutique, from_attributes=True)
        return success_response(boutique_response, message="Boutique récupérée avec succès")
    except Exception as e:
        if isinstance(e, CustomException):
            raise
        raise CustomException(status_code=500, detail=f"Erreur lors de la récupération de la boutique : {str(e)}")

async def get_all_boutiques(prisma: Prisma, skip: int = 0, limit: int = 100):
    """
    Liste toutes les boutiques
    """
    try:
        boutiques = await prisma.boutique.find_many(
            skip=skip,
            take=limit,
            include={
                "secteurActivite": True,
                "abonnement": True
            },
            order={"dateCreation": "desc"}
        )
        
        boutiques_response = [BoutiqueResponse.model_validate(b, from_attributes=True) for b in boutiques]
        return success_response(boutiques_response, message="Liste des boutiques récupérée avec succès")
    except Exception as e:
        raise CustomException(status_code=500, detail=f"Erreur lors de la récupération des boutiques : {str(e)}")

async def update_boutique(prisma: Prisma, boutique_id: str, data: BoutiqueUpdate):
    """
    Met à jour les informations d'une boutique
    """
    try:
        # Vérifie d'abord si la boutique existe pour retourner une 404 si besoin
        existing_boutique = await prisma.boutique.find_unique(where={"id": boutique_id})
        if not existing_boutique:
            raise CustomException(status_code=404, detail=f"Aucune boutique trouvée avec l'id {boutique_id}")

        update_data = data.model_dump(exclude_unset=True)
        
        if not update_data:
            raise CustomException(status_code=400, detail="Aucune donnée à mettre à jour")
        
        # Gérer la conversion de snake_case vers camelCase pour Prisma
        if "secteur_activite_id" in update_data:
            update_data["secteurActiviteId"] = update_data.pop("secteur_activite_id")
        
        boutique = await prisma.boutique.update(
            where={"id": boutique_id},
            data=update_data,
            include={
                "secteurActivite": True,
                "abonnement": True
            }
        )
        
        boutique_response = BoutiqueResponse.model_validate(boutique, from_attributes=True)
        return success_response(boutique_response, message="Boutique mise à jour avec succès")
    except Exception as e:
        if isinstance(e, CustomException):
            raise
        raise CustomException(status_code=500, detail=f"Erreur lors de la mise à jour de la boutique : {str(e)}")

async def delete_boutique(prisma: Prisma, boutique_id: str, force: bool = False):
    """
    Supprime une boutique

    Args:
        prisma: Instance de la base de données
        boutique_id: ID de la boutique à supprimer
        force: Si True, supprime également toutes les commandes associées (cascade delete)
    """
    try:
        existing_boutique = await prisma.boutique.find_unique(where={"id": boutique_id})
        if not existing_boutique:
            raise CustomException(status_code=404, detail=f"Aucune boutique trouvée avec l'id {boutique_id}")

        # Vérifier s'il y a des commandes associées à cette boutique
        associated_orders_count = await prisma.commande.count(
            where={"boutiqueId": boutique_id}
        )

        logger.info(f"Vérification des commandes pour la boutique {boutique_id}: {associated_orders_count} commande(s) trouvée(s)")

        if associated_orders_count > 0 and not force:
            # Il y a des commandes associées et force=False, on empêche la suppression
            raise CustomException(
                status_code=409,  # Conflict
                detail=f"Impossible de supprimer la boutique car elle contient {associated_orders_count} commande(s). "
                       f"Utilisez force=true pour supprimer également toutes les commandes associées, "
                       f"ou supprimez d'abord les commandes manuellement."
            )

        if force and associated_orders_count > 0:
            # Récupérer les IDs des commandes pour la suppression en cascade
            associated_orders = await prisma.commande.find_many(
                where={"boutiqueId": boutique_id}
            )

            logger.info(f"Suppression en cascade de {len(associated_orders)} commande(s) associée(s) à la boutique {boutique_id}")

            # Supprimer les lignes de commande d'abord
            for order in associated_orders:
                await prisma.lignecommande.delete_many(
                    where={"commandeId": order.id}
                )

            # Puis supprimer les commandes
            await prisma.commande.delete_many(
                where={"boutiqueId": boutique_id}
            )



        # Enfin, supprimer la boutique
        await prisma.boutique.delete(
            where={"id": boutique_id}
        )

        message = "Boutique supprimée avec succès"
        if force and associated_orders_count > 0:
            message += f" (suppression en cascade de {associated_orders_count} commande(s))"

        return success_response(None, message=message)

    except Exception as e:
        if isinstance(e, CustomException):
            raise
        raise CustomException(status_code=500, detail=f"Erreur lors de la suppression de la boutique : {str(e)}")
