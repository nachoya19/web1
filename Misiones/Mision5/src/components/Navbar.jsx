import { useEffect, useState } from 'react'
import logoRedbull from '../assets/logoRedbull.png'
import { ENLACES_NAV } from '../data/contenido'

export default function Navbar({ modoOscuro, alAlternarTema }) {
  const [menuAbierto, setMenuAbierto] = useState(false)
  const [desplazado, setDesplazado] = useState(false)

  useEffect(() => {
    function actualizarScroll() {
      setDesplazado(window.scrollY > 24)
    }

    actualizarScroll()
    window.addEventListener('scroll', actualizarScroll, { passive: true })
    return () => window.removeEventListener('scroll', actualizarScroll)
  }, [])

  const barraSolida = desplazado || menuAbierto

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-200 ${
        barraSolida
          ? 'border-b border-borde-claro/85 bg-superficie/92 backdrop-blur-md dark:border-noche-borde/85 dark:bg-noche/92'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <a
          href="#inicio"
          className={`inline-flex items-center rounded-lg px-2 py-1 transition-colors duration-200 outline-hidden focus-visible:ring-2 ${
            barraSolida
              ? 'focus-visible:ring-rb-rojo dark:bg-hielo/95 dark:focus-visible:ring-rb-oro'
              : 'bg-white/95 shadow-xs focus-visible:ring-rb-oro'
          }`}
        >
          <img
            src={logoRedbull}
            alt="Red Bull"
            className="h-9 w-auto md:h-10"
          />
        </a>

        <nav
          aria-label="Navegación principal"
          className="hidden md:flex md:items-center md:gap-8"
        >
          {ENLACES_NAV.map((enlace) => (
            <a
              key={enlace.href}
              href={enlace.href}
              className={`rounded-md px-2 py-1 text-base font-semibold transition-colors duration-200 outline-hidden focus-visible:ring-2 ${
                barraSolida
                  ? 'text-tinta-suave hover:text-rb-rojo focus-visible:ring-rb-rojo dark:text-hielo-suave dark:hover:text-rb-cielo-claro dark:focus-visible:ring-rb-cielo-claro'
                  : 'text-white drop-shadow-xs hover:text-rb-oro focus-visible:ring-rb-oro'
              }`}
            >
              {enlace.etiqueta}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={alAlternarTema}
            aria-pressed={modoOscuro}
            aria-label={
              modoOscuro ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'
            }
            className={`inline-flex size-11 cursor-pointer items-center justify-center rounded-full border transition-colors duration-200 outline-hidden focus-visible:ring-2 ${
              barraSolida
                ? 'border-borde-claro bg-superficie-alt text-tinta hover:border-rb-azul hover:text-rb-azul focus-visible:ring-rb-rojo dark:border-noche-borde dark:bg-noche-panel dark:text-hielo dark:hover:border-rb-oro dark:hover:text-rb-oro dark:focus-visible:ring-rb-oro'
                : 'border-white/40 bg-rb-azul/60 text-white backdrop-blur-sm hover:bg-rb-azul/85 focus-visible:ring-rb-oro'
            }`}
          >
            {modoOscuro ? (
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
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2" />
                <path d="M12 20v2" />
                <path d="m4.93 4.93 1.41 1.41" />
                <path d="m17.66 17.66 1.41 1.41" />
                <path d="M2 12h2" />
                <path d="M20 12h2" />
                <path d="m6.34 17.66-1.41 1.41" />
                <path d="m19.07 4.93-1.41 1.41" />
              </svg>
            ) : (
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
                <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
              </svg>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMenuAbierto((abierto) => !abierto)}
            aria-expanded={menuAbierto}
            aria-controls="menu-movil"
            aria-label={
              menuAbierto
                ? 'Cerrar menú de navegación'
                : 'Abrir menú de navegación'
            }
            className={`inline-flex size-11 cursor-pointer items-center justify-center rounded-full border transition-colors duration-200 md:hidden outline-hidden focus-visible:ring-2 ${
              barraSolida
                ? 'border-borde-claro bg-superficie-alt text-tinta hover:border-rb-azul focus-visible:ring-rb-rojo dark:border-noche-borde dark:bg-noche-panel dark:text-hielo dark:hover:border-rb-cielo-claro dark:focus-visible:ring-rb-cielo-claro'
                : 'border-white/40 bg-rb-azul/60 text-white backdrop-blur-sm hover:bg-rb-azul/85 focus-visible:ring-rb-oro'
            }`}
          >
            {menuAbierto ? (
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
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </svg>
            ) : (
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
                <path d="M4 6h16" />
                <path d="M4 12h16" />
                <path d="M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {menuAbierto && (
        <nav
          id="menu-movil"
          aria-label="Navegación móvil"
          className="border-t border-borde-claro bg-superficie px-4 py-3 md:hidden dark:border-noche-borde dark:bg-noche"
        >
          <ul className="flex flex-col gap-1">
            {ENLACES_NAV.map((enlace) => (
              <li key={enlace.href}>
                <a
                  href={enlace.href}
                  onClick={() => setMenuAbierto(false)}
                  className="flex min-h-11 items-center rounded-lg px-3 text-base font-medium text-tinta transition-colors duration-200 hover:bg-superficie-alt hover:text-rb-rojo outline-hidden focus-visible:ring-2 focus-visible:ring-rb-rojo dark:text-hielo dark:hover:bg-noche-panel dark:hover:text-rb-cielo-claro dark:focus-visible:ring-rb-cielo-claro"
                >
                  {enlace.etiqueta}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  )
}
