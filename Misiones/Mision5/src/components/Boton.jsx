export default function Boton({
  children,
  variante = 'primario',
  href,
  className = '',
  ...props
}) {
  const base =
    'inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-6 py-3 text-base font-semibold cursor-pointer transition-colors duration-200 active:scale-[0.98] outline-hidden focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-superficie dark:focus-visible:ring-offset-noche'

  const variantes = {
    primario:
      'bg-rb-rojo text-white hover:bg-rb-rojo-oscuro focus-visible:ring-rb-rojo',
    secundario:
      'bg-superficie-alt text-tinta border border-borde-claro hover:bg-borde-claro/40 dark:bg-noche-panel dark:text-hielo dark:border-noche-borde dark:hover:bg-noche-borde/60 focus-visible:ring-rb-azul dark:focus-visible:ring-rb-cielo-claro',
  }

  const clases = `${base} ${variantes[variante] ?? variantes.primario} ${className}`.trim()

  if (href) {
    return (
      <a href={href} className={clases} {...props}>
        {children}
      </a>
    )
  }

  return (
    <button type="button" className={clases} {...props}>
      {children}
    </button>
  )
}
