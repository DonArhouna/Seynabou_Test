"""
service.py - Logique métier des commandes avec workflow.
"""

from prisma import Prisma
from .schemas import OrderCreate, OrderUpdateStatus, OrderResponse
from .models import StatutCommande
from app.core.exceptions import CustomException
from typing import Dict, List


# Définition des transitions d'états valides
VALID_TRANSITIONS = {
    StatutCommande.A_PREPARER: [StatutCommande.EN_COURS, StatutCommande.ANNULEE],
    StatutCommande.EN_COURS: [StatutCommande.LIVREE, StatutCommande.ANNULEE],
    StatutCommande.LIVREE: [],  # État final
    StatutCommande.ANNULEE: []  # État final
}


async def validate_client_exists(db: Prisma, client_id: str) -> None:
    """Valide que le client existe."""
    client = await db.client.find_unique(where={"id": client_id})
    if not client:
        raise CustomException(status_code=404, detail=f"Client avec ID {client_id} introuvable")


async def validate_boutique_exists(db: Prisma, boutique_id: str) -> None:
    """Valide que la boutique existe."""
    boutique = await db.boutique.find_unique(where={"id": boutique_id})
    if not boutique:
        raise CustomException(status_code=404, detail=f"Boutique avec ID {boutique_id} introuvable")


async def validate_product_stock(db: Prisma, product_id: str, quantity: int) -> None:
    """Valide que le produit existe et a suffisamment de stock."""
    product = await db.produit.find_unique(where={"id": product_id})
    if not product:
        raise CustomException(status_code=404, detail=f"Produit avec ID {product_id} introuvable")

    if product.stock < quantity:
        raise CustomException(
            status_code=400,
            detail=f"Stock insuffisant pour le produit {product.nom}. Disponible: {product.stock}, demandé: {quantity}"
        )


async def decrement_product_stock(db: Prisma, product_id: str, quantity: int) -> None:
    """Décrémente le stock d'un produit."""
    await db.produit.update(
        where={"id": product_id},
        data={"stock": {"decrement": quantity}}
    )


async def calculate_order_total(lines: List[Dict]) -> float:
    """Calcule le total d'une commande à partir des lignes."""
    total = 0.0
    for line in lines:
        total += line["quantite"] * line["prixUnitaire"]
    return total


async def validate_status_transition(current_status: StatutCommande, new_status: StatutCommande) -> None:
    """Valide qu'une transition d'état est autorisée."""
    if new_status not in VALID_TRANSITIONS[current_status]:
        raise CustomException(
            status_code=400,
            detail=f"Transition invalide: {current_status.value} -> {new_status.value}"
        )


async def create_order(db: Prisma, data: OrderCreate) -> OrderResponse:
    """
    Crée une commande avec validation complète et workflow.
    """
    try:
        # Validation des entités
        await validate_client_exists(db, data.client_id)
        await validate_boutique_exists(db, data.boutique_id)

        # Validation du stock pour chaque ligne
        for line in data.lignes:
            await validate_product_stock(db, line.produit_id, line.quantite)

        # Calcul du total
        total = sum(line.quantite * line.prix_unitaire for line in data.lignes)

        # Création de la commande
        new_order = await db.commande.create(
            data={
                "clientId": data.client_id,
                "boutiqueId": data.boutique_id,
                "statut": StatutCommande.A_PREPARER.value,
                "total": total,
                "commentaire": data.commentaire,
                "lignes": {
                    "create": [
                        {
                            "produitId": line.produit_id,
                            "quantite": line.quantite,
                            "prixUnitaire": line.prix_unitaire,
                            "totalLigne": line.quantite * line.prix_unitaire
                        }
                        for line in data.lignes
                    ]
                }
            },
            include={
                "lignes": {
                    "include": {
                        "produit": True
                    }
                },
                "client": True,
                "boutique": True
            }
        )

        # Décrément du stock après création réussie
        for line in data.lignes:
            await decrement_product_stock(db, line.produit_id, line.quantite)

        return OrderResponse.model_validate(new_order, from_attributes=True)

    except Exception as e:
        if isinstance(e, CustomException):
            raise
        raise CustomException(status_code=500, detail=f"Erreur lors de la création de la commande: {str(e)}")


