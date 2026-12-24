import { NavLink } from "react-router-dom";
import { useContext } from "react";
import {
  FiHome,
  FiList,
  FiGrid,
  FiBarChart2,
  FiUser,
  FiX,
  FiLogOut,
} from "react-icons/fi";
import { AuthContext } from "../../context/AuthContext";
import "./Sidebar.css";

const menuItems = [
  { label: "Dashboard", path: "/dashboard", icon: <FiHome /> },
  { label: "Expenses", path: "/expenses", icon: <FiList /> },
  { label: "Categories", path: "/categories", icon: <FiGrid /> },
  { label: "Reports", path: "/reports", icon: <FiBarChart2 /> },
  { label: "Profile", path: "/profile", icon: <FiUser /> },
  { label: "Profiles", path: "/profiles", icon: <FiUser /> },
];

function Sidebar({ isOpen, onClose }) {
  const { logout } = useContext(AuthContext);
  return (
    <>
      {isOpen && <div className="sidebar-overlay" onClick={onClose} />}

      <aside className={isOpen ? "sidebar open" : "sidebar"}>
        <div className="sidebar-header">
          <h2 className="sidebar-logo">SpendWise</h2>
          <button
            className="icon-btn sidebar-close"
            onClick={onClose}
            title="Close menu"
          >
            <FiX />
          </button>
        </div>
        <nav>
          {menuItems.map((item) => (
            <NavLink
              key={item.label}
              to={item.path}
              className="sidebar-link"
              onClick={onClose}
            >
              {item.icon}
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>
        <button className="sidebar-link sidebar-logout" onClick={logout}>
          <FiLogOut />
          <span>Logout</span>
        </button>
      </aside>
    </>
  );
}

export default Sidebar;
