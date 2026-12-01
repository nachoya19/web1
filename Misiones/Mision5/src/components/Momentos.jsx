import { MOMENTOS } from '../data/contenido'

function IconoMomento({ tipo }) {
  if (tipo === 'enfoque') {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="size-6"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    )
  }

  if (tipo === 'movimiento') {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="size-6"
        aria-hidden="true"
      >
        <path d="M13 2 3 14h9l-1 8 10-12h-9l1-8Z" />
      </svg>
    )
  }

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-6"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="m16.24 7.76-2.12 6.36-6.36 2.12 2.12-6.36 6.36-2.12Z" />
    </svg>
  )
}

export default function Momentos() {
  return (
    <section
      id="momentos"
      className="border-t border-borde-claro/70 bg-superficie-alt py-seccion transition-colors duration-200 dark:border-noche-borde/70 dark:bg-noche-panel/40"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-tinta md:text-4xl dark:text-hielo">
            Pensada para el momento clave
          </h2>
          <p className="mt-3 text-base text-tinta-suave dark:text-hielo-suave">
            Tres escenarios cotidianos donde una dosis fría marca la diferencia.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {MOMENTOS.map((momento) => (
            <article
              key={momento.id}
              className="group rounded-tarjeta border border-borde-claro bg-superficie p-6 transition-colors duration-200 hover:border-rb-rojo/60 dark:border-noche-borde dark:bg-noche-panel dark:hover:border-rb-rojo-claro/60"
            >
              <div className="inline-flex size-11 items-center justify-center rounded-xl bg-rb-azul text-white transition-colors duration-200 group-hover:bg-rb-rojo dark:bg-noche dark:text-rb-oro dark:group-hover:bg-rb-rojo dark:group-hover:text-white">
                <IconoMomento tipo={momento.icono} />
              </div>

              <h3 className="mt-5 text-base font-bold text-tinta dark:text-hielo">
                {momento.titulo}
              </h3>
              <p className="mt-2 text-base text-tinta-suave dark:text-hielo-suave">
                {momento.descripcion}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
