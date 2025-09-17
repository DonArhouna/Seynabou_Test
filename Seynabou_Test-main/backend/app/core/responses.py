# app/core/responses.py
from typing import Generic, TypeVar, Optional, Any, Dict
from pydantic import BaseModel
from pydantic.generics import GenericModel

T = TypeVar("T")


# ==========================
# Classe générique ApiResponse
# ==========================
class ApiResponse(GenericModel, Generic[T]):
    success: bool
    message: str
    data: Optional[T] = None


# ==========================
# Fonction de réponse succès
# ==========================
def success_response(data: Any = None, message: str = "Opération réussie") -> Dict:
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


# ==========================
# Fonction de réponse erreur
# ==========================
def error_response(message: str = "Une erreur est survenue", data: Any = None) -> Dict:
    """
    Retourne une réponse standardisée d'erreur.
    - message : message d'erreur (par défaut "Une erreur est survenue")
    - data : les données à inclure (facultatif)
    """
    return {
        "success": False,
        "message": message,
        "data": data
    }
