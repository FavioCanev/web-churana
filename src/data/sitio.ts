export const SITIO = {
  nombre: 'CHURANA',
  nombreCorto: 'Churana',
  subtitulo: 'Showroom de materiales · 1903 Arquitectos',
  razonSocial: '1903 ARQUITECTOS S.A.C.',
  ruc: '20613550225',
  descripcionSeo:
    'Churana, el showroom de materiales, acabados y soluciones arquitectónicas de 1903 Arquitectos en Cajamarca. Conoce nuestros espacios, marcas aliadas y visítanos en Jr. Amancaes 262.',
  direccion: 'Jr. Amancaes 262, Cajamarca, Perú',
  notaDireccion: 'Mismo espacio del estudio 1903 Arquitectos',
  whatsappNumero: '924 285 500',
  whatsappE164: '51924285500',
  correo: '1903arq@gmail.com',
  horario: 'Lunes a viernes de 8:30 a 13:00 y de 15:00 a 19:00 · Sábados de 8:30 a 13:00',
  notaSinCita: 'También te recibimos sin cita.',
  aperturaPrevista: 'Inicios de enero',
  notaApertura: 'fecha exacta por confirmar',
  instagramHandle: '@1903_arq',
  instagramUrl: 'https://www.instagram.com/1903_arq/',
  facebookUrl: 'https://www.facebook.com/share/17bS2y1k4o/',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Jr.+Amancaes+262+Cajamarca+Peru',
  estudioWebLabel: '1903 Arquitectos',
  estudioWebUrl: 'https://faviocanev.github.io/web-1903-arquitectos/',
} as const;

export function enlaceWhatsapp(
  mensaje: string,
  telefonoE164: string = SITIO.whatsappE164
): string {
  const limpio = telefonoE164.replace(/[^\d]/g, '');
  const conCodigo = limpio.length === 9 ? `51${limpio}` : limpio;
  return `https://wa.me/${conCodigo}?text=${encodeURIComponent(mensaje)}`;
}
