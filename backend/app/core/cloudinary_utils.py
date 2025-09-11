"""
Utilitaires pour l'intégration Cloudinary
"""
import cloudinary
import cloudinary.uploader
import cloudinary.api
from typing import Optional, Dict, Any
import logging
import os

logger = logging.getLogger(__name__)

def configure_cloudinary():
    """
    Configure Cloudinary avec les variables d'environnement
    """
    cloud_name = os.getenv("CLOUDINARY_CLOUD_NAME")
    api_key = os.getenv("CLOUDINARY_API_KEY")
    api_secret = os.getenv("CLOUDINARY_API_SECRET")

    if not all([cloud_name, api_key, api_secret]):
        raise ValueError(
            "Cloudinary configuration is incomplete. Please check environment variables: CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET"
        )

    cloudinary.config(
        cloud_name=cloud_name,
        api_key=api_key,
        api_secret=api_secret
    )

async def upload_image_to_cloudinary(file_path: str, folder: str = "boutiques/logos") -> Optional[str]:
    """
    Upload une image vers Cloudinary et retourne l'URL sécurisée

    Args:
        file_path: Chemin du fichier à uploader
        folder: Dossier Cloudinary où stocker l'image

    Returns:
        URL sécurisée de l'image uploadée ou None en cas d'erreur
    """
    try:
        configure_cloudinary()

        upload_result = cloudinary.uploader.upload(
            file_path,
            folder=folder,
            resource_type="image",
            transformation=[
                {"width": 800, "height": 800, "crop": "limit"},
                {"quality": "auto"}
            ]
        )

        logger.info(f"Image uploadée avec succès: {upload_result['secure_url']}")
        return upload_result["secure_url"]

    except Exception as e:
        logger.error(f"Erreur lors de l'upload vers Cloudinary: {str(e)}")
        return None

async def upload_image_from_bytes(image_bytes: bytes, filename: str, folder: str = "boutiques/logos") -> Optional[str]:
    """
    Upload une image depuis des bytes vers Cloudinary

    Args:
        image_bytes: Contenu de l'image en bytes
        filename: Nom du fichier
        folder: Dossier Cloudinary où stocker l'image

    Returns:
        URL sécurisée de l'image uploadée ou None en cas d'erreur
    """
    try:
        configure_cloudinary()

        upload_result = cloudinary.uploader.upload(
            image_bytes,
            folder=folder,
            public_id=filename.split('.')[0],  # Nom sans extension
            resource_type="image",
            transformation=[
                {"width": 800, "height": 800, "crop": "limit"},
                {"quality": "auto"}
            ]
        )

        logger.info(f"Image uploadée avec succès depuis bytes: {upload_result['secure_url']}")
        return upload_result["secure_url"]

    except Exception as e:
        logger.error(f"Erreur lors de l'upload vers Cloudinary depuis bytes: {str(e)}")
        return None

async def delete_image_from_cloudinary(public_id: str) -> bool:
    """
    Supprime une image de Cloudinary

    Args:
        public_id: ID public de l'image à supprimer

    Returns:
        True si la suppression a réussi, False sinon
    """
    try:
        configure_cloudinary()

        result = cloudinary.uploader.destroy(public_id)
        success = result.get("result") == "ok"

        if success:
            logger.info(f"Image supprimée avec succès: {public_id}")
        else:
            logger.warning(f"Échec de la suppression de l'image: {public_id}")

        return success

    except Exception as e:
        logger.error(f"Erreur lors de la suppression de l'image Cloudinary: {str(e)}")
        return False
