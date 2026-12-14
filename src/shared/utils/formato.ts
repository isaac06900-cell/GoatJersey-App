const MESES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];

/** 1500 -> "$1,500"; 1500.5 -> "$1,500.50". */
export function formatoPrecio(monto: number): string {
  const [entero, decimales] = monto.toFixed(2).split('.');
  const conComas = entero.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return decimales === '00' ? `$${conComas}` : `$${conComas}.${decimales}`;
}

/** "2026-12-04T08:41:34" -> "4 dic 2026". */
export function formatoFecha(iso: string): string {
  const fecha = new Date(iso);
  if (Number.isNaN(fecha.getTime())) return iso;
  return `${fecha.getDate()} ${MESES[fecha.getMonth()]} ${fecha.getFullYear()}`;
}

/** Texto del precio para las tarjetas y el detalle. */
export function textoPrecio(tipo: string, precio: number | null): string {
  if (tipo === 'Intercambio') return 'Solo intercambio';
  const monto = precio != null ? formatoPrecio(precio) : 'Precio no indicado';
  return tipo === 'Ambos' ? `${monto} o intercambio` : monto;
}
