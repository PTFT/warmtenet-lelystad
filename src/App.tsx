import { Biomass } from './components/Biomass.tsx'
import { Calculator } from './components/Calculator.tsx'
import { Faq } from './components/Faq.tsx'
import { Footer } from './components/Footer.tsx'
import { GasChart } from './components/GasChart.tsx'
import { Generation } from './components/Generation.tsx'
import { Header } from './components/Header.tsx'
import { Hero } from './components/Hero.tsx'
import { Sources } from './components/Sources.tsx'
import { Tariffs } from './components/Tariffs.tsx'

export function App() {
  return (
    <>
      <a className="skip" href="#inhoud">
        Naar de inhoud
      </a>
      <Header />
      <main id="inhoud" tabIndex={-1}>
        <Hero />
        <Calculator />
        <Tariffs />
        <Generation />
        <GasChart />
        <Biomass />
        <Faq />
        <Sources />
      </main>
      <Footer />
    </>
  )
}
