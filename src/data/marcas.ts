import type { ImageMetadata } from 'astro';

import dcorLogoBlanco from '../assets/marcas/dcormural/logo-blanco.png';
import dcorLogoColor from '../assets/marcas/dcormural/logo.png';
import dcorZocalo1 from '../assets/marcas/dcormural/zocalo-1.webp';
import dcorZocalo2 from '../assets/marcas/dcormural/zocalo-2.webp';
import dcorCornisa1 from '../assets/marcas/dcormural/cornisa-1.webp';
import dcorCornisa2 from '../assets/marcas/dcormural/cornisa-2.webp';
import dcorMoldura1 from '../assets/marcas/dcormural/moldura-1.webp';
import dcorMoldura2 from '../assets/marcas/dcormural/moldura-2.webp';
import dcorWall1 from '../assets/marcas/dcormural/wallpanel-1.webp';
import dcorWall2 from '../assets/marcas/dcormural/wallpanel-2.webp';
import dcorProyIngrid from '../assets/marcas/dcormural/proy-ingrid.webp';
import dcorProyAndrea from '../assets/marcas/dcormural/proy-andrea.webp';
import dcorProyIvanna from '../assets/marcas/dcormural/proy-ivanna.webp';

import spautomLogoBlanco from '../assets/marcas/spautom/logo-blanco.png';
import spautomLogoVino from '../assets/marcas/spautom/logo.png';
import spautomSource10 from '../assets/marcas/spautom/source10.webp';
import spautomSource7 from '../assets/marcas/spautom/source7.webp';
import spautomSourceMini from '../assets/marcas/spautom/source-mini.webp';
import spautomSm08 from '../assets/marcas/spautom/cerradura-sm08.webp';
import spautomSk08 from '../assets/marcas/spautom/cerradura-sk08.webp';
import spautomSt7 from '../assets/marcas/spautom/cerradura-st7.webp';
import spautomS7fa from '../assets/marcas/spautom/cerradura-s7fa.webp';
import spautomSam2 from '../assets/marcas/spautom/cerradura-sam2.webp';

import admosferaDifusores from '../assets/marcas/admosfera/difusores.webp';
import admosferaBotella from '../assets/marcas/admosfera/botella.webp';
import admosferaTrio from '../assets/marcas/admosfera/trio.webp';
import admosferaRefill from '../assets/marcas/admosfera/refill.webp';

import jvLogoBlanco from '../assets/marcas/jardines-verticales/logo-blanco.png';
import jvLogoVino from '../assets/marcas/jardines-verticales/logo-vino.png';
import jvAlmendra from '../assets/marcas/jardines-verticales/almendra.webp';
import jvMacetas from '../assets/marcas/jardines-verticales/macetas.webp';
import jvDsc from '../assets/marcas/jardines-verticales/dsc.webp';
import jvAbril from '../assets/marcas/jardines-verticales/abril.webp';

export interface Producto {
  id: string;
  nombre: string;
  linea: string;
  descripcion: string;
  medidas?: string;
  materiales?: string;
  acabados?: string;
  precio?: number;
  unidadPrecio?: string;
  consultaDirecta?: boolean;
  garantia?: string;
  imagen?: ImageMetadata;
  notaImagen?: string;
}

export interface ProyectoMarca {
  id: string;
  nombre: string;
  ciudad?: string;
  anio?: number;
  tipo?: string;
  productosUsados?: string;
  arquitecto?: string;
  descripcion?: string;
  imagen?: ImageMetadata;
  soloVideo?: boolean;
  enlaceVideo?: string;
  notaMedia?: string;
}

export interface CatalogoPdf {
  nombre: string;
  archivo: string;
}

export interface Marca {
  slug: string;
  nombre: string;
  rubro: string;
  categoriaDecorlux: string;
  eslogan?: string;
  pais?: string;
  anioFundacion?: number;
  estadoLegal: 'autorizada' | 'pendiente-legal' | 'proximamente';
  proximamente?: boolean;
  logoBlanco?: ImageMetadata;
  logoClaro?: ImageMetadata;
  imagenDestacada?: ImageMetadata;
  descripcionCorta: string;
  descripcionLarga: string[];
  diferenciales: string[];
  certificaciones?: string;
  lineasDeclaradas?: string;
  productos: Producto[];
  notaProductos?: string;
  catalogosPdf: CatalogoPdf[];
  proyectos: ProyectoMarca[];
  comercial: {
    atencionWeb: string;
    modalidadPrecios: string;
    entrega: string;
    cobertura: string;
    pagos: string;
    garantia: string;
    instalacion?: string;
    cambios?: string;
    beneficio1903?: string;
    stockShowroom: string;
  };
  contactoPublico: {
    correo?: string;
    whatsapp?: string;
    web?: string;
    instagram?: string;
    facebook?: string;
    linkedin?: string;
    tiktok?: string;
    direcciones?: string[];
    horario?: string;
  };
}

