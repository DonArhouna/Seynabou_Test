from pydantic import BaseModel, Field
from datetime import datetime
from decimal import Decimal
from typing import Optional

# ==========================
# Base pour création / update
# ==========================
class ProduitBase(BaseModel):
    nom: str
    description: Optional[str] = None
    prix_unitaire: Decimal
    stock: int
    seuil_alerte: int
    actif: bool = True
    categorie_id: str
    boutique_id: str

class ProduitCreate(ProduitBase):
    image: Optional[str] = None

class ProduitUpdate(BaseModel):
    nom: Optional[str]
    description: Optional[str]
    prix_unitaire: Optional[Decimal]
    stock: Optional[int]
    seuil_alerte: Optional[int]
    actif: Optional[bool]
    categorie_id: Optional[str]
    boutique_id: Optional[str]
    image: Optional[str]

# ==========================
# Response
# ==========================
class ProduitResponse(BaseModel):
    id: str
    nom: str
    description: Optional[str] = None
    prix_unitaire: Decimal
    image: Optional[str] = None
    stock: int
    seuil_alerte: int
    actif: bool
    date_creation: datetime
    categorie_id: str
    boutique_id: str

    class Config:
        from_attributes = True
