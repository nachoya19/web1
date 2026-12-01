import { useState } from 'react'
import { EDICIONES } from '../data/contenido'

export default function Ediciones() {
  const [unidad, setUnidad] = useState('porLata')

  return (
    <section
      id="ediciones"
      className="bg-superficie py-seccion transition-colors duration-200 dark:bg-noche"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-xl">
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-tinta md:text-4xl dark:text-hielo">
              Dos formas de enfriar el verano
            </h2>
            <p className="mt-3 text-base text-tinta-suave dark:text-hielo-suave">
              Compara la ficha nutricional completa por lata o por cada 100 ml.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Unidad de referencia nutricional"
            className="inline-flex self-start rounded-full border border-borde-claro bg-superficie-alt p-1 dark:border-noche-borde dark:bg-noche-panel"
          >
            <button
              type="button"
              role="tab"
              aria-selected={unidad === 'porLata'}
              onClick={() => setUnidad('porLata')}
              className={`min-h-10 cursor-pointer rounded-full px-4 py-2 text-sm font-semibold transition-colors duration-200 outline-hidden focus-visible:ring-2 focus-visible:ring-rb-rojo dark:focus-visible:ring-rb-cielo-claro ${
                unidad === 'porLata'
                  ? 'bg-rb-azul text-white dark:bg-rb-cielo dark:text-white'
                  : 'text-tinta-suave hover:text-tinta dark:text-hielo-suave dark:hover:text-hielo'
              }`}
            >
              Por lata
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={unidad === 'por100ml'}
              onClick={() => setUnidad('por100ml')}
              className={`min-h-10 cursor-pointer rounded-full px-4 py-2 text-sm font-semibold transition-colors duration-200 outline-hidden focus-visible:ring-2 focus-visible:ring-rb-rojo dark:focus-visible:ring-rb-cielo-claro ${
                unidad === 'por100ml'
                  ? 'bg-rb-azul text-white dark:bg-rb-cielo dark:text-white'
                  : 'text-tinta-suave hover:text-tinta dark:text-hielo-suave dark:hover:text-hielo'
              }`}
            >
              Por 100 ml
            </button>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
          {EDICIONES.map((edicion) => {
            const esAzul = edicion.acento === 'azul'
            const filas = edicion[unidad]

            return (
              <article
                key={edicion.id}
                className={`group flex flex-col justify-between overflow-hidden rounded-tarjeta p-6 text-white transition-colors duration-200 sm:p-8 ${
                  esAzul
                    ? 'bg-rb-azul dark:bg-noche-panel dark:ring-1 dark:ring-noche-borde'
                    : 'bg-rb-cielo dark:bg-noche-cielo dark:ring-1 dark:ring-rb-cielo-claro/30'
                }`}
              >
                <div>
                  <div className="flex items-center justify-center py-4">
                    <img
                      src={edicion.imagen}
                      alt={edicion.alt}
                      className="h-60 w-auto object-contain drop-shadow-2xl motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:-translate-y-2 sm:h-68"
                    />
                  </div>

                  <h3 className="mt-4 text-base font-bold text-white">
                    {edicion.nombre}
                  </h3>
                  <p className="mt-2 text-base text-hielo">{edicion.resumen}</p>
                </div>

                <dl className="mt-6 divide-y divide-white/20 border-t border-white/20">
                  {filas.map((fila) => (
                    <div
                      key={fila.clave}
                      className="flex items-baseline justify-between gap-4 py-3 text-sm"
                    >
                      <dt className="text-hielo">{fila.clave}</dt>
                      <dd className="font-semibold tabular-nums text-white">
                        {fila.valor}
                      </dd>
                    </div>
                  ))}
                </dl>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
