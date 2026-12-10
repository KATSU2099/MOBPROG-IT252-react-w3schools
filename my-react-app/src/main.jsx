import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
import { HashRouter } from 'react-router-dom'

// ...inside render(), around your app:
<HashRouter>
  <App />
</HashRouter>
  </StrictMode>,
)
