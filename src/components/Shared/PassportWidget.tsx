import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, Circle } from 'lucide-react';
import { stampsData, type Stamp } from '../../data/mockData';

export const PassportWidget: React.FC = () => {
  const [stamps, setStamps] = useState<Stamp[]>(stampsData);

  const toggleStamp = (id: string) => {
    setStamps((prev) =>
      prev.map((s) =>
        s.id === id ? { ...s, initiallyUnlocked: !s.initiallyUnlocked } : s
      )
    );
  };

  const unlockedCount = stamps.filter((s) => s.initiallyUnlocked).length;

  return (
    <div className="bg-brand-bg dark:bg-zinc-950 p-6 md:p-8 rounded-3xl border border-gray-100 dark:border-zinc-800 shadow-sm max-w-4xl mx-auto">
      <div className="text-center mb-8">
        <span className="text-xs font-bold uppercase tracking-wider text-brand-green dark:text-brand-green-dark bg-brand-green-soft px-3 py-1 rounded-full">
          Gamificación Educativa
        </span>
        <h3 className="text-2xl md:text-3xl font-extrabold text-gray-900 dark:text-white mt-2">
          Pasaporte Pequeños Ciudadanos
        </h3>
        <p className="mt-2 text-sm text-gray-500 dark:text-gray-400 max-w-xl mx-auto">
          Cada niño y niña recibe un pasaporte físico para registrar sus aprendizajes. ¡Haz clic en las actividades de abajo para simular cómo se completan los sellos en tiempo real!
        </p>
      </div>

      <div className="grid md:grid-cols-12 gap-8 items-center">
        {/* Checklist */}
        <div className="md:col-span-5 space-y-3.5">
          <div className="bg-white dark:bg-zinc-900 p-4 rounded-2xl border border-gray-100 dark:border-zinc-800">
            <h4 className="text-sm font-bold text-gray-900 dark:text-white mb-3 flex items-center justify-between">
              <span>Registro de Actividades</span>
              <span className="text-xs text-brand-green dark:text-brand-green-dark">
                {unlockedCount} / {stamps.length} Sellos
              </span>
            </h4>
            <div className="space-y-2">
              {stamps.map((stamp) => (
                <button
                  key={stamp.id}
                  onClick={() => toggleStamp(stamp.id)}
                  className="w-full flex items-center gap-3 p-2.5 rounded-xl hover:bg-gray-55/50 dark:hover:bg-zinc-850/50 text-left smooth-transition group focus:outline-none"
                >
                  <span className="smooth-transition group-hover:scale-105">
                    {stamp.initiallyUnlocked ? (
                      <CheckCircle2 className="w-5 h-5 text-brand-green dark:text-brand-green-dark shrink-0" />
                    ) : (
                      <Circle className="w-5 h-5 text-gray-300 dark:text-zinc-650 shrink-0 group-hover:text-brand-green/70" />
                    )}
                  </span>
                  <div>
                    <p className={`text-xs font-semibold ${stamp.initiallyUnlocked ? 'text-gray-900 dark:text-white' : 'text-gray-550 dark:text-gray-400'}`}>
                      {stamp.title}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Passport Visual representation */}
        <div className="md:col-span-7">
          <div className="relative aspect-[4/3] bg-amber-50 dark:bg-zinc-900 rounded-2xl border-4 border-amber-800/20 dark:border-zinc-800 p-6 shadow-inner flex flex-col justify-between overflow-hidden">
            {/* Texture background */}
            <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#8b5a2b_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />

            <div className="flex justify-between items-center border-b border-amber-900/10 dark:border-zinc-800 pb-3 z-10">
              <span className="text-xs font-bold tracking-widest text-amber-800 dark:text-zinc-400 uppercase">
                Pasaporte Oficial
              </span>
              <span className="text-xs font-serif italic text-amber-800/60 dark:text-zinc-500">
                Siete de Febrero, Recoleta
              </span>
            </div>

            {/* Stamp grid */}
            <div className="grid grid-cols-3 gap-4 my-auto z-10">
              {stamps.map((stamp) => (
                <div
                  key={stamp.id}
                  className="flex flex-col items-center justify-center text-center relative"
                >
                  <AnimatePresence mode="wait">
                    {stamp.initiallyUnlocked ? (
                      <motion.div
                        key="unlocked"
                        initial={{ scale: 0.5, rotate: -20, opacity: 0 }}
                        animate={{ scale: 1, rotate: -10, opacity: 1 }}
                        exit={{ scale: 0.5, opacity: 0 }}
                        transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                        className="w-14 h-14 md:w-16 md:h-16 rounded-full border-2 border-dashed border-red-500 dark:border-red-400 flex items-center justify-center bg-red-50/70 dark:bg-red-950/20 shadow-sm relative group cursor-pointer"
                        title={stamp.unlockedDescription}
                      >
                        <span className="text-2xl md:text-3xl select-none filter drop-shadow">
                          {stamp.icon}
                        </span>
                        {/* Red rubber stamp ink effect */}
                        <div className="absolute inset-0.5 rounded-full border border-red-500/20 pointer-events-none mix-blend-multiply dark:mix-blend-normal" />
                      </motion.div>
                    ) : (
                      <motion.div
                        key="locked"
                        initial={{ opacity: 0.5 }}
                        animate={{ opacity: 1 }}
                        className="w-14 h-14 md:w-16 md:h-16 rounded-full border-2 border-dotted border-gray-300 dark:border-zinc-700 flex items-center justify-center bg-transparent grayscale select-none"
                      >
                        <span className="text-lg md:text-xl text-gray-300 dark:text-zinc-700 font-bold">
                          ?
                        </span>
                      </motion.div>
                    )}
                  </AnimatePresence>
                  <span className="text-[10px] font-bold text-amber-900/60 dark:text-zinc-500 mt-2 select-none">
                    {stamp.title.split(' ')[0]}
                  </span>
                </div>
              ))}
            </div>

            <div className="text-right text-[10px] text-amber-800/40 dark:text-zinc-500 z-10 select-none">
              MUNICIPALIDAD DE RECOLETA • 2026
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default PassportWidget;
