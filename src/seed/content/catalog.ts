/** Liyan Building services and selected projects from the supplied company profile. */
import { t, type Bi } from '../helpers'

type LiyanImage = 'contracting' | 'palace' | 'marble' | 'hospitality'

export const serviceDefs: {
  slug: string
  icon: string
  ar: string
  en: string
  arEx: string
  enEx: string
  image: LiyanImage
}[] = [
  {
    slug: 'general-contracting',
    icon: 'tools',
    ar: 'المقاولات العامة',
    en: 'General Contracting',
    arEx: 'أعمال المقاولات من العظم والهيكل حتى تنفيذ المشاريع تسليم مفتاح.',
    enEx: 'Core, shell and turnkey contracting for projects across Qatar.',
    image: 'contracting',
  },
  {
    slug: 'palaces-villas',
    icon: 'building',
    ar: 'القصور والفلل',
    en: 'Palaces & Villas',
    arEx: 'تنفيذ القصور والفلل الفاخرة بأعمال الحجر الطبيعي والتشطيبات المتخصصة.',
    enEx: 'Luxury palace and villa construction with bespoke stonework and finishes.',
    image: 'palace',
  },
  {
    slug: 'stone-marble',
    icon: 'star',
    ar: 'الرخام والحجر الطبيعي',
    en: 'Marble & Natural Stone',
    arEx: 'توريد وتركيب الرخام والحجر الطبيعي للواجهات والمساحات الداخلية.',
    enEx: 'Natural-stone and marble sourcing, supply and installation for interiors and facades.',
    image: 'marble',
  },
  {
    slug: 'cnc-waterjet-fabrication',
    icon: 'tools',
    ar: 'التصنيع بتقنيات CNC وWaterjet',
    en: 'CNC & Waterjet Fabrication',
    arEx: 'تصنيع الحجر والرخام في مصنع الشركة باستخدام تقنيات CNC وWaterjet.',
    enEx: 'In-house stone and marble fabrication using CNC and Waterjet cutting.',
    image: 'marble',
  },
  {
    slug: 'hospitality-fit-out',
    icon: 'building',
    ar: 'تجهيز الفنادق والضيافة',
    en: 'Hospitality Fit-Out',
    arEx: 'تنفيذ وتجهيز المساحات الفندقية والمنتجعات الصحية الفاخرة.',
    enEx: 'Luxury fit-out for hotels, hospitality spaces and five-star spas.',
    image: 'hospitality',
  },
  {
    slug: 'medical-fit-out',
    icon: 'shield',
    ar: 'المراكز والمنشآت الطبية',
    en: 'Medical Facilities',
    arEx: 'تنفيذ وتجهيز المراكز الطبية وأعمال الواجهات والتشطيبات الداخلية.',
    enEx: 'Construction and fit-out for medical centres, including facade and interior finishes.',
    image: 'contracting',
  },
] as const

