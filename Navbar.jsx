import React from "react";
import { NavLink, useNavigate } from "react-router-dom";

function Navbar({ onSignOut }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    onSignOut();
    navigate("/");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark paradis-navbar fixed-top">
      <div className="container">
        <NavLink className="navbar-brand paradis-logo" to="/home">
          Paradis
        </NavLink>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-2">
            <li className="nav-item">
              <NavLink className="nav-link" to="/home">
                Home
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink className="nav-link" to="/category">
                Category
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink className="nav-link" to="/about">
                About
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink className="nav-link" to="/service">
                Service
              </NavLink>
            </li>

            <li className="nav-item">
              <button className="btn btn-danger ms-lg-3" onClick={handleLogout}>
                Sign out
              </button>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;