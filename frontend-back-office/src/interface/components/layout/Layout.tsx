import React, { useState } from "react";
import Sidebar from "./Sidebar";
import Header from "./Header";
import { Outlet } from "react-router-dom";

const Layout: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  return (
    <div className="flex h-screen overflow-hidden bg-gray-100">
      {/* Sidebar pour desktop */}
      <div
        className={`bg-[#262F5A] text-white h-full transition-all duration-300
          md:flex flex-col
          ${sidebarOpen ? "w-64" : "w-16"}`}
      >
        <Sidebar isOpen={sidebarOpen} />
      </div>

      {/* Sidebar pour mobile */}
      <div
        className={`bg-[#262F5A] text-white w-64 h-full transition-transform duration-300
          fixed inset-y-0 left-0 z-50 transform md:hidden
          ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        <Sidebar isOpen={sidebarOpen} />
      </div>

      {/* Overlay mobile */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black opacity-50 z-40 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Contenu principal */}
      <div className="flex-1 flex flex-col">
        <Header toggleSidebar={toggleSidebar} />
        <main className="flex-1 p-6 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Layout;
