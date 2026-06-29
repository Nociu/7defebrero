import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Clock } from 'lucide-react';
import Card from '../components/UI/Card';
import kidsPlayingGarden from '../assets/kids_playing_garden.png';
import kidsPlayingSports from '../assets/kids_playing_sports.png';

export const Programa: React.FC = () => {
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
          Ambientes Pedagógicos
        </span>
        <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white">
          Espacios Educativos y Horarios
        </h1>
        <p className="text-sm md:text-base text-gray-550 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed">
          Diseñamos e implementamos experiencias de aprendizaje al aire libre, aprovechando el espacio público como el mejor ambiente educativo.
        </p>
      </motion.div>

      {/* Grid: Plaza and Cancha */}
      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="rounded-2xl overflow-hidden aspect-[4/3] shadow-sm border border-gray-150 dark:border-zinc-800">
            <img
              src={kidsPlayingGarden}
              alt="Plaza Rómulo Gallegos"
              className="object-cover w-full h-full"
            />
          </div>
          <Card hoverEffect={false} className="space-y-2">
            <h3 className="font-extrabold text-base text-gray-900 dark:text-white flex items-center gap-2">
              <MapPin className="w-5 h-5 text-brand-green" /> Plaza Rómulo Gallegos
            </h3>
            <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
              Ubicada en el corazón de la Población Siete de Febrero, cuenta con áreas verdes, árboles y juegos. Aquí se despliega nuestro "ambiente preparado", donde los niños exploran libremente la naturaleza, interactúan con la tierra y las plantas, y se promueve el aprendizaje autónomo.
            </p>
          </Card>
        </div>

        <div className="space-y-4">
          <div className="rounded-2xl overflow-hidden aspect-[4/3] shadow-sm border border-gray-150 dark:border-zinc-800">
            <img
              src={kidsPlayingSports}
              alt="Cancha Municipal"
              className="object-cover w-full h-full"
            />
          </div>
          <Card hoverEffect={false} className="space-y-2">
            <h3 className="font-extrabold text-base text-gray-900 dark:text-white flex items-center gap-2">
              <MapPin className="w-5 h-5 text-brand-sky-dark" /> Cancha Municipal
            </h3>
            <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
              Ubicada al costado de la plaza, este espacio amplio y seguro nos permite desarrollar experiencias relacionadas con la corporalidad y el movimiento. Con el apoyo del Club Deportivo El Veloz, organizamos circuitos motrices, dinámicas deportivas y juegos cooperativos.
            </p>
          </Card>
        </div>
      </div>

      {/* Horarios Section */}
      <section className="bg-white border border-white rounded-3xl p-8 md:p-12 shadow-premium hover:shadow-premium-hover smooth-transition duration-500">
        <div className="grid md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-5 space-y-3">
            <span className="p-3 bg-brand-yellow-soft text-brand-yellow-dark inline-block rounded-2xl border border-brand-yellow/20">
              <Clock className="w-6 h-6" />
            </span>
            <h3 className="text-2xl font-extrabold text-brand-green-dark">
              Nuestros Tiempos
            </h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Nos reunimos tres veces por semana en jornadas adaptadas a los ritmos y necesidades de la primera infancia, permitiendo la compatibilidad familiar.
            </p>
          </div>

          <div className="md:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-brand-green-soft/60 p-5 rounded-2xl text-center border border-brand-green/20 shadow-sm hover:scale-[1.02] smooth-transition">
              <span className="text-xs font-bold text-brand-green-dark block mb-1 uppercase tracking-wider">Martes</span>
              <span className="text-sm font-extrabold text-gray-800 block">16:00 - 18:00</span>
              <span className="text-[10px] text-gray-500 font-medium mt-1 block">Jornada Tarde</span>
            </div>
            <div className="bg-brand-green-soft/60 p-5 rounded-2xl text-center border border-brand-green/20 shadow-sm hover:scale-[1.02] smooth-transition">
              <span className="text-xs font-bold text-brand-green-dark block mb-1 uppercase tracking-wider">Jueves</span>
              <span className="text-sm font-extrabold text-gray-800 block">16:00 - 18:00</span>
              <span className="text-[10px] text-gray-500 font-medium mt-1 block">Jornada Tarde</span>
            </div>
            <div className="bg-brand-sky-soft/60 p-5 rounded-2xl text-center border border-brand-sky/20 shadow-sm hover:scale-[1.02] smooth-transition">
              <span className="text-xs font-bold text-brand-sky-dark block mb-1 uppercase tracking-wider">Sábado</span>
              <span className="text-sm font-extrabold text-gray-800 block">11:00 - 13:00</span>
              <span className="text-[10px] text-gray-500 font-medium mt-1 block">Jornada Mañana</span>
            </div>
          </div>
        </div>
      </section>

      {/* Routine structure */}
      <section className="space-y-6">
        <h3 className="text-lg font-bold text-gray-900 dark:text-white text-center">
          Estructura de Cada Encuentro
        </h3>
        <p className="text-center text-xs text-gray-500 dark:text-gray-400 max-w-xl mx-auto">
          Cada jornada cuenta con momentos pedagógicos planificados de manera flexible para garantizar el bienestar de los párvulos.
        </p>

        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 p-4 rounded-2xl space-y-2">
            <span className="text-xs font-extrabold text-brand-green dark:text-brand-green-dark bg-brand-green-soft px-2 py-0.5 rounded-md">
              1. Acogida
            </span>
            <h4 className="font-bold text-xs text-gray-900 dark:text-white">Bienvenida y Encuentro</h4>
            <p className="text-[10px] text-gray-500 dark:text-gray-400 leading-relaxed">
              Momento de reencuentro de las familias y niños. Asamblea corta para conversar sobre la jornada.
            </p>
          </div>

          <div className="bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 p-4 rounded-2xl space-y-2">
            <span className="text-xs font-extrabold text-brand-sky-dark dark:text-brand-sky bg-brand-sky-soft px-2 py-0.5 rounded-md">
              2. Experiencia
            </span>
            <h4 className="font-bold text-xs text-gray-900 dark:text-white">Actividad Central</h4>
            <p className="text-[10px] text-gray-500 dark:text-gray-400 leading-relaxed">
              Propuesta dirigida sobre los núcleos de aprendizaje (talleres ecológicos, plásticos o corporales).
            </p>
          </div>

          <div className="bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 p-4 rounded-2xl space-y-2">
            <span className="text-xs font-extrabold text-brand-yellow-dark bg-brand-yellow-soft px-2 py-0.5 rounded-md">
              3. Exploración
            </span>
            <h4 className="font-bold text-xs text-gray-900 dark:text-white">Ambiente Preparado</h4>
            <p className="text-[10px] text-gray-500 dark:text-gray-400 leading-relaxed">
              Juego libre y autónomo. Los párvulos eligen libremente con qué materiales e intereses interactuar.
            </p>
          </div>

          <div className="bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 p-4 rounded-2xl space-y-2">
            <span className="text-xs font-extrabold text-red-500 bg-red-50 dark:bg-red-950/20 px-2 py-0.5 rounded-md">
              4. Cierre
            </span>
            <h4 className="font-bold text-xs text-gray-900 dark:text-white">Puesta en Común</h4>
            <p className="text-[10px] text-gray-500 dark:text-gray-400 leading-relaxed">
              Conversación final sobre lo aprendido y registro de sellos y timbres en el Pasaporte.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
export default Programa;
