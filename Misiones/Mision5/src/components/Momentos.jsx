import { MOMENTOS } from '../data/contenido'

export default function Momentos() {
  return (
    <section
      id="momentos"
      className="bg-superficie py-seccion transition-colors duration-200 dark:bg-noche"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        <div className="lg:col-span-4">
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-tinta md:text-4xl dark:text-hielo">
            Del primer baño al último atardecer
          </h2>
          <p className="mt-3 text-base text-tinta-suave dark:text-hielo-suave">
            Tres franjas del día pensadas para acompañarte cuando el ritmo de
            verano no baja.
          </p>
        </div>

        <div className="divide-y divide-borde-claro border-y border-borde-claro lg:col-span-8 dark:divide-noche-borde dark:border-noche-borde">
          {MOMENTOS.map((momento) => (
            <article
              key={momento.id}
              className="grid grid-cols-1 items-baseline gap-2 py-6 sm:grid-cols-12 sm:gap-6"
            >
              <p className="text-sm font-semibold text-rb-rojo sm:col-span-4 dark:text-rb-oro">
                {momento.franja}
              </p>
              <div className="sm:col-span-8">
                <h3 className="text-base font-bold text-tinta dark:text-hielo">
                  {momento.titulo}
                </h3>
                <p className="mt-2 text-base text-tinta-suave dark:text-hielo-suave">
                  {momento.descripcion}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
