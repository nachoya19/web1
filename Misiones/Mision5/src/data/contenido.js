import lataOriginal from '../assets/Lata.png'
import lataSinAzucar from '../assets/LataSinAzucar.png'

export const ENLACES_NAV = [
  { href: '#ediciones', etiqueta: 'Ediciones' },
  { href: '#formula', etiqueta: 'Fórmula' },
  { href: '#momentos', etiqueta: 'Verano' },
]

export const EDICIONES = [
  {
    id: 'original',
    nombre: 'Red Bull Energy Drink',
    etiquetaCorta: 'Original 250 ml',
    resumen:
      'La receta original ligeramente carbonatada con taurina, cafeína y vitaminas del grupo B.',
    imagen: lataOriginal,
    alt: 'Lata fría de Red Bull Energy Drink original de 250 ml con gotas de condensación',
    acento: 'azul',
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
    resumen:
      'El mismo impulso funcional de Red Bull sin azúcares, pensado para jornadas largas y ritmo constante.',
    imagen: lataSinAzucar,
    alt: 'Lata fría de Red Bull Sugarfree de 355 ml con gotas de condensación',
    acento: 'cielo',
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
    id: 'manana',
    franja: 'Mañana en la cala',
    titulo: 'Despierta antes de que suba la marea',
    descripcion:
      'Una lata recién salida de la nevera portátil para arrancar la jornada de playa, remo o camino costero con la mente despejada.',
  },
  {
    id: 'tarde',
    franja: 'Tarde de tabla y viento',
    titulo: 'Mantén el pulso bajo el sol alto',
    descripcion:
      'Cuando el calor aprieta a media tarde, el formato frío de 355 ml sin azúcares sostiene el ritmo sin sensación pesada.',
  },
  {
    id: 'atardecer',
    franja: 'Atardecer en carretera',
    titulo: 'Alarga la ruta sin perder reflejos',
    descripcion:
      'Pensada para volver de la costa o enlazar planes de verano manteniendo la atención firme hasta llegar a casa.',
  },
]
