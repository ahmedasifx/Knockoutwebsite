import React from 'react';
import { ArrowRight } from 'lucide-react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'link';
  size?: 'sm' | 'md' | 'lg';
  withArrow?: boolean;
  fullWidth?: boolean;
}

const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  withArrow = false,
  fullWidth = false,
  className = '',
  ...props
}) => {
  const baseStyles = "inline-flex items-center justify-center font-bold transition-all duration-300 focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed";
  
  const variants = {
    primary: "bg-brand-red text-white hover:bg-red-700 border border-transparent",
    secondary: "bg-black text-white hover:bg-gray-800 border border-transparent",
    outline: "bg-transparent text-black border-2 border-black hover:bg-black hover:text-white",
    link: "bg-transparent text-black hover:text-brand-red underline-offset-4 hover:underline p-0",
  };

  const sizes = {
    sm: "text-sm px-4 py-2",
    md: "text-base px-6 py-3",
    lg: "text-lg px-8 py-4",
  };

  // Override sizes for link variant
  const sizeStyles = variant === 'link' ? '' : sizes[size];

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${sizeStyles} ${fullWidth ? 'w-full' : ''} ${className}`}
      {...props}
    >
      {children}
      {withArrow && <ArrowRight className={`ml-2 ${size === 'sm' ? 'w-4 h-4' : 'w-5 h-5'}`} />}
    </button>
  );
};

export default Button;