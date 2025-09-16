"""
models.py - Modèles métier pour les catégories de produits.
"""

from pydantic import BaseModel
from typing import Optional

class CategorieProduit(BaseModel):
    """
    Modèle métier pour une catégorie de produit
    """
    id: str
    nom: str
    description: Optional[str] = None

    class Config:
        from_attributes = True
