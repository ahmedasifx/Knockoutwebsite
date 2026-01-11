import React, { useState } from 'react';
import Button from './Button';

const ContactForm: React.FC = () => {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    // Simulate API call
    setTimeout(() => {
      setStatus('success');
    }, 1500);
  };

  if (status === 'success') {
    return (
      <div className="bg-green-50 p-8 rounded-lg border border-green-100 text-center">
        <h3 className="text-2xl font-bold text-green-800 mb-2">Message Received</h3>
        <p className="text-green-700 mb-6">We'll be in touch within 24 hours.</p>
        <Button variant="outline" onClick={() => setStatus('idle')}>Send another</Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label htmlFor="name" className="text-sm font-bold text-black uppercase tracking-wide">Name</label>
          <input 
            required 
            type="text" 
            id="name" 
            className="w-full bg-gray-50 border-b-2 border-gray-200 p-4 focus:outline-none focus:border-brand-red transition-colors"
            placeholder="John Doe"
          />
        </div>
        <div className="space-y-2">
          <label htmlFor="email" className="text-sm font-bold text-black uppercase tracking-wide">Email</label>
          <input 
            required 
            type="email" 
            id="email" 
            className="w-full bg-gray-50 border-b-2 border-gray-200 p-4 focus:outline-none focus:border-brand-red transition-colors"
            placeholder="john@company.com"
          />
        </div>
      </div>

      <div className="space-y-2">
        <label htmlFor="type" className="text-sm font-bold text-black uppercase tracking-wide">Enquiry Type</label>
        <select id="type" className="w-full bg-gray-50 border-b-2 border-gray-200 p-4 focus:outline-none focus:border-brand-red transition-colors appearance-none cursor-pointer">
          <option>Strategic Partnership</option>
          <option>Video Production</option>
          <option>Content Marketing</option>
          <option>Other</option>
        </select>
      </div>

      <div className="space-y-2">
        <label htmlFor="message" className="text-sm font-bold text-black uppercase tracking-wide">Project Details</label>
        <textarea 
          required 
          id="message" 
          rows={4} 
          className="w-full bg-gray-50 border-b-2 border-gray-200 p-4 focus:outline-none focus:border-brand-red transition-colors resize-none"
          placeholder="Tell us about your goals, timeline, and budget..."
        ></textarea>
      </div>

      <Button 
        type="submit" 
        variant="primary" 
        fullWidth 
        disabled={status === 'submitting'}
        withArrow
      >
        {status === 'submitting' ? 'Sending...' : 'Start a Conversation'}
      </Button>
    </form>
  );
};

export default ContactForm;