from prisma import Prisma
from app.modules.reference.schemas import (
    SecteurActiviteResponse, TypeAbonnementResponse, CanauxVente,
    SecteurActiviteCreate, TypeAbonnementCreate, CanalVenteCreate
)
from app.core.exceptions import CustomException

# --- Secteur ---
async def create_secteur(prisma: Prisma, data: SecteurActiviteCreate):
    try:
        return await prisma.secteuractivite.create(data=data.dict())
    except Exception as e:
        raise CustomException(status_code=400, detail=f"Erreur création secteur : {str(e)}")
async def get_secteurs(prisma: Prisma):
    try:
        secteurs = await prisma.secteuractivite.find_many()

        return secteurs
    except Exception as e:
        raise CustomException(status_code=500, detail=f"Erreur récupération secteurs : {str(e)}")


# --- TypeAbonnement ---
async def create_type_abonnement(prisma: Prisma, data: TypeAbonnementCreate):
    try:
        return await prisma.typeabonnement.create(data=data.dict())
    except Exception as e:
        raise CustomException(status_code=400, detail=f"Erreur création type abonnement : {str(e)}")

async def get_types_abonnement(prisma: Prisma):
    try:
        typeAbon= await prisma.typeabonnement.find_many()
       
        return typeAbon
    except Exception as e:
        raise CustomException(status_code=500, detail=f"Erreur récupération types abonnement : {str(e)}")


# --- CanalVente ---
async def create_canal_vente(prisma: Prisma, data: CanalVenteCreate):
    try:
        return await prisma.canalvente.create(data=data.dict())
    except Exception as e:
        raise CustomException(status_code=400, detail=f"Erreur création canal vente : {str(e)}")

async def get_canaux_vente():
    try:
        return list(CanauxVente)
    except Exception as e:
        raise CustomException(status_code=500, detail=f"Erreur récupération canaux vente : {str(e)}")
