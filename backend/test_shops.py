import asyncio
import httpx

async def test_shops():
    async with httpx.AsyncClient(base_url="http://localhost:8000") as client:
        # Test health
        response = await client.get("/")
        print("Health:", response.json())

        # Create secteur
        response = await client.post("/references/secteurs/create", json={"nom": "Commerce", "description": "Secteur commerce"})
        print("Create secteur:", response.json())
        if response.status_code == 200:
            secteur_id = response.json()["data"]["id"]
            print("Secteur ID:", secteur_id)

            # Create boutique
            boutique_data = {
                "nom": "Boutique Test",
                "adresse": "123 rue Test",
                "email": "test@example.com",
                "telephone": "0123456789",
                "secteurActiviteId": secteur_id
            }
            response = await client.post("/shops/create", json=boutique_data)
            print("Create boutique:", response.json())

            # Get boutique
            response = await client.get(f"/shops/{response.json()['data']['id']}")
            print("Get boutique:", response.json())

            # Update boutique
            update_data = {"nom": "Boutique Test Modifiée"}
            response = await client.put(f"/shops/{response.json()['data']['id']}", json=update_data)
            print("Update boutique:", response.json())

            # List boutiques
            response = await client.get("/shops/")
            print("List boutiques:", response.json())

            # Delete boutique
            response = await client.delete(f"/shops/{response.json()['data']['id']}")
            print("Delete boutique:", response.json())

if __name__ == "__main__":
    asyncio.run(test_shops())
