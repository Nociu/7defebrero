import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, X, ArrowLeft, ArrowRight } from 'lucide-react';
import { galleryData } from '../data/mockData';

export const GaleriaPage: React.FC = () => {
  const [filter, setFilter] = useState<'todos' | 'juego' | 'naturaleza' | 'arte' | 'comunidad'>('todos');
  const [activePhotoIndex, setActivePhotoIndex] = useState<number | null>(null);

  const categories = [
    { value: 'todos', label: 'Todos' },
    { value: 'juego', label: 'Juego Activo' },
    { value: 'naturaleza', label: 'Exploración Natural' },
    { value: 'arte', label: 'Expresión Artística' },
    { value: 'comunidad', label: 'Comunidad' }
  ];

  const filteredItems = filter === 'todos'
    ? galleryData
    : galleryData.filter((item) => item.category === filter);

  const handlePrev = () => {
    if (activePhotoIndex === null) return;
    setActivePhotoIndex((prev) => (prev !== null && prev > 0 ? prev - 1 : filteredItems.length - 1));
  };

  const handleNext = () => {
    if (activePhotoIndex === null) return;
    setActivePhotoIndex((prev) => (prev !== null && prev < filteredItems.length - 1 ? prev + 1 : 0));
  };

  const activePhoto = activePhotoIndex !== null ? filteredItems[activePhotoIndex] : null;

  return (
    <div className="max-w-6xl mx-auto px-4 py-12 md:py-16 space-y-8 pb-20">
      {/* Intro section */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="text-center space-y-4"
      >
        <span className="text-xs font-bold uppercase tracking-wider text-brand-green dark:text-brand-green-dark bg-brand-green-soft px-3 py-1 rounded-full">
          Galería de Actividades
        </span>
        <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white">
          Momentos Pequeños Ciudadanos
        </h1>
        <p className="text-sm md:text-base text-gray-550 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed">
          Fotografías reales y representativas que capturan el aprendizaje y el juego de los niños y niñas al aire libre.
        </p>
      </motion.div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap justify-center gap-2 border-b border-gray-100 dark:border-zinc-800 pb-4">
        {categories.map((cat) => (
          <button
            key={cat.value}
            onClick={() => {
              setFilter(cat.value as any);
              setActivePhotoIndex(null);
            }}
            className={`px-4 py-2 rounded-full text-xs font-semibold smooth-transition focus:outline-none cursor-pointer ${
              filter === cat.value
                ? 'bg-brand-green text-white shadow-sm dark:bg-brand-green-dark'
                : 'bg-white dark:bg-zinc-900 text-gray-600 dark:text-gray-300 border border-gray-150 dark:border-zinc-800 hover:bg-gray-50 dark:hover:bg-zinc-800'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Photo Grid */}
      <motion.div
        layout
        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 pt-4"
      >
        <AnimatePresence mode="popLayout">
          {filteredItems.map((item, idx) => (
            <motion.div
              layout
              key={item.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              onClick={() => setActivePhotoIndex(idx)}
              className="relative group rounded-2xl overflow-hidden aspect-[4/3] border border-gray-100 dark:border-zinc-800 shadow-sm cursor-pointer"
            >
              <img
                src={item.imageUrl}
                alt={item.title}
                className="object-cover w-full h-full transform group-hover:scale-105 smooth-transition"
              />
              {/* Overlay on hover */}
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 smooth-transition flex flex-col justify-end p-4">
                <span className="text-[10px] text-brand-yellow font-extrabold uppercase tracking-wider">
                  {item.category}
                </span>
                <h4 className="text-white font-bold text-sm mt-0.5 leading-snug">
                  {item.title}
                </h4>
                <p className="text-gray-200 text-[10px] line-clamp-1 mt-1 leading-normal">
                  {item.description}
                </p>
                <span className="absolute top-4 right-4 p-2 bg-white/20 rounded-full text-white backdrop-blur-sm">
                  <Eye className="w-4 h-4" />
                </span>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Lightbox Modal (AnimatePresence) */}
      <AnimatePresence>
        {activePhotoIndex !== null && activePhoto && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActivePhotoIndex(null)}
              className="absolute inset-0 bg-black/90 backdrop-blur-md"
            />

            {/* Modal Body */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative max-w-4xl w-full flex flex-col items-center z-10"
            >
              {/* Controls */}
              <button
                onClick={() => setActivePhotoIndex(null)}
                className="absolute -top-12 right-2 p-2 rounded-full bg-white/10 hover:bg-white/25 text-white smooth-transition"
                aria-label="Cerrar galería"
              >
                <X className="w-5 h-5" />
              </button>

              <button
                onClick={handlePrev}
                className="absolute left-2 p-3 rounded-full bg-black/40 hover:bg-black/60 text-white smooth-transition focus:outline-none"
                aria-label="Imagen anterior"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>

              <button
                onClick={handleNext}
                className="absolute right-2 p-3 rounded-full bg-black/40 hover:bg-black/60 text-white smooth-transition focus:outline-none"
                aria-label="Imagen siguiente"
              >
                <ArrowRight className="w-5 h-5" />
              </button>

              {/* Main Image */}
              <div className="bg-zinc-950 rounded-2xl overflow-hidden border border-zinc-800 shadow-2xl max-w-3xl w-full aspect-[4/3]">
                <img
                  src={activePhoto.imageUrl}
                  alt={activePhoto.title}
                  className="object-contain w-full h-full"
                />
              </div>

              {/* Text Info */}
              <div className="text-center text-white mt-4 max-w-xl px-4">
                <span className="text-xs font-bold uppercase tracking-wider text-brand-green">
                  {activePhoto.category}
                </span>
                <h3 className="text-lg font-bold text-white mt-1">
                  {activePhoto.title}
                </h3>
                <p className="text-xs text-gray-350 mt-1 leading-relaxed">
                  {activePhoto.description}
                </p>
                <span className="text-[10px] text-gray-500 mt-2 block">
                  Foto {activePhotoIndex + 1} de {filteredItems.length}
                </span>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
export default GaleriaPage;
