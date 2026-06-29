import React from 'react';
import { motion } from 'framer-motion';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hoverEffect?: boolean;
}

export const Card: React.FC<CardProps> = ({
  children,
  className = '',
  hoverEffect = true
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      whileHover={hoverEffect ? { y: -6, transition: { duration: 0.2, ease: 'easeOut' } } : {}}
      className={`bg-white rounded-3xl border border-white p-6 shadow-premium hover:shadow-premium-hover smooth-transition ${className}`}
    >
      {children}
    </motion.div>
  );
};

export default Card;
