import { useEffect, useState } from 'react'
import CintaScroll from './components/CintaScroll'
import Ediciones from './components/Ediciones'
import Footer from './components/Footer'
import Formula from './components/Formula'
import Hero from './components/Hero'
import Momentos from './components/Momentos'
import Navbar from './components/Navbar'

export default function App() {
  const [modoOscuro, setModoOscuro] = useState(() =>
    document.documentElement.classList.contains('dark'),
  )

  useEffect(() => {
    document.documentElement.classList.toggle('dark', modoOscuro)
    try {
      localStorage.setItem('tema', modoOscuro ? 'dark' : 'light')
    } catch {
      // Ignorar errores de acceso a almacenamiento
    }
  }, [modoOscuro])

  return (
    <div className="min-h-screen bg-superficie text-tinta transition-colors duration-200 dark:bg-noche dark:text-hielo">
      <Navbar
        modoOscuro={modoOscuro}
        alAlternarTema={() => setModoOscuro((prev) => !prev)}
      />
      <main>
        <Hero />
        <CintaScroll />
        <Ediciones />
        <Formula />
        <Momentos />
      </main>
      <Footer />
    </div>
  )
}
