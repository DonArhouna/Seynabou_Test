"""
router.py - Endpoints FastAPI pour les commandes avec workflow complet.
"""

from fastapi import APIRouter, Depends, HTTPException, status
from prisma import Prisma
from app.database import get_prisma
from .schemas import OrderCreate, OrderUpdateStatus, OrderResponse
from . import service
from typing import List, Dict
from app.core.responses import ApiResponse

router = APIRouter()


@router.post("/", response_model=ApiResponse[OrderResponse], status_code=status.HTTP_201_CREATED)
async def create_order(data: OrderCreate, db: Prisma = Depends(get_prisma)):
    """
    Crée une nouvelle commande avec validation complète du workflow.
    Valide l'existence du client, de la boutique, du stock des produits,
    calcule automatiquement le total et décrémente le stock.
    """
    order = await service.create_order(db, data)
    return ApiResponse(success=True, message="Commande créée avec succès", data=order)


@router.get("/stats", response_model=Dict[str, int])
async def get_orders_stats(db: Prisma = Depends(get_prisma)):
    """
    Récupère les statistiques des commandes.
    """
    return await service.get_orders_stats(db)


@router.get("/{order_id}", response_model=ApiResponse[OrderResponse])
async def get_order(order_id: str, db: Prisma = Depends(get_prisma)):
    """
    Récupère une commande par son ID avec toutes les relations (lignes, client, boutique).
    """
    order = await service.get_order_by_id(db, order_id)
    if not order:
        raise HTTPException(status_code=404, detail="Commande introuvable")
    return ApiResponse(success=True, message="Commande récupérée avec succès", data=order)


@router.patch("/{order_id}/status", response_model=ApiResponse[OrderResponse])
async def update_order_status(order_id: str, data: OrderUpdateStatus, db: Prisma = Depends(get_prisma)):
    """
    Met à jour le statut d'une commande avec validation des transitions d'état.
    Transitions valides:
    - A_PREPARER -> EN_COURS ou ANNULEE
    - EN_COURS -> LIVREE ou ANNULEE
    - LIVREE et ANNULEE sont des états finaux
    """
    order = await service.update_order_status(db, order_id, data)
    return ApiResponse(success=True, message="Statut de la commande mis à jour avec succès", data=order)


@router.delete("/{order_id}/cancel", response_model=ApiResponse[OrderResponse])
async def cancel_order(order_id: str, db: Prisma = Depends(get_prisma)):
    """
    Annule une commande et remet automatiquement le stock en place.
    Impossible d'annuler une commande déjà livrée.
    """
    order = await service.cancel_order(db, order_id)
    return ApiResponse(success=True, message="Commande annulée avec succès", data=order)


@router.get("/", response_model=List[OrderResponse])
async def get_orders(
    skip: int = 0,
    limit: int = 100,
    db: Prisma = Depends(get_prisma)
):
    """
    Récupère la liste de toutes les commandes avec pagination.
    """
    return await service.get_orders_list(db, skip, limit)


@router.get("/client/{client_id}", response_model=ApiResponse[List[OrderResponse]])
async def get_client_orders(
    client_id: str,
    skip: int = 0,
    limit: int = 100,
    db: Prisma = Depends(get_prisma)
):
    """
    Récupère l'historique des commandes d'un client.
    Utile pour l'API Clients.
    """
    return await service.get_orders_by_client(db, client_id, skip, limit)



