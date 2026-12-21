import { useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Sidebar from "../component/Sidebar/Sidebar.jsx";
import Navbar from "../component/Navbar/Navbar.jsx";
import "./MainLayout.css";

const pageTitles = {
  "/dashboard": "Dashboard",
  "/expenses": "Expenses",
  "/categories": "Categories",
  "/profile": "Profile",
};

function MainLayout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const location = useLocation();
  const title = pageTitles[location.pathname] || "Page not found";
  return (
    <div className="main-layout">
      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
      <div className="main-layout-body">
        <Navbar title={title} onMenuClick={() => setIsSidebarOpen(true)} />
        <main className="main-layout-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default MainLayout;
