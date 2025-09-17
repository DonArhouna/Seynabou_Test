import logging
from decimal import Decimal
from typing import List, Optional
from prisma import Prisma
import cloudinary
import cloudinary.uploader

from .schemas import ProduitCreate, ProduitUpdate, ProduitResponse
from app.core.exceptions import CustomException
from app.core.responses import success_response

from app.core.config import CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET

logger = logging.getLogger(__name__)

# configure cloudinary
cloudinary.config(
    cloud_name=CLOUDINARY_CLOUD_NAME,
    api_key=CLOUDINARY_API_KEY,
    api_secret=CLOUDINARY_API_SECRET
)


def _map_prisma_produit_to_dict(p) -> dict:
    """
    Mappe un objet Produit retourné par Prisma (camelCase) vers
    le dict attendu par les schemas Pydantic (snake_case).
    On essaie chaque attribut en snake_case puis camelCase (tolérance).
    """
    if p is None:
        return {}

    return {
        "id": getattr(p, "id", None),
        "nom": getattr(p, "nom", None),
        "description": getattr(p, "description", None),
        # prix_unitaire : esseye snake_case puis camelCase
        "prix_unitaire": getattr(p, "prix_unitaire", None) or getattr(p, "prixUnitaire", None),
        "image": getattr(p, "image", None),
        "stock": getattr(p, "stock", None),
        "seuil_alerte": getattr(p, "seuil_alerte", None) or getattr(p, "seuilAlerte", None),
        "actif": getattr(p, "actif", None),
        "date_creation": getattr(p, "date_creation", None) or getattr(p, "dateCreation", None),
        "categorie_id": getattr(p, "categorie_id", None) or getattr(p, "categorieId", None),
        "boutique_id": getattr(p, "boutique_id", None) or getattr(p, "boutiqueId", None),
    }


# ==========================
# Créer un produit (avec image optionnelle)
# ==========================
async def create_product_with_image(prisma: Prisma, data: ProduitCreate, file_bytes: Optional[bytes] = None):
    try:
        image_url = None
        if file_bytes:
            # upload sur Cloudinary
            result = cloudinary.uploader.upload(file_bytes, folder="produits")
            image_url = result.get("secure_url")

        # Préparer les champs pour Prisma (camelCase attendu)
        produit_data = {
            "nom": data.nom,
            "description": data.description,
            "prixUnitaire": Decimal(data.prix_unitaire) if data.prix_unitaire is not None else None,
            "image": image_url or data.image or "",
            "stock": data.stock,
            "seuilAlerte": data.seuil_alerte,
            "actif": data.actif,
            "categorieId": data.categorie_id,
            "boutiqueId": data.boutique_id,
        }

        produit = await prisma.produit.create(data=produit_data)

        # Mapper l'objet Prisma en dict snake_case puis valider
        produit_dict = _map_prisma_produit_to_dict(produit)
        produit_out = ProduitResponse.model_validate(produit_dict)

        return success_response(produit_out, message="Produit créé avec succès")
    except Exception as e:
        logger.exception("Erreur création produit")
        raise CustomException(status_code=500, detail=f"Erreur lors de la création du produit : {e}")


# ==========================
# Lister tous les produits
# ==========================
async def get_all_products(prisma: Prisma, skip: int = 0, limit: int = 100):
    try:
        produits = await prisma.produit.find_many(skip=skip, take=limit, order={"dateCreation": "desc"})
        results = []
        for p in produits:
            d = _map_prisma_produit_to_dict(p)
            results.append(ProduitResponse.model_validate(d))
        return success_response(results, message="Liste des produits récupérée")
    except Exception as e:
        logger.exception("Erreur récupération produits")
        raise CustomException(status_code=500, detail=f"Erreur lors de la récupération des produits : {e}")


# ==========================
# Récupérer un produit par ID
# ==========================
async def get_product_by_id(prisma: Prisma, product_id: str):
    try:
        produit = await prisma.produit.find_unique(where={"id": product_id})
        if not produit:
            raise CustomException(status_code=404, detail=f"Aucun produit trouvé avec l'id {product_id}")

        produit_dict = _map_prisma_produit_to_dict(produit)
        produit_out = ProduitResponse.model_validate(produit_dict)
        return success_response(produit_out, message="Produit récupéré avec succès")
    except CustomException:
        raise
    except Exception as e:
        logger.exception("Erreur get_product_by_id")
        raise CustomException(status_code=500, detail=f"Erreur lors de la récupération du produit : {e}")


# ==========================
# Mettre à jour un produit
# ==========================
async def update_product(prisma: Prisma, product_id: str, data: ProduitUpdate):
    try:
        existing = await prisma.produit.find_unique(where={"id": product_id})
        if not existing:
            raise CustomException(status_code=404, detail=f"Aucun produit trouvé avec l'id {product_id}")

        update_data = data.model_dump(exclude_unset=True)

        # conversion snake_case -> camelCase pour Prisma
        if "prix_unitaire" in update_data:
            update_data["prixUnitaire"] = update_data.pop("prix_unitaire")
        if "seuil_alerte" in update_data:
            update_data["seuilAlerte"] = update_data.pop("seuil_alerte")
        if "categorie_id" in update_data:
            update_data["categorieId"] = update_data.pop("categorie_id")
        if "boutique_id" in update_data:
            update_data["boutiqueId"] = update_data.pop("boutique_id")

        produit = await prisma.produit.update(where={"id": product_id}, data=update_data)

        produit_dict = _map_prisma_produit_to_dict(produit)
        produit_out = ProduitResponse.model_validate(produit_dict)
        return success_response(produit_out, message="Produit mis à jour avec succès")
    except CustomException:
        raise
    except Exception as e:
        logger.exception("Erreur update_product")
        raise CustomException(status_code=500, detail=f"Erreur lors de la mise à jour du produit : {e}")


# ==========================
# Supprimer un produit
# ==========================
async def delete_product(prisma: Prisma, product_id: str):
    try:
        existing = await prisma.produit.find_unique(where={"id": product_id})
        if not existing:
            raise CustomException(status_code=404, detail=f"Aucun produit trouvé avec l'id {product_id}")

        await prisma.produit.delete(where={"id": product_id})
        return success_response(None, message="Produit supprimé avec succès")
    except CustomException:
        raise
    except Exception as e:
        logger.exception("Erreur delete_product")
        raise CustomException(status_code=500, detail=f"Erreur lors de la suppression du produit : {e}")
