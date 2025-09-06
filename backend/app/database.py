# backend/database.py
# from prisma import Prisma
from prisma.engine.errors import EngineConnectionError
import logging
from contextlib import asynccontextmanager
from fastapi import FastAPI
from typing import AsyncGenerator
from prisma import config, Prisma
config.enable_experimental_decimal = True
db = Prisma()
logger = logging.getLogger(__name__)

class Database:
    def __init__(self):
        self.prisma = Prisma()
        self._is_connected = False

    async def connect(self) -> None:
        """Établit la connexion à la base de données"""
        try:
            await self.prisma.connect()
            self._is_connected = True
            logger.info("✅ Connexion à la base de données Neon établie avec succès")
        except EngineConnectionError as e:
            logger.error(f"❌ Erreur de connexion à la base de données: {e}")
            raise
        except Exception as e:
            logger.error(f"❌ Erreur inattendue lors de la connexion: {e}")
            raise

    async def disconnect(self) -> None:
        """Ferme la connexion à la base de données"""
        if self._is_connected:
            await self.prisma.disconnect()
            self._is_connected = False
            logger.info("✅ Connexion à la base de données fermée")

    async def health_check(self) -> bool:
        """Vérifie que la connexion à la base de données est active"""
        try:
            # Requête simple pour tester la connexion
            await self.prisma.query_raw("SELECT 1")
            return True
        except Exception:
            return False

    @property
    def is_connected(self) -> bool:
        return self._is_connected

# Instance globale de la base de données
db = Database()

@asynccontextmanager
async def lifespan(app: FastAPI) -> AsyncGenerator[None, None]:
    """Gestionnaire de durée de vie de l'application"""
    # Connexion au démarrage
    try:
        await db.connect()
        # Vérification que la connexion est active
        if await db.health_check():
            logger.info("✅ Health check de la base de données réussi")
        else:
            logger.error("❌ Health check de la base de données échoué")
    except Exception as e:
        logger.critical(f"❌ Impossible de démarrer l'application: {e}")
        raise
    
    yield
    
    # Déconnexion à l'arrêt
    await db.disconnect()

# Dependency pour injecter la base de données dans les routes
async def get_database() -> Database:
    """Retourne l'instance de la base de données"""
    if not db.is_connected:
        await db.connect()
    return db

async def get_prisma() -> Prisma:
    """Retourne le client Prisma directement"""
    database = await get_database()
    return database.prisma