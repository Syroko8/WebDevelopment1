export type ThemeMode = 'dark' | 'light';
export type AccentColor = 'red' | 'amber';

export interface NavItem {
  id: string;
  label: string;
}

export interface HeroData {
  bgImage: string;
  fallbackImage: string;
  alt: string;
  brandBadge: string;
  brandTitle: string;
  brandYears: string;
  titleLine1: string;
  titlePrefix: string;
  titleAccent: string;
  quote: string;
  credit: string;
  scrollLabel: string;
  scrollTargetId: string;
}

export interface PhotoItem {
  id: string;
  src: string;
  fallback: string;
  alt: string;
  tag: string;
  caption: string;
  credit: string;
  accentColor: AccentColor;
}

export interface AnatomyItem {
  id: string;
  src: string;
  fallback: string;
  alt: string;
  tag: string;
  lightboxTag: string;
  title: string;
  caption: string;
  credit: string;
  accentColor: AccentColor;
}

export interface EvolutionStat {
  label: string;
  value: string;
  percent: number;
  accentColor: AccentColor;
}

export interface EvolutionVariant {
  id: string;
  tabLabel: string;
  img: string;
  fallback: string;
  alt: string;
  imgLabel: string;
  engineCode: string;
  gearbox: string;
  years: string;
  title: string;
  milestone: string;
  credit: string;
  stats: EvolutionStat[];
}

export interface LightboxItem {
  src: string;
  fallback?: string;
  alt: string;
  tag: string;
  caption: string;
  credit: string;
}

export interface FooterData {
  summary: string;
  backToTopLabel: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'archivo', label: '01 · ARCHIVO' },
  { id: 'evolucion', label: '02 · EVOLUCIÓN' },
  { id: 'anatomia', label: '03 · ANATOMÍA' },
];

export const HERO_DATA: HeroData = {
  bgImage:
    'https://cdn.shopify.com/s/files/1/0905/5702/2506/files/SSSZ-Photo-Porsche-911-friends-in-Solingen-38.jpg?v=1739199152',
  fallbackImage:
    'https://placehold.co/1920x1080/09090B/F4F4F6?text=PORSCHE+911+SERIE+G',
  alt: 'Porsche 911 Serie G en Solingen',
  brandBadge: '911',
  brandTitle: 'SERIE G',
  brandYears: '73–89',
  titleLine1: 'PORSCHE',
  titlePrefix: '911 — ',
  titleAccent: 'SERIE G',
  quote:
    '«El único coche con el que puedes ir de un safari en África a Le Mans, luego al teatro y después por las calles de Nueva York.»',
  credit: 'FOTO: SSSZ PHOTO · PETROLICIOUS',
  scrollLabel: 'DESLIZAR ↓',
  scrollTargetId: 'archivo',
};

export const ARCHIVE_META = {
  tag: '01 · ARCHIVO',
  title: 'Crónica de Solingen',
  hint: 'Haz clic en cualquier fotografía para ampliar',
};

export const ARCHIVE_ITEMS: PhotoItem[] = [
  {
    id: 'solingen',
    src: 'https://cdn.shopify.com/s/files/1/0905/5702/2506/files/SSSZ-Photo-Porsche-911-friends-in-Solingen-28.jpg?v=1739199103',
    fallback:
      'https://placehold.co/1000x700/111115/F4F4F6?text=01+SOLINGEN+ALEMANIA',
    alt: 'Tres Porsche 911 Serie G estacionados en Solingen, Alemania',
    tag: '01 · SOLINGEN, ALEMANIA',
    caption:
      'Tres interpretaciones del 911 Serie G reunidas sobre el asfalto húmedo de Renania del Norte-Westfalia; una misma silueta esculpida durante dieciséis años en Zuffenhausen.',
    credit: 'Foto: SSSZ Photo · Petrolicious',
    accentColor: 'red',
  },
  {
    id: 'fuelle',
    src: 'https://cdn.shopify.com/s/files/1/0905/5702/2506/files/SSSZ-Photo-Porsche-911-friends-in-Solingen-9.jpg?v=1739199133',
    fallback:
      'https://placehold.co/800x500/111115/F4F4F6?text=02+PARAGOLPES+DE+FUELLE',
    alt: 'Detalle de paragolpes de fuelle del Porsche 911 Serie G',
    tag: '02 · PARAGOLPES DE FUELLE (1973)',
    caption:
      'Nacidos para cumplir la normativa estadounidense de impactos a 8 km/h sin romper el trazo original de 1963: los fuelles negros definieron la estética de toda una era.',
    credit: 'Foto: SSSZ Photo · Petrolicious',
    accentColor: 'amber',
  },
  {
    id: 'air-cooled',
    src: 'https://cdn.shopify.com/s/files/1/0905/5702/2506/files/SSSZ-Photo-Porsche-911-friends-in-Solingen-3.jpg?v=1739199156',
    fallback:
      'https://placehold.co/800x500/111115/F4F4F6?text=03+ARQUITECTURA+AIR+COOLED',
    alt: 'Zaga y arquitectura refrigerada por aire del Porsche 911 Serie G',
    tag: '03 · ARQUITECTURA AIR-COOLED',
    caption:
      'Seis cilindros opuestos colgados tras el eje trasero y refrigerados por turbina axial: la pureza mecánica que convirtió al G-Modell en el 911 más longevo.',
    credit: 'Foto: SSSZ Photo · Petrolicious',
    accentColor: 'red',
  },
];

