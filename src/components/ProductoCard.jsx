import React, { useState } from 'react';
import axios from 'axios';

const ProductoCard = ({ producto, onProductoEliminado }) => {
  const [eliminando, setEliminando] = useState(false);
  const API_URL = 'http://127.0.0.1:8000/tienda/api/producto/';

  const handleEliminar = async () => {
    // Confirmación de seguridad nativa
    if (window.confirm(`¿Seguro que deseas eliminar "${producto.descripcion}"?`)) {
      try {
        setEliminando(true);
        // Enviamos el código a Django mediante el método DELETE
        await axios.delete(API_URL, {
          data: { codigo: producto.codigo }
        });
        // Si sale bien, avisamos al panel para que lo quite de la pantalla
        onProductoEliminado(producto.codigo);
      } catch (err) {
        alert("Error al intentar eliminar el producto.");
        console.error(err);
      } finally {
        setEliminando(false);
      }
    }
  };

  return (
    <div className="col-xl-4 col-md-6 mb-4">
      <div className="card h-100 shadow-sm border-0 rounded-3 overflow-hidden position-relative">
        <div className="bg-primary bg-gradient text-white text-center py-4" style={{ height: '100px' }}>
          <div className="display-6">📦</div>
        </div>
        
        <div className="card-body d-flex flex-column justify-content-between p-4">
          <div>
            <div className="d-flex justify-content-between align-items-center mb-1">
              <span className="text-muted small fw-bold">CÓDIGO: #{producto.codigo}</span>
              <span className="badge bg-success-subtle text-success rounded-pill">Disponible</span>
            </div>
            <h5 className="card-title fw-bold text-dark mb-3">{producto.descripcion}</h5>
          </div>
          
          <div className="d-flex justify-content-between align-items-center pt-3 border-top mt-2">
            <div>
              <span className="text-secondary d-block small" style={{ fontSize: '0.7rem' }}>PRECIO</span>
              <span className="fs-4 fw-bold text-success">S/. {parseFloat(producto.precio).toFixed(2)}</span>
            </div>
            
            {/* Botón de eliminar con spinner de carga */}
            <button 
              className="btn btn-outline-danger btn-sm rounded-circle p-2"
              onClick={handleEliminar}
              disabled={eliminando}
              style={{ width: '40px', height: '40px' }}
            >
              {eliminando ? <span className="spinner-border spinner-border-sm"></span> : "🗑️"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductoCard;