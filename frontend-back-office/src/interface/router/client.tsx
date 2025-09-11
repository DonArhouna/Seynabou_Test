import { Navigate, type RouteObject } from "react-router-dom";
import Clients from "../pages/clients/Clients";

export const ClientPath = {
  _: "clients",
  LIST: "list",
  CREATE: "ajout",
  EDIT: "edit/:id",
  DETAILS: "details/:id",
};

export const clientsRoutes: RouteObject = {
  path: ClientPath._,
  children: [
    { index: true, element: <Navigate to={ClientPath.LIST} replace /> },
    { path: ClientPath.LIST, element: <Clients /> },
    { path: ClientPath.CREATE, element: <div>Ajouter Client</div> },
    { path: ClientPath.EDIT, element: <div>Éditer Client</div> },
    { path: ClientPath.DETAILS, element: <div>Détails Client</div> },
  ],
};
