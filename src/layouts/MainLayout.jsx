import { useState } from "react";
import Sidebar from "../component/Sidebar/Sidebar.jsx";
import Navbar from "../component/Navbar/Navbar.jsx";
import "./MainLayout.css";

function MainLayout({ children }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  return (
    <div className="main-layout">
      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
      <div className="main-layout-body">
        <Navbar onMenuClick={() => setIsSidebarOpen(true)} />
        <main>{children}</main>
      </div>
    </div>
  );
}

export default MainLayout;
