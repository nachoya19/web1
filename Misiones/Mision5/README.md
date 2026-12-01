# M5 - Pixel Perfect: Landing Page inspirada en Red Bull

Landing page responsive de producto inspirada en Red Bull, desarrollada con React 19, Vite y Tailwind CSS v4 siguiendo un enfoque utility-first y configuración CSS-first sin archivo `tailwind.config.js`.

## Requisitos cubiertos

- **Configuración CSS-first de Tailwind CSS v4**: uso de `@import "tailwindcss";` y `@theme` en `src/index.css` junto al plugin `@tailwindcss/vite` en `vite.config.js`, sin `tailwind.config.js`.
- **Diseño mobile-first**: maquetación pensada desde 360px hacia tablet (768px) y escritorio (1280px y 1920px con `--breakpoint-3xl`).
- **Flexbox y Grid**: uso de Flexbox en la barra de navegación, filas de especificaciones y controles segmentados; uso de CSS Grid en las secciones de ediciones, fórmula (layout asimétrico de 12 columnas), momentos de consumo y pie de página.
- **Modo oscuro**: activación manual mediante clase `.dark` en `<html>` con `@custom-variant dark (&:where(.dark, .dark *));`, persistencia en `localStorage` y contraste verificado para WCAG AA en ambos temas.
- **Bonus de animación**: animaciones de entrada definidas con `@keyframes` (`entrada` y `entrada-lata`) y registradas como utilidades en `@theme` (`--animate-entrada` y `--animate-entrada-lata`), respetando `prefers-reduced-motion` mediante la variante `motion-safe:`.

## Sistema de diseño en `@theme`

Los tokens definidos en `src/index.css` generan utilidades nativas de Tailwind y variables CSS en `:root`:

- **Colores de marca**: `--color-rb-rojo`, `--color-rb-rojo-oscuro`, `--color-rb-rojo-claro`, `--color-rb-azul`, `--color-rb-cielo`, `--color-rb-cielo-claro`, `--color-rb-oro`.
- **Superficies y texto (claro / oscuro)**: `--color-superficie`, `--color-superficie-alt`, `--color-borde-claro`, `--color-tinta`, `--color-tinta-suave`, `--color-noche`, `--color-noche-panel`, `--color-noche-borde`, `--color-hielo`, `--color-hielo-suave`.
- **Tipografías**: `--font-display` (`Barlow Condensed`) y `--font-sans` (`Plus Jakarta Sans`).
- **Espaciado, radio y breakpoint**: `--spacing-seccion`, `--radius-tarjeta`, `--breakpoint-3xl`.
- **Animaciones**: `--animate-entrada`, `--animate-entrada-lata`.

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
    │   └── logoRedbull.png
    ├── components/
    │   ├── Boton.jsx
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

Para la realización de esta práctica se ha utilizado un asistente de inteligencia artificial como apoyo en la estructuración de componentes en React, la definición de tokens CSS-first con Tailwind CSS v4, la comprobación de contrastes WCAG AA y la redacción de este documento. Todo el código, el diseño y los resultados han sido revisados y validados por el estudiante.
