import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Analytics } from '@vercel/analytics/react'
import Site from './Site.jsx'
import './styles.css'
// After styles.css on purpose: see the note at the top of tw.css.
import './tw.css'
import './inixa.css'
import './design/liquid-glass.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Site />
    <Analytics />
  </StrictMode>,
)
