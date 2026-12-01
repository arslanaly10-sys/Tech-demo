import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import './index.css'
import App from './App.tsx'

const root = document.getElementById('root')!
const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
)

// Pages are pre-rendered at build time; hydrate them. The dev server has no
// pre-rendered markup, so render from scratch there.
if (root.hasChildNodes()) hydrateRoot(root, app)
else createRoot(root).render(app)
