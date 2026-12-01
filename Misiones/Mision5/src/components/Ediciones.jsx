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
            className="inline-flex self-start rounded-full border border-borde-claro bg-superficie-alt p-1 dark:border-noche-borde dark:bg-noche"
          >
            <button
              type="button"
              role="tab"
              aria-selected={unidad === 'porLata'}
              onClick={() => setUnidad('porLata')}
              className={`min-h-10 cursor-pointer rounded-full px-4 py-2 text-sm font-semibold transition-colors duration-200 outline-hidden focus-visible:ring-2 focus-visible:ring-rb-rojo dark:focus-visible:ring-rb-cielo-claro ${
                unidad === 'porLata'
                  ? 'bg-tinta text-white dark:bg-hielo dark:text-noche'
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
                  ? 'bg-tinta text-white dark:bg-hielo dark:text-noche'
                  : 'text-tinta-suave hover:text-tinta dark:text-hielo-suave dark:hover:text-hielo'
              }`}
            >
              Por 100 ml
            </button>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 divide-y divide-borde-claro border-y border-borde-claro md:grid-cols-2 md:divide-x md:divide-y-0 dark:divide-noche-borde dark:border-noche-borde">
          {EDICIONES.map((edicion) => {
            const filas = edicion[unidad]

            return (
              <article
                key={edicion.id}
                className="group flex flex-col justify-between py-10 md:px-10 md:first:pl-0 md:last:pr-0"
              >
                <div>
                  <div className="flex items-center justify-center py-4">
                    <img
                      src={edicion.imagen}
                      alt={edicion.alt}
                      className="h-80 w-auto object-contain drop-shadow-2xl motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:-translate-y-2 sm:h-[26rem] lg:h-[30rem]"
                    />
                  </div>

                  <h3 className="mt-6 text-base font-bold text-tinta dark:text-hielo">
                    {edicion.nombre}
                  </h3>
                  <p className="mt-2 text-base text-tinta-suave dark:text-hielo-suave">
                    {edicion.resumen}
                  </p>
                </div>

                <dl className="mt-6 divide-y divide-borde-claro border-t border-borde-claro dark:divide-noche-borde dark:border-noche-borde">
                  {filas.map((fila) => (
                    <div
                      key={fila.clave}
                      className="flex items-baseline justify-between gap-4 py-3 text-sm"
                    >
                      <dt className="text-tinta-suave dark:text-hielo-suave">
                        {fila.clave}
                      </dt>
                      <dd className="font-semibold tabular-nums text-tinta dark:text-hielo">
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
