import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary';
  children: React.ReactNode;
}

export function Button({ variant = 'primary', children, className = '', ...props }: ButtonProps) {
  const base =
    'font-semibold py-3 px-6 rounded-full transition focus:outline-none focus:ring-2 focus:ring-purple-400 disabled:opacity-60 disabled:cursor-not-allowed hover:cursor-pointer transform';
  const variants = {
    primary:
      'bg-purple-700 text-white hover:bg-purple-800 hover:scale-105',
    secondary:
      'bg-purple-100 text-purple-700 hover:bg-purple-200 hover:scale-105',
  };
  return (
    <button
      className={`${base} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
