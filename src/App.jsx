import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { LanguageProvider } from './context/LanguageContext'
import { Layout } from './components/Layout'
import { HomePage } from './pages/HomePage'
import { AboutPage } from './pages/AboutPage'
import { UniversePage } from './pages/UniversePage'
import { EntertainmentPage } from './pages/EntertainmentPage'
import { EducationPage } from './pages/EducationPage'
import { ServicesPage } from './pages/ServicesPage'
import { ContactPage } from './pages/ContactPage'
import { PrivacyPage } from './pages/PrivacyPage'
import { NotFoundPage } from './pages/NotFoundPage'

const routerBasename = import.meta.env.BASE_URL.replace(/\/+$/, '') || '/'

export function App() {
  return (
    <LanguageProvider>
      <BrowserRouter basename={routerBasename}>
        <Layout>
          <Routes>
            {/* Official 8 Routes */}
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/universe" element={<UniversePage />} />
            <Route path="/entertainment" element={<EntertainmentPage />} />
            <Route path="/education" element={<EducationPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/privacy" element={<PrivacyPage />} />

            {/* Legacy Static HTML Bookmark Redirects */}
            <Route path="/home/Home.html" element={<Navigate to="/" replace />} />
            <Route path="/about/AboutUs.html" element={<Navigate to="/about/" replace />} />
            <Route path="/universe/OurUniverse.html" element={<Navigate to="/universe/" replace />} />
            <Route
              path="/entertainment/Entertainment.html"
              element={<Navigate to="/entertainment/" replace />}
            />
            <Route
              path="/education/EducationalContent.html"
              element={<Navigate to="/education/" replace />}
            />
            <Route path="/services/OurServices.html" element={<Navigate to="/services/" replace />} />
            <Route path="/contact/ContactUs.html" element={<Navigate to="/contact/" replace />} />
            <Route
              path="/privacy/PrivacyPolicy.html"
              element={<Navigate to="/privacy/" replace />}
            />

            {/* 404 Handling */}
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </LanguageProvider>
  )
}

export default App