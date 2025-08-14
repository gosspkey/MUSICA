import React from 'react';
import { Link } from 'react-router-dom';

const Header = () => (
  <nav className="navbar navbar-expand-lg bg-primary" data-bs-theme="dark">
    <div className="container">
      <Link className="navbar-brand">
        Catálogo de Música
      </Link>
      <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarColor01" aria-controls="navbarColor01" aria-expanded="false" aria-label="Toggle navigation">
        <span className="navbar-toggler-icon"></span>
      </button>
      <div className="collapse navbar-collapse" id="navbarColor01">
        <ul className="navbar-nav me-auto">
          <li className="nav-item active">
            <Link className="nav-link" to="/inicio">Inicio</Link>
            <span className="visually-hidden">(current)</span>
          </li>
          <li className="nav-item">
            <Link className="nav-link" to="/buscar">Buscador</Link>
            <span className="visually-hidden">(current)</span>
          </li>
        </ul>
      </div>
    </div>
  </nav>
);

export default Header;