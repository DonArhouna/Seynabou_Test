import { createBrowserRouter, Navigate } from "react-router-dom";
import Layout from "../components/layout/Layout";
import { demandesRoutes } from "./demande";
import { commandesRoutes } from "./commande";
import { boutiquesRoutes } from "./boutique";
import { clientsRoutes } from "./client";
import { produitsRoutes } from "./produit"; 
import Dashboard from "../pages/dashboard/Dashboard";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Navigate to="/dashboard" replace />,
  },
  {
    path: "clients",
    element: <Navigate to="/dashboard/clients/list" replace />,
  },
  {
    path: "dashboard",
    element: <Layout />,
    children: [
      { index: true, element: <Dashboard /> }, 
      demandesRoutes,
      commandesRoutes,
      boutiquesRoutes,
      clientsRoutes,
      produitsRoutes,
    ],
  },
]);
