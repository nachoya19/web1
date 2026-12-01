import { useEffect, useState } from 'react'
import lataOriginal from '../assets/Lata.png'
import lataSinAzucar from '../assets/LataSinAzucar.png'
import logoRedbull from '../assets/logoRedbull.png'
import playaVerano from '../assets/playa-verano.png'
import Boton from './Boton'

export default function Hero() {
  const [separacion, setSeparacion] = useState(0)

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
      const desplazamiento = Math.min(76, Math.max(0, window.scrollY * 0.18))
      setSeparacion(desplazamiento)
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
    <section
      id="inicio"
      className="relative flex min-h-svh flex-col justify-between overflow-hidden pt-24 sm:pt-28"
    >
      <img
        src={playaVerano}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center transition-[filter] duration-300 dark:brightness-55 dark:contrast-110"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-linear-to-b from-black/50 via-black/10 to-transparent dark:from-noche/80 dark:via-noche/35 dark:to-noche/75"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-center px-4 text-center sm:px-6 lg:px-8">
        <h1 className="motion-safe:animate-entrada font-display text-6xl font-extrabold uppercase tracking-[-0.03em] leading-[0.88] text-white drop-shadow-md sm:text-8xl lg:text-[9rem] 3xl:text-[10.5rem]">
          Te da alas
        </h1>

        <p className="motion-safe:animate-entrada mt-4 max-w-lg text-base font-medium text-white drop-shadow-xs">
          Original de 250 ml y Sugarfree de 355 ml. Frías, ligeras y listas para
          el verano.
        </p>

        <div className="motion-safe:animate-entrada mt-6">
          <Boton href="#ediciones">Ver las dos ediciones</Boton>
        </div>
      </div>

      <div className="relative z-10 mx-auto mt-4 flex w-full items-end justify-center overflow-visible sm:mt-6">
        <div
          aria-hidden="true"
          style={{
            transform: `translate3d(0, ${-separacion * 0.55}px, 0) scale(${1 + separacion * 0.002})`,
          }}
          className="pointer-events-none absolute top-4 left-1/2 z-0 -translate-x-1/2 will-change-transform sm:top-6 lg:top-8"
        >
          <img
            src={logoRedbull}
            alt=""
            className="motion-safe:animate-entrada w-60 max-w-[78vw] object-contain drop-shadow-[0_10px_28px_rgba(7,17,36,0.4)] sm:w-88 lg:w-[30rem] xl:w-[34rem] dark:brightness-110"
          />
        </div>

        <div
          style={{ transform: `translate3d(${-separacion}px, 0, 0)` }}
          className="relative z-10 -mr-28 -mb-8 will-change-transform sm:-mr-36 sm:-mb-12 lg:-mr-44 lg:-mb-16 xl:-mr-52"
        >
          <img
            src={lataOriginal}
            alt="Lata fría de Red Bull Energy Drink original de 250 ml"
            className="motion-safe:animate-subir-lata-izq block h-[23rem] w-auto max-w-none shrink-0 -rotate-6 object-contain drop-shadow-[0_28px_40px_rgba(7,17,36,0.5)] sm:h-[31rem] lg:h-[38rem] xl:h-[42rem]"
          />
        </div>

        <div
          style={{ transform: `translate3d(${separacion}px, 0, 0)` }}
          className="relative z-10 -ml-28 -mb-8 will-change-transform sm:-ml-36 sm:-mb-12 lg:-ml-44 lg:-mb-16 xl:-ml-52"
        >
          <img
            src={lataSinAzucar}
            alt="Lata fría de Red Bull Sugarfree de 355 ml"
            className="motion-safe:animate-subir-lata-der block h-[25rem] w-auto max-w-none shrink-0 rotate-6 object-contain drop-shadow-[0_28px_40px_rgba(7,17,36,0.5)] sm:h-[34rem] lg:h-[42rem] xl:h-[46rem]"
          />
        </div>
      </div>
    </section>
  )
}
