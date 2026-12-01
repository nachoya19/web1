import { useState } from 'react'
import { MOMENTOS } from '../data/contenido'

export default function Momentos() {
  const [indiceActivo, setIndiceActivo] = useState(0)
  const [pausado, setPausado] = useState(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  const [enHover, setEnHover] = useState(false)

  const estaPausado = pausado || enHover
  const historiaActual = MOMENTOS[indiceActivo]

  function irA(nuevoIndice) {
    const total = MOMENTOS.length
    setIndiceActivo(((nuevoIndice % total) + total) % total)
  }

  function avanzarHistoria() {
    setIndiceActivo((prev) => (prev + 1) % MOMENTOS.length)
  }

  return (
    <section
      id="momentos"
      className="bg-superficie py-seccion transition-colors duration-200 dark:bg-noche"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-xl">
          <h2 className="font-display text-4xl font-extrabold tracking-tight text-tinta md:text-5xl dark:text-hielo">
            Historias de verano
          </h2>
        </div>

        <div
          onMouseEnter={() => setEnHover(true)}
          onMouseLeave={() => setEnHover(false)}
          role="region"
          aria-label="Visor de historias de verano"
          className="relative mt-8 flex min-h-[26rem] flex-col justify-between overflow-hidden rounded-tarjeta bg-noche shadow-xl sm:min-h-[28rem] md:aspect-[16/9] lg:aspect-[21/10]"
        >
          <img
            key={historiaActual.id}
            src={historiaActual.imagen}
            alt={historiaActual.alt}
            className="motion-safe:animate-entrada absolute inset-0 h-full w-full object-cover object-center"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/85 via-black/45 to-black/30 md:bg-linear-to-r md:from-black/85 md:via-black/50 md:to-transparent"
          />

          <div className="relative z-10 p-4 sm:p-6 lg:p-8">
            <div className="flex gap-2">
              {MOMENTOS.map((item, indice) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => irA(indice)}
                  aria-label={`Ver historia ${item.franja}`}
                  aria-current={indice === indiceActivo ? 'true' : undefined}
                  className="flex h-6 flex-1 cursor-pointer items-center outline-hidden focus-visible:ring-2 focus-visible:ring-white"
                >
                  <span className="block h-1 w-full overflow-hidden rounded-full bg-white/30">
                    {indice < indiceActivo && (
                      <span className="block h-full w-full bg-white" />
                    )}
                    {indice === indiceActivo && (
                      <span
                        key={indiceActivo}
                        onAnimationEnd={avanzarHistoria}
                        style={{
                          animationPlayState: estaPausado ? 'paused' : 'running',
                        }}
                        className="motion-safe:animate-progreso-historia block h-full w-full origin-left bg-white"
                      />
                    )}
                  </span>
                </button>
              ))}
            </div>

            <div className="mt-3 flex items-center justify-between gap-4">
              <p className="text-base font-semibold tabular-nums text-white drop-shadow-xs">
                {historiaActual.franja}
              </p>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setPausado((prev) => !prev)}
                  aria-pressed={pausado}
                  aria-label={
                    pausado ? 'Reanudar historias' : 'Pausar historias'
                  }
                  className="inline-flex size-11 cursor-pointer items-center justify-center rounded-full bg-black/45 text-white backdrop-blur-xs transition-colors duration-200 hover:bg-black/70 outline-hidden focus-visible:ring-2 focus-visible:ring-white"
                >
                  {pausado ? (
                    <svg
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="size-4"
                      aria-hidden="true"
                    >
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  ) : (
                    <svg
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="size-4"
                      aria-hidden="true"
                    >
                      <path d="M6 5h4v14H6zm8 0h4v14h-4z" />
                    </svg>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => irA(indiceActivo - 1)}
                  aria-label="Historia anterior"
                  className="inline-flex size-11 cursor-pointer items-center justify-center rounded-full bg-black/45 text-white backdrop-blur-xs transition-colors duration-200 hover:bg-black/70 outline-hidden focus-visible:ring-2 focus-visible:ring-white"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="size-5"
                    aria-hidden="true"
                  >
                    <path d="m15 18-6-6 6-6" />
                  </svg>
                </button>

                <button
                  type="button"
                  onClick={() => irA(indiceActivo + 1)}
                  aria-label="Historia siguiente"
                  className="inline-flex size-11 cursor-pointer items-center justify-center rounded-full bg-black/45 text-white backdrop-blur-xs transition-colors duration-200 hover:bg-black/70 outline-hidden focus-visible:ring-2 focus-visible:ring-white"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="size-5"
                    aria-hidden="true"
                  >
                    <path d="m9 18 6-6-6-6" />
                  </svg>
                </button>
              </div>
            </div>
          </div>

          <div className="relative z-10 mt-auto max-w-md p-5 sm:p-8 lg:p-10">
            <h3 className="font-display text-4xl font-extrabold tracking-tight text-white drop-shadow-xs md:text-5xl">
              {historiaActual.titulo}
            </h3>
            <p className="mt-3 text-lg text-white/95 drop-shadow-xs">
              {historiaActual.descripcion}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
