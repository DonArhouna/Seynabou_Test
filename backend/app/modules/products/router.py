from fastapi import APIRouter, Depends, status, UploadFile, File, Form
from typing import Optional, List
from decimal import Decimal

from prisma import Prisma
from app.database import get_prisma
from app.core.responses import ApiResponse
from . import service
from .schemas import ProduitResponse, ProduitCreate, ProduitUpdate

router = APIRouter(prefix="/produits", tags=["Produits"])

# Créer un produit avec image
@router.post("/create", response_model=ApiResponse[ProduitResponse], status_code=status.HTTP_201_CREATED)
async def create_produit(
    prisma: Prisma = Depends(get_prisma),
    nom: str = Form(...),
    description: Optional[str] = Form(None),
    prix_unitaire: float = Form(...),
    stock: int = Form(...),
    seuil_alerte: int = Form(...),
    actif: bool = Form(...),
    categorie_id: str = Form(...),
    boutique_id: str = Form(...),
    image_file: Optional[UploadFile] = File(None)
):
    produit_data = ProduitCreate(
        nom=nom,
        description=description,
        prix_unitaire=Decimal(prix_unitaire),
        stock=stock,
        seuil_alerte=seuil_alerte,
        actif=actif,
        categorie_id=categorie_id,
        boutique_id=boutique_id,
        image=None
    )
    return await service.create_product_with_image(prisma, produit_data, image_file)

# Lister tous les produits
@router.get("/", response_model=ApiResponse[List[ProduitResponse]])
async def list_produits(skip: int = 0, limit: int = 100, prisma: Prisma = Depends(get_prisma)):
    return await service.get_all_products(prisma, skip, limit)

# Récupérer un produit par ID
@router.get("/{produit_id}", response_model=ApiResponse[ProduitResponse])
async def get_produit(produit_id: str, prisma: Prisma = Depends(get_prisma)):
    return await service.get_product_by_id(prisma, produit_id)

# Mettre à jour un produit avec image
@router.put("/{produit_id}", response_model=ApiResponse[ProduitResponse])
async def update_produit(
    produit_id: str,
    prisma: Prisma = Depends(get_prisma),
    nom: Optional[str] = Form(None),
    description: Optional[str] = Form(None),
    prix_unitaire: Optional[float] = Form(None),
    stock: Optional[int] = Form(None),
    seuil_alerte: Optional[int] = Form(None),
    actif: Optional[bool] = Form(None),
    categorie_id: Optional[str] = Form(None),
    boutique_id: Optional[str] = Form(None),
    image_file: Optional[UploadFile] = File(None)
):
    update_data = ProduitUpdate()
    if nom is not None:
        update_data.nom = nom
    if description is not None:
        update_data.description = description
    if prix_unitaire is not None:
        update_data.prix_unitaire = Decimal(prix_unitaire)
    if stock is not None:
        update_data.stock = stock
    if seuil_alerte is not None:
        update_data.seuil_alerte = seuil_alerte
    if actif is not None:
        update_data.actif = actif
    if categorie_id is not None:
        update_data.categorie_id = categorie_id
    if boutique_id is not None:
        update_data.boutique_id = boutique_id

    return await service.update_product(prisma, produit_id, update_data, image_file)

# Supprimer un produit
@router.delete("/{produit_id}", response_model=ApiResponse[str])
async def delete_produit(produit_id: str, prisma: Prisma = Depends(get_prisma)):
    return await service.delete_product(prisma, produit_id)
