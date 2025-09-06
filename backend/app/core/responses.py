from typing import Generic, TypeVar, Optional
from pydantic import BaseModel

T = TypeVar("T")

class ApiResponse(BaseModel, Generic[T]):
    success: bool
    message: str
    data: Optional[T] = None


def success_response(data=None, message: str = "Opération réussie"):
    """
    Retourne une réponse standardisée de succès.
    - data : les données à inclure (facultatif)
    - message : message personnalisé (par défaut "Opération réussie")
    """
    return {
        "success": True,
        "message": message,
        "data": data
    }
