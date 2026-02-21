import React from 'react';

interface SectionTitleProps {
  children: React.ReactNode;
  className?: string;
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
}

export const SectionTitle: React.FC<SectionTitleProps> = ({ 
  children, 
  className = '',
  as: Component = 'h2'
}) => {
  return (
    <Component className={`font-serif text-5xl md:text-6xl lg:text-7xl font-bold tracking-tighter ${className}`}>
      {children}
    </Component>
  );
};
