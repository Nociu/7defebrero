import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Calendar } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-bg/50 dark:bg-brand-bg-dark/95 border-t border-brand-green-soft dark:border-brand-card-dark/65 smooth-transition pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Col */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="w-8 h-8 rounded-full bg-brand-green flex items-center justify-center text-white font-bold text-sm">
                PC
              </span>
              <span className="text-base font-extrabold text-gray-900 dark:text-white">
                Pequeños Ciudadanos
              </span>
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
              Programa de educación no formal dirigido a párvulos de 1 a 5 años de la Población Siete de Febrero, Recoleta. Creando espacios de juego, exploración y convivencia comunitaria.
            </p>
          </div>

          {/* Links Col */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-gray-900 dark:text-white mb-4">
              Navegación
            </h4>
            <ul className="space-y-2">
              <li>
                <Link to="/nosotros" className="text-xs text-gray-500 dark:text-gray-400 hover:text-brand-green smooth-transition">
                  Nosotros
                </Link>
              </li>
              <li>
                <Link to="/programa" className="text-xs text-gray-500 dark:text-gray-400 hover:text-brand-green smooth-transition">
                  Programa y Espacios
                </Link>
              </li>
              <li>
                <Link to="/metodologia" className="text-xs text-gray-500 dark:text-gray-400 hover:text-brand-green smooth-transition">
                  Metodología Pedagógica
                </Link>
              </li>
              <li>
                <Link to="/actividades" className="text-xs text-gray-500 dark:text-gray-400 hover:text-brand-green smooth-transition">
                  Actividades y Novedades
                </Link>
              </li>
              <li>
                <Link to="/galeria" className="text-xs text-gray-500 dark:text-gray-400 hover:text-brand-green smooth-transition">
                  Galería Fotográfica
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Details Col */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-gray-900 dark:text-white mb-4">
              Contacto y Horarios
            </h4>
            <ul className="space-y-3 text-xs text-gray-500 dark:text-gray-400">
              <li className="flex gap-2 items-start">
                <MapPin className="w-4 h-4 text-brand-green shrink-0 mt-0.5" />
                <span>Plaza Rómulo Gallegos y Cancha Municipal, Población Siete de Febrero, Recoleta</span>
              </li>
              <li className="flex gap-2 items-center">
                <Calendar className="w-4 h-4 text-brand-green shrink-0" />
                <span>Mar, Jue: 16:00 - 18:00 | Sáb: 11:00 - 13:00</span>
              </li>
              <li className="flex gap-2 items-center">
                <Phone className="w-4 h-4 text-brand-green shrink-0" />
                <span>+56 9 1234 5678</span>
              </li>
              <li className="flex gap-2 items-center">
                <Mail className="w-4 h-4 text-brand-green shrink-0" />
                <span>contacto@pequenosciudadanos.cl</span>
              </li>
            </ul>
          </div>

          {/* Coordination Team Col */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-gray-900 dark:text-white mb-4">
              Equipo de Coordinación
            </h4>
            <div className="space-y-2.5">
              <div>
                <p className="text-[11px] font-bold text-gray-700 dark:text-gray-300 leading-none">
                  Katerin Estrada • Javiera Martínez • Vanessa Vidal
                </p>
                <p className="text-[9px] text-gray-550 dark:text-gray-400 mt-0.5">
                  Mención en Innovaciones Curriculares
                </p>
              </div>
              <div>
                <p className="text-[11px] font-bold text-gray-700 dark:text-gray-300 leading-none">
                  Loredana Ayala • Jocelyn Uribe
                </p>
                <p className="text-[9px] text-gray-550 dark:text-gray-400 mt-0.5">
                  Docentes Coordinadoras del Programa
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-100 dark:border-zinc-850 mt-10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-[10px] text-gray-450 dark:text-gray-400">
            © {new Date().getFullYear()} Pequeños Ciudadanos. Proyecto de Educación No Formal Comunitario.
          </p>
          <div className="flex gap-3 text-[10px] text-gray-450 dark:text-gray-400">
            <span>Patrocinado por la Municipalidad de Recoleta y la Junta de Vecinos 7 de Febrero</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
export default Footer;
