import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Inicio', path: '/' },
    { name: 'Nosotros', path: '/nosotros' },
    { name: 'Programa', path: '/programa' },
    { name: 'Metodología', path: '/metodologia' },
    { name: 'Actividades', path: '/actividades' },
    { name: 'Galería', path: '/galeria' },
    { name: 'Voluntariado', path: '/voluntariado' },
    { name: 'Inscripción', path: '/inscripcion' },
    { name: 'Contacto', path: '/contacto' }
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="sticky top-0 z-50 bg-brand-bg/80 backdrop-blur-md border-b border-brand-green-soft/40 smooth-transition">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo Brand */}
          <div className="flex items-center">
            <Link to="/" className="flex items-center gap-2 group">
              <span className="w-9 h-9 rounded-2xl bg-gradient-to-tr from-brand-green via-brand-yellow to-brand-sky flex items-center justify-center text-white font-extrabold text-sm shadow-md select-none group-hover:rotate-6 group-hover:scale-105 smooth-transition border border-brand-green-soft dark:border-brand-card-dark">
                PC
              </span>
              <div className="flex flex-col">
                <span className="text-sm font-extrabold text-gray-900 dark:text-white leading-tight">
                  Pequeños Ciudadanos
                </span>
                <span className="text-[10px] text-gray-500 dark:text-gray-405 font-medium">
                  Recoleta
                </span>
              </div>
            </Link>
          </div>

          {/* Desktop Nav Items */}
          <div className="hidden lg:flex items-center gap-1.5">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold tracking-wide smooth-transition ${
                  isActive(link.path)
                    ? 'bg-brand-green-soft text-brand-green-dark font-bold'
                    : 'text-gray-650 hover:text-brand-green-dark hover:bg-brand-green-soft/60'
                }`}
              >
                {link.name}
              </Link>
            ))}

            <div className="h-4 w-px bg-brand-green-soft/80 mx-2" />
            <Link to="/inscripcion" className="ml-1.5">
              <span className="px-5 py-2.5 rounded-full text-xs font-bold text-white bg-brand-green hover:bg-brand-green-dark smooth-transition shadow-sm flex items-center justify-center cursor-pointer">
                Inscribir a mi hijo(a)
              </span>
            </Link>
          </div>

          {/* Mobile Menu Buttons */}
          <div className="flex items-center lg:hidden gap-2">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-xl text-gray-550 hover:text-brand-green-dark hover:bg-brand-green-soft smooth-transition focus:outline-none cursor-pointer"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="lg:hidden border-t border-brand-green-soft/40 bg-white/95 backdrop-blur-md px-4 pt-2 pb-4 space-y-1 shadow-lg">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className={`block px-4 py-2.5 rounded-xl text-sm font-semibold smooth-transition ${
                isActive(link.path)
                  ? 'bg-brand-green-soft text-brand-green-dark'
                  : 'text-gray-650 hover:text-brand-green-dark hover:bg-brand-green-soft/40'
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
};
export default Navbar;
