import React, { useState } from 'react';
import axios from 'axios';

const FormularioProducto = ({ onProductoAgregado }) => {
  // Estado inicial del formulario adaptado a tu JSON de Django
  const estadoInicial = {
    descripcion: '',
    precio: ''
  };

  const [formData, setFormData] = useState(estadoInicial);
  const [errorForm, setErrorForm] = useState(null);
  const [successForm, setSuccessForm] = useState(false);
  const [enviando, setEnviando] = useState(false);

  const API_URL = 'http://127.0.0.1:8000/tienda/api/producto/';

  // Capturar dinámicamente lo que el usuario escribe
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  // Procesar el envío del formulario
  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorForm(null);
    setSuccessForm(false);

    // 📌 REQUISITO: VALIDAR QUE NO EXISTAN CAMPOS VACÍOS
    if (!formData.descripcion.trim() || !formData.precio) {
      setErrorForm('Por favor, completa todos los campos obligatorios: Descripción y Precio.');
      return;
    }

    // Validación extra de lógica de negocio
    if (parseFloat(formData.precio) <= 0) {
      setErrorForm('El precio debe ser un número mayor a 0.');
      return;
    }

    try {
      setEnviando(true);
      
      // 📌 REQUISITO: COMUNICACIÓN FRONTEND-BACKEND MEDIANTE HTTP POST
      const response = await axios.post(API_URL, {
        descripcion: formData.descripcion,
        precio: parseFloat(formData.precio)
      });

      // Si Django registra con éxito (usualmente responde con estatus 201 o 200)
      if (response.status === 201 || response.status === 200) {
        setSuccessForm(true);
        setFormData(estadoInicial); // Limpiamos los inputs del formulario
        
        // 📌 REQUISITO: ACTUALIZAR AUTOMÁTICAMENTE LA INTERFAZ
        // Enviamos el nuevo producto al componente padre para que se agregue a la lista sin recargar
        onProductoAgregado(response.data);
      }
    } catch (err) {
      console.error("Error al insertar:", err);
      setErrorForm('No se pudo guardar el producto. Asegúrate de que tu vista en Django soporte peticiones POST.');
    } finally {
      setEnviando(false);
    }
  };

  return (
    <div className="card shadow-sm border-0 rounded-3 position-sticky" style={{ top: '20px' }}>
      <div className="card-header bg-dark text-white py-3">
        <h5 className="mb-0 fw-bold">➕ Registrar Producto</h5>
      </div>
      <div className="card-body p-4">
        
        {/* REQUISITO: MOSTRAR MENSAJES DE ÉXITO O ERROR */}
        {errorForm && (
          <div className="alert alert-danger border-0 p-2 small mb-3" role="alert">
            ⚠️ {errorForm}
          </div>
        )}
        
        {successForm && (
          <div className="alert alert-success border-0 p-2 small mb-3" role="alert">
            ✅ ¡Producto registrado y sincronizado!
          </div>
        )}

        <form onSubmit={handleSubmit}>
          {/* Input: Descripción */}
          <div className="mb-3">
            <label className="form-label fw-semibold text-secondary small">Descripción / Nombre *</label>
            <input 
              type="text" 
              className="form-control" 
              name="descripcion" 
              value={formData.descripcion}
              onChange={handleChange}
              placeholder="Ej. Inca Kola 500ml"
            />
          </div>

          {/* Input: Precio */}
          <div className="mb-4">
            <label className="form-label fw-semibold text-secondary small">Precio (S/.) *</label>
            <input 
              type="number" 
              step="0.01" 
              className="form-control" 
              name="precio" 
              value={formData.precio}
              onChange={handleChange}
              placeholder="0.00"
            />
          </div>

          {/* Botón de envío */}
          <button 
            type="submit" 
            className="btn btn-primary w-100 fw-bold py-2 shadow-sm"
            disabled={enviando}
          >
            {enviando ? (
              <>
                <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                Guardando...
              </>
            ) : 'Guardar en Django'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default FormularioProducto;