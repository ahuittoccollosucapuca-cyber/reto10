import React from 'react';
import PanelProductos from './components/PanelProductos';

function App() {
  return (
    <div className="min-vh-100 bg-light">
      {/* Navbar Superior */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark py-3 shadow-sm">
        <div className="container">
          <a className="navbar-brand fw-bold fs-4 text-primary" href="#">
            🚀 Reto10 <span className="text-white fw-light fs-5">| Frontend</span>
          </a>
        </div>
      </nav>

      {/* Contenido Principal */}
      <PanelProductos />
    </div>
  );
}

export default App;