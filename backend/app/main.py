# backend/main.py
from fastapi import FastAPI, Depends, HTTPException
from app.database import Database, lifespan, get_database, get_prisma
from prisma import Prisma
import logging

# Configuration du logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

app = FastAPI(
    title="API Paps",
    description="API pour le système de gestion de commandes Paps",
    version="1.0.0",
    lifespan=lifespan
)

@app.get("/")
async def root():
    return {"message": "Bienvenue sur l'API Paps", "status": "online"}

@app.get("/health")
async def health_check(db: Database = Depends(get_database)):
    """Endpoint de health check pour la base de données"""
    is_healthy = await db.health_check()
    if is_healthy:
        return {
            "status": "healthy",
            "database": "connected",
            "message": "Tous les systèmes fonctionnent normalement"
        }
    else:
        raise HTTPException(
            status_code=503,
            detail="Base de données non disponible"
        )

@app.get("/test-db")
async def test_db_operations(prisma: Prisma = Depends(get_prisma)):
    """Test des opérations de base de données"""
    try:
        # Compter le nombre de clients
        client_count = await prisma.client.count()
        
        # Compter le nombre de commandes
        order_count = await prisma.commande.count()
        
        return {
            "status": "success",
            "clients_count": client_count,
            "orders_count": order_count,
            "message": "Opérations de base de données fonctionnelles"
        }
    except Exception as e:
        logger.error(f"Erreur lors du test DB: {e}")
        raise HTTPException(
            status_code=500,
            detail=f"Erreur de base de données: {str(e)}"
        )