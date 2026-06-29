import React from 'react';
import { motion } from 'framer-motion';
import { Award, ClipboardList, ShieldCheck } from 'lucide-react';
import Card from '../components/UI/Card';
import PassportWidget from '../components/Shared/PassportWidget';

export const PasaportePage: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12 md:py-16 space-y-12 pb-20">
      {/* Intro section */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="text-center space-y-4"
      >
        <span className="text-xs font-bold uppercase tracking-wider text-brand-green dark:text-brand-green-dark bg-brand-green-soft px-3 py-1 rounded-full">
          Gamificación y Evaluación
        </span>
        <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white">
          Pasaporte y Reconocimiento
        </h1>
        <p className="text-sm md:text-base text-gray-550 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed">
          Motivamos y registramos el desarrollo de los niños y niñas a través de un sistema de hitos lúdicos y una evaluación formativa y continua.
        </p>
      </motion.div>

      {/* Widget Section */}
      <section className="bg-white dark:bg-zinc-900 p-2 md:p-6 rounded-3xl border border-gray-100 dark:border-zinc-800">
        <PassportWidget />
      </section>

      {/* Detailed information */}
      <div className="grid md:grid-cols-2 gap-8">
        <Card hoverEffect={false} className="space-y-4">
          <div className="flex gap-3 items-center border-b border-gray-100 dark:border-zinc-800 pb-2">
            <span className="p-2 bg-brand-green-soft dark:bg-brand-green-dark/20 text-brand-green rounded-xl">
              <ClipboardList className="w-5 h-5" />
            </span>
            <h3 className="font-extrabold text-sm text-gray-900 dark:text-white">
              Evaluación Formativa y Continua
            </h3>
          </div>
          <p className="text-xs text-gray-550 dark:text-gray-400 leading-relaxed">
            Nuestra evaluación no califica al párvulo, sino que monitorea y documenta sus procesos de aprendizaje y participación activa de forma respetuosa.
          </p>
          <ul className="text-xs text-gray-555 dark:text-gray-400 space-y-2 leading-relaxed list-disc pl-4">
            <li><strong>Registro de Observación:</strong> Registro descriptivo del desarrollo del párvulo en cada experiencia.</li>
            <li><strong>Registro Fotográfico:</strong> Resguardo visual de las experiencias y producciones del niño (previa autorización de la familia).</li>
            <li><strong>Lista de Cotejo:</strong> Evaluación de la autonomía, interacción, convivencia y resolución de problemas.</li>
            <li><strong>Bitácora de Campo:</strong> Registro diario del equipo pedagógico para evaluar aspectos a mejorar en el espacio público.</li>
          </ul>
        </Card>

        <Card hoverEffect={false} className="space-y-4">
          <div className="flex gap-3 items-center border-b border-gray-100 dark:border-zinc-800 pb-2">
            <span className="p-2 bg-brand-sky-soft dark:bg-brand-sky-dark/20 text-brand-sky-dark rounded-xl">
              <Award className="w-5 h-5" />
            </span>
            <h3 className="font-extrabold text-sm text-gray-900 dark:text-white">
              Certificación Semestral
            </h3>
          </div>
          <p className="text-xs text-gray-550 dark:text-gray-400 leading-relaxed">
            Al finalizar el periodo, celebramos y reconocemos el esfuerzo, perseverancia y convivencia de los párvulos junto a toda la comunidad.
          </p>
          <ul className="text-xs text-gray-555 dark:text-gray-400 space-y-2 leading-relaxed list-disc pl-4">
            <li><strong>Pasaporte Completo:</strong> Los sellos de participación acreditan que los niños vivieron las experiencias clave.</li>
            <li><strong>Entrega de Diplomas:</strong> Reconocimiento al compromiso e integración comunitaria de las familias y párvulos.</li>
            <li><strong>Ceremonia Comunitaria:</strong> Evento vecinal en la Plaza Rómulo Gallegos para estrechar vínculos y festejar colectivamente.</li>
          </ul>
        </Card>
      </div>

      {/* Satisfaction Surveys */}
      <section className="bg-brand-yellow-soft dark:bg-zinc-900 p-6 rounded-2xl border border-brand-yellow-dark/25">
        <h4 className="font-bold text-xs text-amber-800 dark:text-brand-yellow flex items-center gap-2 mb-2">
          <ShieldCheck className="w-5 h-5 shrink-0" /> Co-diseño y Satisfacción Familiar
        </h4>
        <p className="text-[11px] text-gray-600 dark:text-gray-300 leading-relaxed">
          Las familias y apoderados completan encuestas de satisfacción de forma semanal. Este proceso nos permite recoger sugerencias de mejora continua sobre la seguridad de los espacios públicos, la calidad de los materiales y los horarios, permitiendo que la comunidad participe activamente de la gestión pedagógica.
        </p>
      </section>
    </div>
  );
};
export default PasaportePage;
