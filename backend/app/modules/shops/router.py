from fastapi import APIRouter, Depends, HTTPException, status
from prisma import Prisma
from app.database import get_prisma
from .schemas import BoutiqueCreate, BoutiqueUpdate, BoutiqueResponse
from . import service
from typing import List
from app.core.responses import ApiResponse

router = APIRouter()

@router.post("/create", response_model=ApiResponse[BoutiqueResponse], status_code=status.HTTP_201_CREATED)
async def create_boutique(data: BoutiqueCreate, prisma: Prisma = Depends(get_prisma)):
    return await service.create_boutique(prisma, data)

@router.get("/", response_model=ApiResponse[List[BoutiqueResponse]])
async def list_boutiques(
    skip: int = 0,
    limit: int = 100,
    prisma: Prisma = Depends(get_prisma)
):
    return await service.get_all_boutiques(prisma, skip, limit)

@router.get("/{boutique_id}", response_model=ApiResponse[BoutiqueResponse])
async def get_boutique(boutique_id: str, prisma: Prisma = Depends(get_prisma)):
    return await service.get_boutique_by_id(prisma, boutique_id)

@router.put("/{boutique_id}", response_model=ApiResponse[BoutiqueResponse])
async def update_boutique(
    boutique_id: str, 
    data: BoutiqueUpdate, 
    prisma: Prisma = Depends(get_prisma)
):
    return await service.update_boutique(prisma, boutique_id, data)

@router.delete("/{boutique_id}")
async def delete_boutique(
    boutique_id: str,
    force: bool = False,
    prisma: Prisma = Depends(get_prisma)
):
    """
    Supprime une boutique.

    - **force**: Si True, supprime également toutes les commandes associées (cascade delete).
               Par défaut False pour éviter les suppressions accidentelles.
    """
    return await service.delete_boutique(prisma, boutique_id, force)
