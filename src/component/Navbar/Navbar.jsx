import React, { useContext } from "react";
import { AuthContext } from "../../context/AuthContext";
import { FiMenu } from "react-icons/fi";
import "./Navbar.css";

function Navbar({ onMenuClick }) {
  const { user } = useContext(AuthContext);
  return (
    <header className="navbar">
      <div className="navbar-left">
        <button
          className="icon-btn navbar-menu-btn"
          onClick={onMenuClick}
          title="Open menu"
        >
          <FiMenu />
        </button>
        <h3 className="navbar-title">Dashboard</h3>
      </div>
      <div className="navbar-user">
        <span className="navbar-avatar">{user.name[0]}</span>
        <span>{user.name}</span>
      </div>
    </header>
  );
}

export default Navbar;
