from fastapi import APIRouter, Depends
from app.database import get_prisma
from prisma import Prisma
from app.modules.reference import service, schemas

router = APIRouter()


# Création d’un secteur
@router.post("/secteurs/create", response_model=schemas.SecteurActiviteResponse)
async def create_secteur_activite(
    secteur: schemas.SecteurActiviteCreate,
    prisma: Prisma = Depends(get_prisma)
):
    return await service.create_secteur(prisma, secteur)

@router.get("/secteurs", response_model=list[schemas.SecteurActiviteResponse])
async def list_secteurs(prisma: Prisma = Depends(get_prisma)):
    return await service.get_secteurs(prisma)


# Création d’un type d’abonnement
@router.post("/types-abonnement/create", response_model=schemas.TypeAbonnementResponse)
async def create_type_abonnement_endpoint(
    type_abonnement: schemas.TypeAbonnementCreate,
    prisma: Prisma = Depends(get_prisma)
):
    return await service.create_type_abonnement(prisma, type_abonnement)

@router.get("/types-abonnement", response_model=list[schemas.TypeAbonnementResponse])
async def list_types_abonnement(prisma: Prisma = Depends(get_prisma)):
    return await service.get_types_abonnement(prisma)

# Création d’un canal de vente
@router.post("/canaux-vente/create", response_model=schemas.CanalVenteResponse)
async def add_canal_vente(
    canal: schemas.CanalVenteCreate,
    prisma: Prisma = Depends(get_prisma)
):
    return await service.create_canal_vente(prisma, canal)

@router.get("/canaux-vente", response_model=list[schemas.CanauxVente])
async def list_canaux_vente():
    return await service.get_canaux_vente()