export const EVOLUTION_META = {
  tag: '02 · EVOLUCIÓN',
  title: 'Dieciséis Años de Evolución',
};

export const EVOLUTION_VARIANTS: EvolutionVariant[] = [
  {
    id: '27',
    tabLabel: '1973 · 911 2.7',
    img: 'https://cdn.shopify.com/s/files/1/0905/5702/2506/files/SSSZ-Photo-Porsche-911-friends-in-Solingen-28.jpg?v=1739199103',
    fallback:
      'https://placehold.co/900x620/111115/F4F4F6?text=PORSCHE+911+2.7',
    alt: 'Porsche 911 2.7 Coupé Serie G',
    imgLabel: '1973 — 1977 · DEBUT DE LA SERIE G',
    engineCode: 'MOTOR 911/92 · BOXER 6',
    gearbox: 'Caja Tipo 915 · 5 vel.',
    years: '1973 — 1977',
    title: 'Porsche 911 2.7 Coupé',
    milestone:
      'Estreno de la carrocería G-Modell con paragolpes de fuelle integrados, cilindros revestidos en Nikasil e inyección mecánica continua Bosch K-Jetronic sobre el chasis estrecho clásico.',
    credit: 'Foto: SSSZ Photo · Petrolicious',
    stats: [
      { label: 'Potencia', value: '150 CV', percent: 65, accentColor: 'red' },
      { label: 'Cilindrada', value: '2.687 cc', percent: 76, accentColor: 'amber' },
      { label: 'Par Máximo', value: '235 Nm', percent: 72, accentColor: 'red' },
      { label: 'Peso en Vacío', value: '1.075 kg', percent: 74, accentColor: 'amber' },
    ],
  },
  {
    id: 'sc',
    tabLabel: '1978 · 911 SC 3.0',
    img: 'https://cdn.shopify.com/s/files/1/0905/5702/2506/files/SSSZ-Photo-Porsche-911-friends-in-Solingen-10.jpg?v=1739199169',
    fallback:
      'https://placehold.co/900x620/111115/F4F4F6?text=PORSCHE+911+SC+3.0',
    alt: 'Porsche 911 SC 3.0 Serie G',
    imgLabel: '1978 — 1983 · SUPER CARRERA',
    engineCode: 'MOTOR 930/10 · BLOQUE ALUMINIO',
    gearbox: 'Caja Tipo 915 · 5 vel.',
    years: '1978 — 1983',
    title: 'Porsche 911 SC 3.0',
    milestone:
      'Unificación de la gama bajo la denominación Super Carrera con bloque motor de aluminio fundido a presión, carrocería galvanizada en caliente y pasos de rueda traseros ensanchados.',
    credit: 'Foto: SSSZ Photo · Petrolicious',
    stats: [
      { label: 'Potencia', value: '204 CV', percent: 83, accentColor: 'red' },
      { label: 'Cilindrada', value: '2.994 cc', percent: 86, accentColor: 'amber' },
      { label: 'Par Máximo', value: '267 Nm', percent: 84, accentColor: 'red' },
      { label: 'Peso en Vacío', value: '1.160 kg', percent: 80, accentColor: 'amber' },
    ],
  },
  {
    id: '32',
    tabLabel: '1984 · Carrera 3.2',
    img: 'https://cdn.shopify.com/s/files/1/0905/5702/2506/files/SSSZ-Photo-Porsche-911-friends-in-Solingen-11.jpg?v=1739199172',
    fallback:
      'https://placehold.co/900x620/111115/F4F4F6?text=PORSCHE+911+CARRERA+3.2',
    alt: 'Porsche 911 Carrera 3.2 Serie G en Solingen',
    imgLabel: '1984 — 1989 · PINÁCULO G-MODELL',
    engineCode: 'MOTOR M930/20 · BOSCH MOTRONIC',
    gearbox: 'Getrag G50 · 5 vel.',
    years: '1984 — 1989',
    title: 'Porsche 911 Carrera 3.2',
    milestone:
      'Culminación de la Serie G con gestión electrónica Bosch DME Motronic y la incorporación en 1987 de la caja de cambios Getrag G50 de cinco velocidades con sincronizadores Borg-Warner.',
    credit: 'Foto: SSSZ Photo · Petrolicious',
    stats: [
      { label: 'Potencia', value: '231 CV', percent: 94, accentColor: 'red' },
      { label: 'Cilindrada', value: '3.164 cc', percent: 92, accentColor: 'amber' },
      { label: 'Par Máximo', value: '284 Nm', percent: 90, accentColor: 'red' },
      { label: 'Peso en Vacío', value: '1.210 kg', percent: 85, accentColor: 'amber' },
    ],
  },
];

