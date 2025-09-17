from fastapi import APIRouter, Depends
from app.database import get_prisma
from app.modules.demande_abonnement import service, schemas
from prisma import Prisma
from typing import List
from app.core.responses import ApiResponse

router = APIRouter()


@router.post("/create", response_model=ApiResponse[schemas.DemandeAbonnementResponse])
async def create_demande_abonnement(
    demande: schemas.DemandeAbonnementCreate,
    prisma: Prisma = Depends(get_prisma)
):
    return await service.create_demande(prisma, demande)


@router.get("/", response_model=ApiResponse[List[schemas.DemandeAbonnementResponse]])
async def list_demandes(prisma: Prisma = Depends(get_prisma)):
    return await service.get_demandes(prisma)


@router.get("/{demande_id}", response_model=ApiResponse[schemas.DemandeAbonnementResponse])
async def get_demande(demande_id: str, prisma: Prisma = Depends(get_prisma)):
    return await service.get_demande_by_id(prisma, demande_id)


@router.patch("/{demande_id}", response_model=ApiResponse[schemas.DemandeAbonnementResponse])
async def update_statut(demande_id: str, statut: str, prisma: Prisma = Depends(get_prisma)):
    return await service.update_statut(prisma, demande_id, statut)
