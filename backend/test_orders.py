import asyncio
import httpx

async def test_orders():
    async with httpx.AsyncClient(base_url="http://localhost:8000") as client:
        # Test health
        response = await client.get("/")
        print("Health:", response.json())

        # Create secteur for boutique
        response = await client.post("/references/secteurs/create", json={"nom": "Test Secteur", "description": "Secteur test"})
        print("Create secteur:", response.json())
        secteur_id = response.json()["data"]["id"]

        # Create boutique
        boutique_data = {
            "nom": "Boutique Test Orders",
            "adresse": "123 rue Test Orders",
            "email": "testorders@example.com",
            "telephone": "0123456789",
            "secteurActiviteId": secteur_id
        }
        response = await client.post("/shops/create", json=boutique_data)
        print("Create boutique:", response.json())
        boutique_id = response.json()["data"]["id"]

        # Create client
        client_data = {
            "nom": "Client Test Orders",
            "email": "clienttest@example.com",
            "telephone": "0987654321"
        }
        response = await client.post("/clients/create", json=client_data)
        print("Create client:", response.json())
        client_id = response.json()["data"]["id"]

        # Create order
        order_data = {
            "client_id": client_id,
            "boutique_id": boutique_id,
            "commentaire": "Test order"
        }
        response = await client.post("/orders/", json=order_data)
        print("Create order:", response.json())
        if response.status_code == 200:
            order_id = response.json()["id"]
            print("Order ID:", order_id)

            # Get order
            response = await client.get(f"/orders/{order_id}")
            print("Get order:", response.json())

            # Update status
            update_data = {"statut": "EN_COURS"}
            response = await client.patch(f"/orders/{order_id}/status", json=update_data)
            print("Update order status:", response.json())

if __name__ == "__main__":
    asyncio.run(test_orders())
