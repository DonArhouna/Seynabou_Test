from prisma import Prisma
from app.modules.demande_abonnement.schemas import DemandeAbonnementCreate
from app.core.exceptions import CustomException

async def create_demande(prisma: Prisma, data: DemandeAbonnementCreate):
    try:
        return await prisma.demandeabonnement.create(data=data.dict())
    except Exception as e:
        raise CustomException(f"Erreur lors de la création de la demande : {str(e)}")

async def get_demandes(prisma: Prisma):
    try:
        return await prisma.demandeabonnement.find_many()
    except Exception as e:
        raise CustomException(f"Erreur lors de la récupération des demandes : {str(e)}")

async def get_demande_by_id(prisma: Prisma, demande_id: str):
    try:
        demande = await prisma.demandeabonnement.find_unique(where={"id": demande_id})
        if not demande:
            raise CustomException(f"Aucune demande trouvée avec l'id {demande_id}")
        return demande
    except Exception as e:
        raise CustomException(f"Erreur lors de la récupération de la demande : {str(e)}")

async def update_statut(prisma: Prisma, demande_id: str, statut: str):
    try:
        return await prisma.demandeabonnement.update(
            where={"id": demande_id},
            data={"statut": statut}
        )
    except Exception as e:
        raise CustomException(f"Erreur lors de la mise à jour du statut : {str(e)}")

