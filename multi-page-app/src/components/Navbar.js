import React from "react";
import { Link } from "react-router-dom";
import "../App.css";
import { NavLink } from "react-router-dom";

<NavLink to="/" className={({ isActive }) => isActive ? "active" : ""}>Home</NavLink>

function Navbar() {
  return (
    <nav className="navbar">
      <h2>My App</h2>
      <div>
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
      </div>
    </nav>
  );
}

export default Navbar;