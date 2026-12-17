import React from "react";
import { FiMenu } from "react-icons/fi";
import "./Navbar.css";

function Navbar({ onMenuClick }) {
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
        <span className="navbar-avatar">J</span>
        <span>John</span>
      </div>
    </header>
  );
}

export default Navbar;
