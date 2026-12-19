export type ArtworkTheme =
  | 'hero'
  | 'sets'
  | 'equipos'
  | 'extras'
  | 'outfits'
  | 'escenario'
  | 'planeta';

export interface ReelItem {
  id: string;
  titleTop: string;
  titleBottom: string;
  description: string;
  category: string;
  aspect: 'landscape' | 'portrait';
  artworkTheme: ArtworkTheme;
  /** Ruta a la imagen de portada una vez subida por el cliente */
  coverImage: string;
  /** Ruta o URL al archivo de video (.mp4 / .webm) una vez subido por el cliente */
  videoUrl: string;
  /** Etiqueta de referencia para ubicar el archivo fácilmente */
  slotHint: string;
}

export interface ServiceItem {
  number: string;
  title: string;
  description: string;
}

export const SITE_INFO = {
  brandPrefix: 'Zeta',
  brandSuffix: 'Pulso',
  email: 'pulso@zetaestudio.xyz',
  footerMeta: 'Zeta Estudio  /  Buenos Aires, Argentina  ·  Desde 1998',
};

const MEDIA_BASE = `${import.meta.env.BASE_URL}media`;

export const HERO_MEDIA = {
  coverImage: `${MEDIA_BASE}/01_portada.jpg`,
  videoUrl: '',
  slotHint: 'Portada principal del Hero (horizontal 16:9)',
};

export const DIGITAL_FEATURE_MEDIA = {
  coverImage: `${MEDIA_BASE}/07_guitarrista.jpg`,
  videoUrl: '',
  slotHint: 'Imagen o video "De tu habitación a otro planeta" (1:1)',
};

export const MAIN_REEL: ReelItem = {
  id: 'reel-principal',
  titleTop: 'REEL',
  titleBottom: 'ZETA PULSO',
  description:
    'Un recorrido por nuestros videoclips, escenarios virtuales y piezas visuales creadas junto a artistas y bandas.',
  category: 'Showreel',
  aspect: 'landscape',
  artworkTheme: 'hero',
  coverImage: `${MEDIA_BASE}/01_portada.jpg`,
  videoUrl: `${MEDIA_BASE}/reel1.mp4`,
  slotHint: 'Reel principal de Zeta Pulso (horizontal 16:9)',
};

export const PRODUCTION_CARDS: ReelItem[] = [
  {
    id: 'alquiler-sets',
    titleTop: 'ALQUILER',
    titleBottom: 'DE SETS',
    description: 'Recreamos la locación que imaginás sin alquilar un estudio.',
    category: 'Locaciones digitales',
    aspect: 'portrait',
    artworkTheme: 'sets',
    coverImage: `${MEDIA_BASE}/02_sets.jpg`,
    videoUrl: `${MEDIA_BASE}/alquiler-sets.mp4`,
    slotHint: 'Card 1 · Alquiler de sets (vertical 9:16)',
  },
  {
    id: 'alquiler-equipos',
    titleTop: 'ALQUILER',
    titleBottom: 'DE EQUIPOS',
    description: 'Elegimos lentes e iluminación virtuales para cada plano.',
    category: 'Óptica e iluminación',
    aspect: 'portrait',
    artworkTheme: 'equipos',
    coverImage: `${MEDIA_BASE}/03_equipos.jpg`,
    videoUrl: `${MEDIA_BASE}/alquiler-equipos.mp4`,
    slotHint: 'Card 2 · Alquiler de equipos (vertical 9:16)',
  },
  {
    id: 'contratacion-extras',
    titleTop: 'CONTRATACIÓN',
    titleBottom: 'DE EXTRAS',
    description: 'Llenamos un estadio sin convocar a miles de personas.',
    category: 'Multitudes digitales',
    aspect: 'portrait',
    artworkTheme: 'extras',
    coverImage: `${MEDIA_BASE}/04_extras.jpg`,
    videoUrl: `${MEDIA_BASE}/contratacion-extras.mp4`,
    slotHint: 'Card 3 · Contratación de extras (vertical 9:16)',
  },
  {
    id: 'outfits-accesorios',
    titleTop: 'OUTFITS Y',
    titleBottom: 'ACCESORIOS',
    description: 'Cambiá de look en cada escena sin comprar vestuario.',
    category: 'Dirección de arte',
    aspect: 'portrait',
    artworkTheme: 'outfits',
    coverImage: `${MEDIA_BASE}/05_outfits.jpg`,
    videoUrl: `${MEDIA_BASE}/outfits-accesorios.mp4`,
    slotHint: 'Card 4 · Outfits y accesorios (vertical 9:16)',
  },
  {
    id: 'generamos-escenario',
    titleTop: 'GENERAMOS TU',
    titleBottom: 'ESCENARIO',
    description: 'Creamos el escenario que imaginás para tu videoclip.',
    category: 'Escenografía IA',
    aspect: 'portrait',
    artworkTheme: 'escenario',
    coverImage: `${MEDIA_BASE}/06_escenario.jpg`,
    videoUrl: `${MEDIA_BASE}/generamos-escenario.mp4`,
    slotHint: 'Card 5 · Generamos tu escenario (vertical 9:16)',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    number: '01 /',
    title: 'VIDEOCLIP COMPLETO',
    description:
      'Escuchamos tu tema, escribimos el guion y definimos la estética con vos. Creamos cada escena y editamos el video al ritmo de la canción, listo para estrenar en YouTube.',
  },
  {
    number: '02 /',
    title: 'ESCENAS A MEDIDA',
    description:
      '¿Ya filmaste parte del video? Creamos las tomas que te faltan y cuidamos la luz, el color y el encuadre para que se integren con tu material.',
  },
  {
    number: '03 /',
    title: 'AVANCES Y REELS',
    description:
      'Elegimos con vos el fragmento que mejor presenta tu tema. Armamos un adelanto para anunciar el estreno o una serie de videos verticales para Reels, TikTok y Shorts.',
  },
];

export const ALL_REELS: ReelItem[] = [MAIN_REEL, ...PRODUCTION_CARDS];
