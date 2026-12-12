import React from 'react';
import { render, screen, fireEvent, cleanup, act } from '@testing-library/react';
import { AvisoCarrito } from '../components/AvisoCarrito';
const aviso = { id: 1, tipo: 'exito', cantidad: 1, producto: { marca: 'Lattafa', modelo: 'Khamrah', imagenes: '/img/test.jpg' } };
describe('components/AvisoCarrito', () => {
  afterEach(cleanup);
  it('muestra el nombre y permite ir al carrito', () => {
    const cerrar = jasmine.createSpy('cerrar');
    const ir = jasmine.createSpy('ir');
    render(<AvisoCarrito aviso={aviso} onCerrar={cerrar} onVerCarrito={ir} />);
    expect(screen.getByText('¡Añadido al carrito!')).toBeTruthy();
    expect(screen.getByText('Khamrah')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Ver carrito' }));
    expect(cerrar).toHaveBeenCalledOnceWith(1);
    expect(ir).toHaveBeenCalledTimes(1);
  });
  it('permite cerrar el aviso manualmente', () => {
    const cerrar = jasmine.createSpy('cerrar');
    render(<AvisoCarrito aviso={aviso} onCerrar={cerrar} onVerCarrito={() => {}} />);
    fireEvent.click(screen.getByRole('button', { name: 'Cerrar aviso' }));
    expect(cerrar).toHaveBeenCalledOnceWith(1);
  });
  it('cierra automáticamente después de 4500 ms', () => {
    jasmine.clock().install();
    try {
      const cerrar = jasmine.createSpy('cerrar');
      render(<AvisoCarrito aviso={aviso} onCerrar={cerrar} onVerCarrito={() => {}} />);
      act(() => jasmine.clock().tick(4500));
      expect(cerrar).toHaveBeenCalledOnceWith(1);
    } finally { cleanup(); jasmine.clock().uninstall(); }
  });
  it('muestra aviso de stock, sin afirmar que se añadió el producto', () => {
    render(<AvisoCarrito aviso={{ ...aviso, tipo: 'stock' }} onCerrar={() => {}} onVerCarrito={() => {}} />);
    expect(screen.getByText('Stock insuficiente')).toBeTruthy();
    expect(screen.queryByText('¡Añadido al carrito!')).toBeNull();
  });
});
