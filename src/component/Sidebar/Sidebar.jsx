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
  { label: "Dashboard", icon: <FiHome /> },
  { label: "Expenses", icon: <FiList /> },
  { label: "Categories", icon: <FiGrid /> },
  { label: "Reports", icon: <FiBarChart2 /> },
  { label: "Profile", icon: <FiUser /> },
];

function Sidebar({ isOpen, onClose }) {
  const activeItem = "Dashboard";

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
            <a
              key={item.label}
              href="#"
              className={
                item.label === activeItem
                  ? "sidebar-link active"
                  : "sidebar-link"
              }
              onClick={onClose}
            >
              {item.icon}
              <span>{item.label}</span>
            </a>
          ))}
        </nav>
      </aside>
    </>
  );
}

export default Sidebar;
