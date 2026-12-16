import React from "react";
import "./Navbar.css";

function Navbar() {
  return (
    <header className="navbar">
      <h3 className="navbar-title">DashBoard</h3>
      <div className="navbar-user">
        <span className="navbar-avatar">J</span>
        <span>John</span>
      </div>
    </header>
  );
}

export default Navbar;
