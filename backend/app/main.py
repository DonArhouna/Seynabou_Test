# backend/main.py
from fastapi import FastAPI, Depends, HTTPException
from fastapi.exceptions import ResponseValidationError
from fastapi.middleware.cors import CORSMiddleware
from app.database import Database, lifespan, get_database, get_prisma
from prisma import Prisma
import logging
from typing import Dict
from dotenv import load_dotenv
load_dotenv()


from app.core.middlewares import LoggingMiddleware
from app.core.exceptions import (
    CustomException,
    custom_exception_handler,
    http_exception_handler,
    generic_exception_handler,
    response_validation_exception_handler,
)
from app.database import Database, lifespan, get_database, get_prisma
# Import des routers des modules
from app.modules.demande_abonnement import router as demande_router
from app.modules.reference import router as reference_router
from app.modules.clients import router as clients_router
from app.modules.orders import router as orders_router
from app.modules.categories import router as categories_router
from app.modules.products import router as products_router
from app.modules.orders import service
#from app.modules.products import router as products_router
from app.modules.shops import router as shops_router
#from app.modules.messaging import router as messaging_router
# Configuration du logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

import os
print(os.getenv("papsproject"))

app = FastAPI(
    title="API Paps",
    description="API pour le système de gestion de commandes Paps",
    version="1.0.0",
    lifespan=lifespan
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173", "http://localhost:5174", "http://127.0.0.1:5174"],  # Frontend URLs
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Middleware
app.add_middleware(LoggingMiddleware)

# Gestion globale des exceptions
app.add_exception_handler(CustomException, custom_exception_handler)
app.add_exception_handler(HTTPException, http_exception_handler)
app.add_exception_handler(ResponseValidationError, response_validation_exception_handler)
app.add_exception_handler(Exception, generic_exception_handler)

# Routes

# Inclusion des routers dans l'app FastAPI
app.include_router(demande_router.router, prefix="/demandes", tags=["Demande Abonnement"])
app.include_router(reference_router.router, prefix="/references", tags=["Références"])
app.include_router(clients_router.router, prefix="/clients", tags=["Clients"])
app.include_router(orders_router.router, prefix="/orders", tags=["Commandes"])
app.include_router(shops_router.router, prefix="/boutiques", tags=["Boutiques"])
app.include_router(categories_router.router, prefix="/categories", tags=["Catégories"]) 
app.include_router(products_router.router, prefix="/products", tags=["Products"])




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