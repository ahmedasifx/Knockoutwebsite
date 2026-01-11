import React from 'react';

interface SectionProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
  fullWidth?: boolean;
}

const Section: React.FC<SectionProps> = ({ children, className = '', id, fullWidth = false }) => {
  return (
    <section id={id} className={`py-16 md:py-24 relative overflow-hidden ${className}`}>
      <div className={`${fullWidth ? 'w-full px-4' : 'max-w-7xl mx-auto px-6 md:px-12'}`}>
        {children}
      </div>
    </section>
  );
};

export default Section;