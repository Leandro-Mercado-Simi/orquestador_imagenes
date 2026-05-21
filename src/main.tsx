// Supports weights 100-700
import '@fontsource-variable/ibm-plex-sans/wght.css';
// Supports weights 100-700
import '@fontsource-variable/roboto-mono/wght.css';
// import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '../src/styles/index.css'
import App from './app/App.tsx'

createRoot(document.getElementById('root')!).render(
  <App />
)
