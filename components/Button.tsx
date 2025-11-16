
import React from 'react';
import { Link } from 'react-router-dom';
import type { CTA } from '../types';

interface ButtonProps {
  cta: CTA;
}

const Button: React.FC<ButtonProps> = ({ cta }) => {
  const baseClasses = "inline-block px-8 py-3 rounded-full font-bold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg";
  
  const styles = {
    primary: "bg-brand-cyan text-brand-primary hover:bg-opacity-90",
    secondary: "bg-transparent border-2 border-brand-cyan text-brand-cyan hover:bg-brand-cyan hover:text-brand-primary"
  };

  return (
    <Link to={cta.link} className={`${baseClasses} ${styles[cta.type]}`}>
      {cta.text}
    </Link>
  );
};

export default Button;
