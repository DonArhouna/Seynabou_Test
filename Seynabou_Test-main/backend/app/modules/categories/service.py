from prisma import Prisma
from .schemas import CategorieCreate, CategorieUpdate, CategorieResponse
from app.core.exceptions import CustomException
from app.core.responses import success_response
import logging

logger = logging.getLogger(__name__)

# Alias correct en minuscules
CategorieModel = Prisma().categorieproduit  # <--- corrige ici

# ==========================
# Créer une catégorie
# ==========================
async def create_category(prisma: Prisma, data: CategorieCreate):
    try:
        categorie = await prisma.categorieproduit.create(
            data={
                "nom": data.nom,
                "description": data.description
            }
        )
        response_data = CategorieResponse(
            id=categorie.id,
            nom=categorie.nom,
            description=categorie.description
        )
        return success_response(response_data, message="Catégorie créée avec succès")
    except Exception as e:
        raise CustomException(status_code=500, detail=f"Erreur lors de la création de la catégorie : {str(e)}")

# ==========================
# Mettre à jour une catégorie
# ==========================
async def update_category(prisma: Prisma, category_id: str, data: CategorieUpdate):
    try:
        existing = await prisma.categorieproduit.find_unique(where={"id": category_id})
        if not existing:
            raise CustomException(status_code=404, detail=f"Aucune catégorie trouvée avec l'id {category_id}")

        update_data = data.model_dump(exclude_unset=True)

        categorie = await prisma.categorieproduit.update(
            where={"id": category_id},
            data=update_data
        )
        response_data = CategorieResponse(
            id=categorie.id,
            nom=categorie.nom,
            description=categorie.description
        )
        return success_response(response_data, message="Catégorie mise à jour avec succès")
    except Exception as e:
        if isinstance(e, CustomException):
            raise
        raise CustomException(status_code=500, detail=f"Erreur lors de la mise à jour de la catégorie : {str(e)}")

# ==========================
# Supprimer une catégorie
# ==========================
async def delete_category(prisma: Prisma, category_id: str):
    try:
        existing = await prisma.categorieproduit.find_unique(where={"id": category_id})
        if not existing:
            raise CustomException(status_code=404, detail=f"Aucune catégorie trouvée avec l'id {category_id}")

        await prisma.categorieproduit.delete(where={"id": category_id})
        return success_response(None, message="Catégorie supprimée avec succès")
    except Exception as e:
        if isinstance(e, CustomException):
            raise
        raise CustomException(status_code=500, detail=f"Erreur lors de la suppression de la catégorie : {str(e)}")

# ==========================
# Lister toutes les catégories
# ==========================
async def get_categories(prisma: Prisma):
    try:
        categories = await prisma.categorieproduit.find_many()
        response_list = [
            CategorieResponse(
                id=c.id,
                nom=c.nom,
                description=c.description
            )
            for c in categories
        ]
        return success_response(response_list, message="Liste des catégories")
    except Exception as e:
        raise CustomException(status_code=500, detail=f"Erreur lors de la récupération des catégories : {str(e)}")
