import React from 'react';

interface IconWrapperProps {
  children: React.ReactNode;
  tooltip: string;
  className?: string;
}

const IconWrapper: React.FC<IconWrapperProps> = ({ children, tooltip, className }) => {
  return (
    <div className={`relative group inline-flex items-center justify-center ${className || ''}`} title={tooltip}>
      {children}
      <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-max max-w-xs px-2 py-1 bg-brand-secondary text-brand-text text-xs rounded-md shadow-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50 whitespace-nowrap">
        {tooltip}
      </div>
    </div>
  );
};

export default IconWrapper;
