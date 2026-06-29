import React from 'react';
import { motion } from 'framer-motion';
import { statsData } from '../../data/mockData';

export const Stats: React.FC = () => {
  return (
    <div className="bg-white dark:bg-zinc-900 border-y border-gray-100 dark:border-zinc-800 py-12">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {statsData.map((stat, index) => (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1, ease: 'easeOut' }}
              className="text-center"
            >
              <h3 className="text-4xl md:text-5xl font-extrabold text-brand-green dark:text-brand-green-dark">
                {stat.value}
              </h3>
              <p className="mt-2 text-sm md:text-base text-gray-500 dark:text-gray-400 font-medium">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};
export default Stats;
