"""
models.py - Définitions des modèles liés aux commandes.
"""

from enum import Enum
from datetime import datetime
from pydantic import BaseModel
from typing import List


class StatutCommande(str, Enum):
    A_PREPARER = "A_PREPARER"
    EN_COURS = "EN_COURS"
    LIVREE = "LIVREE"
    ANNULEE = "ANNULEE"


class LigneCommande(BaseModel):
    """
    Représentation d'une ligne de commande.
    """
    id: str
    commande_id: str
    produit_id: str
    quantite: int
    prix_unitaire: float

    class Config:
        from_attributes = True


class Livreur(BaseModel):
    nom: str

    class Config:
        from_attributes = True


class Commande(BaseModel):
    """
    Représentation d'une commande (côté métier, pas DB).
    Utilisée comme base pour manipuler les données
    après récupération via Prisma.
    """
    id: str
    client_id: str
    boutique_id: str
    statut: StatutCommande
    total: float
    date_creation: datetime
    commentaire: str | None = None
    lignes: List[LigneCommande] = []
    livreur: Livreur | None = None

    class Config:
        from_attributes = True
