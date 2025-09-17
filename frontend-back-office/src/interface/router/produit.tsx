import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const ProduitList = lazy(() => import('../pages/produit/ProduitList'));
const AjoutProduit = lazy(() => import('../pages/produit/AjoutProduit'));
const ProduitDetails = lazy(() => import('../pages/produit/ProduitDetails'));

export const produitRoutes: RouteObject[] = [
  {
    path: '/produits',
    element: <ProduitList />,
  },
  {
    path: '/produits/ajouter',
    element: <AjoutProduit />,
  },
  {
    path: '/produits/:id',
    element: <ProduitDetails />,
  },
];
