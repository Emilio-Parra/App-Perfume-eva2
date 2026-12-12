import React, { useEffect } from 'react';
import './AvisoCarrito.css';

export function AvisoCarrito({ aviso, onCerrar, onVerCarrito }) {
  useEffect(() => {
    if (!aviso) return;
    const timer = setTimeout(() => onCerrar(aviso.id), 4500);
    return () => clearTimeout(timer);
  }, [aviso, onCerrar]);

  // La región viva permanece montada para lectores de pantalla.
  return (
    <div className="ps-aviso-region no-print" aria-live="polite" aria-atomic="true">
      {aviso && (
        <div key={aviso.id} className={`ps-aviso-carrito ${aviso.tipo === 'stock' ? 'ps-aviso-stock' : ''}`}>
          <div className="ps-aviso-cabecera">
            <span className="ps-aviso-icono" aria-hidden="true">{aviso.tipo === 'stock' ? '!' : '✓'}</span>
            <div className="ps-aviso-textos">
              <strong>{aviso.tipo === 'stock' ? 'Stock insuficiente' : '¡Añadido al carrito!'}</strong>
              <small>{aviso.tipo === 'stock' ? 'No quedan más unidades disponibles.' : 'Tu producto se agregó correctamente.'}</small>
            </div>
            <button type="button" className="btn-close" aria-label="Cerrar aviso" onClick={() => onCerrar(aviso.id)} />
          </div>
          <div className="ps-aviso-producto">
            {aviso.producto.imagenes && <img src={aviso.producto.imagenes} alt="" />}
            <div className="ps-aviso-textos">
              <small>{aviso.producto.marca}</small>
              <strong>{aviso.producto.modelo || aviso.producto.nombre}</strong>
              {aviso.tipo === 'exito' && <small>{aviso.cantidad} {aviso.cantidad === 1 ? 'unidad' : 'unidades'} en tu carrito</small>}
            </div>
          </div>
          <button type="button" className="btn btn-dark btn-sm w-100 fw-semibold" onClick={() => { onCerrar(aviso.id); onVerCarrito(); }}>Ver carrito</button>
        </div>
      )}
    </div>
  );
}
