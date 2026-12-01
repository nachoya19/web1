import { useEffect, useRef, useState } from 'react'
import { EDICIONES } from '../data/contenido'

export default function Ediciones() {
  const seccionRef = useRef(null)
  const [indiceActivo, setIndiceActivo] = useState(0)
  const [unidad, setUnidad] = useState('porLata')

  const edicionActual = EDICIONES[indiceActivo]
  const indiceSiguiente = (indiceActivo + 1) % EDICIONES.length
  const siguienteEdicion = EDICIONES[indiceSiguiente]
  const filas = edicionActual[unidad]

  useEffect(() => {
    let rafId = 0

    function actualizarPorScroll() {
      rafId = 0
      const el = seccionRef.current
      if (!el) return
      const recorrido = el.offsetHeight - window.innerHeight
      if (recorrido <= 40) return

      const top = -el.getBoundingClientRect().top
      const progreso = Math.min(1, Math.max(0, top / recorrido))
      const nuevoIndice = Math.min(
        EDICIONES.length - 1,
        Math.floor(progreso * EDICIONES.length),
      )
      setIndiceActivo((prev) => (prev === nuevoIndice ? prev : nuevoIndice))
    }

    function alHacerScroll() {
      if (!rafId) {
        rafId = window.requestAnimationFrame(actualizarPorScroll)
      }
    }

    window.addEventListener('scroll', alHacerScroll, { passive: true })
    window.addEventListener('resize', alHacerScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', alHacerScroll)
      window.removeEventListener('resize', alHacerScroll)
      if (rafId) {
        window.cancelAnimationFrame(rafId)
      }
    }
  }, [])

  function irA(nuevoIndice) {
    const total = EDICIONES.length
    const objetivo = ((nuevoIndice % total) + total) % total
    setIndiceActivo(objetivo)

    const el = seccionRef.current
    if (!el) return
    const recorrido = el.offsetHeight - window.innerHeight
    if (recorrido > 40) {
      const topSeccion = el.getBoundingClientRect().top + window.scrollY
      const destino = topSeccion + ((objetivo + 0.5) / total) * recorrido
      const reducir = window.matchMedia(
        '(prefers-reduced-motion: reduce)',
      ).matches
      window.scrollTo({
        top: destino,
        behavior: reducir ? 'auto' : 'smooth',
      })
    }
  }

  return (
    <section
      id="ediciones"
      ref={seccionRef}
      className="relative overflow-x-clip border-b border-borde-claro bg-superficie transition-colors duration-200 lg:min-h-[300svh] dark:border-noche-borde dark:bg-noche"
    >
      <div className="grid min-h-svh overflow-hidden lg:sticky lg:top-0">
        {/* Degradado diagonal desde abajo a la derecha hacia arriba a la izquierda con el color del siguiente modelo */}
        <div
          aria-hidden="true"
          className={`pointer-events-none col-start-1 row-start-1 bg-linear-to-tl transition-colors duration-500 ${siguienteEdicion.gradienteDerecha}`}
        />

        <div className="relative z-10 col-start-1 row-start-1 mx-auto flex w-full max-w-6xl flex-col justify-between gap-6 px-4 pt-20 pb-8 sm:px-6 sm:pt-24 sm:pb-10 lg:px-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-xl">
              <h2 className="font-display text-4xl font-extrabold tracking-tight text-tinta md:text-5xl dark:text-hielo">
                Cinco ediciones, una fórmula
              </h2>
              <p className="mt-2 text-lg text-tinta-suave dark:text-hielo-suave">
                Desliza para recorrer la gama completa o elige una lata abajo.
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
                className={`min-h-10 cursor-pointer rounded-full px-4 py-2 text-base font-semibold transition-colors duration-200 outline-hidden focus-visible:ring-2 focus-visible:ring-rb-rojo dark:focus-visible:ring-rb-cielo-claro ${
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
                className={`min-h-10 cursor-pointer rounded-full px-4 py-2 text-base font-semibold transition-colors duration-200 outline-hidden focus-visible:ring-2 focus-visible:ring-rb-rojo dark:focus-visible:ring-rb-cielo-claro ${
                  unidad === 'por100ml'
                    ? 'bg-tinta text-white dark:bg-hielo dark:text-noche'
                    : 'text-tinta-suave hover:text-tinta dark:text-hielo-suave dark:hover:text-hielo'
                }`}
              >
                Por 100 ml
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12 lg:gap-12">
            <div className="flex items-center justify-center md:col-span-5">
              <img
                key={edicionActual.id}
                src={edicionActual.imagen}
                alt={edicionActual.alt}
                className="motion-safe:animate-entrar-lata h-96 max-h-[40rem] w-auto object-contain drop-shadow-[0_28px_42px_rgba(7,17,36,0.36)] sm:h-[30rem] lg:h-[54svh] xl:h-[58svh]"
              />
            </div>

            <div className="md:col-span-7">
              <h3
                className={`font-display text-4xl font-extrabold tracking-tight transition-colors duration-300 md:text-5xl ${edicionActual.colorTitulo}`}
              >
                {edicionActual.nombre}
              </h3>
              <p className="mt-3 max-w-xl text-lg text-tinta-suave dark:text-hielo-suave">
                {edicionActual.resumen}
              </p>

              <dl className="mt-6 divide-y divide-borde-claro border-y border-borde-claro dark:divide-noche-borde dark:border-noche-borde">
                <div className="flex items-baseline justify-between gap-4 py-3 text-base">
                  <dt className="text-tinta-suave dark:text-hielo-suave">
                    Formato
                  </dt>
                  <dd className="font-semibold tabular-nums text-tinta dark:text-hielo">
                    {edicionActual.formato}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 py-3 text-base">
                  <dt className="text-tinta-suave dark:text-hielo-suave">
                    Perfil
                  </dt>
                  <dd className="font-semibold text-tinta dark:text-hielo">
                    {edicionActual.sabor}
                  </dd>
                </div>
                {filas.map((fila) => (
                  <div
                    key={fila.clave}
                    className="flex items-baseline justify-between gap-4 py-3 text-base"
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
          </div>

          <nav
            aria-label="Galería de ediciones"
            className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5"
          >
            {EDICIONES.map((edicion, indice) => {
              const activa = indice === indiceActivo

              return (
                <button
                  key={edicion.id}
                  type="button"
                  onClick={() => irA(indice)}
                  aria-current={activa ? 'true' : undefined}
                  className={`group flex cursor-pointer items-center gap-3 rounded-tarjeta border px-3 py-3 text-left backdrop-blur-xs transition-colors duration-200 outline-hidden focus-visible:ring-2 focus-visible:ring-rb-rojo dark:focus-visible:ring-rb-oro ${
                    activa
                      ? 'border-rb-rojo bg-superficie-alt dark:border-rb-oro dark:bg-noche-panel'
                      : 'border-borde-claro/80 bg-superficie-alt/80 hover:border-tinta-suave dark:border-noche-borde/80 dark:bg-noche-panel/80 dark:hover:border-hielo-suave'
                  }`}
                >
                  <img
                    src={edicion.imagen}
                    alt=""
                    aria-hidden="true"
                    className="h-14 w-auto shrink-0 object-contain motion-safe:transition-transform motion-safe:duration-200 motion-safe:group-hover:-translate-y-1 sm:h-16"
                  />
                  <div className="min-w-0">
                    <p className="truncate text-base font-semibold text-tinta dark:text-hielo">
                      {edicion.sabor}
                    </p>
                    <p className="text-base tabular-nums text-tinta-suave dark:text-hielo-suave">
                      {edicion.formato}
                    </p>
                  </div>
                </button>
              )
            })}
          </nav>
        </div>
      </div>
    </section>
  )
}
