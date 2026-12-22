import { NavLink } from "react-router-dom";
import {
  FiHome,
  FiList,
  FiGrid,
  FiBarChart2,
  FiUser,
  FiX,
} from "react-icons/fi";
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
      </aside>
    </>
  );
}

export default Sidebar;
