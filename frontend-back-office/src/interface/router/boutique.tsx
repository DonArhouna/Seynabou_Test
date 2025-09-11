import { Navigate, type RouteObject } from "react-router-dom";
import Boutiques from "../pages/boutique/Boutiques";
import AjoutBoutique from "../pages/boutique/AjoutBoutique";

export const BoutiquePath = {
  _: "boutiques",
  LIST: "list",
  CREATE: "ajout",
  EDIT: "edit/:id",
  DETAILS: "details/:id",
};

export const boutiquesRoutes: RouteObject = {
  path: BoutiquePath._,
  children: [
    { index: true, element: <Navigate to={BoutiquePath.LIST} replace /> },
    { path: BoutiquePath.LIST, element: <Boutiques /> },
    { path: BoutiquePath.CREATE, element: <AjoutBoutique /> },
    { path: BoutiquePath.EDIT, element: <div>Éditer Boutique</div> },
    { path: BoutiquePath.DETAILS, element: <div>Détails Boutique</div> },
  ],
};
