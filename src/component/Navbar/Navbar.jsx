import React, { useState } from "react";
import "./Navbar.css";
import { BiTask } from "react-icons/bi";
import { NavLink } from "react-router-dom";


function Navbar({ unreadCount }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="logo">
        <span><BiTask color="#fff" /></span>
        <h2>TaskFlow</h2>
      </div>

      <ul className={menuOpen ? "nav-links active" : "nav-links"}>
        <li><NavLink to="/">Home</NavLink></li>
        <li><NavLink to="/Task">Tasks</NavLink></li>
        <li><NavLink to="/compeletTask">Completed {unreadCount > 0 && (
      <span className="notification-dot">
        <span className="notification-count">
          {unreadCount > 9 ? "9+" : unreadCount}
        </span>
      </span>
    )}</NavLink></li>
      </ul>

      <button
        className="menu-btn"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        ☰
      </button>
    </nav>
  );
}

export default Navbar;