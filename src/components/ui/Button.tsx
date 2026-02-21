import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'dark' | 'outline';
  className?: string;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  className = '', 
  ...props 
}) => {
  const baseClasses = "rounded-full px-6 py-2.5 font-sans font-medium transition-all duration-[250ms] inline-block text-center cursor-pointer hover:brightness-90";
  
  const variants = {
    primary: "bg-bakery-pink text-bakery-brown",
    secondary: "bg-bakery-cream text-bakery-brown",
    dark: "bg-bakery-brown text-bakery-cream",
    outline: "border-2 border-bakery-brown text-bakery-brown bg-transparent",
  };

  return (
    <button className={`${baseClasses} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
};
