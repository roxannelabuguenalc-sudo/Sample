import React, { ReactNode } from 'react';

interface ButtonProps {
  onClick: () => void;
  label: string;
  icon?: ReactNode;
  variant?: 'primary' | 'secondary' | 'danger';
  disabled?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ 
  onClick, 
  label, 
  icon, 
  variant = 'secondary',
  disabled = false 
}) => {
  
  const baseStyles = "inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-1 disabled:opacity-50 disabled:cursor-not-allowed";
  
  const variants = {
    primary: "bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-500 shadow-sm shadow-blue-200",
    secondary: "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50 hover:text-slate-900 focus:ring-slate-300",
    danger: "bg-white text-slate-600 border border-slate-200 hover:text-red-600 hover:border-red-200 hover:bg-red-50 focus:ring-red-200"
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`${baseStyles} ${variants[variant]}`}
      title={label}
    >
      {icon && <span>{icon}</span>}
      <span className="hidden sm:inline">{label}</span>
    </button>
  );
};