export const brochureProjectDefs = [
  {
    slug: 'hotel-project',
    ar: 'مشروع الفندق',
    en: 'Hotel Project',
    category: 'hospitality',
    excerpt: t('مشروع ضيافة وارد في ملف أعمال ليان للمباني.', 'A hospitality project featured in Liyan Building’s portfolio.'),
    files: [
      'projects/hotel-project-01.jpg',
      'projects/hotel-project-02.jpg',
      'projects/hotel-project-03.jpg',
      'projects/hotel-project-04.jpg',
      'projects/hotel-project-05.jpg',
      'projects/hotel-project-06.jpg',
      'projects/hotel-project-07.jpg',
      'projects/hotel-project-08.jpg',
      'projects/hotel-project-09.jpg',
    ],
  },
  {
    slug: 'muaither-villa-1',
    ar: 'فيلا معيذر 1',
    en: 'Muaither Villa 1',
    category: 'palaces-villas',
    excerpt: t('مشروع سكني وارد في ملف أعمال ليان للمباني.', 'A residential project featured in Liyan Building’s portfolio.'),
    files: [
      'projects/muaither-villa-1-01.jpg',
      'projects/muaither-villa-1-02.jpg',
      'projects/muaither-villa-1-03.jpg',
      'projects/muaither-villa-1-04.jpg',
    ],
  },
  {
    slug: 'muaither-villa-2',
    ar: 'فيلا معيذر 2',
    en: 'Muaither Villa 2',
    category: 'palaces-villas',
    excerpt: t('مشروع سكني وارد في ملف أعمال ليان للمباني.', 'A residential project featured in Liyan Building’s portfolio.'),
    files: [
      'projects/muaither-villa-2-01.jpg',
      'projects/muaither-villa-2-02.jpg',
      'projects/muaither-villa-2-03.jpg',
      'projects/muaither-villa-2-04.jpg',
    ],
  },
  {
    slug: 'al-wakra-sea-villa',
    ar: 'فيلا الوكرة البحرية',
    en: 'Al Wakra Sea Villa',
    category: 'palaces-villas',
    excerpt: t('مشروع سكني وارد في ملف أعمال ليان للمباني.', 'A residential project featured in Liyan Building’s portfolio.'),
    files: [
      'projects/al-wakra-sea-villa-01.jpg',
      'projects/al-wakra-sea-villa-02.jpg',
      'projects/al-wakra-sea-villa-03.jpg',
      'projects/al-wakra-sea-villa-04.jpg',
    ],
  },
  {
    slug: 'airport-clinic',
    ar: 'عيادة المطار',
    en: 'Airport Clinic',
    category: 'healthcare-commercial',
    excerpt: t('مشروع طبي وارد في ملف أعمال ليان للمباني.', 'A medical project featured in Liyan Building’s portfolio.'),
    files: ['projects/airport-clinic-01.jpg', 'projects/airport-clinic-02.jpg'],
  },
  {
    slug: 'duhail-clinic',
    ar: 'عيادة الدحيل',
    en: 'Duhail Clinic',
    category: 'healthcare-commercial',
    excerpt: t('مشروع طبي وارد في ملف أعمال ليان للمباني.', 'A medical project featured in Liyan Building’s portfolio.'),
    files: [
      'projects/duhail-clinic-01.jpg',
      'projects/duhail-clinic-02.jpg',
      'projects/duhail-clinic-03.jpg',
      'projects/duhail-clinic-04.jpg',
    ],
  },
  {
    slug: 'duhail-villa',
    ar: 'فيلا الدحيل',
    en: 'Duhail Villa',
    category: 'palaces-villas',
    excerpt: t('مشروع سكني وارد في ملف أعمال ليان للمباني.', 'A residential project featured in Liyan Building’s portfolio.'),
    files: [
      'projects/duhail-villa-01.jpg',
      'projects/duhail-villa-02.jpg',
      'projects/duhail-villa-03.jpg',
      'projects/duhail-villa-04.jpg',
    ],
  },
  {
    slug: 'al-wakra-building',
    ar: 'مبنى الوكرة',
    en: 'Al Wakra Building',
    category: 'healthcare-commercial',
    excerpt: t('مشروع مبنى وارد في ملف أعمال ليان للمباني.', 'A building project featured in Liyan Building’s portfolio.'),
    files: [
      'projects/al-wakra-building-01.jpg',
      'projects/al-wakra-building-02.jpg',
      'projects/al-wakra-building-03.jpg',
      'projects/al-wakra-building-04.jpg',
    ],
  },
  {
    slug: 'al-wakra-villa',
    ar: 'فيلا الوكرة',
    en: 'Al Wakra Villa',
    category: 'palaces-villas',
    excerpt: t('مشروع سكني وارد في ملف أعمال ليان للمباني.', 'A residential project featured in Liyan Building’s portfolio.'),
    files: [
      'projects/al-wakra-villa-01.jpg',
      'projects/al-wakra-villa-02.jpg',
      'projects/al-wakra-villa-03.jpg',
      'projects/al-wakra-villa-04.jpg',
    ],
  },
  {
    slug: 'muaither-majlis',
    ar: 'مجلس معيذر',
    en: 'Muaither Majlis',
    category: 'palaces-villas',
    excerpt: t('مشروع سكني وارد في ملف أعمال ليان للمباني.', 'A residential project featured in Liyan Building’s portfolio.'),
    files: [
      'projects/muaither-majlis-01.jpg',
      'projects/muaither-majlis-02.jpg',
      'projects/muaither-majlis-03.jpg',
      'projects/muaither-majlis-04.jpg',
    ],
  },
] as const

