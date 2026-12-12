import { precioFinal } from './precios';

export const estadoCarritoInicial = (items = []) => ({ items, aviso: null, secuencia: 0 });

// Una sola actualización de estado mantiene sincronizados el carrito y el aviso.
// Sin efectos secundarios: funciona también con React StrictMode.
export function carritoReducer(estado, accion) {
  const { items, secuencia } = estado;
  if (accion.tipo === 'cerrar') {
    return accion.id === estado.aviso?.id ? { ...estado, aviso: null } : estado;
  }
  if (accion.tipo === 'vaciar') return { ...estado, items: [], aviso: null };
  if (accion.tipo === 'eliminar') return { ...estado, items: items.filter(p => p.id !== accion.id), aviso: null };
  if (accion.tipo === 'disminuir') return {
    ...estado, aviso: null,
    items: items.map(p => p.id === accion.id ? { ...p, cantidad: Math.max(1, p.cantidad - 1) } : p),
  };
  if (accion.tipo !== 'agregar') return estado;
  const producto = accion.producto;
  if (!producto) return estado;
  const existe = items.find(p => p.id === producto.id);
  const cantidad = (existe?.cantidad || 0) + 1;
  const stock = producto.stock == null ? null : Number(producto.stock);
  const sinStock = stock !== null && Number.isFinite(stock) && cantidad > stock;
  const aviso = { id: secuencia + 1, producto, cantidad, tipo: sinStock ? 'stock' : 'exito' };
  if (sinStock) return { ...estado, aviso, secuencia: aviso.id };
  const nuevos = existe
    ? items.map(p => p.id === producto.id ? { ...p, cantidad } : p)
    : [...items, { ...producto, precioOriginal: producto.precio, precio: precioFinal(producto), cantidad: 1 }];
  return { items: nuevos, aviso, secuencia: aviso.id };
}
