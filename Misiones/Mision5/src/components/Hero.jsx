import { useState } from 'react'
import { EDICIONES } from '../data/contenido'
import Boton from './Boton'

export default function Hero() {
  const [indiceActivo, setIndiceActivo] = useState(0)
  const edicionActiva = EDICIONES[indiceActivo]
  const esOriginal = edicionActiva.id === 'original'

  return (
    <section
      id="inicio"
      className="relative overflow-x-clip bg-linear-to-b from-superficie via-superficie-alt to-superficie pt-10 pb-16 sm:pt-14 sm:pb-20 dark:from-noche dark:via-noche-panel dark:to-noche"
    >
      {/* Plano geométrico diagonal inspirado en el diseño de la lata */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-y-0 right-0 w-full sm:w-3/5 -skew-x-12 translate-x-1/4 transition-colors duration-300 ${
          esOriginal
            ? 'bg-rb-azul/6 dark:bg-rb-azul/35'
            : 'bg-rb-cielo/10 dark:bg-rb-cielo/20'
        }`}
      />

      <div className="relative mx-auto flex max-w-6xl flex-col items-center px-4 text-center sm:px-6 lg:px-8">
        <h1 className="motion-safe:animate-entrada font-display text-5xl font-extrabold uppercase tracking-tight leading-[0.94] text-tinta sm:text-7xl lg:text-8xl 3xl:text-9xl dark:text-hielo">
          Vitaliza cuerpo y mente
        </h1>

        <p className="motion-safe:animate-entrada mt-5 max-w-xl text-base text-tinta-suave dark:text-hielo-suave">
          Bebida funcional ligeramente carbonatada con cafeína, taurina y
          vitaminas del grupo B, en edición Original y Sugarfree.
        </p>

        <div className="motion-safe:animate-entrada mt-7 flex flex-col items-center gap-5 sm:flex-row sm:gap-6">
          <Boton href="#ediciones">Explorar ediciones</Boton>

          <div
            role="tablist"
            aria-label="Seleccionar edición destacada"
            className="inline-flex rounded-full border border-borde-claro bg-superficie-alt p-1 dark:border-noche-borde dark:bg-noche"
          >
            {EDICIONES.map((edicion, indice) => {
              const seleccionada = indice === indiceActivo
              return (
                <button
                  key={edicion.id}
                  type="button"
                  role="tab"
                  aria-selected={seleccionada}
                  onClick={() => setIndiceActivo(indice)}
                  className={`min-h-10 cursor-pointer rounded-full px-4 py-2 text-sm font-semibold transition-colors duration-200 outline-hidden focus-visible:ring-2 focus-visible:ring-rb-rojo dark:focus-visible:ring-rb-cielo-claro ${
                    seleccionada
                      ? 'bg-rb-azul text-white dark:bg-rb-cielo dark:text-white'
                      : 'text-tinta-suave hover:text-tinta dark:text-hielo-suave dark:hover:text-hielo'
                  }`}
                >
                  {edicion.etiquetaCorta}
                </button>
              )
            })}
          </div>
        </div>

        <div className="relative mt-10 flex w-full max-w-lg items-center justify-center sm:mt-12">
          <div
            aria-hidden="true"
            className={`absolute size-64 rounded-full blur-3xl transition-colors duration-300 sm:size-80 ${
              esOriginal
                ? 'bg-rb-azul/20 dark:bg-rb-cielo-claro/20'
                : 'bg-rb-cielo/25 dark:bg-rb-cielo-claro/25'
            }`}
          />
          <img
            key={edicionActiva.id}
            src={edicionActiva.imagen}
            alt={edicionActiva.alt}
            className="motion-safe:animate-entrada-lata relative z-10 h-72 w-auto object-contain drop-shadow-2xl sm:h-96"
          />
        </div>
      </div>
    </section>
  )
}
