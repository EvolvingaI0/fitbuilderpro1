import React from 'react';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

const Card: React.FC<CardProps> = ({ children, className = '', ...props }) => {
  return (
    <div {...props} className={`bg-surface rounded-xl shadow-md border border-gray-200 p-6 transition-all duration-300 ${className}`}>
      {children}
    </div>
  );
};

export default Card;