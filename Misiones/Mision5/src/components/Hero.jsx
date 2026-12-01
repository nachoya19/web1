import { useEffect, useRef, useState } from 'react'
import lataOriginal from '../assets/Lata.png'
import lataSinAzucar from '../assets/LataSinAzucar.png'
import logoRedbull from '../assets/logoRedbull.png'
import playaVerano from '../assets/playa-verano.png'
import Boton from './Boton'

export default function Hero() {
  const heroRef = useRef(null)
  const [progreso, setProgreso] = useState(0)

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
      const el = heroRef.current
      if (!el) return
      const recorrido = el.offsetHeight - window.innerHeight
      if (recorrido <= 0) return

      const top = -el.getBoundingClientRect().top
      const nuevo = Math.min(1, Math.max(0, top / recorrido))
      setProgreso((prev) => (Math.abs(prev - nuevo) < 0.002 ? prev : nuevo))
    }

    function alHacerScroll() {
      if (!rafId) {
        rafId = window.requestAnimationFrame(actualizar)
      }
    }

    actualizar()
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

  return (
    <section
      id="inicio"
      ref={heroRef}
      className="relative min-h-[210svh] overflow-x-clip sm:min-h-[230svh]"
    >
      <div className="sticky top-0 relative flex min-h-svh flex-col justify-between overflow-hidden pt-24 sm:pt-28">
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
          <h1 className="motion-safe:animate-entrada font-display text-7xl font-extrabold uppercase tracking-[-0.03em] leading-[0.88] text-white drop-shadow-md sm:text-9xl lg:text-[10rem] 3xl:text-[11.5rem]">
            Te da alas
          </h1>

          <p className="motion-safe:animate-entrada mt-4 max-w-xl text-lg font-medium text-white drop-shadow-xs sm:text-xl">
            Original de 250 ml y Sugarfree de 355 ml. Frías, ligeras y listas
            para el verano.
          </p>

          <div className="motion-safe:animate-entrada mt-6">
            <Boton href="#ediciones">Ver las 5 ediciones</Boton>
          </div>
        </div>

        <div className="relative z-10 mx-auto mt-6 grid w-full max-w-5xl place-items-end justify-items-center px-4">
          <div
            aria-hidden="true"
            style={{
              transform: `translate3d(0, ${-progreso * 28}px, 0) scale(${1 + progreso * 0.16})`,
            }}
            className="pointer-events-none col-start-1 row-start-1 self-start z-0 pt-2 will-change-transform sm:pt-4"
          >
            <img
              src={logoRedbull}
              alt=""
              className="motion-safe:animate-entrada w-56 max-w-[76vw] object-contain drop-shadow-[0_10px_28px_rgba(7,17,36,0.4)] sm:w-84 lg:w-[28rem] xl:w-[32rem] dark:brightness-110"
            />
          </div>

          <div className="col-start-1 row-start-1 z-10 flex items-end justify-center gap-4 sm:gap-8 lg:gap-10">
            <div
              style={{ transform: `translate3d(${-progreso * 18}vw, 0, 0)` }}
              className="will-change-transform"
            >
              <img
                src={lataOriginal}
                alt="Lata fría de Red Bull Energy Drink original de 250 ml"
                className="motion-safe:animate-subir-lata-izq block h-64 w-auto -rotate-6 object-contain drop-shadow-[0_28px_40px_rgba(7,17,36,0.5)] sm:h-96 lg:h-[29rem] xl:h-[33rem]"
              />
            </div>

            <div
              style={{ transform: `translate3d(${progreso * 18}vw, 0, 0)` }}
              className="will-change-transform"
            >
              <img
                src={lataSinAzucar}
                alt="Lata fría de Red Bull Sugarfree de 355 ml"
                className="motion-safe:animate-subir-lata-der block h-72 w-auto rotate-6 object-contain drop-shadow-[0_28px_40px_rgba(7,17,36,0.5)] sm:h-[26rem] lg:h-[32rem] xl:h-[36rem]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
