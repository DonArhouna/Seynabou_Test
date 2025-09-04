# app/modules/reference/schemas.py
from pydantic import BaseModel
from enum import Enum
from typing import Optional

# --- SecteurActivite ---
class SecteurActiviteCreate(BaseModel):
    nom: str
    description: str | None = None

class SecteurActiviteResponse(BaseModel):
    id: str
    nom: str
    description: str | None

    class Config:
        from_attributes = True


# --- TypeAbonnement ---
class TypeAbonnementCreate(BaseModel):
    nom: str
    description: str | None = None
    prixMensuel: float
    prixAnnuel: float | None = None
    limiteProduits: int = 10
    limiteCommandes: int = 50
    supportPrioritaire: bool = False
    actif: bool = True

class TypeAbonnementResponse(BaseModel):
    id: str
    nom: str
    description: str | None
    prixMensuel: float
    prixAnnuel: float | None

    class Config:
        from_attributes = True

# --- CanalVente ---
class CanauxVente(str, Enum):
    WHATSAPP = "WHATSAPP"
    INSTAGRAM = "INSTAGRAM"
    FACEBOOK = "FACEBOOK"
    BOUTIQUE_PHYSIQUE = "BOUTIQUE_PHYSIQUE"
    MARKETPLACE = "MARKETPLACE"
    AUTRES = "AUTRES"

class CanalVenteCreate(BaseModel):
    canal: CanauxVente
    demandeAbonnementId: Optional[str] = None

class CanalVenteResponse(BaseModel):
    id: str
    canal: CanauxVente
    demandeAbonnementId: str

    class Config:
        from_attributes = True
