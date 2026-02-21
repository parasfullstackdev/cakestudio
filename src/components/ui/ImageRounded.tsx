import React from 'react';

interface ImageRoundedProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  className?: string;
  wrapperClassName?: string;
}

export const ImageRounded: React.FC<ImageRoundedProps> = ({ 
  className = '', 
  wrapperClassName = '',
  ...props 
}) => {
  return (
    <div className={`overflow-hidden rounded-3xl ${wrapperClassName}`}>
      <img 
        className={`w-full h-full object-cover transition-transform duration-[600ms] ease-out hover:scale-[1.05] ${className}`} 
        {...props} 
      />
    </div>
  );
};
