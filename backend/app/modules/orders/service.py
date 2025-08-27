"""
service.py - Logique métier des commandes.
"""

from prisma import Prisma
from .schemas import OrderCreate, OrderUpdateStatus, OrderResponse
from .models import StatutCommande


async def create_order(db: Prisma, data: OrderCreate) -> OrderResponse:
    """
    Crée une commande en statut 'A_PREPARER'.
    """
    new_order = await db.commande.create(
        data={
            "clientId": data.client_id,
            "boutiqueId": data.boutique_id,
            "statut": StatutCommande.A_PREPARER.value,
            "total": 0,  # calculé plus tard via lignes
            "commentaire": data.commentaire,
        }
    )
    return OrderResponse(**new_order.dict())


async def update_order_status(db: Prisma, order_id: str, data: OrderUpdateStatus) -> OrderResponse:
    """
    Met à jour le statut d’une commande.
    """
    updated_order = await db.commande.update(
        where={"id": order_id},
        data={"statut": data.statut.value},
    )
    return OrderResponse(**updated_order.dict())


async def get_order_by_id(db: Prisma, order_id: str) -> OrderResponse | None:
    """
    Récupère une commande par son ID.
    """
    order = await db.commande.find_unique(where={"id": order_id})
    if order:
        return OrderResponse(**order.dict())
    return None
