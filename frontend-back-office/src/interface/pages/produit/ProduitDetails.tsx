import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getProduitById, updateProduit, deleteProduit } from '../../../services/produitService';
import { Produit, UpdateProduitRequest } from '../../models/produit-models';

const ProduitDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [produit, setProduit] = useState<Produit | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState<UpdateProduitRequest>({});

  useEffect(() => {
    if (id) {
      fetchProduit(id);
    }
  }, [id]);

  const fetchProduit = async (produitId: string) => {
    try {
      const data = await getProduitById(produitId);
      setProduit(data);
      setFormData({
        nom: data.nom,
        description: data.description,
        prix: data.prix,
        quantite: data.quantite,
        categorieId: data.categorieId,
        imageUrl: data.imageUrl,
        statut: data.statut,
      });
    } catch (err) {
      setError('Erreur lors du chargement du produit');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'prix' || name === 'quantite' ? Number(value) : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!id) return;

    try {
      const updatedProduit = await updateProduit(id, formData);
      setProduit(updatedProduit);
      setEditing(false);
    } catch (err) {
      setError('Erreur lors de la mise à jour du produit');
    }
  };

  const handleDelete = async () => {
    if (!id) return;

    if (window.confirm('Êtes-vous sûr de vouloir supprimer ce produit ?')) {
      try {
        await deleteProduit(id);
        navigate('/produits');
      } catch (err) {
        setError('Erreur lors de la suppression du produit');
      }
    }
  };

  if (loading) return <div>Chargement...</div>;
  if (error) return <div>{error}</div>;
  if (!produit) return <div>Produit non trouvé</div>;

  return (
    <div>
      <h1>Détails du Produit</h1>
      {editing ? (
        <form onSubmit={handleSubmit}>
          <div>
            <label htmlFor="nom">Nom:</label>
            <input
              type="text"
              id="nom"
              name="nom"
              value={formData.nom || ''}
              onChange={handleChange}
              required
            />
          </div>
          <div>
            <label htmlFor="description">Description:</label>
            <textarea
              id="description"
              name="description"
              value={formData.description || ''}
              onChange={handleChange}
              required
            />
          </div>
          <div>
            <label htmlFor="prix">Prix:</label>
            <input
              type="number"
              id="prix"
              name="prix"
              value={formData.prix || 0}
              onChange={handleChange}
              required
            />
          </div>
          <div>
            <label htmlFor="quantite">Quantité:</label>
            <input
              type="number"
              id="quantite"
              name="quantite"
              value={formData.quantite || 0}
              onChange={handleChange}
              required
            />
          </div>
          <div>
            <label htmlFor="categorieId">Catégorie ID:</label>
            <input
              type="text"
              id="categorieId"
              name="categorieId"
              value={formData.categorieId || ''}
              onChange={handleChange}
              required
            />
          </div>
          <div>
            <label htmlFor="imageUrl">URL de l'image:</label>
            <input
              type="url"
              id="imageUrl"
              name="imageUrl"
              value={formData.imageUrl || ''}
              onChange={handleChange}
            />
          </div>
          <div>
            <label htmlFor="statut">Statut:</label>
            <select
              id="statut"
              name="statut"
              value={formData.statut || 'actif'}
              onChange={handleChange}
            >
              <option value="actif">Actif</option>
              <option value="inactif">Inactif</option>
            </select>
          </div>
          <button type="submit">Sauvegarder</button>
          <button type="button" onClick={() => setEditing(false)}>Annuler</button>
        </form>
      ) : (
        <div>
          <p><strong>ID:</strong> {produit.id}</p>
          <p><strong>Nom:</strong> {produit.nom}</p>
          <p><strong>Description:</strong> {produit.description}</p>
          <p><strong>Prix:</strong> {produit.prix}</p>
          <p><strong>Quantité:</strong> {produit.quantite}</p>
          <p><strong>Catégorie ID:</strong> {produit.categorieId}</p>
          <p><strong>Statut:</strong> {produit.statut}</p>
          {produit.imageUrl && <img src={produit.imageUrl} alt={produit.nom} />}
          <p><strong>Créé le:</strong> {new Date(produit.createdAt).toLocaleDateString()}</p>
          <p><strong>Mis à jour le:</strong> {new Date(produit.updatedAt).toLocaleDateString()}</p>
          <button onClick={() => setEditing(true)}>Modifier</button>
          <button onClick={handleDelete}>Supprimer</button>
        </div>
      )}
    </div>
  );
};

export default ProduitDetails;
