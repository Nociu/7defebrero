import React from 'react';
import { motion } from 'framer-motion';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  children,
  className = '',
  ...props
}) => {
  const baseStyle = 'inline-flex items-center justify-center font-medium rounded-full smooth-transition focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-green dark:focus:ring-offset-zinc-900';
  
  const variants = {
    primary: 'bg-brand-green hover:bg-brand-green-dark text-white font-bold shadow-sm',
    secondary: 'bg-brand-yellow hover:bg-brand-yellow-dark text-zinc-900 font-bold shadow-sm',
    outline: 'border-2 border-brand-green bg-white text-brand-green-dark font-bold hover:bg-brand-green-soft shadow-sm',
    ghost: 'bg-transparent text-brand-green-dark font-semibold hover:bg-brand-green-soft'
  };

  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-2.5 text-base',
    lg: 'px-8 py-3.5 text-lg'
  };
  return (
    <motion.button
      whileTap={{ scale: 0.98 }}
      className={`${baseStyle} ${variants[variant]} ${sizes[size]} ${className}`}
      {...(props as any)}
    >
      {children}
    </motion.button>
  );
};
export default Button;
