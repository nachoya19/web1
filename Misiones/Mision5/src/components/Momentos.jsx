import { useEffect, useRef, useState } from 'react'
import { MOMENTOS } from '../data/contenido'

export default function Momentos() {
  const carrilRef = useRef(null)
  const [progreso, setProgreso] = useState(0)
  const [puedeIzquierda, setPuedeIzquierda] = useState(false)
  const [puedeDerecha, setPuedeDerecha] = useState(true)

  function actualizarEstadoCarril() {
    const el = carrilRef.current
    if (!el) return
    const maxScroll = el.scrollWidth - el.clientWidth
    if (maxScroll <= 0) {
      setProgreso(1)
      setPuedeIzquierda(false)
      setPuedeDerecha(false)
      return
    }
    setProgreso(el.scrollLeft / maxScroll)
    setPuedeIzquierda(el.scrollLeft > 4)
    setPuedeDerecha(el.scrollLeft < maxScroll - 4)
  }

  useEffect(() => {
    actualizarEstadoCarril()
    window.addEventListener('resize', actualizarEstadoCarril, { passive: true })
    return () => window.removeEventListener('resize', actualizarEstadoCarril)
  }, [])

  function desplazar(direccion) {
    const el = carrilRef.current
    if (!el) return
    const reducir = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    el.scrollBy({
      left: direccion * 360,
      behavior: reducir ? 'auto' : 'smooth',
    })
  }

  return (
    <section
      id="momentos"
      className="bg-superficie py-seccion transition-colors duration-200 dark:bg-noche"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-xl">
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-tinta md:text-4xl dark:text-hielo">
              Del primer baño al último atardecer
            </h2>
            <p className="mt-3 text-base text-tinta-suave dark:text-hielo-suave">
              Desliza horizontalmente para recorrer cinco momentos clave del
              verano.
            </p>
          </div>

          <div className="flex items-center gap-2 self-start sm:self-end">
            <button
              type="button"
              onClick={() => desplazar(-1)}
              disabled={!puedeIzquierda}
              aria-label="Desplazar hacia la izquierda"
              className="inline-flex size-11 cursor-pointer items-center justify-center rounded-full border border-borde-claro text-tinta transition-colors duration-200 hover:border-tinta disabled:cursor-not-allowed disabled:opacity-40 outline-hidden focus-visible:ring-2 focus-visible:ring-rb-rojo dark:border-noche-borde dark:text-hielo dark:hover:border-hielo dark:focus-visible:ring-rb-oro"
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
              onClick={() => desplazar(1)}
              disabled={!puedeDerecha}
              aria-label="Desplazar hacia la derecha"
              className="inline-flex size-11 cursor-pointer items-center justify-center rounded-full border border-borde-claro text-tinta transition-colors duration-200 hover:border-tinta disabled:cursor-not-allowed disabled:opacity-40 outline-hidden focus-visible:ring-2 focus-visible:ring-rb-rojo dark:border-noche-borde dark:text-hielo dark:hover:border-hielo dark:focus-visible:ring-rb-oro"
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

        <div
          ref={carrilRef}
          onScroll={actualizarEstadoCarril}
          tabIndex={0}
          role="region"
          aria-label="Momentos de verano"
          className="scrollbar-hidden mt-10 flex snap-x snap-mandatory gap-8 overflow-x-auto scroll-smooth pb-6 outline-hidden focus-visible:ring-2 focus-visible:ring-rb-rojo dark:focus-visible:ring-rb-oro"
        >
          {MOMENTOS.map((momento) => (
            <article
              key={momento.id}
              className="w-[80vw] shrink-0 snap-start border-t border-borde-claro pt-6 sm:w-[22rem] lg:w-[24rem] dark:border-noche-borde"
            >
              <p className="text-sm font-semibold tabular-nums text-rb-rojo dark:text-rb-oro">
                {momento.franja}
              </p>
              <h3 className="mt-3 text-base font-bold text-tinta dark:text-hielo">
                {momento.titulo}
              </h3>
              <p className="mt-2 text-base text-tinta-suave dark:text-hielo-suave">
                {momento.descripcion}
              </p>
            </article>
          ))}
        </div>

        <div
          aria-hidden="true"
          className="mt-2 h-px w-full bg-borde-claro dark:bg-noche-borde"
        >
          <div
            style={{ width: `${Math.max(20, Math.round(progreso * 100))}%` }}
            className="h-0.5 bg-rb-rojo transition-[width] duration-150 dark:bg-rb-oro"
          />
        </div>
      </div>
    </section>
  )
}
