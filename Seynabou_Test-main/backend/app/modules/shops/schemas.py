from pydantic import BaseModel, EmailStr, Field, ConfigDict
from datetime import datetime
from typing import Optional

# Schéma de base pour les données communes d'une boutique
class BoutiqueBase(BaseModel):
    nom: str
    adresse: str
    email: EmailStr
    telephone: str
    # L'alias permet à l'API d'accepter 'secteurActiviteId' (camelCase)
    # et de le mapper sur 'secteur_activite_id' (snake_case) dans le code Python.
    secteur_activite_id: str = Field(alias="secteurActiviteId")

# Schéma pour la création d'une boutique (hérite de la base)
class BoutiqueCreate(BoutiqueBase):
    logo: Optional[str] = None

# Schéma pour la réponse API (hérite de BoutiqueCreate pour inclure le logo)
class BoutiqueResponse(BoutiqueCreate):
    id: str
    date_creation: datetime = Field(alias="dateCreation")
    abonnement_id: Optional[str] = Field(None, alias="abonnementId")

    # Configuration Pydantic v2
    # from_attributes=True permet de créer le schéma depuis un objet ORM (mode ORM).
    # populate_by_name=True permet d'utiliser les alias pour la sérialisation (Python -> JSON).
    model_config = ConfigDict(from_attributes=True, populate_by_name=True)

# Schéma pour la mise à jour d'une boutique (tous les champs sont optionnels)
class BoutiqueUpdate(BaseModel):
    nom: Optional[str] = None
    adresse: Optional[str] = None
    email: Optional[EmailStr] = None
    telephone: Optional[str] = None
    logo: Optional[str] = None
    secteur_activite_id: Optional[str] = Field(default=None, alias="secteurActiviteId")

    # Permet d'utiliser les alias lors de la désérialisation (JSON -> Python)
    model_config = ConfigDict(populate_by_name=True)