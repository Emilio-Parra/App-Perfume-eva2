import { carritoReducer, estadoCarritoInicial } from '../utils/carrito';
const perfume = { id: 1, modelo: 'Khamrah', precio: 10000, descuento: 10, stock: 2 };
const agregar = (estado, producto = perfume) => carritoReducer(estado, { tipo: 'agregar', producto });
describe('Carrito: cantidades, stock y avisos', () => {
  it('agrega un producto y calcula el descuento', () => {
    const nuevo = agregar(estadoCarritoInicial());
    expect(nuevo.items[0]).toEqual(jasmine.objectContaining({ cantidad: 1, precio: 9000, precioOriginal: 10000 }));
    expect(nuevo.aviso.tipo).toBe('exito');
  });
  it('incrementa cantidad y genera un aviso distinto para cada clic', () => {
    const primero = agregar(estadoCarritoInicial());
    const segundo = agregar(primero);
    expect(segundo.items[0].cantidad).toBe(2);
    expect(segundo.aviso.id).not.toBe(primero.aviso.id);
    expect(segundo.aviso.cantidad).toBe(2);
  });
  it('no supera el stock y no muestra un éxito falso', () => {
    const lleno = agregar(agregar(estadoCarritoInicial()));
    const nuevo = agregar(lleno);
    expect(nuevo.items).toBe(lleno.items);
    expect(nuevo.aviso.tipo).toBe('stock');
  });
  it('un temporizador antiguo no cierra un aviso más reciente', () => {
    const primero = agregar(estadoCarritoInicial());
    const segundo = agregar(primero);
    expect(carritoReducer(segundo, { tipo: 'cerrar', id: primero.aviso.id })).toBe(segundo);
    expect(carritoReducer(segundo, { tipo: 'cerrar', id: segundo.aviso.id }).aviso).toBeNull();
  });
  it('vacía los productos y el aviso al cerrar sesión o finalizar la compra', () => {
    const nuevo = carritoReducer(agregar(estadoCarritoInicial()), { tipo: 'vaciar' });
    expect(nuevo.items).toEqual([]);
    expect(nuevo.aviso).toBeNull();
  });
});
