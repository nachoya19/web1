import lataOriginal from '../assets/Lata.png'
import lataSinAzucar from '../assets/LataSinAzucar.png'

export const ENLACES_NAV = [
  { href: '#ediciones', etiqueta: 'Ediciones' },
  { href: '#formula', etiqueta: 'Fórmula' },
  { href: '#momentos', etiqueta: 'Momentos' },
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
    especificaciones: [
      { clave: 'Cafeína', valor: '80 mg' },
      { clave: 'Azúcares', valor: '27 g' },
      { clave: 'Formato', valor: '250 ml' },
      { clave: 'Valor energético', valor: '115 kcal' },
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
    especificaciones: [
      { clave: 'Cafeína', valor: '114 mg' },
      { clave: 'Azúcares', valor: '0 g' },
      { clave: 'Formato', valor: '355 ml' },
      { clave: 'Valor energético', valor: '11 kcal' },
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
    id: 'estudio',
    titulo: 'Sesiones de estudio y proyecto',
    descripcion:
      'Cuando necesitas sostener la atención durante entregas, exámenes o bloques largos de programación.',
    icono: 'enfoque',
  },
  {
    id: 'deporte',
    titulo: 'Entrenamiento y competición',
    descripcion:
      'Ideal antes de salir a rodar, entrenar fuerza o afrontar sesiones de alta intensidad física.',
    icono: 'movimiento',
  },
  {
    id: 'viaje',
    titulo: 'Carretera y jornadas activas',
    descripcion:
      'Un formato ligero y frío para acompañar trayectos largos, viajes por carretera y turnos exigentes.',
    icono: 'ruta',
  },
]
