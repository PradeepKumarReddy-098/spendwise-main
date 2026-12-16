import React from "react";
import {
  FiHome,
  FiGrid,
  FiList,
  FiUser,
  FiBarChart2,
  FiX,
} from "react-icons/fi";
import "./Sidebar.css";

const menuItems = [
  { label: "Dashboard", icon: <FiHome /> },
  { label: "Expenses", icon: <FiList /> },
  { label: "Categories", icon: <FiGrid /> },
  { label: "Reports", icon: <FiBarChart2 /> },
  { label: "Profile", icon: <FiUser /> },
];

function Sidebar() {
  const activeItem = "Dashboard";
  return (
    <div className="sidebar">
      <h2 className="sidebar-logo">Spendwise</h2>
      <nav>
        {menuItems.map((item) => (
          <a
            key={item.label}
            href="#"
            className={
              item.label === activeItem ? "sidebar-link active" : "sidebar-link"
            }
          >
            {item.icon}
            <span>{item.label}</span>
          </a>
        ))}
      </nav>
    </div>
  );
}

export default Sidebar;
