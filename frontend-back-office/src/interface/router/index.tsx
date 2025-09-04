import { createBrowserRouter, Navigate } from "react-router-dom";
import Layout from "../components/layout/Layout";
import { demandesRoutes } from "./demande";
import Dashboard from "../pages/dashboard/Dashboard";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Navigate to="/dashboard" replace />,
  },
  {
    path: "dashboard",
    element: <Layout />,
    children: [
      { index: true, element: <Dashboard /> }, 
      demandesRoutes,
      

    ],
  },
]);
