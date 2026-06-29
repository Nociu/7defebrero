import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Pages
import Home from './pages/Home';
import Nosotros from './pages/Nosotros';
import Programa from './pages/Programa';
import Metodologia from './pages/Metodologia';
import PasaportePage from './pages/PasaportePage';
import ActividadesPage from './pages/ActividadesPage';
import GaleriaPage from './pages/GaleriaPage';
import VoluntariadoPage from './pages/VoluntariadoPage';
import InscripcionPage from './pages/InscripcionPage';
import ContactoPage from './pages/ContactoPage';

function App() {
  return (
    <ThemeProvider>
      <Router>
        <div className="flex flex-col min-h-screen bg-brand-bg dark:bg-brand-bg-dark text-gray-700 dark:text-gray-250 smooth-transition">
          {/* Main Navigation */}
          <Navbar />

          {/* Main Content Area */}
          <main className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/nosotros" element={<Nosotros />} />
              <Route path="/programa" element={<Programa />} />
              <Route path="/metodologia" element={<Metodologia />} />
              <Route path="/pasaporte" element={<PasaportePage />} />
              <Route path="/actividades" element={<ActividadesPage />} />
              <Route path="/galeria" element={<GaleriaPage />} />
              <Route path="/voluntariado" element={<VoluntariadoPage />} />
              <Route path="/inscripcion" element={<InscripcionPage />} />
              <Route path="/contacto" element={<ContactoPage />} />
            </Routes>
          </main>

          {/* Site Footer */}
          <Footer />
        </div>
      </Router>
    </ThemeProvider>
  );
}

export default App;
