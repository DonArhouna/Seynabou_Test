import { Navigate, type RouteObject } from "react-router-dom";
import Produits from "../pages/produit/produits";
import AjoutProduit from "../pages/produit/AjoutProduit";

export const ProduitPath = {
  _: "produits",
  LIST: "list",
  CREATE: "ajout",
  EDIT: "edit/:id",
  DETAILS: "details/:id",
};

export const produitsRoutes: RouteObject = {
  path: ProduitPath._,
  children: [
    { index: true, element: <Navigate to={ProduitPath.LIST} replace /> },
    { path: ProduitPath.LIST, element: <Produits /> },
    { path: ProduitPath.CREATE, element: <AjoutProduit /> },
    { path: ProduitPath.EDIT, element: <div>Éditer Produit</div> },
    { path: ProduitPath.DETAILS, element: <div>Détails Produit</div> },
  ],
};
