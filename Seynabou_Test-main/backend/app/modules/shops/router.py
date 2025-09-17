from fastapi import APIRouter, Depends, HTTPException, status, UploadFile, File, Form
from prisma import Prisma
from app.database import get_prisma
from .schemas import BoutiqueCreate, BoutiqueUpdate, BoutiqueResponse
from . import service
from typing import List, Optional
from app.core.responses import ApiResponse
import json

router = APIRouter()

@router.post("/create", response_model=ApiResponse[BoutiqueResponse], status_code=status.HTTP_201_CREATED)
async def create_boutique(
    nom: str = Form(...),
    adresse: str = Form(...),
    email: str = Form(...),
    telephone: str = Form(...),
    secteurActiviteId: str = Form(..., alias="secteurActiviteId"),
    logo: Optional[UploadFile] = File(None),
    prisma: Prisma = Depends(get_prisma)
):
    """
    Crée une nouvelle boutique avec possibilité d'upload du logo
    """
    # Créer l'objet BoutiqueCreate en utilisant l'alias
    boutique_data = BoutiqueCreate(
        nom=nom,
        adresse=adresse,
        email=email,
        telephone=telephone,
        secteurActiviteId=secteurActiviteId
    )

    # Gérer l'upload du logo
    logo_filename = logo.filename if logo else None

    return await service.create_boutique(prisma, boutique_data, logo, logo_filename)

@router.get("/stats", response_model=ApiResponse[dict])
async def get_boutiques_stats(prisma: Prisma = Depends(get_prisma)):
    """
    Récupère les statistiques des boutiques
    """
    return await service.get_boutiques_stats(prisma)

@router.get("/", response_model=ApiResponse[List[BoutiqueResponse]])
async def list_boutiques(
    skip: int = 0,
    limit: int = 100,
    prisma: Prisma = Depends(get_prisma)
):
    return await service.get_all_boutiques(prisma, skip, limit)

@router.get("/{boutique_id}", response_model=ApiResponse[BoutiqueResponse])
async def get_boutique(boutique_id: str, prisma: Prisma = Depends(get_prisma)):
    return await service.get_boutique_by_id(prisma, boutique_id)

@router.put("/{boutique_id}", response_model=ApiResponse[BoutiqueResponse])
async def update_boutique(
    boutique_id: str,
    nom: Optional[str] = Form(None),
    adresse: Optional[str] = Form(None),
    email: Optional[str] = Form(None),
    telephone: Optional[str] = Form(None),
    secteurActiviteId: Optional[str] = Form(None, alias="secteurActiviteId"),
    abonnementId: Optional[str] = Form(None, alias="abonnementId"),
    logo: Optional[UploadFile] = File(None),
    prisma: Prisma = Depends(get_prisma)
):
    """
    Met à jour une boutique avec possibilité d'upload d'un nouveau logo
    """
    # Créer l'objet BoutiqueUpdate avec les données fournies
    update_data = BoutiqueUpdate()
    if nom is not None:
        update_data.nom = nom
    if adresse is not None:
        update_data.adresse = adresse
    if email is not None:
        update_data.email = email
    if telephone is not None:
        update_data.telephone = telephone
    if secteurActiviteId is not None:
        update_data.secteur_activite_id = secteurActiviteId
    if abonnementId is not None:
        update_data.abonnement_id = abonnementId

    # Gérer l'upload du logo
    logo_filename = logo.filename if logo else None

    return await service.update_boutique(prisma, boutique_id, update_data, logo, logo_filename)

@router.delete("/{boutique_id}")
async def delete_boutique(
    boutique_id: str,
    force: bool = False,
    prisma: Prisma = Depends(get_prisma)
):
    """
    Supprime une boutique.

    - **force**: Si True, supprime également toutes les commandes associées (cascade delete).
               Par défaut False pour éviter les suppressions accidentelles.
    """
    return await service.delete_boutique(prisma, boutique_id, force)
