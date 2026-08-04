import React from 'react';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  variant?: 'default' | 'flat' | 'glass' | 'bordered';
}

export function Card({
  children,
  className = '',
  variant = 'default',
  ...props
}: CardProps) {
  const baseStyle = "rounded-xl transition-all duration-300";
  
  const variants = {
    default: "bg-neutral-900 border border-neutral-800 shadow-xl",
    flat: "bg-neutral-950 border border-neutral-900",
    glass: "bg-neutral-900/60 backdrop-blur-md border border-neutral-800/80 shadow-2xl",
    bordered: "bg-transparent border border-neutral-800",
  };

  return (
    <div
      className={`${baseStyle} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
