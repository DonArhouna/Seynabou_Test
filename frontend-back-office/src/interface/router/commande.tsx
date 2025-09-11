import { Navigate, type RouteObject } from "react-router-dom";
import Commandes from "../pages/commande/Commandes";
import AjoutCommande from "../pages/commande/AjoutCommande";
import CommandeDetails from "../pages/commande/CommandeDetails";

export const CommandePath = {
  _: "commandes",
  CREATE: "ajout",
  LIST: "list",
  EDIT: "edit/:id",
  DETAILS: "details/:id",
};

export const commandesRoutes: RouteObject = {
  path: CommandePath._,
  children: [
    { index: true, element: <Navigate to={CommandePath.LIST} replace /> },
    { path: CommandePath.LIST, element: <Commandes /> },
    { path: CommandePath.CREATE, element: <AjoutCommande /> },
    { path: CommandePath.EDIT, element: <div>Éditer Commande</div> },
    { path: CommandePath.DETAILS, element: <CommandeDetails /> },
  ],
};
