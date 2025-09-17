from fastapi import APIRouter, Depends
from prisma import Prisma
from app.database import get_prisma
from app.core.responses import ApiResponse
from .stats_service import get_client_stats

router = APIRouter()

@router.get("/stats", response_model=ApiResponse[dict])
async def get_client_statistics(prisma: Prisma = Depends(get_prisma)):
    """
    Récupère les statistiques des clients.
    Inclut le nombre total de clients, clients actifs, nouveaux ce mois, etc.
    """
    return await get_client_stats(prisma)
