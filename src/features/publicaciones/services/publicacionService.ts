import {
  explorarPublicaciones,
  FiltrosPublicaciones,
  obtenerPublicacion,
  publicarJersey,
  retirarPublicacion,
} from '../api/publicacionesApi';
import { PublicarRequest } from '../types';

/** Quita los filtros vacíos para no mandar "?equipo=&talla=" a la API. */
export function limpiarFiltros(filtros: FiltrosPublicaciones): FiltrosPublicaciones {
  const limpio: FiltrosPublicaciones = {};
  (Object.keys(filtros) as (keyof FiltrosPublicaciones)[]).forEach((clave) => {
    const valor = filtros[clave]?.trim();
    if (valor) limpio[clave] = valor;
  });
  return limpio;
}

export const explorar = (filtros: FiltrosPublicaciones = {}) => explorarPublicaciones(limpiarFiltros(filtros));
export const detalle = (id: number) => obtenerPublicacion(id);
export const retirar = (id: number) => retirarPublicacion(id);

/** Publica un jersey. El precio solo aplica si hay venta. */
export function publicar(idJersey: number, tipo: string, precioTexto: string, descripcion: string) {
  const conVenta = tipo === 'Venta' || tipo === 'Ambos';
  const payload: PublicarRequest = {
    idJersey,
    tipo,
    precio: conVenta ? Number(precioTexto) : null,
    descripcion: descripcion.trim() ? descripcion.trim() : null,
  };
  return publicarJersey(payload);
}

export function validarPublicacion(tipo: string, precioTexto: string): string[] {
  const errores: string[] = [];
  if ((tipo === 'Venta' || tipo === 'Ambos') && !(Number(precioTexto) > 0))
    errores.push('El precio es obligatorio y debe ser mayor que 0 cuando hay venta.');
  return errores;
}

/** Texto del precio para las tarjetas y el detalle. */
export function textoPrecio(tipo: string, precio: number | null): string {
  if (tipo === 'Intercambio') return 'Solo intercambio';
  const monto = precio != null ? `$${precio.toFixed(2)}` : 'Precio no indicado';
  return tipo === 'Ambos' ? `${monto} o intercambio` : monto;
}
