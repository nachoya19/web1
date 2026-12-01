import lataOriginal from '../assets/Lata.png'
import lataSinAzucar from '../assets/LataSinAzucar.png'
import playaVerano from '../assets/playa-verano.png'
import Boton from './Boton'

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative flex min-h-[92svh] flex-col justify-between overflow-hidden pt-24 sm:pt-28"
    >
      <img
        src={playaVerano}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center transition-[filter] duration-300 dark:brightness-55 dark:contrast-110"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-linear-to-b from-rb-azul/70 via-rb-azul/25 to-rb-azul/55 dark:from-noche/85 dark:via-noche/55 dark:to-noche/90"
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

      <div className="relative z-10 mx-auto mt-8 flex w-full max-w-4xl items-end justify-center px-4 sm:mt-10">
        <img
          src={lataOriginal}
          alt="Lata fría de Red Bull Energy Drink original de 250 ml"
          className="motion-safe:animate-subir-lata-izq -mr-6 -mb-6 h-56 w-auto -rotate-6 object-contain drop-shadow-[0_24px_36px_rgba(7,17,36,0.55)] sm:-mr-8 sm:-mb-8 sm:h-80 lg:h-96"
        />
        <img
          src={lataSinAzucar}
          alt="Lata fría de Red Bull Sugarfree de 355 ml"
          className="motion-safe:animate-subir-lata-der -mb-6 h-64 w-auto rotate-6 object-contain drop-shadow-[0_24px_36px_rgba(7,17,36,0.55)] sm:-mb-8 sm:h-92 lg:h-[27rem]"
        />
      </div>
    </section>
  )
}
