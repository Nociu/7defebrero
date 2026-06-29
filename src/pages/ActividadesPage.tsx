import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CalendarDays, Newspaper, X } from 'lucide-react';
import Timeline from '../components/Shared/Timeline';
import { newsData, type NewsItem } from '../data/mockData';
import Card from '../components/UI/Card';
import Button from '../components/UI/Button';

export const ActividadesPage: React.FC = () => {
  const [selectedNews, setSelectedNews] = useState<NewsItem | null>(null);

  return (
    <div className="max-w-6xl mx-auto px-4 py-12 md:py-16 space-y-16 pb-20">
      {/* Intro section */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="text-center space-y-4"
      >
        <span className="text-xs font-bold uppercase tracking-wider text-brand-green dark:text-brand-green-dark bg-brand-green-soft px-3 py-1 rounded-full">
          Agenda y Prensa
        </span>
        <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white">
          Actividades y Últimas Novedades
        </h1>
        <p className="text-sm md:text-base text-gray-550 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed">
          Mantente al día con el calendario de encuentros en la Plaza Rómulo Gallegos y las noticias del programa.
        </p>
      </motion.div>

      {/* Grid: Activities on Left, News on Right */}
      <div className="grid lg:grid-cols-12 gap-12">
        {/* Left: Timeline of Activities */}
        <div className="lg:col-span-5 space-y-6">
          <h3 className="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2 border-b border-gray-100 dark:border-zinc-800 pb-3">
            <CalendarDays className="w-5 h-5 text-brand-green" /> Calendario de Encuentros
          </h3>
          <p className="text-xs text-gray-500 dark:text-gray-400">
            Jornadas pedagógicas organizadas según las metodologías activas al aire libre.
          </p>
          <Timeline />
        </div>

        {/* Right: Latest News Grid */}
        <div className="lg:col-span-7 space-y-6">
          <h3 className="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2 border-b border-gray-100 dark:border-zinc-800 pb-3">
            <Newspaper className="w-5 h-5 text-brand-sky-dark" /> Tablón de Novedades
          </h3>
          <p className="text-xs text-gray-500 dark:text-gray-400">
            Registros fotográficos e hitos alcanzados por nuestra comunidad en Recoleta.
          </p>

          <div className="grid gap-6">
            {newsData.map((news) => (
              <Card key={news.id} className="flex flex-col sm:flex-row gap-4 p-4 items-start sm:items-center">
                <div className="w-full sm:w-1/3 aspect-[4/3] rounded-xl overflow-hidden shrink-0">
                  <img
                    src={news.imageUrl}
                    alt={news.title}
                    className="object-cover w-full h-full"
                  />
                </div>
                <div className="flex flex-col justify-between py-1 w-full">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-brand-green dark:text-brand-green-dark">
                      {news.category}
                    </span>
                    <h4 className="text-sm font-bold text-gray-900 dark:text-white mt-1 leading-snug">
                      {news.title}
                    </h4>
                    <p className="text-xs text-gray-555 dark:text-gray-400 mt-2 line-clamp-2">
                      {news.summary}
                    </p>
                  </div>
                  <div className="flex justify-between items-center mt-4">
                    <span className="text-[10px] text-gray-400 dark:text-zinc-550">
                      {news.date}
                    </span>
                    <button
                      onClick={() => setSelectedNews(news)}
                      className="text-xs font-bold text-brand-green hover:text-brand-green-dark cursor-pointer smooth-transition"
                    >
                      Leer más
                    </button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* News Modal Detail (AnimatePresence) */}
      <AnimatePresence>
        {selectedNews && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedNews(null)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />

            {/* Modal Body */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="relative bg-white dark:bg-zinc-900 rounded-3xl overflow-hidden max-w-2xl w-full max-h-[85vh] flex flex-col shadow-2xl border border-gray-100 dark:border-zinc-800 z-10"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedNews(null)}
                className="absolute top-4 right-4 z-20 p-2 rounded-full bg-black/20 hover:bg-black/40 text-white smooth-transition"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="overflow-y-auto no-scrollbar">
                {/* Header Image */}
                <div className="aspect-[21/9] w-full relative">
                  <img
                    src={selectedNews.imageUrl}
                    alt={selectedNews.title}
                    className="object-cover w-full h-full"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  <div className="absolute bottom-4 left-6 right-6 text-white">
                    <span className="text-[10px] font-bold uppercase tracking-wider bg-brand-green text-white px-2 py-0.5 rounded-md">
                      {selectedNews.category}
                    </span>
                    <h2 className="text-xl font-bold mt-1 text-white leading-tight">
                      {selectedNews.title}
                    </h2>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 md:p-8 space-y-4">
                  <p className="text-xs text-gray-400 dark:text-zinc-550">
                    Publicado el {selectedNews.date} • Pequeños Ciudadanos Recoleta
                  </p>
                  <p className="text-sm font-medium text-gray-700 dark:text-gray-250 italic border-l-2 border-brand-green pl-3">
                    {selectedNews.summary}
                  </p>
                  <div className="text-xs text-gray-600 dark:text-gray-350 leading-relaxed whitespace-pre-line pt-2">
                    {selectedNews.content}
                  </div>
                </div>

                {/* Footer close */}
                <div className="p-4 border-t border-gray-100 dark:border-zinc-850 flex justify-end bg-gray-50 dark:bg-zinc-900">
                  <Button variant="outline" size="sm" onClick={() => setSelectedNews(null)}>
                    Cerrar noticia
                  </Button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
export default ActividadesPage;
