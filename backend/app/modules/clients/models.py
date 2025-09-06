"""
models.py - Modèles métier pour les clients et adresses.
"""

from enum import Enum
from datetime import datetime

from enum import Enum
from pydantic import BaseModel, EmailStr, Field
from datetime import datetime
from typing import Optional, List

# ==========================
# Enum
# ==========================

class TypeAdresse(str, Enum):
    LIVRAISON = "livraison"
    FACTURATION = "facturation"
    PRINCIPALE = "principale"


class AdresseBase(BaseModel):
    ligne1: str
    ligne2: Optional[str] = None
    ville: str
    code_postal: str = Field(..., alias="codePostal")
    pays: str
    type: TypeAdresse


class AdresseCreate(AdresseBase):
    client_id: str = Field(..., alias="clientId")


class AdresseResponse(AdresseBase):
    id: str
    client_id: str = Field(..., alias="clientId")

    class Config:
        from_attributes = True
        populate_by_name = True



class ClientBase(BaseModel):
    nom: str
    email: Optional[EmailStr] = None
    telephone: str


class ClientCreate(ClientBase):
    notes: Optional[str] = None


class ClientResponse(ClientBase):
    id: str
    date_inscription: datetime = Field(..., alias="dateInscription")
    notes: Optional[str] = None
    adresses: List[AdresseResponse] = Field(default_factory=list)

    class Config:
        from_attributes = True
        populate_by_name = True


class ClientUpdate(BaseModel):
    nom: Optional[str] = None
    email: Optional[EmailStr] = None
    telephone: Optional[str] = None
    notes: Optional[str] = None
