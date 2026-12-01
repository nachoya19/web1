# M5 - Pixel Perfect: Landing Page inspirada en Red Bull

Landing page responsive de producto inspirada en Red Bull, maquetada con React 19, Vite y Tailwind CSS v4 CSS-first (sin `tailwind.config.js`).

## Qué incluye

- **Tailwind CSS v4 CSS-first**: `@import "tailwindcss";`, `@custom-variant dark` y tokens propios en `@theme` (`src/index.css`), con `@tailwindcss/vite` en `vite.config.js`.
- **Responsive mobile-first**: adaptada desde 360px a 768px, 1280px y `--breakpoint-3xl` (120rem).
- **Flexbox y Grid**: Flexbox en navegación, cinta horizontal y tablas; CSS Grid por capas (`col-start-1 row-start-1`), galería de cinco latas, expositor, fórmula y pie de página.
- **Modo oscuro**: clase `.dark` en `<html>` persistida en `localStorage`, con contraste verificado para WCAG AA.
- **Bonus de animación**: animaciones con `@keyframes` registradas en `@theme` (`--animate-entrada`, `--animate-subir-lata-izq`, `--animate-subir-lata-der`, `--animate-entrar-lata`, `--animate-progreso-historia`) respetando `prefers-reduced-motion`.

## Comandos

```bash
npm install
npm run dev
npm run build
npm run lint
```

## Uso de IA

Se utilizó un asistente de inteligencia artificial como apoyo para estructurar los componentes React, configurar los tokens CSS-first y animaciones en `@theme`, generar la imagen de playa (`src/assets/playa-verano.png`), verificar contrastes WCAG AA y redactar este documento. Todas las decisiones visuales, la arquitectura final y las correcciones fueron dirigidas y validadas por el estudiante.

## Autopsia

- **Capas del Hero sin hacks de posicionamiento**: la IA propuso inicialmente `absolute left-1/2 -translate-x-1/2` y márgenes negativos (`-mr-28`) para juntar las latas. Se descartó por ser un hack frágil en responsive; se recortó el margen transparente de los PNG y se superpusieron logo y latas con CSS Grid (`col-start-1 row-start-1`) y `gap`.
- **Expositor sin tarjetas de colores genéricas**: se descartaron las tarjetas con bloques de color sólido que generó la IA por parecer una plantilla genérica, sustituyéndolas por un expositor de una sola lata a pantalla completa (`min-h-svh`), degradado diagonal hacia el siguiente modelo y galería inferior en Grid de cinco ediciones.
- **Visor de historias con fotos reales**: se descartaron tanto la línea temporal de solo texto como generar nuevas imágenes con IA; en su lugar se usaron fotografías reales de Unsplash en un visor único apaisado con barra de progreso automática en `@theme`.
