"""
schemas.py - Schémas Pydantic pour validation et sérialisation.
"""

from datetime import datetime
from pydantic import BaseModel
from .models import StatutCommande


class OrderCreate(BaseModel):
    client_id: str
    boutique_id: str
    commentaire: str | None = None


class OrderUpdateStatus(BaseModel):
    statut: StatutCommande


class OrderResponse(BaseModel):
    id: str
    client_id: str
    boutique_id: str
    statut: StatutCommande
    total: float
    date_creation: datetime
    commentaire: str | None = None

    class Config:
        orm_mode = True
