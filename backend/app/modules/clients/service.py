

from prisma import Prisma
from .models import ClientCreate, ClientUpdate, ClientResponse, AdresseCreate, AdresseResponse
from app.core.exceptions import CustomException
from app.core.responses import success_response
from typing import List, Optional
from pydantic import Field

async def create_client(prisma: Prisma, data: ClientCreate):
    try:
        # Créer le client avec les données correctes
        client_data = {
            "nom": data.nom,
            "email": data.email,
            "telephone": data.telephone,
            "notes": data.notes
        }
        client = await prisma.client.create(
            data=client_data,
            include={"adresses": True}  # Inclure les adresses pour éviter None
        )
        
        # Sérialiser la réponse avec le modèle Pydantic
        client_response = ClientResponse.model_validate(client, from_attributes=True)
        return success_response(client_response, message="Client créé avec succès")
    except Exception as e:
        raise CustomException(status_code=500, detail=f"Erreur lors de la création du client : {str(e)}")

async def get_clients(prisma: Prisma):
    try:
        clients = await prisma.client.find_many(
            include={
                "adresses": True
            }
        )
        # Sérialiser chaque client avec le modèle Pydantic
        clients_response = [ClientResponse.model_validate(client, from_attributes=True) for client in clients]
        return success_response(clients_response, message="Liste des clients récupérée avec succès")
    except Exception as e:
        raise CustomException(status_code=500, detail=f"Erreur lors de la récupération des clients : {str(e)}")

    
async def get_client_by_id(prisma: Prisma, client_id: str):
    try:
        client = await prisma.client.find_unique(
            where={"id": client_id},
            include={
                "adresses": True
            }
        )
        if not client:
            raise CustomException(status_code=404, detail=f"Aucun client trouvé avec l'id {client_id}")
        
        # Sérialiser la réponse avec le modèle Pydantic
        client_response = ClientResponse.model_validate(client, from_attributes=True)
        return success_response(client_response, message="Client récupéré avec succès")
    except Exception as e:
        raise CustomException(status_code=500, detail=f"Erreur lors de la récupération du client : {str(e)}")



async def update_client(prisma: Prisma, client_id: str, data: ClientUpdate):
    try:
        update_data = {}
        if data.nom is not None:
            update_data["nom"] = data.nom
        if data.email is not None:
            update_data["email"] = data.email
        if data.telephone is not None:
            update_data["telephone"] = data.telephone
        if data.notes is not None:
            update_data["notes"] = data.notes
        if not update_data:
            raise CustomException(status_code=400, detail="Aucune donnée à mettre à jour")
        client = await prisma.client.update(
            where={"id": client_id},
            data=update_data
        )
        # Fix: Ensure adresses is always a list for ClientResponse
        client_dict = client.__dict__
        if "adresses" not in client_dict or client_dict["adresses"] is None:
            client_dict["adresses"] = []
        return success_response(ClientResponse.model_validate(client_dict, from_attributes=True), message="Client mis à jour avec succès")
    except Exception as e:
        raise CustomException(status_code=500, detail=f"Erreur lors de la mise à jour du client : {str(e)}")

async def delete_client(prisma: Prisma, client_id: str):
    try:
        client = await prisma.client.delete(
            where={"id": client_id}
        )
        return success_response(True, message="Client supprimé avec succès")
    except Exception as e:
        raise CustomException(status_code=500, detail=f"Erreur lors de la suppression du client : {str(e)}")

async def add_adresse_to_client(prisma: Prisma, data: AdresseCreate):
    try:
        payload = {
            "ligne1": data.ligne1,
            "ligne2": data.ligne2,
            "ville": data.ville,
            "codePostal": data.code_postal,
            "pays": data.pays,
            "type": data.type.value if hasattr(data.type, "value") else data.type,
            "clientId": data.client_id
        }
        adresse = await prisma.adresse.create(data=payload)
        return success_response(AdresseResponse.model_validate(adresse, from_attributes=True), message="Adresse ajoutée avec succès")
    except Exception as e:
        raise CustomException(status_code=500, detail=f"Erreur lors de l'ajout de l'adresse : {str(e)}")
