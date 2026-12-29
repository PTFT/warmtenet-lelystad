import { Biomass } from './components/Biomass.tsx'
import { Bridge } from './components/Bridge.tsx'
import { Calculator } from './components/Calculator.tsx'
import { Closing } from './components/Closing.tsx'
import { Faq } from './components/Faq.tsx'
import { Footer } from './components/Footer.tsx'
import { GasChart } from './components/GasChart.tsx'
import { Generation } from './components/Generation.tsx'
import { Header } from './components/Header.tsx'
import { Hero } from './components/Hero.tsx'
import { Sources } from './components/Sources.tsx'
import { Tariffs } from './components/Tariffs.tsx'
import { ChapterDisclosureProvider } from './chapterDisclosure.tsx'
import { useLanguage } from './i18n/languageContext.ts'
import { SourcesDisclosureProvider } from './sourcesDisclosure.tsx'

export function App() {
  const { messages } = useLanguage()

  return (
    <SourcesDisclosureProvider>
      <ChapterDisclosureProvider>
        <a className="skip" href="#inhoud">
          {messages.skip}
        </a>
        <Header />
        <main id="inhoud" tabIndex={-1}>
          <Hero />
          <Calculator />
          <Bridge />
          <Tariffs />
          <Generation />
          <GasChart />
          <Biomass />
          <Faq />
          <Sources />
          <Closing />
        </main>
        <Footer />
      </ChapterDisclosureProvider>
    </SourcesDisclosureProvider>
  )
}
