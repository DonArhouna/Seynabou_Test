"""
router.py - Endpoints FastAPI pour les commandes.
"""

from fastapi import APIRouter, Depends, HTTPException
from prisma import Prisma
from .schemas import OrderCreate, OrderUpdateStatus, OrderResponse
from . import service

router = APIRouter(prefix="/orders", tags=["Orders"])


async def get_db() -> Prisma:
    """
    Fournit une instance Prisma par requête.
    """
    db = Prisma()
    await db.connect()
    try:
        yield db
    finally:
        await db.disconnect()


@router.post("/", response_model=OrderResponse)
async def create_order(data: OrderCreate, db: Prisma = Depends(get_db)):
    return await service.create_order(db, data)


@router.get("/{order_id}", response_model=OrderResponse)
async def get_order(order_id: str, db: Prisma = Depends(get_db)):
    order = await service.get_order_by_id(db, order_id)
    if not order:
        raise HTTPException(status_code=404, detail="Commande introuvable")
    return order


@router.patch("/{order_id}/status", response_model=OrderResponse)
async def update_order_status(order_id: str, data: OrderUpdateStatus, db: Prisma = Depends(get_db)):
    return await service.update_order_status(db, order_id, data)
