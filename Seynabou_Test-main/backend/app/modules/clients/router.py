from fastapi import APIRouter, Depends, HTTPException, status
from prisma import Prisma
from app.database import get_prisma
from .models import ClientCreate, ClientUpdate, ClientResponse, AdresseCreate, AdresseResponse
from . import service, schemas
from typing import List
from app.core.responses import ApiResponse

router = APIRouter()


@router.post("/create", response_model=ApiResponse[ClientResponse])
async def create_client(
    client: ClientCreate,
    prisma: Prisma = Depends(get_prisma)
):
    return await service.create_client(prisma, client)


# Liste clients
@router.get("/", response_model=ApiResponse[List[ClientResponse]])
async def list_clients(
    skip: int = 0,
    limit: int = 100,
    prisma: Prisma = Depends(get_prisma)
):
    return await service.get_clients(prisma)

# Récupérer un client
@router.get("/{client_id}", response_model=ApiResponse[ClientResponse])
async def get_client(client_id: str, prisma: Prisma = Depends(get_prisma)):
    return await service.get_client_by_id(prisma, client_id)

@router.put("/{client_id}", response_model=ApiResponse[ClientResponse])
async def update_client(
    client_id: str, 
    data: ClientUpdate, 
    prisma: Prisma = Depends(get_prisma)
):
    return await service.update_client(prisma, client_id, data)

@router.delete("/{client_id}")
async def delete_client(client_id: str, prisma: Prisma = Depends(get_prisma)):
    return await service.delete_client(prisma, client_id)

@router.post("/{client_id}/adresses", response_model=ApiResponse[AdresseResponse], status_code=status.HTTP_201_CREATED)
async def add_adresse(client_id: str, data: AdresseCreate, prisma: Prisma = Depends(get_prisma)):
    data.client_id = client_id
    return await service.add_adresse_to_client(prisma, data)

@router.get("/{client_id}/orders", response_model=ApiResponse[List[dict]])
async def get_client_order_history(
    client_id: str,
    skip: int = 0,
    limit: int = 100,
    prisma: Prisma = Depends(get_prisma)
):
    """
    Récupère l'historique des commandes d'un client.
    Inclut les détails des commandes avec leurs lignes et statuts.
    """
    from app.modules.orders import service as orders_service
    return await orders_service.get_orders_by_client(prisma, client_id, skip, limit)
