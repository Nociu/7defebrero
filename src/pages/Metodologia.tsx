import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Users2, Activity, Palette, TreePine } from 'lucide-react';
import Card from '../components/UI/Card';

export const Metodologia: React.FC = () => {
  const nucleos = [
    {
      title: 'Exploración del Entorno Sociocultural',
      desc: 'Acercamos al párvulo a la comprensión de su entorno vecinal, fomentando el sentido de pertenencia y la valoración de la identidad de la Población Siete de Febrero.',
      icon: <Users2 className="w-5 h-5 text-indigo-500" />,
      bg: 'bg-indigo-50 dark:bg-indigo-950/20',
      border: 'border-indigo-100 dark:border-indigo-900/30'
    },
    {
      title: 'Convivencia y Ciudadanía',
      desc: 'Promovemos la interacción respetuosa entre pares, la resolución cooperativa de dificultades y la construcción de normas colectivas para cuidar el espacio público.',
      icon: <Sparkles className="w-5 h-5 text-amber-500" />,
      bg: 'bg-amber-50 dark:bg-amber-950/20',
      border: 'border-amber-100 dark:border-amber-900/30'
    },
    {
      title: 'Corporalidad y Movimiento',
      desc: 'Favorecemos la psicomotricidad gruesa, circuitos de coordinación y el juego activo en la Cancha Municipal para promover hábitos de vida saludable.',
      icon: <Activity className="w-5 h-5 text-sky-500" />,
      bg: 'bg-sky-50 dark:bg-sky-950/20',
      border: 'border-sky-100 dark:border-sky-900/30'
    },
    {
      title: 'Lenguajes Artísticos',
      desc: 'Estimulamos la expresión plástica libre, la pintura al aire libre, y el uso creativo de materiales proporcionados por colaboradores como Lápiz López.',
      icon: <Palette className="w-5 h-5 text-pink-500" />,
      bg: 'bg-pink-50 dark:bg-pink-950/20',
      border: 'border-pink-100 dark:border-pink-900/30'
    },
    {
      title: 'Exploración del Entorno Natural',
      desc: 'Incentivamos la curiosidad científica mediante la observación de plantas e insectos con lupas, y el aprendizaje sobre el reciclaje y cuidado ecológico.',
      icon: <TreePine className="w-5 h-5 text-emerald-500" />,
      bg: 'bg-emerald-50 dark:bg-emerald-950/20',
      border: 'border-emerald-100 dark:border-emerald-900/30'
    }
  ];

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
          Bases Pedagógicas
        </span>
        <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white">
          ¿Cómo Aprendemos?
        </h1>
        <p className="text-sm md:text-base text-gray-550 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed">
          Fundamentamos nuestra práctica en enfoques pedagógicos consolidados a nivel mundial, adaptados a la realidad de la educación no formal.
        </p>
      </motion.div>

      {/* Grid: Montessori / Reggio Emilia */}
      <div className="grid md:grid-cols-2 gap-8">
        <Card hoverEffect={false} className="space-y-4">
          <div className="border-b border-gray-100 dark:border-zinc-800 pb-3">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-green dark:text-brand-green-dark">Pedagogía Activa</span>
            <h3 className="text-lg font-extrabold text-gray-950 dark:text-white mt-1">
              Enfoque Montessori
            </h3>
          </div>
          <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
            Concebimos la Plaza Rómulo Gallegos como un <strong>"ambiente preparado"</strong>, un entorno ordenado y estéticamente amigable que promueve la exploración y el aprendizaje autónomo.
          </p>
          <ul className="text-xs text-gray-555 dark:text-gray-400 space-y-2 list-disc pl-4 leading-relaxed">
            <li><strong>Libertad de Elección:</strong> El párvulo elige en qué rincón trabajar según sus propios ritmos y necesidades.</li>
            <li><strong>Materiales Concretos:</strong> Uso de elementos reales y naturales presentes en la plaza.</li>
            <li><strong>Rol del Educador:</strong> Las coordinadoras y voluntarias actúan como guías y observadoras, interviniendo solo cuando es oportuno.</li>
          </ul>
        </Card>

        <Card hoverEffect={false} className="space-y-4">
          <div className="border-b border-gray-100 dark:border-zinc-800 pb-3">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-sky-dark dark:text-brand-sky">Relacional y Creativo</span>
            <h3 className="text-lg font-extrabold text-gray-950 dark:text-white mt-1">
              Enfoque Reggio Emilia
            </h3>
          </div>
          <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
            Integramos el principio del <strong>"espacio público como tercer educador"</strong>, donde las relaciones socioculturales y el entorno físico educan de manera colaborativa.
          </p>
          <ul className="text-xs text-gray-555 dark:text-gray-400 space-y-2 list-disc pl-4 leading-relaxed">
            <li><strong>El Entorno que Comunica:</strong> El parque y sus elementos son fuentes inagotables de diálogo y desafíos.</li>
            <li><strong>Escucha Activa:</strong> Las experiencias pedagógicas emergen de los intereses manifestados por los niños durante el juego.</li>
            <li><strong>Cien Lenguajes:</strong> Fomentamos la expresión dramática, gráfica y constructiva del párvulo.</li>
          </ul>
        </Card>
      </div>

      {/* Núcleos de Aprendizaje */}
      <section className="space-y-6">
        <h3 className="text-xl font-bold text-gray-900 dark:text-white text-center">
          Núcleos de Aprendizaje Priorizados
        </h3>
        <p className="text-center text-xs text-gray-550 dark:text-gray-400 max-w-xl mx-auto">
          Nuestras planificaciones organizan las experiencias en cinco núcleos clave para el desarrollo curricular de la primera infancia.
        </p>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 pt-4">
          {nucleos.map((nucleo, idx) => (
            <div
              key={idx}
              className={`p-5 rounded-2xl border ${nucleo.border} ${nucleo.bg} space-y-3 flex flex-col justify-between`}
            >
              <div className="space-y-2">
                <span className="p-2.5 bg-white dark:bg-zinc-900 inline-block rounded-xl shadow-sm border border-gray-100/50 dark:border-zinc-800">
                  {nucleo.icon}
                </span>
                <h4 className="font-extrabold text-xs text-gray-900 dark:text-white leading-snug">
                  {nucleo.title}
                </h4>
              </div>
              <p className="text-[10px] text-gray-550 dark:text-gray-400 leading-relaxed mt-1">
                {nucleo.desc}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
export default Metodologia;
