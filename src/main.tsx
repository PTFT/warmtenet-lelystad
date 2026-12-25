import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/source-sans-3/latin-400.css'
import '@fontsource/source-sans-3/latin-600.css'
import '@fontsource/source-sans-3/latin-700.css'
import '@fontsource/newsreader/latin-500.css'
import '@fontsource/newsreader/latin-600.css'
import { App } from './App.tsx'
import { applyDocumentLanguage, readStoredLanguage } from './i18n/language.ts'
import { LanguageProvider } from './i18n/LanguageProvider.tsx'
import { messagesFor } from './i18n/messages.ts'
import './index.css'

const locale = readStoredLanguage()
const messages = messagesFor(locale)
applyDocumentLanguage(locale, messages.title, messages.description)

const root = document.getElementById('root')
if (!root) throw new Error('Root element ontbreekt')

createRoot(root).render(
  <StrictMode>
    <LanguageProvider>
      <App />
    </LanguageProvider>
  </StrictMode>,
)
