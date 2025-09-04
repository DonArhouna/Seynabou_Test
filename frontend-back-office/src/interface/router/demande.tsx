import { Navigate, type RouteObject } from "react-router-dom";
import Demande from "../pages/demandes/Demande";

export const DemandePath = {
  _: "demandes",
  CREATE: "create",
  LIST: "list",
  EDIT: "edit/:id",
  DETAILS: "details/:id",
};

export const demandesRoutes: RouteObject = {
  path: DemandePath._, 
  children: [
    { index: true, element: <Navigate to={DemandePath.LIST} replace /> },
    { path: DemandePath.LIST, element: <Demande /> },
    { path: "create", element: <div>Créer Demande</div> },
    { path: "edit/:id", element: <div>Éditer Demande</div> },
    { path: "details/:id", element: <div>Détails Demande</div> },
  ],
};
