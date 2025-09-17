"""
models.py - Modèles métier pour les boutiques.
"""

from datetime import datetime
from pydantic import BaseModel, EmailStr
from typing import Optional

class Boutique(BaseModel):
    """
    Modèle métier pour une boutique
    """
    id: str
    nom: str
    adresse: str
    email: EmailStr
    telephone: str
    logo: Optional[str] = None
    date_creation: datetime
    secteur_activite_id: str
    abonnement_id: Optional[str] = None

    class Config:
        from_attributes = True
