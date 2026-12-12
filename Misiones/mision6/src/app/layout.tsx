import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Space_Grotesk } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "PokéEquipo",
    template: "%s | PokéEquipo",
  },
  description:
    "Explora la Pokédex de Kanto desde PokéAPI y construye tu equipo de hasta seis Pokémon.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${spaceGrotesk.variable} ${plusJakartaSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-canvas text-ink">
        <header className="sticky top-0 z-30 border-b border-border bg-surface/95 backdrop-blur-sm">
          <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
            <Link
              href="/"
              className="font-display text-xl font-bold tracking-tight text-ink transition-colors duration-200 ease-out hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              PokéEquipo
            </Link>
            <nav
              aria-label="Navegación principal"
              className="flex items-center gap-6 sm:gap-8"
            >
              <Link
                href="/"
                className="text-base font-medium text-ink-muted transition-colors duration-200 ease-out hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
              >
                Inicio
              </Link>
              <Link
                href="/pokemon"
                className="text-base font-medium text-ink-muted transition-colors duration-200 ease-out hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
              >
                Pokédex
              </Link>
              <Link
                href="/pokemon/equipo"
                className="text-base font-medium text-ink-muted transition-colors duration-200 ease-out hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
              >
                Mi equipo
              </Link>
            </nav>
          </div>
        </header>

        <div className="flex-1">{children}</div>

        <footer className="border-t border-border bg-surface">
          <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-6 text-sm text-ink-muted sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
            <p>PokéEquipo · Práctica M6 Next.js 16 App Router</p>
            <p>Datos obtenidos en servidor desde PokéAPI</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
