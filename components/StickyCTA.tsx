import React from 'react';
import { MessageCircle } from 'lucide-react';

const StickyCTA: React.FC = () => {
  return (
    <div className="fixed bottom-6 right-6 z-40 md:hidden">
        <a href="#contact" className="flex items-center justify-center w-14 h-14 bg-brand-red rounded-full text-white shadow-lg hover:bg-red-700 transition-colors">
            <MessageCircle size={24} />
        </a>
    </div>
  );
};

export default StickyCTA;