import React from 'react';
import { Instagram, Linkedin, Twitter } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black text-white py-16 px-6 md:px-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="col-span-1 md:col-span-2">
          <h2 className="text-4xl font-black mb-6">BOLD<span className="text-brand-red">.</span></h2>
          <p className="text-gray-400 text-lg max-w-sm mb-8">
            The growth-focused creative partner for modern brands. We turn attention into revenue.
          </p>
          <div className="flex space-x-4">
            <a href="#" className="p-2 bg-gray-900 rounded-full hover:bg-brand-red transition-colors"><Instagram size={20} /></a>
            <a href="#" className="p-2 bg-gray-900 rounded-full hover:bg-brand-red transition-colors"><Linkedin size={20} /></a>
            <a href="#" className="p-2 bg-gray-900 rounded-full hover:bg-brand-red transition-colors"><Twitter size={20} /></a>
          </div>
        </div>

        <div>
          <h3 className="font-bold text-lg mb-4 text-gray-200">Agency</h3>
          <ul className="space-y-3 text-gray-400">
            <li><a href="#/" className="hover:text-white transition-colors">Work</a></li>
            <li><a href="#/about" className="hover:text-white transition-colors">About</a></li>
            <li><a href="#/about" className="hover:text-white transition-colors">Services</a></li>
            <li><a href="#/about" className="hover:text-white transition-colors">Team</a></li>
          </ul>
        </div>

        <div>
          <h3 className="font-bold text-lg mb-4 text-gray-200">Contact</h3>
          <ul className="space-y-3 text-gray-400">
            <li>hello@boldagency.com</li>
            <li>+1 (555) 123-4567</li>
            <li className="pt-4">
               <a href="#contact" className="text-brand-red font-bold hover:underline">Start a Project &rarr;</a>
            </li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-gray-900 flex flex-col md:flex-row justify-between text-gray-500 text-sm">
        <p>&copy; {new Date().getFullYear()} BOLD Agency. All rights reserved.</p>
        <div className="flex space-x-6 mt-4 md:mt-0">
          <a href="#" className="hover:text-white">Privacy</a>
          <a href="#" className="hover:text-white">Terms</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;