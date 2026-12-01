import fotoCaraLata from '../assets/fotoCaraLata.png'
import { INGREDIENTES } from '../data/contenido'

export default function Formula() {
  return (
    <section
      id="formula"
      className="border-y border-borde-claro/70 bg-superficie-alt py-seccion transition-colors duration-200 dark:border-noche-borde/70 dark:bg-noche-panel/40"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        <div className="flex flex-col items-center lg:col-span-5">
          <div className="relative flex items-center justify-center">
            <div
              aria-hidden="true"
              className="absolute size-56 rounded-full bg-rb-cielo/15 blur-2xl dark:bg-rb-cielo-claro/20 sm:size-68"
            />
            <img
              src={fotoCaraLata}
              alt="Vista superior de la anilla azul con el toro troquelado de Red Bull"
              className="relative size-56 rounded-full object-contain drop-shadow-2xl motion-safe:transition-transform motion-safe:duration-500 motion-safe:hover:rotate-6 sm:size-68"
            />
          </div>
          <p className="mt-4 text-center text-sm text-tinta-suave dark:text-hielo-suave">
            Anilla troquelada sobre tapa metálica refrigerada
          </p>
        </div>

        <div className="lg:col-span-7">
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-tinta md:text-4xl dark:text-hielo">
            Qué hay dentro de cada lata
          </h2>
          <p className="mt-3 max-w-prose text-base text-tinta-suave dark:text-hielo-suave">
            Una combinación precisa de ingredientes funcionales pensada para
            ofrecer claridad y consistencia en cada toma.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {INGREDIENTES.map((item) => (
              <div
                key={item.id}
                className="border-t border-borde-claro pt-4 dark:border-noche-borde"
              >
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="text-base font-bold text-tinta dark:text-hielo">
                    {item.titulo}
                  </h3>
                  <span className="shrink-0 text-sm font-semibold tabular-nums text-rb-rojo dark:text-rb-rojo-claro">
                    {item.dato}
                  </span>
                </div>
                <p className="mt-2 text-base text-tinta-suave dark:text-hielo-suave">
                  {item.descripcion}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
