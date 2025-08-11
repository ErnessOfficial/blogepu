import React, { useState, ReactNode } from 'react';

interface AccordionProps {
  title: string;
  icon: ReactNode;
  children: ReactNode;
  headerClassName?: string;
  titleClassName?: string;
}

const ChevronIcon = ({ isOpen }: { isOpen: boolean }) => (
    <svg 
        xmlns="http://www.w3.org/2000/svg" 
        className={`h-6 w-6 text-white transform transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} 
        fill="none" 
        viewBox="0 0 24 24" 
        stroke="currentColor"
    >
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
    </svg>
);


const Accordion: React.FC<AccordionProps> = ({ title, icon, children, headerClassName = 'bg-gray-700', titleClassName = 'text-base' }) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleAccordion = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className="rounded-lg shadow-lg overflow-hidden">
      <button
        onClick={toggleAccordion}
        className={`w-full flex items-center justify-between p-4 text-left text-white font-bold transition-colors duration-300 focus:outline-none ${headerClassName}`}
      >
        <div className="flex items-center">
            {icon}
            <span className={`capitalize ${titleClassName}`}>{title}</span>
        </div>
        <ChevronIcon isOpen={isOpen} />
      </button>
      <div
        className={`transition-all duration-500 ease-in-out overflow-hidden ${headerClassName}`}
        style={{
          maxHeight: isOpen ? '1000px' : '0',
          padding: isOpen ? '1rem' : '0 1rem',
        }}
      >
          {children}
      </div>
    </div>
  );
};

export default Accordion;