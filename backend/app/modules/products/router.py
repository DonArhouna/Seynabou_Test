from fastapi import APIRouter, Depends, status, UploadFile, File, Form
from prisma import Prisma
from typing import Optional
from decimal import Decimal
from . import service
from app.database import get_prisma
from app.core.responses import ApiResponse
from .schemas import ProduitResponse, ProduitCreate, ProduitUpdate

router = APIRouter()

# ==========================
# Créer un produit
# ==========================
@router.post("/create", response_model=ApiResponse[ProduitResponse], status_code=status.HTTP_201_CREATED)
async def create_product(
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
    data = ProduitCreate(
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

    image_bytes = await image_file.read() if image_file else None
    return await service.create_product_with_image(prisma, data, image_bytes)


# ==========================
# Récupérer tous les produits
# ==========================
@router.get("/", response_model=ApiResponse[list[ProduitResponse]])
async def list_products(prisma: Prisma = Depends(get_prisma)):
    return await service.get_all_products(prisma)


# ==========================
# Mettre à jour un produit
# ==========================
@router.put("/{product_id}", response_model=ApiResponse[ProduitResponse])
async def update_product(
    product_id: str,
    data: ProduitUpdate,
    prisma: Prisma = Depends(get_prisma)
):
    return await service.update_product(prisma, product_id, data)


# ==========================
# Supprimer un produit
# ==========================
@router.delete("/{product_id}", response_model=ApiResponse[None])
async def delete_product(product_id: str, prisma: Prisma = Depends(get_prisma)):
    return await service.delete_product(prisma, product_id)