export const ANATOMY_META = {
  tag: '03 · ANATOMÍA',
  title: 'Rasgos de una Era',
  hint: 'Selecciona un detalle para inspeccionar',
};

export const ANATOMY_ITEMS: AnatomyItem[] = [
  {
    id: 'absorcion',
    src: 'https://cdn.shopify.com/s/files/1/0905/5702/2506/files/SSSZ-Photo-Porsche-911-friends-in-Solingen-9.jpg?v=1739199133',
    fallback: 'https://placehold.co/700x525/111115/F4F4F6?text=ABSORCION+50MM',
    alt: 'Fuelles de absorción de 50 mm del Porsche 911 Serie G',
    tag: '01 · SEGURIDAD PASIVA',
    lightboxTag: '01 · ABSORCIÓN DE 50 MM',
    title: 'Absorción de 50 mm',
    caption:
      'Paragolpes de aluminio anodizado con fuelles laterales deformables integrados en las aletas delanteras y traseras sin alterar la caída clásica del capó.',
    credit: 'Foto: SSSZ Photo · Petrolicious',
    accentColor: 'red',
  },
  {
    id: 'fuchs',
    src: 'https://cdn.shopify.com/s/files/1/0905/5702/2506/files/SSSZ-Photo-Porsche-911-friends-in-Solingen-10.jpg?v=1739199169',
    fallback: 'https://placehold.co/700x525/111115/F4F4F6?text=LLANTAS+FUCHS',
    alt: 'Llantas forjadas Otto Fuchs del Porsche 911 Serie G',
    tag: '02 · TREN DE RODAJE',
    lightboxTag: '02 · LLANTAS FORJADAS FUCHS',
    title: 'Llantas Forjadas Fuchs',
    caption:
      'Ruedas de aluminio forjado de cinco pétalos fabricadas por Otto Fuchs, alojadas bajo pasos de rueda ensanchados para reducir masas no suspendidas y mejorar el apoyo en curva.',
    credit: 'Foto: SSSZ Photo · Petrolicious',
    accentColor: 'amber',
  },
  {
    id: 'weissach',
    src: 'https://cdn.shopify.com/s/files/1/0905/5702/2506/files/SSSZ-Photo-Porsche-911-friends-in-Solingen-11.jpg?v=1739199172',
    fallback:
      'https://placehold.co/700x525/111115/F4F4F6?text=AERODINAMICA+WEISSACH',
    alt: 'Aerodinámica de Weissach en el Porsche 911 Serie G',
    tag: '03 · ESTABILIDAD A ALTA VELOCIDAD',
    lightboxTag: '03 · AERODINÁMICA DE WEISSACH',
    title: 'Aerodinámica de Weissach',
    caption:
      'Alerones funcionales Carrera desarrollados en el túnel de viento de Weissach para eliminar la sustentación del eje trasero a alta velocidad y refrigerar el motor bóxer.',
    credit: 'Foto: SSSZ Photo · Petrolicious',
    accentColor: 'red',
  },
];

export const FOOTER_DATA: FooterData = {
  summary:
    'Fotografía: SSSZ Photo para Petrolicious · Serie Friends in Solingen · Archivo Histórico Porsche 911 Serie G (1973–1989)',
  backToTopLabel: 'VOLVER ARRIBA ↑',
};
