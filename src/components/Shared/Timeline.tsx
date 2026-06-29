import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Compass, Award, Play } from 'lucide-react';
import { activitiesData } from '../../data/mockData';

export const Timeline: React.FC<{ limit?: number }> = ({ limit }) => {
  const items = limit ? activitiesData.slice(0, limit) : activitiesData;

  const getIcon = (category: string) => {
    switch (category) {
      case 'outdoor': return <Compass className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />;
      case 'art': return <Award className="w-5 h-5 text-amber-600 dark:text-amber-400" />;
      case 'sport': return <Play className="w-5 h-5 text-sky-600 dark:text-sky-400" />;
      default: return <Calendar className="w-5 h-5 text-zinc-600 dark:text-zinc-400" />;
    }
  };

  const getBadgeColor = (category: string) => {
    switch (category) {
      case 'outdoor': return 'bg-emerald-550/10 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300';
      case 'art': return 'bg-amber-500/10 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300';
      case 'sport': return 'bg-sky-500/10 text-sky-700 dark:bg-sky-500/10 dark:text-sky-300';
      default: return 'bg-zinc-500/10 text-zinc-700 dark:bg-zinc-500/10 dark:text-zinc-300';
    }
  };

  return (
    <div className="relative border-l border-gray-200 dark:border-zinc-800 ml-4 md:ml-6 pl-6 md:pl-8 space-y-8 py-2">
      {items.map((act, index) => (
        <motion.div
          key={act.id}
          initial={{ opacity: 0, x: -10 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.3, delay: index * 0.1 }}
          className="relative"
        >
          {/* Timeline Dot */}
          <span className="absolute -left-[45px] md:-left-[53px] top-1.5 flex items-center justify-center w-8 h-8 rounded-full bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 shadow-sm">
            {getIcon(act.category)}
          </span>

          <div className="flex flex-wrap items-baseline gap-2 mb-1">
            <span className="text-sm font-bold text-brand-green dark:text-brand-green-dark">
              {act.date}
            </span>
            <span className="h-3 w-px bg-gray-300 dark:bg-zinc-700 hidden sm:inline" />
            <span className={`text-xs px-2.5 py-0.5 rounded-full font-medium ${getBadgeColor(act.category)}`}>
              {act.category === 'outdoor' && 'Aire Libre'}
              {act.category === 'art' && 'Expresión Artística'}
              {act.category === 'sport' && 'Psicomotricidad'}
              {act.category === 'community' && 'Comunidad'}
            </span>
          </div>

          <h4 className="text-lg font-bold text-gray-900 dark:text-white">
            {act.title}
          </h4>
          <p className="mt-1 text-sm text-gray-600 dark:text-gray-400 max-w-2xl leading-relaxed">
            {act.description}
          </p>
        </motion.div>
      ))}
    </div>
  );
};
export default Timeline;
