from fastapi import APIRouter, Depends, status, Form
from prisma import Prisma
from typing import Optional
from . import service
from app.database import get_prisma
from app.core.responses import ApiResponse
from .schemas import CategorieCreate, CategorieUpdate, CategorieResponse

router = APIRouter()

# ==========================
# Créer une catégorie
# ==========================
@router.post("/create", response_model=ApiResponse[CategorieResponse], status_code=status.HTTP_201_CREATED)
async def create_category(
    prisma: Prisma = Depends(get_prisma),
    nom: str = Form(...),
    description: Optional[str] = Form(None)
):
    data = CategorieCreate(nom=nom, description=description)
    return await service.create_category(prisma, data)

# ==========================
# Mettre à jour une catégorie
# ==========================
@router.put("/{category_id}", response_model=ApiResponse[CategorieResponse])
async def update_category(
    category_id: str,
    data: CategorieUpdate,
    prisma: Prisma = Depends(get_prisma)
):
    return await service.update_category(prisma, category_id, data)

# ==========================
# Supprimer une catégorie
# ==========================
@router.delete("/{category_id}", response_model=ApiResponse[None])
async def delete_category(category_id: str, prisma: Prisma = Depends(get_prisma)):
    return await service.delete_category(prisma, category_id)

# ==========================
# Lister toutes les catégories
# ==========================
@router.get("/", response_model=ApiResponse[list[CategorieResponse]])
async def list_categories(prisma: Prisma = Depends(get_prisma)):
    return await service.get_categories(prisma)
