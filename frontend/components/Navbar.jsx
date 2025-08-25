import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  const navbarStyle = {
    background: 'linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 50%, #404040 100%)',
    backdropFilter: 'blur(10px)',
    border: 'none',
    position: 'sticky',
    top: '0',
    zIndex: '1030',
    width: '100%',
    margin: '0'
  };

  const buttonStyle = {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    border: '1px solid rgba(255, 255, 255, 0.2)',
    backdropFilter: 'blur(10px)'
  };

  const primaryButtonStyle = {
    backgroundColor: '#0d6efd',
    border: 'none',
    color: 'white'
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark shadow-lg py-3" style={navbarStyle}>
      <div className="container-fluid">
        <Link className="navbar-brand fw-bold" to="/">
          🔧 My Road Assistant
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#mainNavbar"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="mainNavbar">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <Link className="nav-link" to="/contact">
                Contact Us
              </Link>
            </li>
          </ul>

          <div className="d-flex gap-2">
            <Link to="/user/login" className="btn text-white" style={buttonStyle}>
              Login
            </Link>
            <Link to="/user/register" className="btn fw-bold" style={primaryButtonStyle}>
              Register
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;