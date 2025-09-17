from prisma import Prisma
from app.modules.demande_abonnement.schemas import DemandeAbonnementCreate
from app.core.exceptions import CustomException
from app.core.responses import success_response


async def create_demande(prisma: Prisma, data: DemandeAbonnementCreate):
    try:
        canaux = data.canauxVente or []
        demande_data = data.dict(exclude={"canauxVente"}, exclude_unset=True)

        demande = await prisma.demandeabonnement.create(
            data={
                **demande_data,
                "statut": "EN_ATTENTE",
                "accepteCGU": True  
            }
        )

        if canaux:
            for canal in canaux:
                await prisma.canalvente.create(
                    data={
                        "canal": canal,
                        "demandeAbonnementId": demande.id
                    }
                )

        return success_response(demande, message="Demande créée avec succès")

    except Exception as e:
        raise CustomException(f"Erreur lors de la création de la demande : {str(e)}")



async def get_demandes(prisma: Prisma):
    try:
        demandes = await prisma.demandeabonnement.find_many()
        return success_response(demandes, message="Liste des demandes récupérée avec succès")
    except Exception as e:
        raise CustomException(f"Erreur lors de la récupération des demandes : {str(e)}")


async def get_demande_by_id(prisma: Prisma, demande_id: str):
    try:
        demande = await prisma.demandeabonnement.find_unique(where={"id": demande_id})
        if not demande:
            raise CustomException(f"Aucune demande trouvée avec l'id {demande_id}")
        return success_response(demande, message="Demande récupérée avec succès")
    except Exception as e:
        raise CustomException(f"Erreur lors de la récupération de la demande : {str(e)}")


async def update_statut(prisma: Prisma, demande_id: str, statut: str):
    try:
        demande = await prisma.demandeabonnement.update(
            where={"id": demande_id},
            data={"statut": statut}
        )
        return success_response(demande, message="Statut mis à jour avec succès")
    except Exception as e:
        raise CustomException(f"Erreur lors de la mise à jour du statut : {str(e)}")
