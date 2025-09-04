# schemas.py
from typing import List, Optional
from pydantic import BaseModel, EmailStr
from datetime import datetime
from enum import Enum


class CanauxVenteEnum(str, Enum):
    WHATSAPP = "WHATSAPP"
    INSTAGRAM = "INSTAGRAM"
    FACEBOOK = "FACEBOOK"
    BOUTIQUE_PHYSIQUE = "BOUTIQUE_PHYSIQUE"
    MARKETPLACE = "MARKETPLACE"
    AUTRES = "AUTRES"

class DemandeAbonnementBase(BaseModel):
    nomResponsable: Optional[str] = None
    email: Optional[EmailStr] = None
    telephone: Optional[str] = None
    adresseResidence: Optional[str] = None
    nomBoutique: Optional[str] = None
    localisationBoutique: Optional[str] = None
    descriptionActivite: Optional[str] = None
    accepteCGU: Optional[bool] = True
    utilisateurId: Optional[str] = None
    secteurActiviteId: Optional[str] = None
    typeAbonnementId: Optional[str] = None
    boutiqueId: Optional[str] = None

     # Champs supplémentaires
    pieceIdentite: Optional[str] = None
    revenuMensuel: Optional[float] = None
    nombreEmployes: Optional[int] = None

     #  Nouveaux champs : liste de canaux
    canauxVente: Optional[List[CanauxVenteEnum]] = []

class DemandeAbonnementCreate(DemandeAbonnementBase):
    pass

class DemandeAbonnementResponse(DemandeAbonnementBase):
    id: str
    statut: str
    dateSoumission: datetime

    class Config:
        orm_mode = True
