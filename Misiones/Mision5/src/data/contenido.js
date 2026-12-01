import lataOriginal from '../assets/Lata.png'
import lataPlata from '../assets/LataBlanca.png'
import lataNegra from '../assets/LataNEgra.png'
import lataRoja from '../assets/LataRoja.png'
import lataSinAzucar from '../assets/LataSinAzucar.png'

export const ENLACES_NAV = [
  { href: '#ediciones', etiqueta: 'Ediciones' },
  { href: '#formula', etiqueta: 'Fórmula' },
  { href: '#momentos', etiqueta: 'Verano' },
]

export const FRASES_CINTA = [
  'Original 250 ml',
  'Sugarfree 355 ml',
  'The Red Edition',
  'The Silver Edition',
  'Total Zero 355 ml',
]

export const EDICIONES = [
  {
    id: 'original',
    nombre: 'Red Bull Energy Drink',
    etiquetaCorta: 'Original 250 ml',
    sabor: 'Clásico',
    formato: '250 ml',
    resumen:
      'La receta original ligeramente carbonatada con taurina, cafeína y vitaminas del grupo B.',
    imagen: lataOriginal,
    alt: 'Lata fría de Red Bull Energy Drink original de 250 ml con gotas de condensación',
    colorTitulo: 'text-rb-azul dark:text-rb-azul-claro',
    gradienteDerecha:
      'from-rb-azul/60 via-rb-azul/24 via-36% to-transparent to-72% dark:from-rb-azul/85 dark:via-rb-azul/38 dark:via-38% dark:to-transparent dark:to-74%',
    porLata: [
      { clave: 'Cafeína', valor: '80 mg' },
      { clave: 'Azúcares', valor: '27 g' },
      { clave: 'Taurina', valor: '1000 mg' },
      { clave: 'Valor energético', valor: '115 kcal' },
    ],
    por100ml: [
      { clave: 'Cafeína', valor: '32 mg' },
      { clave: 'Azúcares', valor: '11 g' },
      { clave: 'Taurina', valor: '400 mg' },
      { clave: 'Valor energético', valor: '46 kcal' },
    ],
  },
  {
    id: 'sugarfree',
    nombre: 'Red Bull Sugarfree',
    etiquetaCorta: 'Sugarfree 355 ml',
    sabor: 'Sin azúcar',
    formato: '355 ml',
    resumen:
      'El mismo impulso funcional de Red Bull sin azúcares, pensado para jornadas largas y ritmo constante.',
    imagen: lataSinAzucar,
    alt: 'Lata fría de Red Bull Sugarfree de 355 ml con gotas de condensación',
    colorTitulo: 'text-rb-cielo dark:text-rb-cielo-claro',
    gradienteDerecha:
      'from-rb-cielo/60 via-rb-cielo/24 via-36% to-transparent to-72% dark:from-rb-cielo/70 dark:via-rb-cielo/32 dark:via-38% dark:to-transparent dark:to-74%',
    porLata: [
      { clave: 'Cafeína', valor: '114 mg' },
      { clave: 'Azúcares', valor: '0 g' },
      { clave: 'Taurina', valor: '1420 mg' },
      { clave: 'Valor energético', valor: '11 kcal' },
    ],
    por100ml: [
      { clave: 'Cafeína', valor: '32 mg' },
      { clave: 'Azúcares', valor: '0 g' },
      { clave: 'Taurina', valor: '400 mg' },
      { clave: 'Valor energético', valor: '3 kcal' },
    ],
  },
  {
    id: 'red',
    nombre: 'Red Bull The Red Edition',
    etiquetaCorta: 'Red Edition 250 ml',
    sabor: 'Frutos rojos',
    formato: '250 ml',
    resumen:
      'La edición roja combina el efecto vitalizante de Red Bull con un perfil afrutado intenso y refrescante.',
    imagen: lataRoja,
    alt: 'Lata fría de Red Bull The Red Edition de 250 ml en color rojo metálico',
    colorTitulo: 'text-rb-rojo dark:text-rb-rojo-claro',
    gradienteDerecha:
      'from-rb-rojo/58 via-rb-rojo/24 via-36% to-transparent to-72% dark:from-rb-rojo/70 dark:via-rb-rojo/30 dark:via-38% dark:to-transparent dark:to-74%',
    porLata: [
      { clave: 'Cafeína', valor: '80 mg' },
      { clave: 'Azúcares', valor: '27 g' },
      { clave: 'Taurina', valor: '1000 mg' },
      { clave: 'Valor energético', valor: '115 kcal' },
    ],
    por100ml: [
      { clave: 'Cafeína', valor: '32 mg' },
      { clave: 'Azúcares', valor: '11 g' },
      { clave: 'Taurina', valor: '400 mg' },
      { clave: 'Valor energético', valor: '46 kcal' },
    ],
  },
  {
    id: 'silver',
    nombre: 'Red Bull The Silver Edition',
    etiquetaCorta: 'Silver Edition 250 ml',
    sabor: 'Lima seca',
    formato: '250 ml',
    resumen:
      'Toque cítrico limpio y seco de lima en la icónica lata plateada, pensado para servirse muy fría.',
    imagen: lataPlata,
    alt: 'Lata fría de Red Bull The Silver Edition de 250 ml en acabado plateado',
    colorTitulo: 'text-rb-plata-texto dark:text-rb-plata-claro',
    gradienteDerecha:
      'from-rb-plata/75 via-rb-plata/30 via-36% to-transparent to-72% dark:from-rb-plata/55 dark:via-rb-plata/22 dark:via-38% dark:to-transparent dark:to-74%',
    porLata: [
      { clave: 'Cafeína', valor: '80 mg' },
      { clave: 'Azúcares', valor: '27 g' },
      { clave: 'Taurina', valor: '1000 mg' },
      { clave: 'Valor energético', valor: '115 kcal' },
    ],
    por100ml: [
      { clave: 'Cafeína', valor: '32 mg' },
      { clave: 'Azúcares', valor: '11 g' },
      { clave: 'Taurina', valor: '400 mg' },
      { clave: 'Valor energético', valor: '46 kcal' },
    ],
  },
  {
    id: 'total-zero',
    nombre: 'Red Bull Total Zero',
    etiquetaCorta: 'Total Zero 355 ml',
    sabor: 'Zero seco',
    formato: '355 ml',
    resumen:
      'Cero azúcares y cero calorías en formato de 355 ml, con un acabado oscuro y acento dorado.',
    imagen: lataNegra,
    alt: 'Lata fría de Red Bull Total Zero de 355 ml negra y plateada con banda dorada',
    colorTitulo: 'text-rb-grafito dark:text-rb-oro',
    gradienteDerecha:
      'from-rb-grafito/60 via-rb-oro/24 via-36% to-transparent to-72% dark:from-rb-oro/55 dark:via-rb-grafito/40 dark:via-38% dark:to-transparent dark:to-74%',
    porLata: [
      { clave: 'Cafeína', valor: '114 mg' },
      { clave: 'Azúcares', valor: '0 g' },
      { clave: 'Taurina', valor: '1420 mg' },
      { clave: 'Valor energético', valor: '0 kcal' },
    ],
    por100ml: [
      { clave: 'Cafeína', valor: '32 mg' },
      { clave: 'Azúcares', valor: '0 g' },
      { clave: 'Taurina', valor: '400 mg' },
      { clave: 'Valor energético', valor: '0 kcal' },
    ],
  },
]

