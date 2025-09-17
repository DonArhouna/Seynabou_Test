import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getProduits, deleteProduit } from '../../../services/produitService';
import { Produit } from '../../models/produit-models';

const ProduitList: React.FC = () => {
  const [produits, setProduits] = useState<Produit[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchProduits();
  }, []);

  const fetchProduits = async () => {
    try {
      const data = await getProduits();
      setProduits(data);
    } catch (err) {
      setError('Erreur lors du chargement des produits');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer ce produit ?')) {
      try {
        await deleteProduit(id);
        setProduits(produits.filter(p => p.id !== id));
      } catch (err) {
        setError('Erreur lors de la suppression du produit');
      }
    }
  };

  if (loading) return <div>Chargement...</div>;
  if (error) return <div>{error}</div>;

  return (
    <div>
      <h1>Liste des Produits</h1>
      <Link to="/produits/ajouter">Ajouter un Produit</Link>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Nom</th>
            <th>Description</th>
            <th>Prix</th>
            <th>Quantité</th>
            <th>Statut</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {produits.map(produit => (
            <tr key={produit.id}>
              <td>{produit.id}</td>
              <td>{produit.nom}</td>
              <td>{produit.description}</td>
              <td>{produit.prix}</td>
              <td>{produit.quantite}</td>
              <td>{produit.statut}</td>
              <td>
                <Link to={`/produits/${produit.id}`}>Voir</Link>
                <button onClick={() => handleDelete(produit.id)}>Supprimer</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ProduitList;
