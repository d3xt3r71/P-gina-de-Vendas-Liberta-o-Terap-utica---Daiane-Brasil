
import React from 'react';

interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  pulse?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ children, onClick, className = '', pulse = false }) => {
  return (
    <button
      onClick={onClick}
      className={`
        bg-[#08A71E] hover:bg-[#068a18] text-white font-bold py-4 px-8 rounded-full 
        shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95
        text-lg md:text-xl uppercase tracking-wider
        ${pulse ? 'animate-bounce md:animate-pulse shadow-[#08A71E]/50' : ''}
        ${className}
      `}
    >
      {children}
    </button>
  );
};
