"""
models.py - Modèles métier pour les produits.
"""

from datetime import datetime
from pydantic import BaseModel
from typing import Optional
from decimal import Decimal

class Produit(BaseModel):
    """
    Modèle métier pour un produit
    """
    id: str
    nom: str
    description: Optional[str] = None
    prix_unitaire: Decimal
    image: Optional[str] = None
    stock: int = 0
    seuil_alerte: int = 5
    actif: bool = True
    date_creation: datetime
    categorie_id: str
    boutique_id: str

    class Config:
        from_attributes = True