export const materialDefs = [
  ['travertino', 'Travertino', 'marble', 'travertino'],
  ['bianco', 'Bianco', 'marble', 'bianco'],
  ['white-onyx', 'White Onyx', 'marble', 'white-onyx'],
  ['botticino-classico', 'Botticino Classico', 'marble', 'botticino-classico'],
  ['portoro-extra-vena-larga', 'Portoro Extra Vena Larga', 'marble', 'portoro-extra-vena-larga'],
  ['bardiglio-imperiale', 'Bardiglio Imperiale', 'marble', 'bardiglio-imperiale'],
  ['crema-marfil', 'Crema Marfil', 'marble', 'crema-marfil'],
  ['rain-forest-brown', 'Rain Forest Brown', 'marble', 'rain-forest-brown'],
  ['bianco-statuario-venato', 'Bianco Statuario Venato', 'marble', 'bianco-statuario-venato'],
  ['nero-marquina', 'Nero Marquina', 'marble', 'nero-marquina'],
  ['rosa-aurora', 'Rosa Aurora', 'marble', 'rosa-aurora'],
  ['rosa-portogallo', 'Rosa Portogallo', 'marble', 'rosa-portogallo'],
  ['calacatta-classico', 'Calacatta Classico', 'marble', 'calacatta-classico'],
  ['giallo-siena', 'Giallo Siena', 'marble', 'giallo-siena'],
  ['emperador-dark', 'Emperador Dark', 'marble', 'emperador-dark'],
  ['emperador-light', 'Emperador Light', 'marble', 'emperador-light'],
  ['qabatya-stone', 'Qabatya Stone', 'stone', 'qabatya-stone'],
  ['maan-stone', 'Maan Stone', 'stone', 'maan-stone'],
  ['sahrawy-stone', 'Sahrawy Stone', 'stone', 'sahrawy-stone'],
  ['jerusalem-stone', 'Jerusalem Stone', 'stone', 'jerusalem-stone'],
  ['ajloun-stone', 'Ajloun Stone', 'stone', 'ajloun-stone'],
  ['bursa-stone', 'Bursa Stone', 'stone', 'bursa-stone'],
  ['piedra-campaspero-stone', 'Piedra Campaspero Stone', 'stone', 'piedra-campaspero-stone'],
  ['dusk-stone', 'Dusk Stone', 'stone', 'dusk-stone'],
  ['titan-antracita-stone', 'Titan Antracita Stone', 'stone', 'titan-antracita-stone'],
  ['emerald-pearl', 'Emerald Pearl', 'granite', 'emerald-pearl'],
  ['black-galaxy', 'Black Galaxy', 'granite', 'black-galaxy'],
  ['baltic-red', 'Baltic Red', 'granite', 'baltic-red'],
  ['serenta', 'Serenta', 'granite', 'serenta'],
  ['amadeus', 'Amadeus', 'granite', 'amadeus'],
  ['aspen-white', 'Aspen White', 'granite', 'aspen-white'],
  ['crystal-yellow', 'Crystal Yellow', 'granite', 'crystal-yellow'],
  ['crystal-blue', 'Crystal Blue', 'granite', 'crystal-blue'],
  ['giallo-rio', 'Giallo Rio', 'granite', 'giallo-rio'],
  ['silver-grey', 'Silver Grey', 'granite', 'silver-grey'],
] as const

export const catDefs = [
  { slug: 'palaces-villas', ar: 'القصور والفلل', en: 'Palaces & Villas' },
  { slug: 'healthcare-commercial', ar: 'الصحة والمشاريع التجارية', en: 'Healthcare & Commercial' },
  { slug: 'hospitality', ar: 'الضيافة والفنادق', en: 'Hospitality' },
] as const

