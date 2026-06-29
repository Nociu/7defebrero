import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, HeartHandshake, Eye } from 'lucide-react';
import Card from '../components/UI/Card';

export const Nosotros: React.FC = () => {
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
          Quiénes Somos
        </span>
        <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white">
          Nuestra Historia y Propósito
        </h1>
        <p className="text-sm md:text-base text-gray-550 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed">
          Nacemos de la necesidad de generar oportunidades educativas de calidad complementarias en la Población Siete de Febrero de Recoleta.
        </p>
      </motion.div>

      {/* Grid: Mision/Vision */}
      <div className="grid md:grid-cols-2 gap-6">
        <Card hoverEffect={false} className="space-y-3">
          <span className="p-3 bg-brand-green-soft dark:bg-brand-green-dark/20 text-brand-green dark:text-brand-green inline-block rounded-2xl">
            <HeartHandshake className="w-5 h-5" />
          </span>
          <h3 className="text-lg font-bold text-gray-900 dark:text-white">
            Nuestro Propósito
          </h3>
          <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
            Transformar la Plaza Rómulo Gallegos en un espacio educativo comunitario donde los párvulos de 1 a 5 años de la Población Siete de Febrero puedan participar de experiencias significativas y contextualizadas que complementen su desarrollo integral.
          </p>
        </Card>

        <Card hoverEffect={false} className="space-y-3">
          <span className="p-3 bg-brand-sky-soft dark:bg-brand-sky-dark/20 text-brand-sky-dark dark:text-brand-sky inline-block rounded-2xl">
            <Eye className="w-5 h-5" />
          </span>
          <h3 className="text-lg font-bold text-gray-900 dark:text-white">
            Nuestra Visión
          </h3>
          <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
            Consolidarnos como un referente de educación no formal comunitaria e itinerante. Deseamos crear un tejido social sólido donde familias, vecinos y organizaciones colaboren activamente en el resguardo de la infancia y la reapropiación del espacio público.
          </p>
        </Card>
      </div>

      {/* Origin */}
      <Card hoverEffect={false} className="space-y-4">
        <h3 className="text-lg font-bold text-gray-900 dark:text-white">
          El Origen del Proyecto
        </h3>
        <div className="text-xs text-gray-555 dark:text-gray-400 space-y-3 leading-relaxed">
          <p>
            Como resultado de un exhaustivo diagnóstico territorial realizado en la Plaza Rómulo Gallegos y sus alrededores, se identificó la necesidad latente de habilitar espacios seguros e integradores para la primera infancia en el sector. La Población Siete de Febrero (también conocida como Nueva Guanaco) cuenta con una comunidad viva pero con escaso acceso a áreas formativas y lúdicas al aire libre para los párvulos.
          </p>
          <p>
            Bajo esta premisa, se estructuró <strong>"Pequeños Ciudadanos: Aprendiendo y creciendo en comunidad"</strong>, una propuesta pedagógica de carácter voluntario y libre. El programa busca acoger a todos los niños y niñas, independiente de si asisten a sala cuna, jardín infantil, o si aún no ingresan al sistema formal, favoreciendo la socialización y la estimulación oportuna.
          </p>
        </div>
      </Card>

      {/* Team */}
      <section className="space-y-6">
        <h3 className="text-xl font-bold text-gray-900 dark:text-white text-center">
          Nuestro Equipo Pedagógico
        </h3>
        
        <div className="grid md:grid-cols-2 gap-6">
          <Card hoverEffect={false} className="space-y-3 border-t-4 border-t-brand-green">
            <h4 className="font-extrabold text-sm text-gray-900 dark:text-white">
              Equipo de Innovación Curricular
            </h4>
            <ul className="text-xs text-gray-500 dark:text-gray-400 space-y-2">
              <li className="font-semibold text-gray-700 dark:text-gray-200">Katerin Estrada</li>
              <li className="font-semibold text-gray-700 dark:text-gray-200">Javiera Martínez</li>
              <li className="font-semibold text-gray-700 dark:text-gray-200">Vanessa Vidal</li>
            </ul>
            <p className="text-[10px] text-gray-400 dark:text-zinc-550 leading-relaxed pt-1 border-t border-gray-100 dark:border-zinc-800">
              Responsables del diseño de la propuesta pedagógica y curricular, enfocadas en incorporar estrategias innovadoras y transversales de aprendizaje al aire libre.
            </p>
          </Card>

          <Card hoverEffect={false} className="space-y-3 border-t-4 border-t-brand-sky-dark">
            <h4 className="font-extrabold text-sm text-gray-900 dark:text-white">
              Coordinación y Docencia
            </h4>
            <ul className="text-xs text-gray-500 dark:text-gray-400 space-y-2">
              <li className="font-semibold text-gray-700 dark:text-gray-200">Loredana Ayala Paredes</li>
              <li className="font-semibold text-gray-700 dark:text-gray-200">Jocelyn Uribe Chamorro</li>
            </ul>
            <p className="text-[10px] text-gray-400 dark:text-zinc-550 leading-relaxed pt-1 border-t border-gray-100 dark:border-zinc-800">
              Docentes a cargo de coordinar la gestión, la red de voluntariado profesional, y de supervisar el desarrollo y evaluación continua de cada jornada pedagógica.
            </p>
          </Card>
        </div>
      </section>

      {/* Role of Community */}
      <section className="bg-brand-green-soft dark:bg-brand-green-dark/15 p-6 rounded-2xl border border-brand-green/20">
        <h4 className="font-bold text-sm text-brand-green dark:text-brand-green-dark flex items-center gap-2 mb-2">
          <ShieldCheck className="w-5 h-5" /> El Párvulo como Protagonista
        </h4>
        <p className="text-xs text-gray-600 dark:text-gray-300 leading-relaxed">
          En "Pequeños Ciudadanos", comprendemos al niño/a como un sujeto de derecho activo, con capacidades y voz propia. Su participación es voluntaria y sus intereses guían la jornada educativa. Nuestro equipo pedagógico y la red de voluntarios asumen un rol de guía y observador, garantizando un entorno seguro, afectivo y estimulante.
        </p>
      </section>
    </div>
  );
};
export default Nosotros;
