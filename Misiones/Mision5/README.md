# M5 - Pixel Perfect: Landing Page inspirada en Red Bull

Landing page responsive de producto inspirada en Red Bull con enfoque veraniego, desarrollada con React 19, Vite y Tailwind CSS v4 siguiendo una configuración CSS-first sin archivo `tailwind.config.js`.

## Requisitos cubiertos

- **Configuración CSS-first de Tailwind CSS v4**: uso de `@import "tailwindcss";`, `@theme` y `@utility scrollbar-hidden` en `src/index.css` junto al plugin `@tailwindcss/vite` en `vite.config.js`, sin `tailwind.config.js`.
- **Diseño mobile-first**: maquetación pensada desde 360px hacia tablet (768px) y escritorio (1280px y 1920px con `--breakpoint-3xl`).
- **Flexbox y Grid**: uso de Flexbox en la barra de navegación fija adaptativa, filas nutricionales, cinta tipográfica horizontal y carril de scroll horizontal; uso de CSS Grid en las secciones de ediciones, fórmula (layout asimétrico de 12 columnas) y pie de página.
- **Modo oscuro**: activación manual mediante clase `.dark` en `<html>` con `@custom-variant dark (&:where(.dark, .dark *));`, persistencia en `localStorage` y contraste verificado para WCAG AA en ambos temas.
- **Efectos de scroll horizontal**: separación lateral de ambas latas en la cabecera al hacer scroll vertical, cinta tipográfica horizontal sincronizada con el desplazamiento y carril interactivo con scroll-snap y barra de progreso en la sección de verano.
- **Bonus de animación**: animaciones de entrada definidas con `@keyframes` (`entrada`, `subir-lata-izq` y `subir-lata-der`) y registradas como utilidades en `@theme` (`--animate-entrada`, `--animate-subir-lata-izq` y `--animate-subir-lata-der`), haciendo emerger ambas latas desde abajo hacia arriba sobre la fotografía de playa y respetando `prefers-reduced-motion` con `motion-safe:`.

## Sistema de diseño en `@theme`

Los tokens definidos en `src/index.css` generan utilidades nativas de Tailwind y variables CSS en `:root`:

- **Colores de marca**: `--color-rb-rojo`, `--color-rb-rojo-oscuro`, `--color-rb-rojo-claro`, `--color-rb-azul`, `--color-rb-cielo`, `--color-rb-cielo-claro`, `--color-rb-oro`.
- **Superficies y texto (claro / oscuro)**: `--color-superficie`, `--color-superficie-alt`, `--color-borde-claro`, `--color-tinta`, `--color-tinta-suave`, `--color-noche`, `--color-noche-panel`, `--color-noche-borde`, `--color-hielo`, `--color-hielo-suave`.
- **Tipografías**: `--font-display` (`Barlow Condensed`) y `--font-sans` (`Plus Jakarta Sans`).
- **Espaciado, radio y breakpoint**: `--spacing-seccion`, `--radius-tarjeta`, `--breakpoint-3xl`.
- **Animaciones**: `--animate-entrada`, `--animate-subir-lata-izq`, `--animate-subir-lata-der`.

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

Para la realización de esta práctica se ha utilizado un asistente de inteligencia artificial como apoyo en la estructuración de componentes en React, la definición de tokens CSS-first y animaciones con Tailwind CSS v4, la generación de la fotografía de playa de fondo (`src/assets/playa-verano.png`), la comprobación de contrastes WCAG AA y la redacción de este documento. Todo el código, el diseño y los resultados han sido revisados y validados por el estudiante.
