import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { CvApplication } from './components/cv-application.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <CvApplication />
  </StrictMode>,
)
