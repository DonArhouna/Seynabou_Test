# test_simple.py
import asyncio
import asyncpg

async def test_connection():
    try:
        print("🔗 Tentative de connexion à Neon...")
        
        # Votre URL de connexion
        DATABASE_URL = "postgresql://neondb_owner:npg_h8YIWaUkCx1M@ep-lucky-bonus-adcnh6ml-pooler.c-2.us-east-1.aws.neon.tech/PapsDB?sslmode=require"
        
        # Connexion simple
        conn = await asyncpg.connect(DATABASE_URL)
        print("✅ Connexion réussie !")
        
        # Test simple
        result = await conn.fetchval('SELECT 1')
        print(f"✅ Test query: {result}")
        
        await conn.close()
        print("🎉 Tout fonctionne !")
        return True
        
    except Exception as e:
        print(f"❌ Erreur: {e}")
        return False

# Lancement du test
if __name__ == "__main__":
    success = asyncio.run(test_connection())
    if success:
        print("\n✨ URL valide ! Prêt pour les migrations Prisma.")
    else:
        print("\n💥 Problème de connexion.")