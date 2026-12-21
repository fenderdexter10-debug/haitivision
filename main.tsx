import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import css from './index.css?raw'
import App from './App'
import { AppProvider } from './store'

// Tailwind est compilé dans le navigateur (le plugin Vite plante sur iPhone)
const style = document.createElement('style')
style.type = 'text/tailwindcss'
style.textContent = css
document.head.appendChild(style)

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AppProvider>
      <App />
    </AppProvider>
  </StrictMode>,
)
