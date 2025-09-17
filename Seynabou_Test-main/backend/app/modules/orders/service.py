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


async def get_orders_list(db: Prisma, skip: int = 0, limit: int = 100) -> List[OrderResponse]:
    """
    Récupère la liste de toutes les commandes avec pagination.
    """
    try:
        orders = await db.commande.find_many(
            skip=skip,
            take=limit,
            include={
                "lignes": {
                    "include": {
                        "produit": True
                    }
                },
                "client": True,
                "boutique": True,
                "livraison": {
                    "include": {
                        "livreur": {
                            "include": {
                                "user": True
                            }
                        }
                    }
                }
            },
            order={"dateCreation": "desc"}
        )

        # Build response dicts with livreur
        order_responses = []
        for order in orders:
            order_dict = {
                "id": order.id,
                "client_id": order.clientId,
                "boutique_id": order.boutiqueId,
                "statut": order.statut,
                "total": order.total,
                "date_creation": order.dateCreation,
                "commentaire": order.commentaire,
                "lignes": order.lignes,
                "client": order.client,
                "livreur": {
                    "nom": order.livraison.livreur.user.nom
                } if order.livraison and order.livraison.livreur else None
            }
            order_responses.append(OrderResponse.model_validate(order_dict, from_attributes=True))

        return order_responses

    except Exception as e:
        raise CustomException(status_code=500, detail=f"Erreur lors de la récupération des commandes: {str(e)}")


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


async def get_orders_stats(db: Prisma) -> Dict[str, int]:
    """
    Récupère les statistiques des commandes.
    """
    try:
        print("DEBUG: Starting get_orders_stats")

        # Commandes en attente
        en_attente = await db.commande.count(where={"statut": StatutCommande.A_PREPARER.value})
        print(f"DEBUG: en_attente = {en_attente}")

        # Commandes en livraison
        en_livraison = await db.commande.count(where={"statut": StatutCommande.EN_COURS.value})
        print(f"DEBUG: en_livraison = {en_livraison}")

        # Commandes livrées
        livrees = await db.commande.count(where={"statut": StatutCommande.LIVREE.value})
        print(f"DEBUG: livrees = {livrees}")

        # Commandes annulées
        annulees = await db.commande.count(where={"statut": StatutCommande.ANNULEE.value})
        print(f"DEBUG: annulees = {annulees}")

        # Total commandes
        total_commandes = en_attente + en_livraison + livrees + annulees
        print(f"DEBUG: total_commandes = {total_commandes}")

        # Revenus totaux (simplifié pour l'instant)
        all_orders = await db.commande.find_many()
        total_revenue = sum(order.total for order in all_orders)
        print(f"DEBUG: total_revenue = {total_revenue}")

        result = {
            "commandes_du_jour": 0,  # Temporairement à 0
            "commandes_en_attente": en_attente,
            "commandes_en_livraison": en_livraison,
            "livrees": livrees,
            "commandes_annulees": annulees,
            "revenus_du_mois": int(total_revenue),  # Conversion en int pour compatibilité
        }
        print(f"DEBUG: Returning result = {result}")

        return result

    except Exception as e:
        print(f"DEBUG: Exception in get_orders_stats: {e}")
        raise CustomException(status_code=500, detail=f"Erreur lors de la récupération des statistiques: {str(e)}")
