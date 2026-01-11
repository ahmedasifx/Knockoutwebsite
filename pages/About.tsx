import React from 'react';
import Section from '../components/Section';
import ContactForm from '../components/ContactForm';
import { Target, Users, Megaphone, TrendingUp } from 'lucide-react';

const ACTS = [
  {
    icon: Target,
    title: 'ACT I: Story',
    desc: 'We define the core narrative that separates you from the competition. No fluff, just leverage.',
    details: 'Brand positioning, Narrative design, Creative strategy'
  },
  {
    icon: Users,
    title: 'ACT II: Production',
    desc: 'We create high-volume, high-quality assets tailored for every platform. Speed meets quality.',
    details: 'Video production, Graphic design, Motion assets'
  },
  {
    icon: Megaphone,
    title: 'ACT III: Distribution',
    desc: 'We get the content in front of the right eyes using organic and paid amplification.',
    details: 'Social management, Paid media, Influencer seeding'
  },
  {
    icon: TrendingUp,
    title: 'ACT IV: Amplification',
    desc: 'We analyze, optimize, and scale what works. ROI is the only metric that matters.',
    details: 'Analytics, Reporting, Iterative scaling'
  }
];

const TEAM = [
    { name: 'Alex V.', role: 'Founder / Strategy', img: 'https://picsum.photos/400/500?random=1&grayscale' },
    { name: 'Jamie L.', role: 'Head of Production', img: 'https://picsum.photos/400/500?random=2&grayscale' },
    { name: 'Sam K.', role: 'Creative Director', img: 'https://picsum.photos/400/500?random=3&grayscale' },
];

const About: React.FC = () => {
  return (
    <div className="animate-fade-in pt-24">
      {/* 1. About Section */}
      <Section>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="relative">
                 <div className="absolute -top-4 -left-4 w-24 h-24 bg-brand-red opacity-10 rounded-full blur-2xl"></div>
                 <h1 className="text-5xl md:text-7xl font-black leading-[0.9] mb-8 relative z-10">
                    NOT JUST <br/> ANOTHER <br/> <span className="text-gray-400">AGENCY.</span>
                 </h1>
                 <div className="h-1 w-24 bg-brand-red mb-8"></div>
                 <p className="text-xl font-medium text-gray-800 mb-6 leading-relaxed">
                    We were tired of "pretty" work that didn't convert. So we built BOLD to bridge the gap between high-end production and hard-hitting performance marketing.
                 </p>
                 <p className="text-gray-500 leading-relaxed">
                    Founded in 2022, we act as a growth partner for challenger brands and established giants alike. We don't just make content; we engineer attention.
                 </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
                <img src="https://picsum.photos/400/600?random=office1&grayscale" className="w-full h-full object-cover rounded-lg translate-y-8" alt="Office" />
                <img src="https://picsum.photos/400/600?random=office2&grayscale" className="w-full h-full object-cover rounded-lg" alt="Team" />
            </div>
        </div>
      </Section>

      {/* 2. Framework (4 Acts) */}
      <Section className="bg-gray-50">
        <div className="text-center mb-16">
            <h2 className="text-4xl font-black mb-4">THE 4 ACTS FRAMEWORK</h2>
            <p className="text-gray-500 max-w-2xl mx-auto">Our proprietary process designed to move customers from "Who?" to "Shut up and take my money".</p>
        </div>

        <div className="relative">
            {/* Connecting line for desktop */}
            <div className="hidden md:block absolute top-12 left-0 right-0 h-0.5 bg-gray-200 -z-10"></div>
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                {ACTS.map((act, idx) => (
                    <div key={idx} className="bg-white p-8 md:p-6 lg:p-8 rounded-lg shadow-sm border border-gray-100 relative group hover:-translate-y-2 transition-transform duration-300">
                        <div className="w-16 h-16 bg-black text-white flex items-center justify-center rounded-full mb-6 mx-auto md:mx-0 group-hover:bg-brand-red transition-colors relative z-10 border-4 border-gray-50">
                            <act.icon size={28} />
                        </div>
                        <h3 className="text-xl font-black mb-3 text-center md:text-left">{act.title}</h3>
                        <p className="text-gray-600 text-sm mb-4 text-center md:text-left">{act.desc}</p>
                        <div className="pt-4 border-t border-gray-100">
                             <p className="text-xs font-bold text-gray-400 uppercase tracking-wide text-center md:text-left">{act.details}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
      </Section>

      {/* 3. Team */}
      <Section>
        <h2 className="text-4xl font-black mb-12">THE SQUAD</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            {TEAM.map((member, i) => (
                <div key={i} className="group">
                    <div className="overflow-hidden mb-4 relative">
                        <img src={member.img} alt={member.name} className="w-full aspect-[4/5] object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
                        <div className="absolute bottom-0 left-0 w-full h-1 bg-brand-red transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
                    </div>
                    <h3 className="text-2xl font-bold">{member.name}</h3>
                    <p className="text-gray-500">{member.role}</p>
                </div>
            ))}
        </div>
      </Section>

      {/* 4. Portfolio Embed (Mock) */}
      <Section className="bg-black text-white">
        <div className="flex justify-between items-center mb-8">
             <h2 className="text-3xl md:text-4xl font-black">SELECTED WORKS</h2>
             <span className="text-gray-500 text-sm font-bold uppercase tracking-wider">Scroll for more</span>
        </div>
        <div className="w-full h-[600px] bg-gray-900 border border-gray-800 rounded-lg flex items-center justify-center relative overflow-hidden group">
             {/* Mocking an embed */}
             <div className="absolute inset-0 bg-[url('https://picsum.photos/1920/1080?grayscale&blur=5')] bg-cover opacity-20"></div>
             <div className="text-center relative z-10 p-8">
                <p className="text-2xl font-bold mb-4">Interactive Portfolio Viewer</p>
                <p className="text-gray-400 mb-8 max-w-md mx-auto">Browse our full catalog of high-converting creative assets, filtered by industry and format.</p>
                <button className="px-8 py-3 bg-brand-red text-white font-bold hover:bg-white hover:text-black transition-colors">Launch Full Portfolio</button>
             </div>
        </div>
      </Section>

      {/* 5. Contact */}
      <Section id="contact" className="bg-gray-50">
        <div className="max-w-2xl mx-auto">
            <div className="text-center mb-10">
                <h2 className="text-4xl font-black mb-2">LET'S TALK</h2>
                <p className="text-gray-500">No pitch decks. Just results.</p>
            </div>
            <div className="bg-white p-8 md:p-12 shadow-xl rounded-xl border border-gray-100">
                <ContactForm />
            </div>
        </div>
      </Section>
    </div>
  );
};

export default About;