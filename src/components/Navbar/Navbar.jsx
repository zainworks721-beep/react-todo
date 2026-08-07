import React, { useState } from "react";
import "./Navbar.css";
import { BiTask } from "react-icons/bi";
import { HiOutlineMenuAlt3, HiX } from "react-icons/hi";
import { NavLink } from "react-router-dom";

function Navbar({ unreadCount }) {
  const [menuOpen, setMenuOpen] = useState(false);
  console.log("navbar")

  return (
    <nav className="navbar">

      <div className="nav-glow"></div>

      <div className="logo">
        <div className="logo-icon-wrapper">
          <BiTask />
        </div>
        <h2>Task<span>Flow</span></h2>
      </div>

      <ul className={`nav-links ${menuOpen ? "active" : ""}`}>
        <li>
          <NavLink to="/" onClick={() => setMenuOpen(false)}>Home</NavLink>
        </li>
        <li>
          <NavLink to="/Task" onClick={() => setMenuOpen(false)}>Tasks</NavLink>
        </li>
        <li className="completed-nav-item">
          <NavLink to="/compeletTask" onClick={() => setMenuOpen(false)}>
            Completed
            {unreadCount > 0 && (
              <span className="notification-dot">
                <span className="notification-count">
                  {unreadCount > 9 ? "9+" : unreadCount}
                </span>
              </span>
            )}
          </NavLink>
        </li>
      </ul>

      <button
        className="menu-btn"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation"
      >
        {menuOpen ? <HiX /> : <HiOutlineMenuAlt3 />}
      </button>
    </nav>
  );
}

export default Navbar;