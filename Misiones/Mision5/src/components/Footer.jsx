import logoRedbull from '../assets/logoRedbull.png'
import { EDICIONES, ENLACES_NAV } from '../data/contenido'

export default function Footer() {
  return (
    <footer className="border-t border-borde-claro bg-superficie-alt transition-colors duration-200 dark:border-noche-borde dark:bg-noche-panel/40">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 py-12 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-3">
            <a
              href="#inicio"
              className="inline-flex items-center rounded-lg px-2 py-1 outline-hidden focus-visible:ring-2 focus-visible:ring-rb-rojo dark:bg-hielo/95 dark:focus-visible:ring-rb-oro"
            >
              <img
                src={logoRedbull}
                alt="Red Bull"
                className="h-9 w-auto"
              />
            </a>
            <p className="text-sm text-tinta-suave dark:text-hielo-suave">
              Maquetación web responsive con sistema de diseño CSS-first en
              Tailwind CSS v4.
            </p>
          </div>

          <div>
            <h3 className="text-base font-bold text-tinta dark:text-hielo">
              Secciones
            </h3>
            <ul className="mt-3 space-y-2 text-sm">
              {ENLACES_NAV.map((enlace) => (
                <li key={enlace.href}>
                  <a
                    href={enlace.href}
                    className="text-tinta-suave transition-colors duration-200 hover:text-rb-rojo outline-hidden focus-visible:underline focus-visible:ring-2 focus-visible:ring-rb-rojo dark:text-hielo-suave dark:hover:text-rb-cielo-claro dark:focus-visible:ring-rb-cielo-claro"
                  >
                    {enlace.etiqueta}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-base font-bold text-tinta dark:text-hielo">
              Ediciones
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-tinta-suave dark:text-hielo-suave">
              {EDICIONES.map((edicion) => (
                <li key={edicion.id}>{edicion.nombre}</li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-base font-bold text-tinta dark:text-hielo">
              Práctica M5
            </h3>
            <p className="mt-3 text-sm text-tinta-suave dark:text-hielo-suave">
              Desarrollo Web I en Entorno Cliente. Proyecto académico sin fines
              comerciales.
            </p>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-borde-claro py-6 text-sm text-tinta-suave sm:flex-row dark:border-noche-borde dark:text-hielo-suave">
          <p>M5 Pixel Perfect · Inspiración Red Bull</p>
          <p>React 19 · Vite · Tailwind CSS v4</p>
        </div>
      </div>
    </footer>
  )
}