export const INGREDIENTES = [
  {
    id: 'cafeina',
    titulo: 'Activa la concentración',
    dato: '80 mg / 250 ml',
    descripcion:
      'Cafeína equivalente a una taza de café filtrado para mantener el foco en momentos exigentes.',
  },
  {
    id: 'taurina',
    titulo: 'Equilibrio metabólico',
    dato: '1000 mg',
    descripcion:
      'Aminoácido presente de forma natural en el cuerpo humano y habitual en la nutrición diaria.',
  },
  {
    id: 'vitaminas',
    titulo: 'Soporte energético diario',
    dato: 'B3, B5, B6, B12',
    descripcion:
      'Vitaminas esenciales que contribuyen al metabolismo energético normal y reducen el cansancio.',
  },
  {
    id: 'agua',
    titulo: 'Pureza desde el origen',
    dato: 'Alpes austriacos',
    descripcion:
      'Agua de manantial alpino filtrada de forma natural para lograr una base limpia y fresca.',
  },
]

export const MOMENTOS = [
  {
    id: 'cala',
    franja: '08:30 · Cala vacía',
    titulo: 'Arranca antes de que suba la marea',
    descripcion:
      'Una lata recién salida de la nevera portátil para empezar el día en la costa con la mente despejada.',
    imagen:
      'https://images.unsplash.com/photo-1781693065785-2c219dcdb282?auto=format&fit=crop&w=1600&h=900&q=80',
    alt: 'Acantilados mediterráneos y cala de agua turquesa a primera hora de la mañana',
  },
  {
    id: 'tabla',
    franja: '12:30 · Tabla y viento',
    titulo: 'Mantén el pulso bajo el sol alto',
    descripcion:
      'Cuando el calor aprieta a mediodía, la versión de 355 ml sin azúcares acompaña la sesión sin pesadez.',
    imagen:
      'https://images.unsplash.com/photo-1769466323365-7ce1594bf7e4?auto=format&fit=crop&w=1600&h=900&q=80',
    alt: 'Surfista sobre una ola azul en pleno sol de verano',
  },
  {
    id: 'sombra',
    franja: '16:00 · Sombra y proyecto',
    titulo: 'Vuelve al foco sin pesadez',
    descripcion:
      'Ideal para retomar lectura, diseño o código tras la pausa de la tarde manteniendo la claridad.',
    imagen:
      'https://images.unsplash.com/photo-1765648496210-25b8dbd397c3?auto=format&fit=crop&w=1600&h=900&q=80',
    alt: 'Portátil y bebida fría sobre una mesa al aire libre durante una tarde de verano',
  },
  {
    id: 'paseo',
    franja: '19:30 · Paseo marítimo',
    titulo: 'Estira la tarde hasta el último rayo',
    descripcion:
      'Acompaña caminatas largas o entrenamientos al caer el sol con una bebida ligera y bien fría.',
    imagen:
      'https://images.unsplash.com/photo-1707274626156-fc7f1456e7bf?auto=format&fit=crop&w=1600&h=900&q=80',
    alt: 'Pasarela de madera junto a la playa con luz dorada de atardecer',
  },
  {
    id: 'carretera',
    franja: '22:00 · Carretera abierta',
    titulo: 'Alarga la ruta con reflejos firmes',
    descripcion:
      'Pensada para volver de la costa o enlazar planes nocturnos manteniendo la atención hasta llegar.',
    imagen:
      'https://images.unsplash.com/photo-1777707196328-f64324c21cf7?auto=format&fit=crop&w=1600&h=900&q=80',
    alt: 'Curva de carretera costera al caer el sol junto al mar',
  },
]
