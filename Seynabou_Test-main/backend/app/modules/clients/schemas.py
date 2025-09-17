from pydantic import BaseModel, EmailStr, Field
from datetime import datetime
from typing import Optional, List
from .models import TypeAdresse  # Enum venant de models.py

class AdresseBase(BaseModel):
    ligne1: str
    ligne2: Optional[str] = None
    ville: str
    code_postal: str
    pays: str
    type: TypeAdresse

class AdresseCreate(AdresseBase):
    client_id: str

class AdresseResponse(AdresseBase):
    id: str
    client_id: str

    class Config:
        from_attributes = True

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
    adresses: List[AdresseResponse] = Field(default_factory=list)  # ← fix

    class Config:
        from_attributes = True
        populate_by_name = True

class ClientUpdate(BaseModel):
    nom: Optional[str] = None
    email: Optional[EmailStr] = None
    telephone: Optional[str] = None
    notes: Optional[str] = None


