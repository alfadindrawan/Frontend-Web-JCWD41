import React from "react";
import { Link } from "react-router";

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link to="/About" className="brand-logo">
          About
        </Link>

        <button type="button" className="menu-toggle">
          ☰
        </button>
      </div>
    </header>
  );
}
