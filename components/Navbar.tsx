import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import Button from './Button';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur-sm shadow-sm py-4' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="text-2xl md:text-3xl font-black tracking-tighter text-black">
          BOLD<span className="text-brand-red">.</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-8">
          <Link to="/" className="font-medium hover:text-brand-red transition-colors">Work</Link>
          <Link to="/about" className="font-medium hover:text-brand-red transition-colors">Agency</Link>
          <Button variant="primary" size="sm" onClick={() => window.location.hash = '#contact'}>
            Enquire Now
          </Button>
        </div>

        {/* Mobile Menu Toggle */}
        <button className="md:hidden text-black" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="fixed inset-0 top-[70px] bg-white z-40 flex flex-col p-8 space-y-6 md:hidden h-screen">
          <Link to="/" className="text-3xl font-bold hover:text-brand-red">Work</Link>
          <Link to="/about" className="text-3xl font-bold hover:text-brand-red">Agency</Link>
          <div className="pt-8 border-t border-gray-100">
             <Button fullWidth variant="primary" onClick={() => { window.location.hash = '#contact'; setIsOpen(false); }}>
              Start a Conversation
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;