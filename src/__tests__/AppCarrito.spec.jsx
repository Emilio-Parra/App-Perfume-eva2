import React from 'react';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import App from '../App';
const producto = { id: 6, modelo: 'Khamrah', marca: 'Lattafa', precio: 10000, stock: 2, imagenes: '/img/x.jpg' };
describe('App: integración del aviso con el carrito', () => {
  let fetchOriginal;
  beforeEach(() => {
    fetchOriginal = window.fetch;
    localStorage.removeItem('usuario_actual');
    localStorage.removeItem('carrito_perfumes');
    window.fetch = jasmine.createSpy('fetch').and.resolveTo({ ok: true, json: async () => [producto] });
  });
  afterEach(() => { cleanup(); window.fetch = fetchOriginal; localStorage.removeItem('carrito_perfumes'); });
  it('agrega, muestra aviso y abre el carrito con el producto guardado', async () => {
    render(<App />);
    fireEvent.click(await screen.findByRole('button', { name: 'Añadir al carrito' }));
    expect(screen.getByText('¡Añadido al carrito!')).toBeTruthy();
    expect(JSON.parse(localStorage.getItem('carrito_perfumes'))[0].cantidad).toBe(1);
    fireEvent.click(screen.getByRole('button', { name: 'Ver carrito' }));
    expect(screen.getByRole('heading', { name: 'Carrito de Compras' })).toBeTruthy();
    expect(screen.queryByText('¡Añadido al carrito!')).toBeNull();
  });
});
