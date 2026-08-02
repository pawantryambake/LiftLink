import React from 'react';

export const Card = ({ children, className = '', hoverEffect = false }) => {
  const hoverClasses = hoverEffect 
    ? 'transition-all duration-200 hover:shadow-md hover:translate-y-[-1px]'
    : '';

  return (
    <div className={`rounded-[12px] border border-[#DADADA] bg-white shadow-sm overflow-hidden ${hoverClasses} ${className}`}>
      {children}
    </div>
  );
};

const CardHeader = ({ children, className = '' }) => {
  return (
    <div className={`border-b border-[#DADADA] px-6 py-4.5 bg-gray-50/20 ${className}`}>
      {children}
    </div>
  );
};

const CardBody = ({ children, className = '' }) => {
  return (
    <div className={`px-6 py-5 ${className}`}>
      {children}
    </div>
  );
};

const CardFooter = ({ children, className = '' }) => {
  return (
    <div className={`border-t border-[#DADADA] bg-gray-50/10 px-6 py-4 ${className}`}>
      {children}
    </div>
  );
};

Card.Header = CardHeader;
Card.Body = CardBody;
Card.Footer = CardFooter;

export default Card;
