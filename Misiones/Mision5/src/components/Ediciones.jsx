import { EDICIONES } from '../data/contenido'

export default function Ediciones() {
  return (
    <section
      id="ediciones"
      className="border-y border-borde-claro/70 bg-superficie-alt py-seccion transition-colors duration-200 dark:border-noche-borde/70 dark:bg-noche-panel/40"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-tinta md:text-4xl dark:text-hielo">
            Dos formas de activar tu día
          </h2>
          <p className="mt-3 text-base text-tinta-suave dark:text-hielo-suave">
            Elige entre el perfil clásico de 250 ml o la versión Sugarfree de
            355 ml sin azúcares añadidos.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
          {EDICIONES.map((edicion) => {
            const esAzul = edicion.acento === 'azul'
            return (
              <article
                key={edicion.id}
                className="group flex flex-col justify-between overflow-hidden rounded-tarjeta border border-borde-claro bg-superficie transition-colors duration-200 hover:border-rb-azul/50 dark:border-noche-borde dark:bg-noche-panel dark:hover:border-rb-cielo-claro/50"
              >
                <div
                  aria-hidden="true"
                  className={`h-1.5 w-full ${
                    esAzul
                      ? 'bg-rb-azul dark:bg-rb-rojo-claro'
                      : 'bg-rb-cielo dark:bg-rb-cielo-claro'
                  }`}
                />

                <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                  <div>
                    <div className="flex items-center justify-center py-4">
                      <img
                        src={edicion.imagen}
                        alt={edicion.alt}
                        className="h-60 w-auto object-contain drop-shadow-xl motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:-translate-y-2 sm:h-68"
                      />
                    </div>

                    <h3 className="mt-4 text-base font-bold text-tinta dark:text-hielo">
                      {edicion.nombre}
                    </h3>
                    <p className="mt-2 text-base text-tinta-suave dark:text-hielo-suave">
                      {edicion.resumen}
                    </p>
                  </div>

                  <dl className="mt-6 divide-y divide-borde-claro border-t border-borde-claro dark:divide-noche-borde dark:border-noche-borde">
                    {edicion.especificaciones.map((fila) => (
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
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
