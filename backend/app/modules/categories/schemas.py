from pydantic import BaseModel
from typing import Optional

# ==========================
# Base pour création / update
# ==========================
class CategorieBase(BaseModel):
    nom: str
    description: Optional[str] = None

class CategorieCreate(CategorieBase):
    pass

class CategorieUpdate(BaseModel):
    nom: Optional[str]
    description: Optional[str]

# ==========================
# Response
# ==========================
class CategorieResponse(BaseModel):
    id: str
    nom: str
    description: Optional[str] = None

    class Config:
        from_attributes = True
