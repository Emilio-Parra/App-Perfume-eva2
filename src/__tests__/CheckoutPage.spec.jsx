import React from 'react';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import { CheckoutPage } from '../components/CheckoutPage';
const carrito = [{ id: 1, modelo: 'Khamrah', precio: 10000, cantidad: 1 }];
describe('components/CheckoutPage', () => {
  let fetchOriginal;
  beforeEach(() => {
    fetchOriginal = window.fetch;
    window.fetch = jasmine.createSpy('fetch').and.resolveTo({ json: async () => [{ region: 'Metropolitana', comunas: ['Santiago'] }] });
  });
  afterEach(() => { cleanup(); window.fetch = fetchOriginal; });
  it('precarga el nombre y correo de una cuenta Google sin dirección', async () => {
    render(<CheckoutPage carrito={carrito} usuarioActual={{ nombre: 'Ana', apellido: 'Prueba', correo: 'ana@gmail.com' }} onPagar={() => {}} />);
    await screen.findByRole('option', { name: 'Metropolitana' });
    expect(screen.getByLabelText(/Nombre\*/).value).toBe('Ana');
    expect(screen.getByLabelText(/Correo/).value).toBe('ana@gmail.com');
    expect(screen.getByLabelText(/Calle/).value).toBe('');
  });
  it('no envía una compra sin dirección ni región', async () => {
    const pagar = jasmine.createSpy('pagar');
    render(<CheckoutPage carrito={carrito} usuarioActual={{ nombre: 'Ana', apellido: 'Prueba', correo: 'ana@gmail.com' }} onPagar={pagar} />);
    await screen.findByRole('option', { name: 'Metropolitana' });
    fireEvent.click(screen.getByRole('button', { name: /pagar ahora/i }));
    expect(screen.getByText(/La calle es obligatoria/)).toBeTruthy();
    expect(pagar).not.toHaveBeenCalled();
  });
  it('envía la compra con los datos completos y comuna correspondiente', async () => {
    const pagar = jasmine.createSpy('pagar');
    render(<CheckoutPage carrito={carrito} usuarioActual={{ nombre: 'Ana', apellido: 'Prueba', correo: 'ana@gmail.com' }} onPagar={pagar} />);
    await screen.findByRole('option', { name: 'Metropolitana' });
    fireEvent.change(screen.getByLabelText(/Calle/), { target: { value: 'Calle de prueba 1' } });
    fireEvent.change(screen.getByLabelText(/Región/), { target: { value: 'Metropolitana' } });
    fireEvent.change(screen.getByLabelText(/Comuna/), { target: { value: 'Santiago' } });
    fireEvent.click(screen.getByRole('button', { name: /pagar ahora/i }));
    expect(pagar).toHaveBeenCalledOnceWith(jasmine.objectContaining({ envio: jasmine.objectContaining({ calle: 'Calle de prueba 1', comuna: 'Santiago' }) }));
  });
});
