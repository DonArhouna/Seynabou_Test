from pydantic import BaseModel
from typing import Optional
from datetime import datetime
from decimal import Decimal

class ProduitBase(BaseModel):
    nom: str
    description: Optional[str] = None
    prix_unitaire: Decimal
    image: Optional[str] = None
    stock: int = 0
    seuil_alerte: int = 5
    actif: bool = True
    categorie_id: str
    boutique_id: str

class ProduitCreate(ProduitBase):
    pass

class ProduitUpdate(BaseModel):
    nom: Optional[str] = None
    description: Optional[str] = None
    prix_unitaire: Optional[Decimal] = None
    image: Optional[str] = None
    stock: Optional[int] = None
    seuil_alerte: Optional[int] = None
    actif: Optional[bool] = None
    categorie_id: Optional[str] = None
    boutique_id: Optional[str] = None

class ProduitResponse(BaseModel):
    id: str
    nom: str
    description: Optional[str] = None
    prix_unitaire: Decimal
    image: Optional[str] = None
    stock: int
    seuil_alerte: int
    actif: bool
    date_creation: Optional[datetime]
    categorie_id: Optional[str]
    boutique_id: Optional[str]
