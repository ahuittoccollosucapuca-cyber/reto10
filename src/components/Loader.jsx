import React from 'react';

const Loader = () => {
  return (
    <div className="text-center my-5 py-5">
      <div className="spinner-border text-primary" style={{ width: '3.5rem', height: '3.5rem' }} role="status">
        <span className="visually-hidden">Cargando...</span>
      </div>
      <p className="mt-3 text-muted fs-5 fw-light">Conectando con el servidor Django... Cargando productos.</p>
    </div>
  );
};

export default Loader;