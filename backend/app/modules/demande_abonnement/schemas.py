# schemas.py
from pydantic import BaseModel, EmailStr
from datetime import datetime
from typing import Optional

class DemandeAbonnementBase(BaseModel):
    nomResponsable: str
    email: EmailStr
    telephone: str
    adresseResidence: str
    nomBoutique: str
    localisationBoutique: str
    descriptionActivite: str
    accepteCGU: bool
    utilisateurId: str
    secteurActiviteId: str
    typeAbonnementId: str
    boutiqueId: Optional[str] = None

class DemandeAbonnementCreate(DemandeAbonnementBase):
    pass

class DemandeAbonnementResponse(DemandeAbonnementBase):
    id: str
    statut: str
    dateSoumission: datetime

    class Config:
        orm_mode = True
