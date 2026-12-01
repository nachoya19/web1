# M5 - Pixel Perfect: Landing Page inspirada en Red Bull

Landing page responsive de producto inspirada en Red Bull con enfoque veraniego, desarrollada con React 19, Vite y Tailwind CSS v4 siguiendo una configuración CSS-first sin archivo `tailwind.config.js`.

## Requisitos cubiertos

- **Configuración CSS-first de Tailwind CSS v4**: uso de `@import "tailwindcss";` y `@theme` en `src/index.css` junto al plugin `@tailwindcss/vite` en `vite.config.js`, sin `tailwind.config.js`.
- **Diseño mobile-first**: maquetación pensada desde 360px hacia tablet (768px) y escritorio (1280px y 1920px con `--breakpoint-3xl`).
- **Flexbox y Grid**: uso de Flexbox en la barra de navegación fija adaptativa, filas nutricionales, cinta tipográfica horizontal y visor panorámico de historias; uso de CSS Grid en la superposición por capas sin hacks de posicionamiento (`col-start-1 row-start-1` en `Hero.jsx` y `Ediciones.jsx`), la galería de cinco modelos (`grid-cols-2 sm:grid-cols-3 lg:grid-cols-5`), el expositor de producto (`md:grid-cols-12`), fórmula (`lg:grid-cols-12` y `sm:grid-cols-2`) y pie de página.
- **Modo oscuro**: activación manual mediante clase `.dark` en `<html>` con `@custom-variant dark (&:where(.dark, .dark *));`, persistencia en `localStorage` y contraste verificado para WCAG AA en ambos temas.
- **Expositor carrusel de ediciones a pantalla completa**: sección `min-h-svh` en `src/components/Ediciones.jsx` que muestra una sola lata a gran escala a la izquierda con sus especificaciones a la derecha, degradado cromático diagonal desde abajo a la derecha anticipando el siguiente modelo y galería inferior de cinco ediciones en Grid.
- **Efectos de scroll horizontal**: separación lateral de ambas latas en la cabecera revelando el logotipo al hacer scroll vertical y cinta tipográfica horizontal sincronizada con el desplazamiento en `src/components/CintaScroll.jsx`.
- **Visor panorámico de historias**: componente único de historias estilo Instagram en formato apaisado en `src/components/Momentos.jsx` con barra de progreso animada automática (`--animate-progreso-historia`), cambio automático entre cinco fotografías reales de Unsplash, pausa al pasar el cursor y texto alineado en el lateral izquierdo.
- **Bonus de animación**: animaciones definidas con `@keyframes` (`entrada`, `subir-lata-izq`, `subir-lata-der`, `entrar-lata` y `progreso-historia`) y registradas como utilidades en `@theme`, respetando `prefers-reduced-motion` con `motion-safe:`.

## Sistema de diseño en `@theme`

Los tokens definidos en `src/index.css` generan utilidades nativas de Tailwind y variables CSS en `:root`:

- **Colores de marca**: `--color-rb-rojo`, `--color-rb-rojo-oscuro`, `--color-rb-rojo-claro`, `--color-rb-azul`, `--color-rb-azul-claro`, `--color-rb-cielo`, `--color-rb-cielo-claro`, `--color-rb-oro`, `--color-rb-plata`, `--color-rb-plata-texto`, `--color-rb-plata-claro`, `--color-rb-grafito`.
- **Superficies y texto (claro / oscuro)**: `--color-superficie`, `--color-superficie-alt`, `--color-borde-claro`, `--color-tinta`, `--color-tinta-suave`, `--color-noche`, `--color-noche-panel`, `--color-noche-borde`, `--color-hielo`, `--color-hielo-suave`.
- **Tipografías**: `--font-display` (`Barlow Condensed`) y `--font-sans` (`Plus Jakarta Sans`).
- **Espaciado, radio y breakpoint**: `--spacing-seccion`, `--radius-tarjeta`, `--breakpoint-3xl`.
- **Animaciones**: `--animate-entrada`, `--animate-subir-lata-izq`, `--animate-subir-lata-der`, `--animate-entrar-lata`, `--animate-progreso-historia`.

## Estructura del proyecto

```text
Mision5/
├── index.html
├── package.json
├── vite.config.js
├── public/
│   └── favicon.svg
└── src/
    ├── assets/
    │   ├── Lata.png
    │   ├── LataBlanca.png
    │   ├── LataNEgra.png
    │   ├── LataRoja.png
    │   ├── LataSinAzucar.png
    │   ├── fotoCaraLata.png
    │   ├── logoRedbull.png
    │   └── playa-verano.png
    ├── components/
    │   ├── Boton.jsx
    │   ├── CintaScroll.jsx
    │   ├── Ediciones.jsx
    │   ├── Footer.jsx
    │   ├── Formula.jsx
    │   ├── Hero.jsx
    │   ├── Momentos.jsx
    │   └── Navbar.jsx
    ├── data/
    │   └── contenido.js
    ├── App.jsx
    ├── index.css
    └── main.jsx
```

## Instalación y comandos

```bash
npm install
npm run dev
npm run build
npm run lint
```

## Declaración de uso de IA

Para la realización de esta práctica se ha utilizado un asistente de inteligencia artificial como apoyo en la estructuración de componentes en React, la definición de tokens CSS-first y animaciones con Tailwind CSS v4, la generación de la fotografía de playa de fondo (`src/assets/playa-verano.png`), la selección de fotografías de verano en Unsplash para el visor de historias, la comprobación de contrastes WCAG AA y la redacción de este documento. Todo el código, el diseño y los resultados han sido revisados y validados por el estudiante.
