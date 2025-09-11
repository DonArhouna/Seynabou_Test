"""
schemas.py - Schémas Pydantic pour validation et sérialisation.
"""

from datetime import datetime
from pydantic import BaseModel, Field
from typing import List
from .models import StatutCommande, LigneCommande


class ClientResponse(BaseModel):
    nom: str
    telephone: str

    class Config:
        from_attributes = True
        populate_by_name = True


class ProduitResponse(BaseModel):
    nom: str

    class Config:
        from_attributes = True
        populate_by_name = True


class LivreurResponse(BaseModel):
    nom: str

    class Config:
        from_attributes = True
        populate_by_name = True


class OrderLineCreate(BaseModel):
    produit_id: str = Field(alias="produitId")
    quantite: int
    prix_unitaire: float = Field(alias="prixUnitaire")

    class Config:
        populate_by_name = True


class OrderCreate(BaseModel):
    client_id: str = Field(alias="clientId")
    boutique_id: str = Field(alias="boutiqueId")
    lignes: List[OrderLineCreate]
    commentaire: str | None = None

    class Config:
        populate_by_name = True


class OrderUpdateStatus(BaseModel):
    statut: StatutCommande


class OrderLineResponse(BaseModel):
    id: str
    produit_id: str = Field(alias="produitId")
    quantite: int
    prix_unitaire: float = Field(alias="prixUnitaire")
    total_ligne: float = Field(alias="totalLigne")
    produit: ProduitResponse | None = None

    class Config:
        from_attributes = True
        populate_by_name = True


class OrderResponse(BaseModel):
    id: str
    client_id: str = Field(alias="clientId")
    boutique_id: str = Field(alias="boutiqueId")
    statut: StatutCommande
    total: float
    date_creation: datetime = Field(alias="dateCreation")
    commentaire: str | None = None
    lignes: List[OrderLineResponse] = []
    livreur: LivreurResponse | None = None
    client: ClientResponse | None = None

    class Config:
        from_attributes = True
        populate_by_name = True


class OrderStatsResponse(BaseModel):
    commandes_du_jour: int
    commandes_en_attente: int
    commandes_en_livraison: int
    livrees: int
    commandes_annulees: int
    revenus_du_mois: float
