import React, { useState, useEffect } from 'react';
import axios from 'axios';
import ProductoCard from './ProductoCard';
import Loader from './Loader';
import FormularioProducto from './FormularioProducto';

const PanelProductos = () => {
  const [productos, setProductos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // 📌 ESTADO PARA LA BÚSQUEDA (Reto 3)
  const [terminoBusqueda, setTerminoBusqueda] = useState('');

  const API_URL = 'http://127.0.0.1:8000/tienda/api/producto/';

  const consultarDjango = async () => {
    try {
      setLoading(true);
      const response = await axios.get(API_URL);
      const lista = Array.isArray(response.data) ? response.data : response.data.results || [];
      setProductos(lista);
    } catch (err) {
      setError("Error al cargar productos.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { consultarDjango(); }, []);

  const handleNuevoProducto = (nuevo) => { setProductos([nuevo, ...productos]); };

  // 📌 FUNCIÓN PARA QUITAR DE LA LISTA (Reto 3)
  const handleEliminarDeLista = (codigo) => {
    setProductos(productos.filter(p => p.codigo !== codigo));
  };

  // 📌 LÓGICA DE FILTRADO EN TIEMPO REAL (Reto 3)
  const productosFiltrados = productos.filter(p => 
    p.descripcion.toLowerCase().includes(terminoBusqueda.toLowerCase())
  );

  return (
    <div className="container-fluid px-4 my-5">
      <header className="mb-5 text-center">
        <h1 className="display-5 fw-bold text-dark">📦 Dashboard Administrativo</h1>
        <p className="text-secondary">Gestión CRUD total: Registrar, Buscar y Eliminar</p>
      </header>

      <div className="row">
        {/* Lado Izquierdo: Formulario */}
        <div className="col-xl-3 col-lg-4 col-12 mb-4">
          <FormularioProducto onProductoAgregado={handleNuevoProducto} />
        </div>

        {/* Lado Derecho: Buscador y Tarjetas */}
        <div className="col-xl-9 col-lg-8 col-12">
          
          {/* BARRA DE BÚSQUEDA */}
          <div className="input-group mb-4 shadow-sm">
            <span className="input-group-text bg-white border-end-0 text-muted">🔍</span>
            <input 
              type="text" 
              className="form-control border-start-0 py-2" 
              placeholder="Escribe para buscar productos..." 
              value={terminoBusqueda}
              onChange={(e) => setTerminoBusqueda(e.target.value)}
            />
          </div>

          {loading ? <Loader /> : (
            <div className="row">
              {productosFiltrados.length > 0 ? (
                productosFiltrados.map((p) => (
                  <ProductoCard 
                    key={p.codigo} 
                    producto={p} 
                    onProductoEliminado={handleEliminarDeLista} 
                  />
                ))
              ) : (
                <div className="text-center py-5 bg-white rounded-3 border col-12">
                   <h5 className="text-muted">No se encontraron productos.</h5>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PanelProductos;