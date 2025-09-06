from prisma import Prisma
from app.modules.reference.schemas import (
    SecteurActiviteResponse, TypeAbonnementResponse, CanauxVente,
    SecteurActiviteCreate, TypeAbonnementCreate, CanalVenteCreate
)
from app.core.exceptions import CustomException
from app.core.responses import success_response


# --- Secteur ---
async def create_secteur(prisma: Prisma, data: SecteurActiviteCreate):
    try:
        secteur = await prisma.secteuractivite.create(data=data.dict())
        return success_response(secteur, message="Secteur créé avec succès")
    except Exception as e:
        raise CustomException(status_code=400, detail=f"Erreur création secteur : {str(e)}")


async def get_secteurs(prisma: Prisma):
    try:
        secteurs = await prisma.secteuractivite.find_many()
        return success_response(secteurs, message="Liste des secteurs récupérée avec succès")
    except Exception as e:
        raise CustomException(status_code=500, detail=f"Erreur récupération secteurs : {str(e)}")


# --- TypeAbonnement ---
async def create_type_abonnement(prisma: Prisma, data: TypeAbonnementCreate):
    try:
        type_abon = await prisma.typeabonnement.create(data=data.dict())
        return success_response(type_abon, message="Type d’abonnement créé avec succès")
    except Exception as e:
        raise CustomException(status_code=400, detail=f"Erreur création type abonnement : {str(e)}")


async def get_types_abonnement(prisma: Prisma):
    try:
        type_abon = await prisma.typeabonnement.find_many()
        return success_response(type_abon, message="Types d’abonnements récupérés avec succès")
    except Exception as e:
        raise CustomException(status_code=500, detail=f"Erreur récupération types abonnement : {str(e)}")


# --- CanalVente ---
async def create_canal_vente(prisma: Prisma, data: CanalVenteCreate):
    try:
        canal = await prisma.canalvente.create(data=data.dict())
        return success_response(canal, message="Canal de vente créé avec succès")
    except Exception as e:
        raise CustomException(status_code=400, detail=f"Erreur création canal vente : {str(e)}")


async def get_canaux_vente():
    try:
        return success_response(list(CanauxVente), message="Liste des canaux de vente récupérée avec succès")
    except Exception as e:
        raise CustomException(status_code=500, detail=f"Erreur récupération canaux vente : {str(e)}")
