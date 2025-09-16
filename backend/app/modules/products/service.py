from prisma import Prisma
from .schemas import ProduitCreate, ProduitUpdate, ProduitResponse
from app.core.exceptions import CustomException
from app.core.responses import success_response
import logging
import cloudinary
import cloudinary.uploader
from app.core.config import CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET

logger = logging.getLogger(__name__)

# Configurer Cloudinary
cloudinary.config(
    cloud_name=CLOUDINARY_CLOUD_NAME,
    api_key=CLOUDINARY_API_KEY,
    api_secret=CLOUDINARY_API_SECRET
)

# ==========================
# Créer un produit avec image
# ==========================
async def create_product_with_image(prisma: Prisma, data: ProduitCreate, file: bytes = None):
    """
    Crée un produit et upload l'image sur Cloudinary si fournie
    """
    try:
        image_url = None
        if file:
            result = cloudinary.uploader.upload(
                file,
                folder="produits"
            )
            image_url = result.get("secure_url")

        produit_data = {
            "nom": data.nom,
            "description": data.description,
            "prixUnitaire": data.prix_unitaire,
            "image": image_url or "",
            "stock": data.stock,
            "seuilAlerte": data.seuil_alerte,
            "actif": data.actif,
            "categorieId": data.categorie_id,
            "boutiqueId": data.boutique_id
        }

        produit = await prisma.produit.create(data=produit_data)

        # Mapper les champs pour le response model
        response_data = ProduitResponse(
            id=produit.id,
            nom=produit.nom,
            description=produit.description,
            prix_unitaire=produit.prixUnitaire,
            image=produit.image,
            stock=produit.stock,
            seuil_alerte=produit.seuilAlerte,
            actif=produit.actif,
            date_creation=produit.dateCreation,
            categorie_id=produit.categorieId,
            boutique_id=produit.boutiqueId
        )

        return success_response(response_data, message="Produit créé avec succès")

    except Exception as e:
        raise CustomException(status_code=500, detail=f"Erreur lors de la création du produit : {str(e)}")


# ==========================
# Mettre à jour un produit
# ==========================
async def update_product(prisma: Prisma, product_id: str, data: ProduitUpdate):
    """
    Met à jour les informations d'un produit
    """
    try:
        existing_product = await prisma.produit.find_unique(where={"id": product_id})
        if not existing_product:
            raise CustomException(status_code=404, detail=f"Aucun produit trouvé avec l'id {product_id}")

        update_data = data.model_dump(exclude_unset=True)

        # Conversion snake_case -> camelCase pour Prisma
        if "prix_unitaire" in update_data:
            update_data["prixUnitaire"] = update_data.pop("prix_unitaire")
        if "seuil_alerte" in update_data:
            update_data["seuilAlerte"] = update_data.pop("seuil_alerte")
        if "categorie_id" in update_data:
            update_data["categorieId"] = update_data.pop("categorie_id")
        if "boutique_id" in update_data:
            update_data["boutiqueId"] = update_data.pop("boutique_id")

        produit = await prisma.produit.update(
            where={"id": product_id},
            data=update_data
        )

        response_data = ProduitResponse(
            id=produit.id,
            nom=produit.nom,
            description=produit.description,
            prix_unitaire=produit.prixUnitaire,
            image=produit.image,
            stock=produit.stock,
            seuil_alerte=produit.seuilAlerte,
            actif=produit.actif,
            date_creation=produit.dateCreation,
            categorie_id=produit.categorieId,
            boutique_id=produit.boutiqueId
        )

        return success_response(response_data, message="Produit mis à jour avec succès")
    except Exception as e:
        if isinstance(e, CustomException):
            raise
        raise CustomException(status_code=500, detail=f"Erreur lors de la mise à jour du produit : {str(e)}")


# ==========================
# Supprimer un produit
# ==========================
async def delete_product(prisma: Prisma, product_id: str):
    """
    Supprime un produit
    """
    try:
        existing_product = await prisma.produit.find_unique(where={"id": product_id})
        if not existing_product:
            raise CustomException(status_code=404, detail=f"Aucun produit trouvé avec l'id {product_id}")

        await prisma.produit.delete(where={"id": product_id})
        return success_response(None, message="Produit supprimé avec succès")
    except Exception as e:
        if isinstance(e, CustomException):
            raise
        raise CustomException(status_code=500, detail=f"Erreur lors de la suppression du produit : {str(e)}")


# ==========================
# Lister tous les produits
# ==========================
async def get_all_products(prisma: Prisma):
    produits = await prisma.produit.find_many()
    response_list = [
        ProduitResponse(
            id=p.id,
            nom=p.nom,
            description=p.description,
            prix_unitaire=p.prixUnitaire,
            image=p.image,
            stock=p.stock,
            seuil_alerte=p.seuilAlerte,
            actif=p.actif,
            date_creation=p.dateCreation,
            categorie_id=p.categorieId,
            boutique_id=p.boutiqueId
        )
        for p in produits
    ]
    return success_response(response_list, message="Liste des produits")
