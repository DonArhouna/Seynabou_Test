"""
services.py - Logique métier pour le workflow des commandes.
"""

from .models import Commande, StatutCommande, LigneCommande

# --- Exceptions personnalisées pour une meilleure gestion des erreurs ---

class WorkflowError(Exception):
    """Exception de base pour les erreurs de workflow."""
    pass

class InvalidStateTransitionError(WorkflowError):
    """Levée lorsqu'une transition d'état est invalide."""
    def __init__(self, commande_id: str, de: StatutCommande, vers: StatutCommande):
        super().__init__(
            f"Transition de statut invalide pour la commande '{commande_id}' "
            f"de '{de.value}' vers '{vers.value}'."
        )

class OrderCannotBeCancelledError(WorkflowError):
    """Levée lorsqu'une commande ne peut pas être annulée."""
    def __init__(self, commande_id: str, statut: StatutCommande):
        super().__init__(
            f"La commande '{commande_id}' avec le statut '{statut.value}' ne peut pas être annulée."
        )


# --- Placeholder pour le service de gestion des stocks ---
# Remplacez ceci par votre véritable implémentation du service de stock.

class StockService:
    """
    Service factice pour la gestion des stocks.
    Simule la décrémentation et l'incrémentation du stock des produits.
    """
    def decrementer_stock(self, lignes: list[LigneCommande]):
        print("--- Intégration Stock ---")
        for ligne in lignes:
            print(f"Décrémentation du stock pour produit '{ligne.produit_id}' de {ligne.quantite} unités.")
        print("------------------------")
        # Implémentez ici la vraie logique de décrémentation
        # Levez une exception si le stock est insuffisant

    def incrementer_stock(self, lignes: list[LigneCommande]):
        print("--- Intégration Stock ---")
        for ligne in lignes:
            print(f"Incrémentation du stock pour produit '{ligne.produit_id}' de {ligne.quantite} unités.")
        print("------------------------")
        # Implémentez ici la vraie logique de ré-incrémentation (ex: annulation)


# --- Service de Workflow des Commandes ---

class CommandeWorkflowService:
    """
    Gère la logique métier et les transitions d'état pour les commandes.
    """
    def __init__(self, stock_service: StockService):
        self.stock_service = stock_service

    def valider_et_preparer_commande(self, commande: Commande) -> Commande:
        """
        Valide une nouvelle commande, la passe au statut 'A_PREPARER'
        et décrémente le stock. C'est la première étape après la création.
        """
        # Ici, vous pouvez ajouter des règles de validation complexes
        # (ex: vérifier si le client a le droit de commander, etc.)
        if not commande.lignes:
            raise ValueError("Une commande ne peut pas être vide.")

        # Décrémentation du stock
        self.stock_service.decrementer_stock(commande.lignes)

        commande.statut = StatutCommande.A_PREPARER
        # Ici, vous sauvegarderiez la commande en base de données
        print(f"Commande '{commande.id}' validée et passée au statut '{commande.statut.value}'.")
        return commande

    def passer_a_en_cours(self, commande: Commande) -> Commande:
        """Fait passer une commande du statut 'A_PREPARER' à 'EN_COURS'."""
        if commande.statut != StatutCommande.A_PREPARER:
            raise InvalidStateTransitionError(commande.id, commande.statut, StatutCommande.EN_COURS)

        commande.statut = StatutCommande.EN_COURS
        # Sauvegarder en BDD
        print(f"Commande '{commande.id}' passée au statut '{commande.statut.value}'.")
        return commande

    def passer_a_livree(self, commande: Commande) -> Commande:
        """Fait passer une commande du statut 'EN_COURS' à 'LIVREE'."""
        if commande.statut != StatutCommande.EN_COURS:
            raise InvalidStateTransitionError(commande.id, commande.statut, StatutCommande.LIVREE)

        commande.statut = StatutCommande.LIVREE
        # Sauvegarder en BDD
        print(f"Commande '{commande.id}' passée au statut '{commande.statut.value}'.")
        return commande

    def annuler_commande(self, commande: Commande) -> Commande:
        """
        Annule une commande si son statut le permet ('A_PREPARER' ou 'EN_COURS')
        et ré-incrémente le stock.
        """
        statuts_annulables = [StatutCommande.A_PREPARER, StatutCommande.EN_COURS]
        if commande.statut not in statuts_annulables:
            raise OrderCannotBeCancelledError(commande.id, commande.statut)

        ancien_statut = commande.statut
        commande.statut = StatutCommande.ANNULEE

        # Ré-incrémentation du stock
        self.stock_service.incrementer_stock(commande.lignes)

        # Sauvegarder en BDD
        print(f"Commande '{commande.id}' (statut précédent: '{ancien_statut.value}') annulée. Stock réajusté.")
        return commande