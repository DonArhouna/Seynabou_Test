import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createProduit } from '../../../services/produitService';
import { CreateProduitRequest } from '../../models/produit-models';

const AjoutProduit: React.FC = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState<CreateProduitRequest>({
    nom: '',
    description: '',
    prix: 0,
    quantite: 0,
    categorieId: '',
    imageUrl: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'prix' || name === 'quantite' ? Number(value) : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      await createProduit(formData);
      navigate('/produits');
    } catch (err) {
      setError('Erreur lors de la création du produit');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h1>Ajouter un Produit</h1>
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="nom">Nom:</label>
          <input
            type="text"
            id="nom"
            name="nom"
            value={formData.nom}
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <label htmlFor="description">Description:</label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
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
            value={formData.prix}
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
            value={formData.quantite}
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
            value={formData.categorieId}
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
            value={formData.imageUrl}
            onChange={handleChange}
          />
        </div>
        <button type="submit" disabled={loading}>
          {loading ? 'Création...' : 'Créer Produit'}
        </button>
        {error && <p>{error}</p>}
      </form>
    </div>
  );
};

export default AjoutProduit;
