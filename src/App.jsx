import { useState } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import HomePage from './pages/HomePage'
import ServicesPage from './pages/ServicesPage'
import ServiceDetailPage from './pages/ServiceDetailPage'
import ScrollManager from './components/layout/ScrollManager'
import AppShell from './components/layout/AppShell'
import Preloader from './components/Preloader'

export default function App() {
  const [ready, setReady] = useState(false)

  return (
    <BrowserRouter>
      <ScrollManager />
      {/* El sitio se monta cuando la pantalla de carga empieza a salir */}
      {ready ? (
        <AppShell>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/servicios" element={<ServicesPage />} />
            <Route path="/servicios/:slug" element={<ServiceDetailPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </AppShell>
      ) : null}
      <Preloader onFinish={() => setReady(true)} />
    </BrowserRouter>
  )
}
