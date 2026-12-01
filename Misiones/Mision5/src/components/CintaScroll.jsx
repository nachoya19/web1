import { useEffect, useState } from 'react'
import { FRASES_CINTA } from '../data/contenido'

export default function CintaScroll() {
  const [desplazamiento, setDesplazamiento] = useState(0)

  useEffect(() => {
    const reducirMovimiento = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    )
    if (reducirMovimiento.matches) {
      return
    }

    let rafId = 0

    function actualizar() {
      rafId = 0
      setDesplazamiento((window.scrollY * 0.28) % 900)
    }

    function alHacerScroll() {
      if (!rafId) {
        rafId = window.requestAnimationFrame(actualizar)
      }
    }

    actualizar()
    window.addEventListener('scroll', alHacerScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', alHacerScroll)
      if (rafId) {
        window.cancelAnimationFrame(rafId)
      }
    }
  }, [])

  return (
    <div
      aria-hidden="true"
      className="overflow-x-clip border-y border-borde-claro bg-superficie py-5 transition-colors duration-200 dark:border-noche-borde dark:bg-noche"
    >
      <div
        style={{ transform: `translate3d(${-desplazamiento}px, 0, 0)` }}
        className="flex w-max items-center gap-8 whitespace-nowrap will-change-transform"
      >
        {[0, 1, 2].map((copia) => (
          <div key={copia} className="flex items-center gap-8">
            {FRASES_CINTA.map((frase, indice) => (
              <span
                key={`${copia}-${frase}`}
                className="flex items-center gap-8 font-display text-4xl font-extrabold uppercase tracking-tight sm:text-5xl lg:text-6xl"
              >
                <span
                  className={
                    indice % 2 === 0
                      ? 'text-tinta dark:text-hielo'
                      : 'text-tinta-suave dark:text-hielo-suave'
                  }
                >
                  {frase}
                </span>
                <span className="text-rb-rojo dark:text-rb-rojo-claro">·</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