async def update_order_status(db: Prisma, order_id: str, data: OrderUpdateStatus) -> OrderResponse:
    """
    Met à jour le statut d'une commande avec validation des transitions.
    """
    try:
        # Récupération de la commande actuelle
        order = await db.commande.find_unique(where={"id": order_id})
        if not order:
            raise CustomException(status_code=404, detail=f"Commande avec ID {order_id} introuvable")

        current_status = StatutCommande(order.statut)

        # Validation de la transition
        await validate_status_transition(current_status, data.statut)

        # Mise à jour du statut
        updated_order = await db.commande.update(
            where={"id": order_id},
            data={"statut": data.statut.value},
            include={
                "lignes": {
                    "include": {
                        "produit": True
                    }
                },
                "client": True,
                "boutique": True
            }
        )

        return OrderResponse.model_validate(updated_order, from_attributes=True)

    except Exception as e:
        if isinstance(e, CustomException):
            raise
        raise CustomException(status_code=500, detail=f"Erreur lors de la mise à jour du statut: {str(e)}")


async def get_order_by_id(db: Prisma, order_id: str) -> OrderResponse | None:
    """
    Récupère une commande par son ID avec toutes les relations.
    """
    try:
        order = await db.commande.find_unique(
            where={"id": order_id},
            include={
                "lignes": {
                    "include": {
                        "produit": True
                    }
                },
                "client": True,
                "boutique": True
            }
        )
        if order:
            return OrderResponse.model_validate(order, from_attributes=True)
        return None
    except Exception as e:
        raise CustomException(status_code=500, detail=f"Erreur lors de la récupération de la commande: {str(e)}")


async def get_orders_by_client(db: Prisma, client_id: str, skip: int = 0, limit: int = 100) -> List[OrderResponse]:
    """
    Récupère l'historique des commandes d'un client.
    """
    try:
        orders = await db.commande.find_many(
            where={"clientId": client_id},
            skip=skip,
            take=limit,
            include={
                "lignes": {
                    "include": {
                        "produit": True
                    }
                },
                "boutique": True
            },
            order={"dateCreation": "desc"}
        )

        return [OrderResponse.model_validate(order, from_attributes=True) for order in orders]

    except Exception as e:
        raise CustomException(status_code=500, detail=f"Erreur lors de la récupération des commandes: {str(e)}")


async def cancel_order(db: Prisma, order_id: str) -> OrderResponse:
    """
    Annule une commande et remet le stock en place.
    """
    try:
        # Récupération de la commande avec ses lignes
        order = await db.commande.find_unique(
            where={"id": order_id},
            include={"lignes": True}
        )

        if not order:
            raise CustomException(status_code=404, detail=f"Commande avec ID {order_id} introuvable")

        current_status = StatutCommande(order.statut)

        # Validation: ne peut annuler que si pas déjà livrée
        if current_status == StatutCommande.LIVREE:
            raise CustomException(status_code=400, detail="Impossible d'annuler une commande déjà livrée")

        # Remise en stock des produits
        for line in order.lines:
            await db.produit.update(
                where={"id": line.produitId},
                data={"stock": {"increment": line.quantite}}
            )

        # Mise à jour du statut
        updated_order = await db.commande.update(
            where={"id": order_id},
            data={"statut": StatutCommande.ANNULEE.value},
            include={
                "lignes": {
                    "include": {
                        "produit": True
                    }
                },
                "client": True,
                "boutique": True
            }
        )

        return OrderResponse.model_validate(updated_order, from_attributes=True)

    except Exception as e:
        if isinstance(e, CustomException):
            raise
        raise CustomException(status_code=500, detail=f"Erreur lors de l'annulation de la commande: {str(e)}")
