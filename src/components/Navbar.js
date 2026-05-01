import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar navbar-dark bg-dark px-3">
      <span className="navbar-brand">🚨 Botón de Pánico</span>
      <Link to="/" className="btn btn-outline-light">Salir</Link>
    </nav>
  );
}

export default Navbar;