export const MARCAS: Marca[] = [
  {
    slug: 'dcormural',
    nombre: 'Dcormural',
    rubro: 'Acabados y revestimientos',
    categoriaDecorlux: 'Molduras, zócalos y wallpanel',
    eslogan: 'Vida a tus muros',
    pais: 'Perú',
    anioFundacion: 2018,
    estadoLegal: 'autorizada',
    logoBlanco: dcorLogoBlanco,
    logoClaro: dcorLogoColor,
    imagenDestacada: dcorWall1,
    descripcionCorta:
      'Soluciones decorativas en poliestireno de alta densidad y papel tapiz que combinan diseño, acabado limpio e instalación especializada.',
    descripcionLarga: [
      'DcorMural nació para acompañar la decoración del hogar y de espacios interiores a través de papel tapiz, molduras, cornisas, zócalos y wallpanel.',
      'Con más de cinco años de experiencia en el rubro, lleva diseños a distintos ambientes buscando un acabado preciso junto con personal especializado y atención cercana durante todo el proceso.',
    ],
    diferenciales: [
      'Instalación profesional especializada',
      'Asesoría personalizada en obra y decoración',
      'Acabados en poliestireno de alta densidad enchapado en PVC',
    ],
    lineasDeclaradas: 'Molduras, cornisas, zócalos, wallpanel, flatpanel y papel tapiz',
    notaProductos:
      'Precios referenciales por varilla según ficha oficial de la marca. Las líneas de papel tapiz y flatpanel están declaradas por la marca y próximas a cargarse.',
    productos: [
      // Zócalos (10)
      {
        id: 'fl1',
        nombre: 'Zócalo FL1',
        linea: 'Zócalos',
        descripcion: 'Zócalo en poliestireno de alta densidad enchapado en PVC.',
        medidas: '2.40 m × 0.08 m',
        materiales: 'Poliestireno de alta densidad, enchapado en PVC',
        acabados: 'Blanco',
        precio: 13,
        unidadPrecio: 'por varilla',
        garantia: '1 año',
        imagen: dcorZocalo1,
      },
      {
        id: 'fb2',
        nombre: 'Zócalo FB2',
        linea: 'Zócalos',
        descripcion: 'Zócalo en poliestireno de alta densidad enchapado en PVC.',
        medidas: '2.40 m × 0.10 m',
        materiales: 'Poliestireno de alta densidad, enchapado en PVC',
        acabados: 'Blanco',
        precio: 15,
        unidadPrecio: 'por varilla',
        garantia: '1 año',
        imagen: dcorZocalo2,
      },
      {
        id: 'fl2',
        nombre: 'Zócalo FL2',
        linea: 'Zócalos',
        descripcion: 'Zócalo de perfil alto en poliestireno de alta densidad.',
        medidas: '2.40 m × 0.12 m',
        materiales: 'Poliestireno de alta densidad, enchapado en PVC',
        acabados: 'Blanco',
        precio: 17,
        unidadPrecio: 'por varilla',
        garantia: '1 año',
        imagen: dcorZocalo1,
        notaImagen: 'Vista de referencia de la línea Zócalos',
      },
      {
        id: 'fl5',
        nombre: 'Zócalo FL5',
        linea: 'Zócalos',
        descripcion: 'Zócalo en poliestireno de alta densidad enchapado en PVC.',
        medidas: '2.40 m × 0.10 m',
        materiales: 'Poliestireno de alta densidad, enchapado en PVC',
        acabados: 'Blanco',
        precio: 15,
        unidadPrecio: 'por varilla',
        garantia: '1 año',
        imagen: dcorZocalo2,
        notaImagen: 'Vista de referencia de la línea Zócalos',
      },
      {
        id: 'fd1',
        nombre: 'Zócalo FD1',
        linea: 'Zócalos',
        descripcion: 'Zócalo en poliestireno de alta densidad enchapado en PVC.',
        medidas: '2.40 m × 0.10 m',
        materiales: 'Poliestireno de alta densidad, enchapado en PVC',
        acabados: 'Blanco',
        precio: 15,
        unidadPrecio: 'por varilla',
        garantia: '1 año',
        imagen: dcorZocalo1,
        notaImagen: 'Vista de referencia de la línea Zócalos',
      },
      {
        id: 'fd2',
        nombre: 'Zócalo FD2',
        linea: 'Zócalos',
        descripcion: 'Zócalo en poliestireno de alta densidad enchapado en PVC.',
        medidas: '2.40 m × 0.10 m',
        materiales: 'Poliestireno de alta densidad, enchapado en PVC',
        acabados: 'Blanco',
        precio: 15,
        unidadPrecio: 'por varilla',
        garantia: '1 año',
        imagen: dcorZocalo2,
        notaImagen: 'Vista de referencia de la línea Zócalos',
      },
      {
        id: 'fd21',
        nombre: 'Zócalo FD21',
        linea: 'Zócalos',
        descripcion: 'Zócalo en poliestireno de alta densidad enchapado en PVC.',
        medidas: '2.40 m × 0.10 m',
        materiales: 'Poliestireno de alta densidad, enchapado en PVC',
        acabados: 'Blanco',
        precio: 15,
        unidadPrecio: 'por varilla',
        garantia: '1 año',
        imagen: dcorZocalo1,
        notaImagen: 'Vista de referencia de la línea Zócalos',
      },
      {
        id: 'il11',
        nombre: 'Zócalo IL11',
        linea: 'Zócalos',
        descripcion: 'Zócalo en poliestireno de alta densidad enchapado en PVC.',
        medidas: '2.40 m × 0.10 m',
        materiales: 'Poliestireno de alta densidad, enchapado en PVC',
        acabados: 'Blanco',
        precio: 17,
        unidadPrecio: 'por varilla',
        garantia: '1 año',
        imagen: dcorZocalo2,
        notaImagen: 'Vista de referencia de la línea Zócalos',
      },
      {
        id: 'cf1',
        nombre: 'Zócalo CF1',
        linea: 'Zócalos',
        descripcion: 'Zócalo con detalle curvo en poliestireno de alta densidad.',
        medidas: '2.40 m × 8.8 cm / 11 cm',
        materiales: 'Poliestireno de alta densidad, enchapado en PVC',
        acabados: 'Blanco',
        precio: 17,
        unidadPrecio: 'por varilla',
        garantia: '1 año',
        imagen: dcorZocalo1,
        notaImagen: 'Vista de referencia de la línea Zócalos',
      },
      {
        id: 'cf3',
        nombre: 'Zócalo CF3',
        linea: 'Zócalos',
        descripcion: 'Zócalo de perfil arquitectónico en poliestireno de alta densidad.',
        medidas: '2.40 m × 8.3 cm / 12 cm',
        materiales: 'Poliestireno de alta densidad, enchapado en PVC',
        acabados: 'Blanco',
        precio: 17,
        unidadPrecio: 'por varilla',
        garantia: '1 año',
        imagen: dcorZocalo2,
        notaImagen: 'Vista de referencia de la línea Zócalos',
      },
      // Cornisas (7)
      {
        id: 'cornisa-a1',
        nombre: 'Cornisa A1',
        linea: 'Cornisas',
        descripcion: 'Cornisa decorativa en poliestireno de alta densidad.',
        medidas: '2.40 m × 5 cm',
        materiales: 'Poliestireno de alta densidad, enchapado en PVC',
        acabados: 'Blanco',
        precio: 15,
        unidadPrecio: 'por varilla',
        garantia: '1 año',
        imagen: dcorCornisa1,
      },
      {
        id: 'cornisa-a2',
        nombre: 'Cornisa A2',
        linea: 'Cornisas',
        descripcion: 'Cornisa decorativa en poliestireno de alta densidad.',
        medidas: '2.40 m × 8 cm',
        materiales: 'Poliestireno de alta densidad, enchapado en PVC',
        acabados: 'Blanco',
        precio: 11,
        unidadPrecio: 'por varilla',
        garantia: '1 año',
        imagen: dcorCornisa2,
        notaImagen: 'Vista de referencia de la línea Cornisas',
      },
      {
        id: 'cornisa-d',
        nombre: 'Cornisa D',
        linea: 'Cornisas',
        descripcion: 'Cornisa liviana para encuentro de muro y cielo raso.',
        medidas: '2.40 m × 4.2 cm × 4.9 cm',
        materiales: 'Poliestireno de alta densidad, enchapado en PVC',
        acabados: 'Blanco',
        precio: 11,
        unidadPrecio: 'por varilla',
        garantia: '1 año',
        imagen: dcorCornisa1,
        notaImagen: 'Vista de referencia de la línea Cornisas',
      },
      {
        id: 'cornisa-f',
        nombre: 'Cornisa F',
        linea: 'Cornisas',
        descripcion: 'Cornisa compacta en poliestireno de alta densidad.',
        medidas: '2.40 m × 3.3 cm',
        materiales: 'Poliestireno de alta densidad, enchapado en PVC',
        acabados: 'Blanco',
        precio: 9,
        unidadPrecio: 'por varilla',
        garantia: '1 año',
        imagen: dcorCornisa2,
        notaImagen: 'Vista de referencia de la línea Cornisas',
      },
      {
        id: 'cornisa-il3',
        nombre: 'Cornisa IL3',
        linea: 'Cornisas',
        descripcion: 'Cornisa preparada para iluminación indirecta.',
        medidas: '2.40 m × 3.3 cm × 5 cm',
        materiales: 'Poliestireno de alta densidad, enchapado en PVC',
        acabados: 'Blanco',
        precio: 15,
        unidadPrecio: 'por varilla',
        garantia: '1 año',
        imagen: dcorCornisa2,
      },
      {
        id: 'cornisa-il1',
        nombre: 'Cornisa IL1',
        linea: 'Cornisas',
        descripcion: 'Cornisa de perfil limpio para luz indirecta.',
        medidas: '2.40 m × 4 cm × 7 cm',
        materiales: 'Poliestireno de alta densidad, enchapado en PVC',
        acabados: 'Blanco',
        precio: 15,
        unidadPrecio: 'por varilla',
        garantia: '1 año',
        imagen: dcorCornisa1,
        notaImagen: 'Vista de referencia de la línea Cornisas',
      },
      {
        id: 'cornisa-sl',
        nombre: 'Cornisa SL',
        linea: 'Cornisas',
        descripcion: 'Cornisa de sección amplia en poliestireno de alta densidad.',
        medidas: '2.40 m × 8 cm × 8 cm',
        materiales: 'Poliestireno de alta densidad, enchapado en PVC',
        acabados: 'Blanco',
        precio: 15,
        unidadPrecio: 'por varilla',
        garantia: '1 año',
        imagen: dcorCornisa2,
        notaImagen: 'Vista de referencia de la línea Cornisas',
      },
      // Molduras (10)
      {
        id: 'moldura-wl7',
        nombre: 'Moldura WL7',
        linea: 'Molduras',
        descripcion: 'Moldura decorativa para marcos y paños de muro.',
        medidas: '2.40 m × 1.3 cm × 2.5 cm',
        materiales: 'Poliestireno de alta densidad, enchapado en PVC',
        acabados: 'Blanco',
        precio: 9,
        unidadPrecio: 'por varilla',
        garantia: '1 año',
        imagen: dcorMoldura1,
        notaImagen: 'Vista de referencia de la línea Molduras',
      },
      {
        id: 'moldura-wl2-1',
        nombre: 'Moldura WL2-1',
        linea: 'Molduras',
        descripcion: 'Moldura fina para composiciones interiores.',
        medidas: '2.40 m × 1.5 cm × 2.5 cm',
        materiales: 'Poliestireno de alta densidad, enchapado en PVC',
        acabados: 'Blanco',
        precio: 9,
        unidadPrecio: 'por varilla',
        garantia: '1 año',
        imagen: dcorMoldura1,
        notaImagen: 'Vista de referencia de la línea Molduras',
      },
      {
        id: 'moldura-sp2',
        nombre: 'Moldura SP2',
        linea: 'Molduras',
        descripcion: 'Moldura esbelta en poliestireno de alta densidad.',
        medidas: '2.40 m × 0.9 cm × 2.2 cm',
        materiales: 'Poliestireno de alta densidad, enchapado en PVC',
        acabados: 'Blanco',
        precio: 9,
        unidadPrecio: 'por varilla',
        garantia: '1 año',
        imagen: dcorMoldura2,
        notaImagen: 'Vista de referencia de la línea Molduras',
      },
      {
        id: 'moldura-wl1',
        nombre: 'Moldura WL1',
        linea: 'Molduras',
        descripcion: 'Moldura clásica de 4 cm para muros.',
        medidas: '2.40 m × 1.8 cm × 4 cm',
        materiales: 'Poliestireno de alta densidad, enchapado en PVC',
        acabados: 'Blanco',
        precio: 12,
        unidadPrecio: 'por varilla',
        garantia: '1 año',
        imagen: dcorMoldura1,
      },
      {
        id: 'moldura-wl2',
        nombre: 'Moldura WL2',
        linea: 'Molduras',
        descripcion: 'Moldura decorativa de 4 cm en poliestireno.',
        medidas: '2.40 m × 1.8 cm × 4 cm',
        materiales: 'Poliestireno de alta densidad, enchapado en PVC',
        acabados: 'Blanco',
        precio: 12,
        unidadPrecio: 'por varilla',
        garantia: '1 año',
        imagen: dcorMoldura1,
        notaImagen: 'Vista de referencia de la línea Molduras',
      },
      {
        id: 'moldura-wl6',
        nombre: 'Moldura WL6',
        linea: 'Molduras',
        descripcion: 'Moldura con mayor relieve para salas y comedores.',
        medidas: '2.40 m × 2.3 cm × 4 cm',
        materiales: 'Poliestireno de alta densidad, enchapado en PVC',
        acabados: 'Blanco',
        precio: 14,
        unidadPrecio: 'por varilla',
        garantia: '1 año',
        imagen: dcorMoldura2,
        notaImagen: 'Vista de referencia de la línea Molduras',
      },
      {
        id: 'moldura-wd1',
        nombre: 'Moldura WD1',
        linea: 'Molduras',
        descripcion: 'Moldura ancha de alto protagonismo en muro.',
        medidas: '2.40 m × 1.5 cm × 6.5 cm',
        materiales: 'Poliestireno de alta densidad, enchapado en PVC',
        acabados: 'Blanco',
        precio: 22,
        unidadPrecio: 'por varilla',
        garantia: '1 año',
        imagen: dcorMoldura2,
        notaImagen: 'Vista de referencia de la línea Molduras',
      },
      {
        id: 'moldura-wd2',
        nombre: 'Moldura WD2',
        linea: 'Molduras',
        descripcion: 'Moldura de gran formato de 8 cm en poliestireno.',
        medidas: '2.40 m × 1.5 cm × 8 cm',
        materiales: 'Poliestireno de alta densidad, enchapado en PVC',
        acabados: 'Blanco',
        precio: 23,
        unidadPrecio: 'por varilla',
        garantia: '1 año',
        imagen: dcorMoldura2,
      },
      {
        id: 'moldura-wd4',
        nombre: 'Moldura WD4',
        linea: 'Molduras',
        descripcion: 'Moldura arquitectónica de 6 cm para paños amplios.',
        medidas: '2.40 m × 1.5 cm × 6 cm',
        materiales: 'Poliestireno de alta densidad, enchapado en PVC',
        acabados: 'Blanco',
        precio: 18,
        unidadPrecio: 'por varilla',
        garantia: '1 año',
        imagen: dcorMoldura1,
        notaImagen: 'Vista de referencia de la línea Molduras',
      },
      {
        id: 'moldura-wd5',
        nombre: 'Moldura WD5',
        linea: 'Molduras',
        descripcion: 'Moldura de 4 cm para doble marco y boiserie.',
        medidas: '2.40 m × 1.5 cm × 4 cm',
        materiales: 'Poliestireno de alta densidad, enchapado en PVC',
        acabados: 'Blanco',
        precio: 12,
        unidadPrecio: 'por varilla',
        garantia: '1 año',
        imagen: dcorMoldura2,
        notaImagen: 'Vista de referencia de la línea Molduras',
      },
      // Wallpanel (14)
      {
        id: 'wp-amber-grey',
        nombre: 'Wallpanel Amber grey',
        linea: 'Wallpanel',
        descripcion: 'Revestimiento acanalado en poliestireno de alta densidad.',
        medidas: '2.80 m × 13 cm',
        materiales: 'Poliestireno de alta densidad, enchapado en PVC',
        precio: 16.9,
        unidadPrecio: 'por varilla',
        garantia: '1 año',
        imagen: dcorWall1,
      },
      {
        id: 'wp-amber-black',
        nombre: 'Wallpanel Amber black',
        linea: 'Wallpanel',
        descripcion: 'Wallpanel decorativo de tono oscuro en poliestireno.',
        medidas: '2.80 m × 13 cm',
        materiales: 'Poliestireno de alta densidad, enchapado en PVC',
        precio: 16.9,
        unidadPrecio: 'por varilla',
        garantia: '1 año',
        imagen: dcorWall1,
        notaImagen: 'Vista de referencia de la línea Wallpanel',
      },
      {
        id: 'wp-amber-beige',
        nombre: 'Wallpanel Amber beige',
        linea: 'Wallpanel',
        descripcion: 'Wallpanel decorativo de tono cálido para muros y muebles.',
        medidas: '2.80 m × 13 cm',
        materiales: 'Poliestireno de alta densidad, enchapado en PVC',
        precio: 16.9,
        unidadPrecio: 'por varilla',
        garantia: '1 año',
        imagen: dcorWall2,
        notaImagen: 'Vista de referencia de la línea Wallpanel',
      },
      {
        id: 'wp-cerezo',
        nombre: 'Wallpanel Cerezo',
        linea: 'Wallpanel',
        descripcion: 'Revestimiento acabado madera cerezo en poliestireno.',
        medidas: '2.80 m × 12 cm',
        materiales: 'Poliestireno de alta densidad, enchapado en PVC',
        precio: 16.9,
        unidadPrecio: 'por varilla',
        garantia: '1 año',
        imagen: dcorWall2,
        notaImagen: 'Vista de referencia de la línea Wallpanel',
      },
      {
        id: 'wp-roble-miel',
        nombre: 'Wallpanel Roble miel',
        linea: 'Wallpanel',
        descripcion: 'Wallpanel acabado roble miel de 2.80 m de altura.',
        medidas: '2.80 m × 12 cm',
        materiales: 'Poliestireno de alta densidad, enchapado en PVC',
        precio: 15.9,
        unidadPrecio: 'por varilla',
        garantia: '1 año',
        imagen: dcorWall2,
        notaImagen: 'Vista de referencia de la línea Wallpanel',
      },
      {
        id: 'wp-blanco-pino',
        nombre: 'Wallpanel Blanco pino',
        linea: 'Wallpanel',
        descripcion: 'Wallpanel claro para ampliar luminosidad interior.',
        medidas: '2.80 m × 12 cm',
        materiales: 'Poliestireno de alta densidad, enchapado en PVC',
        precio: 16.9,
        unidadPrecio: 'por varilla',
        garantia: '1 año',
        imagen: dcorWall1,
        notaImagen: 'Vista de referencia de la línea Wallpanel',
      },
      {
        id: 'wp-maple',
        nombre: 'Wallpanel Maple',
        linea: 'Wallpanel',
        descripcion: 'Wallpanel tono maple de 15 cm de ancho útil.',
        medidas: '2.80 m × 15 cm',
        materiales: 'Poliestireno de alta densidad, enchapado en PVC',
        precio: 15.9,
        unidadPrecio: 'por varilla',
        garantia: '1 año',
        imagen: dcorWall2,
        notaImagen: 'Vista de referencia de la línea Wallpanel',
      },
      {
        id: 'wp-natural-oak',
        nombre: 'Wallpanel Natural Oak',
        linea: 'Wallpanel',
        descripcion: 'Wallpanel textura roble natural para salas y dormitorios.',
        medidas: '2.80 m × 13 cm',
        materiales: 'Poliestireno de alta densidad, enchapado en PVC',
        precio: 15.9,
        unidadPrecio: 'por varilla',
        garantia: '1 año',
        imagen: dcorWall2,
        notaImagen: 'Vista de referencia de la línea Wallpanel',
      },
      {
        id: 'wp-ostra',
        nombre: 'Wallpanel Ostra',
        linea: 'Wallpanel',
        descripcion: 'Wallpanel de perfil ancho en tono ostra neutro.',
        medidas: '2.80 m × 16 cm',
        materiales: 'Poliestireno de alta densidad, enchapado en PVC',
        precio: 15.9,
        unidadPrecio: 'por varilla',
        garantia: '1 año',
        imagen: dcorWall1,
        notaImagen: 'Vista de referencia de la línea Wallpanel',
      },
      {
        id: 'wp-canele',
        nombre: 'Wallpanel Canelé',
        linea: 'Wallpanel',
        descripcion: 'Wallpanel de 18 cm con textura acanalada marcada.',
        medidas: '2.80 m × 18 cm',
        materiales: 'Poliestireno de alta densidad, enchapado en PVC',
        precio: 15.9,
        unidadPrecio: 'por varilla',
        garantia: '1 año',
        imagen: dcorWall2,
      },
      {
        id: 'wp-bambu',
        nombre: 'Wallpanel Bambú',
        linea: 'Wallpanel',
        descripcion: 'Wallpanel de fibra lineal inspirada en bambú.',
        medidas: '2.80 m × 12 cm',
        materiales: 'Poliestireno de alta densidad, enchapado en PVC',
        precio: 16.9,
        unidadPrecio: 'por varilla',
        garantia: '1 año',
        imagen: dcorWall2,
        notaImagen: 'Vista de referencia de la línea Wallpanel',
      },
      {
        id: 'wp-dorique',
        nombre: 'Wallpanel Dorique',
        linea: 'Wallpanel',
        descripcion: 'Wallpanel de formato ancho de 25 cm para paños continuos.',
        medidas: '2.80 m × 25 cm',
        materiales: 'Poliestireno de alta densidad, enchapado en PVC',
        precio: 15.9,
        unidadPrecio: 'por varilla',
        garantia: '1 año',
        imagen: dcorWall1,
        notaImagen: 'Vista de referencia de la línea Wallpanel',
      },
      {
        id: 'wp-ocre',
        nombre: 'Wallpanel Ocre',
        linea: 'Wallpanel',
        descripcion: 'Wallpanel cálido en poliestireno de alta densidad.',
        medidas: '2.80 m × 13 cm',
        materiales: 'Poliestireno de alta densidad, enchapado en PVC',
        precio: 15.9,
        unidadPrecio: 'por varilla',
        garantia: '1 año',
        imagen: dcorWall2,
        notaImagen: 'Vista de referencia de la línea Wallpanel',
      },
      {
        id: 'wp-teka',
        nombre: 'Wallpanel Teka',
        linea: 'Wallpanel',
        descripcion: 'Wallpanel acabado teka de 2.80 m.',
        medidas: '2.80 m × 12 cm',
        materiales: 'Poliestireno de alta densidad, enchapado en PVC',
        precio: 16.9,
        unidadPrecio: 'por varilla',
        garantia: '1 año',
        imagen: dcorWall2,
        notaImagen: 'Vista de referencia de la línea Wallpanel',
      },
    ],
    catalogosPdf: [
      { nombre: 'Catálogo de Zócalos', archivo: '_C.ZOCALOS.pdf' },
      { nombre: 'Catálogo de Cornisas', archivo: 'C. CORNISAS.pdf' },
      { nombre: 'Catálogo de Molduras', archivo: 'C.MOLDURAS .pdf' },
      { nombre: 'Catálogo de Wallpanel Poliestireno', archivo: 'C. WALL PANEL POLIESTRENO..pdf' },
    ],
    proyectos: [
      {
        id: 'ingrid-sala',
        nombre: 'Molduras en sala',
        ciudad: 'Lima',
        anio: 2026,
        tipo: 'Vivienda',
        productosUsados: 'Moldura de 4 cm y 2.5 cm',
        arquitecto: 'Arquitecta Ingrid Mamani',
        descripcion: 'Instalación de molduras en doble marco en sala residencial.',
        imagen: dcorProyIngrid,
      },
      {
        id: 'ingrid-comedor',
        nombre: 'Molduras en comedor',
        ciudad: 'Lima',
        anio: 2026,
        tipo: 'Vivienda',
        productosUsados: 'Moldura de 4 cm y 2.5 cm',
        arquitecto: 'Arquitecta Ingrid Mamani',
        descripcion: 'Instalación de molduras en doble marco en área de comedor.',
        notaMedia: 'Fotografía pendiente de sincronizar desde Drive',
      },
      {
        id: 'ingrid-bano',
        nombre: 'Papel tapiz en baño',
        ciudad: 'Lima',
        anio: 2026,
        tipo: 'Vivienda',
        productosUsados: 'Papel tapiz Gardens',
        arquitecto: 'Arquitecta Ingrid Mamani',
        descripcion: 'Instalación de papel tapiz decorativo en baño.',
        notaMedia: 'Fotografía pendiente de sincronizar desde Drive',
      },
      {
        id: 'andrea-expodeco',
        nombre: 'Papel tapiz en Stand de Expodeco',
        ciudad: 'Lima',
        anio: 2026,
        tipo: 'Feria / Stand',
        productosUsados: 'Papel tapiz Beta y Roka',
        arquitecto: 'Arquitecta Andrea Benavides',
        descripcion: 'Papel tapiz instalado integralmente en el stand de feria.',
        imagen: dcorProyAndrea,
      },
      {
        id: 'ivanna-ingreso',
        nombre: 'Wallpanel Arena en ingreso',
        ciudad: 'Lima',
        anio: 2026,
        tipo: 'Vivienda',
        productosUsados: 'Wallpanel Arena',
        arquitecto: 'Arquitecta Ivanna Mauricci',
        descripcion: 'Instalación de wallpanel decorativo en hall de ingreso.',
        imagen: dcorProyIvanna,
      },
      {
        id: 'renata-mueble',
        nombre: 'Wallpanel Canelé en mueble',
        ciudad: 'Lima',
        anio: 2026,
        tipo: 'Vivienda',
        productosUsados: 'Wallpanel Canelé',
        arquitecto: 'Arquitecta Renata Burneo',
        descripcion: 'Aplicación de wallpanel Canelé sobre mobiliario a medida.',
        notaMedia: 'Fotografía pendiente de subir por la marca',
      },
    ],
    comercial: {
      atencionWeb: 'Cotización a través de Churana / 1903',
      modalidadPrecios: 'Precios fijos referenciales por varilla',
      entrega: '3 a 15 días hábiles',
      cobertura: 'Lima y Trujillo (consultar envíos a Cajamarca vía Churana)',
      pagos: 'Transferencia, POS, efectivo y pago link',
      garantia: '1 año',
      instalacion: 'Instalación con técnico propio en Lima',
      cambios: 'No se aceptan cambios ni devoluciones',
      beneficio1903: '10 % de descuento para proyectos 1903',
      stockShowroom: 'No (bajo pedido)',
    },
    contactoPublico: {
      correo: 'comercial@dcormural.com',
      whatsapp: '947 478 292',
      direcciones: ['Aurora Boreal 263, Chacarilla (Lima)'],
      horario: 'Lunes a sábados de 9:00 a 18:00',
    },
  },
  {
    slug: 'spautom',
    nombre: 'SPAUTOM',
    rubro: 'Domótica y automatización',
    categoriaDecorlux: 'Domótica, seguridad y audio',
    eslogan: 'Espacios Inteligentes y Elegantes',
    pais: 'China',
    anioFundacion: 2021,
    estadoLegal: 'autorizada',
    logoBlanco: spautomLogoBlanco,
    logoClaro: spautomLogoVino,
    imagenDestacada: spautomSource10,
    descripcionCorta:
      'Soluciones integrales de domótica, automatización, seguridad electrónica, audio, conectividad y eficiencia energética para proyectos residenciales, comerciales y corporativos.',
    descripcionLarga: [
      'SPAUTOM es una empresa especializada en el diseño, desarrollo e implementación de soluciones tecnológicas integrales orientadas a transformar espacios residenciales, comerciales, corporativos e industriales en entornos inteligentes, seguros y conectados.',
      'Su enfoque abarca desde la consultoría, ingeniería y diseño tecnológico hasta el suministro de equipamiento, instalación, programación, puesta en marcha y soporte posventa con estándares internacionales.',
    ],
    diferenciales: [
      'Garantía en productos de hasta 4 años',
      'Paneles táctiles con iconos personalizados',
      'Solución escalable que se adapta al avance de tu proyecto',
      'Integración de domótica, inmótica, audio, conectividad y energía solar',
    ],
    certificaciones: 'CE, RoHS y KNX',
    lineasDeclaradas: 'Paneles domóticos, parlantes, cerraduras inteligentes, actuadores y sensores',
    notaProductos: 'Todos los productos de SPAUTOM se cotizan previa evaluación técnica del proyecto.',
    productos: [
      {
        id: 'source-10',
        nombre: 'Source 10',
        linea: 'Paneles domóticos',
        descripcion: 'Panel domótico con pantalla táctil de 10 pulgadas.',
        acabados: 'Negro',
        consultaDirecta: true,
        garantia: '3 a 4 años',
        imagen: spautomSource10,
      },
      {
        id: 'source-7',
        nombre: 'Source 7',
        linea: 'Paneles domóticos',
        descripcion: 'Panel domótico con pantalla de 7 pulgadas.',
        acabados: 'Negro, verde, azul',
        consultaDirecta: true,
        garantia: '3 a 4 años',
        imagen: spautomSource7,
      },
      {
        id: 'source-mini',
        nombre: 'Source mini',
        linea: 'Paneles domóticos',
        descripcion: 'Panel domótico compacto de la familia Source [especificación exacta por confirmar].',
        acabados: 'Negro',
        consultaDirecta: true,
        garantia: '3 a 4 años',
        imagen: spautomSourceMini,
      },
      {
        id: 'parlante-roca',
        nombre: 'Parlante tipo roca',
        linea: 'Parlantes',
        descripcion: 'Parlante ambiental tipo roca, resistente a humedad, lluvia y polvo.',
        acabados: 'Gris y beige',
        consultaDirecta: true,
        garantia: '3 a 4 años',
      },
      {
        id: 'shw-sm08',
        nombre: 'Cerradura SHW-SM08',
        linea: 'Smart door lock',
        descripcion: 'Acceso biométrico rápido con protección inteligente de clave virtual.',
        acabados: 'Negro',
        consultaDirecta: true,
        garantia: '3 a 4 años',
        imagen: spautomSm08,
      },
      {
        id: 'shw-sk08',
        nombre: 'Cerradura SHW-SK08',
        linea: 'Smart door lock',
        descripcion: 'Asistente de gestión de accesos para hoteles y alquileres vacacionales.',
        acabados: 'Negro',
        consultaDirecta: true,
        garantia: '3 a 4 años',
        imagen: spautomSk08,
      },
      {
        id: 'shw-st7',
        nombre: 'Cerradura SHW-ST7',
        linea: 'Smart door lock',
        descripcion: 'Cerradura inteligente con control visual de día y de noche.',
        acabados: 'Negro',
        consultaDirecta: true,
        garantia: '3 a 4 años',
        imagen: spautomSt7,
      },
      {
        id: 'shw-s7fa',
        nombre: 'Cerradura SHW-S7FA',
        linea: 'Smart door lock',
        descripcion: 'Ojo de gato digital, visión nocturna infrarroja e intercomunicador integrado.',
        acabados: 'Negro',
        consultaDirecta: true,
        garantia: '3 a 4 años',
        imagen: spautomS7fa,
      },
      {
        id: 'shw-sam2',
        nombre: 'Cerradura SHW-SAM2',
        linea: 'Smart door lock',
        descripcion:
          'Radar con inteligencia artificial para detección de merodeo y captura automática.',
        acabados: 'Negro',
        consultaDirecta: true,
        garantia: '3 a 4 años',
        imagen: spautomSam2,
      },
    ],
    catalogosPdf: [],
    proyectos: [
      {
        id: 'pezet-195',
        nombre: 'Pezet 195',
        ciudad: 'Lima, San Isidro',
        anio: 2026,
        tipo: 'Vivienda',
        productosUsados: 'HDL Buspro, Buspro Wireless y Zigbee',
        arquitecto: 'Mario Duarte Arquitecto',
        descripcion: 'Proyecto residencial con control de iluminación, audio, climatización y cortinas.',
        soloVideo: true,
        enlaceVideo: 'https://drive.google.com/file/d/1jHkQFFAWdZfKr02xaJeKSj6-v3w9m9BH/view?usp=drive_link',
        notaMedia: 'Video de referencia entregado en Drive por la marca',
      },
      {
        id: 'vivienda-nasca',
        nombre: 'Vivienda unifamiliar Nasca',
        ciudad: 'Ica, Nasca',
        anio: 2025,
        tipo: 'Vivienda',
        productosUsados: 'HDL Buspro Wireless y Zigbee',
        descripcion:
          'Vivienda de 4 pisos con iluminación automatizada, rollers, audio en zona de parrilla y bombas de piscina.',
        soloVideo: true,
        enlaceVideo: 'https://drive.google.com/file/d/1GEbLlS58hyEHAKux6PiqHc5Q4Ie3kz7z/view?usp=sharing',
        notaMedia: 'Video de referencia entregado en Drive por la marca',
      },
      {
        id: 'auditorio-untrm',
        nombre: 'Auditorio FIZBAC de la UNTRM',
        ciudad: 'Chachapoyas',
        anio: 2025,
        tipo: 'Institucional',
        productosUsados: 'HDL Buspro Wireless y Zigbee',
        descripcion:
          'Automatización integral de luces, rollers, audio, pizarra y cerradura smart en el auditorio.',
        soloVideo: true,
        enlaceVideo: 'https://drive.google.com/file/d/1NxzJXvZ7_Yo2xd50JqPJdWoeBM8Bh2it/view?usp=sharing',
        notaMedia: 'Video de referencia entregado en Drive por la marca',
      },
      {
        id: 'laboratorios-upeu',
        nombre: 'Laboratorios UPeU',
        ciudad: 'Ñaña, Lurigancho-Chosica',
        anio: 2026,
        tipo: 'Institucional',
        productosUsados: 'HDL Buspro y Buspro Wireless',
        descripcion:
          'Dos laboratorios con integración de iluminación, audio, TV, pizarra smart, climatización y rollers.',
        soloVideo: true,
        enlaceVideo: 'https://drive.google.com/file/d/1jBB_JmXAuAMJeCC3VD581oqBWRxoAw7R/view?usp=drive_link',
        notaMedia: 'Video de referencia entregado en Drive por la marca',
      },
      {
        id: 'comedor-indeco',
        nombre: 'Comedor INDECO',
        ciudad: 'Lima, Cercado de Lima',
        anio: 2025,
        tipo: 'Institucional',
        productosUsados: 'HDL Buspro y Buspro Wireless',
        descripcion:
          'Automatización de luces, aire acondicionado, audio, TV y rollers programados por horarios.',
        soloVideo: true,
        enlaceVideo: 'https://drive.google.com/file/d/14CWkhs3dLAo1sKdWz291TrJ6_SQQYJI4/view?usp=drive_link',
        notaMedia: 'Video de referencia entregado en Drive por la marca',
      },
      {
        id: 'showroom-spautom',
        nombre: 'Showroom SPAUTOM',
        ciudad: 'Lima, San Miguel',
        anio: 2025,
        tipo: 'Oficinas',
        productosUsados: 'HDL Buspro y Buspro Wireless',
        descripcion:
          'Showroom acondicionado con iluminación, audio, climatización, chimenea, proyector y aromatizadores.',
        soloVideo: true,
        enlaceVideo: 'https://drive.google.com/file/d/1GgjGtsNXcA0R_HMXdiie2CZKTkvIv36N/view?usp=drive_link',
        notaMedia: 'Video de referencia entregado en Drive por la marca',
      },
      {
        id: 'casa-natuzzi-dip',
        nombre: 'Casa Natuzzi - DIP',
        ciudad: 'Lima, Cercado de Lima',
        anio: 2025,
        tipo: 'Comercial',
        productosUsados: 'HDL Buspro y Buspro Wireless',
        arquitecto: 'Arquitectura +Q',
        descripcion:
          'Salón temático en la feria DIP con escenas domóticas integradas de luz y audio.',
        soloVideo: true,
        enlaceVideo: 'https://drive.google.com/file/d/1zqM8_KViuXuDmcHaijGFg6IxlCSRz59C/view?usp=drive_link',
        notaMedia: 'Video de referencia entregado en Drive por la marca',
      },
      {
        id: 'scai-expodeco',
        nombre: 'SCAI - EXPODECO',
        ciudad: 'Lima, La Molina',
        anio: 2025,
        tipo: 'Comercial',
        productosUsados: 'HDL Buspro y Buspro Wireless',
        arquitecto: 'SCAI Proyectos (Arq. Shirley Cuadrado)',
        descripcion:
          'Stand temático en Expodeco 2025 con automatización de iluminación, audio y cortinas.',
        soloVideo: true,
        enlaceVideo: 'https://drive.google.com/file/d/16IabLOrKsk6G8WEgX_y-P22XTIjHgOa6/view?usp=sharing',
        notaMedia: 'Video de referencia entregado en Drive por la marca',
      },
      {
        id: 'essenza-casacor',
        nombre: 'Essenza - CASACOR',
        ciudad: 'Lima, Surco',
        anio: 2026,
        tipo: 'Comercial',
        productosUsados: 'HDL Buspro y Buspro Wireless',
        arquitecto: 'Darwin Arcos',
        descripcion:
          'Salón temático para CASACOR 2026 con escenas lumínicas, audio y exhibición de paneles domóticos.',
        soloVideo: true,
        enlaceVideo: 'https://drive.google.com/file/d/1NkDcfR1mwuO_bzahyhXU9SBww4fmuIc9/view?usp=sharing',
        notaMedia: 'Video de referencia entregado en Drive por la marca',
      },
      {
        id: 'smart-film-time',
        nombre: 'Smart film oficina Edificio Time',
        ciudad: 'Lima, Surco',
        anio: 2026,
        tipo: 'Oficinas',
        productosUsados: 'HDL Buspro Wireless',
        descripcion: 'Implementación de vidrio inteligente (smart film) en sala de reuniones principal.',
        soloVideo: true,
        enlaceVideo: 'https://drive.google.com/file/d/1xt2TdVdOlb_s6ovO8KcQSEAkgFl1MWeT/view?usp=sharing',
        notaMedia: 'Video de referencia entregado en Drive por la marca',
      },
      {
        id: 'mibanco-ate',
        nombre: 'Mi Banco',
        ciudad: 'Lima, Ate',
        anio: 2026,
        tipo: 'Oficinas',
        productosUsados: 'HDL Buspro y Buspro Wireless',
        descripcion:
          'Monitoreo de consumo eléctrico y escenas domóticas para luces, audio y aire acondicionado.',
        soloVideo: true,
        enlaceVideo: 'https://drive.google.com/file/d/1s6g337rNOmKlZ168O-TVV351EYiFePfZ/view?usp=sharing',
        notaMedia: 'Video de referencia entregado en Drive por la marca',
      },
    ],
    comercial: {
      atencionWeb: 'Derivación directa a la marca (WhatsApp / correo)',
      modalidadPrecios: 'Previa consulta',
      entrega: '25 a 30 días si requiere importación',
      cobertura: 'Todo el Perú',
      pagos: 'Transferencia bancaria',
      garantia: '3 a 4 años',
      instalacion: 'Sí, servicio integral e implementación técnica',
      cambios: 'No aplica devolución una vez entregado',
      beneficio1903: 'Comisión de 5 a 10 % según contrato',
      stockShowroom: 'Sí (en showroom)',
    },
    contactoPublico: {
      correo: 'nicolasbc@spautom.net',
      whatsapp: '934 514 722',
      web: 'https://www.spautom.net',
      instagram: 'https://www.instagram.com/spautom_peru/',
      facebook: 'https://www.facebook.com/Spautom.Peru/',
      linkedin: 'https://www.linkedin.com/company/spautom',
      tiktok: 'https://www.tiktok.com/@spautom.peru',
      direcciones: [
        'Lima: Calle Padre Urraca 140, San Miguel',
        'Lima: Av. José Pardo 1310, Miraflores',
        'Trujillo: Av. El Golf 719',
      ],
      horario: 'Lunes a viernes de 8:30 a 18:00 · Sábados de 8:30 a 13:00',
    },
  },
  {
    slug: 'admosfera',
    nombre: 'Admosfera',
    rubro: 'Marketing sensorial y aromatización',
    categoriaDecorlux: 'Aromatización ambiental',
    eslogan: 'Emociones y experiencias',
    pais: 'Perú',
    anioFundacion: 2010,
    estadoLegal: 'pendiente-legal',
    imagenDestacada: admosferaDifusores,
    descripcionCorta:
      'Agencia de marketing sensorial especializada en perfumería ambiental, con más de 16 años creando experiencias aromáticas para hogares y empresas.',
    descripcionLarga: [
      'Admosfera cuenta con más de 16 años de trayectoria desarrollando soluciones de aromatización personalizadas con fragancias certificadas y tecnología de difusión profesional.',
      'Crean identidades olfativas que generan bienestar en viviendas, comercios y oficinas, con presencia en Lima, Ica, Trujillo, Chiclayo, Cajamarca, Cusco y Arequipa.',
    ],
    diferenciales: [
      'Aromas certificados provenientes de Italia',
      'Personalización de fragancias e identidad olfativa exclusiva',
      'Presencia en 7 ciudades del Perú incluida Cajamarca',
    ],
    lineasDeclaradas: 'Productos de aromatización para el hogar u oficinas',
    notaProductos:
      'Propuesta interna: las imágenes provienen de su carpeta en Drive. La ficha detallada de precios, modelos y autorización legal (`7_Showroom`) está pendiente de entrega.',
    productos: [
      {
        id: 'admosfera-difusores',
        nombre: 'Línea de difusores ambientales',
        linea: 'Difusores',
        descripcion: 'Equipos difusores para perfumería ambiental en hogar y espacios comerciales.',
        consultaDirecta: true,
        imagen: admosferaDifusores,
        notaImagen: 'Archivo entregado en Drive — nombre comercial exacto por tabular',
      },
      {
        id: 'admosfera-aroma',
        nombre: 'Esencia aromática AR_OMA',
        linea: 'Esencias',
        descripcion: 'Fragancia ambiental en presentación líquida para difusión.',
        consultaDirecta: true,
        imagen: admosferaBotella,
        notaImagen: 'Archivo entregado en Drive — formato y volumen por confirmar',
      },
      {
        id: 'admosfera-trio',
        nombre: 'Colección Trío de botellas AROMA',
        linea: 'Colecciones',
        descripcion: 'Selección curada de fragancias ambientales para distintos ambientes.',
        consultaDirecta: true,
        imagen: admosferaTrio,
      },
      {
        id: 'admosfera-refill',
        nombre: 'Perfume Admosfera Refill 30 ml',
        linea: 'Esencias',
        descripcion: 'Recarga de esencia aromática en presentación de 30 ml.',
        medidas: '30 ml',
        consultaDirecta: true,
        imagen: admosferaRefill,
      },
    ],
    catalogosPdf: [],
    proyectos: [],
    comercial: {
      atencionWeb: '[Pendiente de definir en hoja 5_Comercial]',
      modalidadPrecios: '[Pendiente]',
      entrega: '[Pendiente]',
      cobertura: 'Lima, Ica, Trujillo, Chiclayo, Cajamarca, Cusco y Arequipa',
      pagos: '[Pendiente]',
      garantia: '[Pendiente]',
      stockShowroom: '[Pendiente]',
    },
    contactoPublico: {
      direcciones: ['[Dirección y canales públicos pendientes de hoja 3_Contacto]'],
    },
  },
  {
    slug: 'jardines-verticales',
    nombre: 'Jardines verticales',
    rubro: 'Jardines verticales y paisajismo',
    categoriaDecorlux: 'Jardines verticales (Ka Design)',
    estadoLegal: 'pendiente-legal',
    logoBlanco: jvLogoBlanco,
    logoClaro: jvLogoVino,
    imagenDestacada: jvAlmendra,
    descripcionCorta:
      'Soluciones de muros verdes, jardinería arquitectónica, macetas y enredaderas para interiores y espacios comerciales.',
    descripcionLarga: [
      'La carpeta en Drive contiene material fotográfico de jardines verticales, enredaderas, macetas y obras ejecutadas, junto con el logotipo «ka design».',
      'Toda la ficha descriptiva, listado de productos, créditos de proyectos y autorizaciones legales (`7_Showroom`) están pendientes de completar por la marca antes de salir a producción.',
    ],
    diferenciales: ['[Pendiente de completar ficha 1_Marca]'],
    notaProductos:
      'Propuesta interna: las imágenes corresponden a las carpetas 05 y 06 del Drive de la marca. Su catálogo oficial, precios y autorizaciones legales siguen pendientes.',
    productos: [
      {
        id: 'jv-enredaderas',
        nombre: 'Sistema de enredaderas y muro verde',
        linea: 'Jardines verticales',
        descripcion: 'Referencia fotográfica subida por la marca (`Proyecto Almendra`).',
        consultaDirecta: true,
        imagen: jvAlmendra,
      },
      {
        id: 'jv-macetas',
        nombre: 'Macetas y jardineras arquitectónicas',
        linea: 'Jardineras',
        descripcion: 'Referencia fotográfica subida por la marca en carpeta de soluciones.',
        consultaDirecta: true,
        imagen: jvMacetas,
      },
    ],
    catalogosPdf: [],
    proyectos: [
      {
        id: 'jv-almendra',
        nombre: 'Proyecto Almendra',
        tipo: '[Por confirmar]',
        descripcion: 'Aplicación de enredaderas y vegetación vertical.',
        imagen: jvAlmendra,
        notaMedia: 'Permiso legal de publicación pendiente en hoja 6 y 7',
      },
      {
        id: 'jv-abril',
        nombre: 'Instalación Abril',
        tipo: '[Por confirmar]',
        descripcion: 'Follaje vertical aplicado en proyecto registrado en carpeta 06_Proyectos.',
        imagen: jvAbril,
        notaMedia: 'Permiso legal de publicación pendiente en hoja 6 y 7',
      },
      {
        id: 'jv-interior',
        nombre: 'Muestra interiorismo verde',
        tipo: '[Por confirmar]',
        descripcion: 'Composición vegetal y luminaria fotografiada en carpeta 05_Fotos_Videos.',
        imagen: jvDsc,
        notaMedia: 'Autorización y ficha pendientes',
      },
    ],
    comercial: {
      atencionWeb: '[Pendiente de completar hoja 5_Comercial]',
      modalidadPrecios: '[Pendiente]',
      entrega: '[Pendiente]',
      cobertura: '[Pendiente]',
      pagos: '[Pendiente]',
      garantia: '[Pendiente]',
      stockShowroom: '[Pendiente]',
    },
    contactoPublico: {
      direcciones: ['[Pendiente de completar hoja 3_Contacto]'],
    },
  },
  {
    slug: 'suvinil',
    nombre: 'Suvinil',
    rubro: 'Pinturas y acabados',
    categoriaDecorlux: 'Pinturas (próximamente)',
    estadoLegal: 'proximamente',
    proximamente: true,
    descripcionCorta: 'Marca incorporada al directorio del showroom. Ficha y catálogo en proceso de carga.',
    descripcionLarga: [
      'Suvinil forma parte de las marcas previstas para Churana. Su carpeta ya se encuentra habilitada en Drive a la espera de completar ficha, paleta de productos y logotipos.',
    ],
    diferenciales: ['[Pendiente de ficha de marca]'],
    productos: [],
    catalogosPdf: [],
    proyectos: [],
    comercial: {
      atencionWeb: '[Pendiente]',
      modalidadPrecios: '[Pendiente]',
      entrega: '[Pendiente]',
      cobertura: '[Pendiente]',
      pagos: '[Pendiente]',
      garantia: '[Pendiente]',
      stockShowroom: '[Pendiente]',
    },
    contactoPublico: {},
  },
  {
    slug: 'pelicano',
    nombre: 'Pelicano',
    rubro: 'Tableros melamínicos y diseño interior',
    categoriaDecorlux: 'Tableros (próximamente)',
    estadoLegal: 'proximamente',
    proximamente: true,
    descripcionCorta: 'Marca incorporada al directorio del showroom. Ficha y muestrario en proceso de carga.',
    descripcionLarga: [
      'Pelicano forma parte de las marcas previstas para Churana. Su carpeta ya se encuentra habilitada en Drive a la espera de completar ficha técnica, líneas y logotipos.',
    ],
    diferenciales: ['[Pendiente de ficha de marca]'],
    productos: [],
    catalogosPdf: [],
    proyectos: [],
    comercial: {
      atencionWeb: '[Pendiente]',
      modalidadPrecios: '[Pendiente]',
      entrega: '[Pendiente]',
      cobertura: '[Pendiente]',
      pagos: '[Pendiente]',
      garantia: '[Pendiente]',
      stockShowroom: '[Pendiente]',
    },
    contactoPublico: {},
  },
];

export const MARCAS_ACTIVAS = MARCAS.filter((m) => !m.proximamente);
export const MARCAS_PROXIMAS = MARCAS.filter((m) => m.proximamente);

export function obtenerMarca(slug: string): Marca | undefined {
  return MARCAS.find((m) => m.slug === slug);
}