export const projectDefs: {
  slug: string
  ar: string
  en: string
  cat: number
  loc: Bi
  scope: { ar: string; en: string }
  area?: string
  image: LiyanImage
  services: number[]
  client?: { ar: string; en: string }
}[] = [
  {
    slug: 'jenaihat-palace',
    ar: 'قصر جنيحات (4,319 م²)',
    en: 'Jenaihat Palace (4,319 m²)',
    cat: 0,
    loc: t('الظعاين، المنطقة 70، قطر', 'Al Daayen, Zone 70, Qatar'),
    scope: {
      ar: 'مقاول رئيسي لأعمال العظم والهيكل واللياسة (قيد التنفيذ).',
      en: 'Main contractor for core, shell and plaster works (ongoing).',
    },
    area: '4,319 m²',
    image: 'contracting',
    services: [0, 1],
  },
  {
    slug: 'muaither-majlis',
    ar: 'مجلس معيذر',
    en: 'Muaither Majlis',
    cat: 0,
    loc: t('معيذر، قطر', 'Muaither, Qatar'),
    scope: { ar: 'أقواس حجرية ضخمة ونافورة وتجهيزات فاخرة.', en: 'Monumental stone arches, a fountain and luxury fit-out.' },
    image: 'marble',
    services: [1, 2],
  },
  {
    slug: 'al-kheesa-royal-palace',
    ar: 'قصر الخيسة الملكي',
    en: 'Al Kheesa Royal Palace',
    cat: 0,
    loc: t('الخيسة، قطر', 'Al Kheesa, Qatar'),
    scope: { ar: 'قوس مدخل القصر والدرابزينات والكسوة الحجرية.', en: 'Palace entrance arch, balustrades and stone cladding.' },
    image: 'palace',
    services: [1, 2],
  },
  {
    slug: 'duhail-medical-center',
    ar: 'مركز الدحيل الطبي',
    en: 'Duhail Medical Center',
    cat: 1,
    loc: t('الدحيل، قطر', 'Duhail, Qatar'),
    scope: { ar: 'شلال رخام مخدد بإضاءة خلفية ومنطقة استقبال.', en: 'Backlit striated-marble water feature and reception.' },
    image: 'marble',
    services: [2, 5],
  },
  {
    slug: 'al-dafna-high-rise-tower-2',
    ar: 'برج الدفنة الشاهق (2)',
    en: 'Al Dafna High-Rise Tower (2)',
    cat: 2,
    loc: t('الدفنة، قطر', 'Al Dafna, Qatar'),
    scope: { ar: 'مسبح استجمام فندقي وحمام تركي وأعمال كسوة.', en: 'Hotel wellness pool, Turkish hammam and cladding.' },
    image: 'hospitality',
    services: [2, 4],
  },
  {
    slug: 'floresta-gardens-tower',
    ar: 'برج فلورستا جاردنز',
    en: 'Floresta Gardens Tower',
    cat: 2,
    loc: t('اللؤلؤة، قطر', 'The Pearl, Qatar'),
    client: { ar: 'ريدكو العالمية', en: 'Redco International' },
    scope: { ar: 'تجهيز الردهات بأعمال الرخام الفاخر.', en: 'Luxury marble lobbies and fit-out works.' },
    image: 'marble',
    services: [2, 4],
  },
  {
    slug: 'the-pearl-luxury-villas',
    ar: 'فلل اللؤلؤة الفاخرة',
    en: 'The Pearl Luxury Villas',
    cat: 0,
    loc: t('اللؤلؤة، قطر', 'The Pearl, Qatar'),
    client: { ar: 'مجموعة قطر شيلتر', en: 'Qatar Shelter Group' },
    scope: { ar: 'أعمال الحجر الخارجي والرخام الداخلي.', en: 'Exterior stone and interior marble fit-out.' },
    image: 'palace',
    services: [1, 2],
  },
]
