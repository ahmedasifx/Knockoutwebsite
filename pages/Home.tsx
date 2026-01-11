import React, { useRef } from 'react';
import Section from '../components/Section';
import Button from '../components/Button';
import ContactForm from '../components/ContactForm';
import { Play, TrendingUp, Zap, Camera, ArrowRight, Star } from 'lucide-react';
import { ServiceItem } from '../types';

const SERVICES: ServiceItem[] = [
  {
    id: '1',
    title: 'Creative Partner',
    description: 'Brand identity and creative direction that cuts through the noise.',
    points: ['Brand Identity', 'Art Direction', 'Campaign Concepting'],
    iconName: 'Zap'
  },
  {
    id: '2',
    title: 'Strategic Partner',
    description: 'Data-backed growth strategies tailored for modern platforms.',
    points: ['Content Strategy', 'Growth Hacking', 'Performance Analysis'],
    iconName: 'TrendingUp'
  },
  {
    id: '3',
    title: 'Production Partner',
    description: 'High-end video and content production scaling at speed.',
    points: ['Video Production', 'Post-Production', 'Motion Graphics'],
    iconName: 'Camera'
  }
];

const BRANDS = [
  'Nike', 'Spotify', 'Airbnb', 'Red Bull', 'Tesla', 'Uber'
];

const Home: React.FC = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollServices = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = direction === 'left' ? -350 : 350;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <div className="animate-fade-in">
      {/* 1. Hero Section */}
      <Section className="min-h-[85vh] flex flex-col justify-center pt-32 pb-16">
        <div className="max-w-4xl">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-black tracking-tight leading-[0.95] mb-8">
            GROWTH THROUGH <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-black to-gray-600">ATTENTION.</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-500 max-w-2xl mb-10 font-medium">
            We are the creative partner for brands that want to dominate culture, not just exist in it. Strategy, production, and execution at speed.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button size="lg" withArrow onClick={() => window.location.hash = '#contact'}>Enquire Now</Button>
            <Button variant="outline" size="lg" onClick={() => document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' })}>View Work</Button>
          </div>
        </div>
      </Section>

      {/* 2. Showreel */}
      <Section id="showreel" fullWidth className="py-0">
        <div className="relative w-full aspect-video bg-black group overflow-hidden cursor-pointer">
          <img 
            src="https://picsum.photos/1920/1080?grayscale&blur=2" 
            alt="Showreel Cover" 
            className="w-full h-full object-cover opacity-60 group-hover:opacity-40 transition-opacity duration-500"
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-20 h-20 md:w-24 md:h-24 rounded-full border-2 border-white flex items-center justify-center backdrop-blur-sm group-hover:bg-brand-red group-hover:border-brand-red transition-all duration-300">
              <Play fill="white" className="w-8 h-8 text-white ml-1" />
            </div>
          </div>
          <div className="absolute bottom-8 left-8 md:bottom-12 md:left-12">
            <p className="text-white font-bold tracking-widest uppercase text-sm mb-2">Agency Showreel</p>
            <p className="text-white text-2xl md:text-4xl font-black">2024 / 2025</p>
          </div>
        </div>
      </Section>

      {/* 3. Social Proof / Performance */}
      <Section id="work">
        <div className="flex justify-between items-end mb-12">
          <div>
             <h2 className="text-4xl md:text-5xl font-black mb-4">DRIVING IMPACT</h2>
             <p className="text-gray-500 text-lg">High-performance content that converts.</p>
          </div>
          <Button variant="link" withArrow className="hidden md:flex">View All Case Studies</Button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <div key={i} className="group relative aspect-[9/16] bg-gray-100 overflow-hidden rounded-lg cursor-pointer">
              <img 
                src={`https://picsum.photos/600/1000?random=${i}&grayscale`} 
                alt="Social Content" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                 <h3 className="text-white font-bold text-xl mb-1">Viral Campaign {i}</h3>
                 <p className="text-brand-red font-bold flex items-center gap-2">
                   <TrendingUp size={16} /> 2.4M Views
                 </p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* 4. Brands */}
      <Section className="bg-gray-50">
        <p className="text-center text-gray-400 font-bold uppercase tracking-widest mb-12 text-sm">Trusted by Industry Leaders</p>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 md:gap-16 items-center opacity-60">
          {BRANDS.map((brand) => (
            <div key={brand} className="text-2xl md:text-3xl font-black text-center text-gray-400 hover:text-black transition-colors cursor-default">
              {brand}
            </div>
          ))}
        </div>
      </Section>

      {/* 5. Services */}
      <Section>
        <div className="flex justify-between items-center mb-12">
          <h2 className="text-4xl md:text-5xl font-black">HOW WE PARTNER</h2>
          <div className="flex space-x-2">
            <button onClick={() => scrollServices('left')} className="p-3 border border-gray-200 hover:bg-black hover:text-white transition-colors rounded-full">
              <ArrowRight className="rotate-180 w-5 h-5" />
            </button>
            <button onClick={() => scrollServices('right')} className="p-3 border border-gray-200 hover:bg-black hover:text-white transition-colors rounded-full">
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div 
          ref={scrollRef} 
          className="flex space-x-6 overflow-x-auto no-scrollbar pb-8"
        >
          {SERVICES.map((service) => (
            <div key={service.id} className="min-w-[320px] md:min-w-[400px] p-8 border border-gray-200 hover:border-brand-red transition-colors bg-white group flex flex-col h-full">
              <div className="mb-6 p-4 bg-gray-50 w-fit rounded-lg group-hover:bg-brand-red group-hover:text-white transition-colors">
                 {service.iconName === 'Zap' && <Zap size={24} />}
                 {service.iconName === 'TrendingUp' && <TrendingUp size={24} />}
                 {service.iconName === 'Camera' && <Camera size={24} />}
              </div>
              <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
              <p className="text-gray-500 mb-8 flex-grow">{service.description}</p>
              <ul className="space-y-3 mb-8 border-t border-gray-100 pt-6">
                {service.points.map((point, idx) => (
                  <li key={idx} className="flex items-center text-sm font-medium">
                    <div className="w-1.5 h-1.5 bg-brand-red rounded-full mr-3" />
                    {point}
                  </li>
                ))}
              </ul>
              <Button variant="outline" fullWidth onClick={() => window.location.hash = '#contact'}>Enquire Now</Button>
            </div>
          ))}
        </div>
      </Section>

      {/* 6. Testimonials */}
      <Section className="bg-black text-white">
        <div className="max-w-4xl mx-auto text-center">
          <Star className="w-12 h-12 text-brand-red mx-auto mb-8 fill-brand-red" />
          <h2 className="text-3xl md:text-5xl font-bold leading-tight mb-8">
            "BOLD didn't just make a video, they built a revenue engine for our Q4 launch. The ROI was undeniable within 48 hours."
          </h2>
          <div className="flex flex-col items-center">
            <div className="w-16 h-16 rounded-full bg-gray-700 mb-4 overflow-hidden">
              <img src="https://picsum.photos/100/100?random=user" alt="Client" />
            </div>
            <p className="font-bold text-lg">Sarah Jenkins</p>
            <p className="text-gray-400">CMO, TechFlow</p>
          </div>
        </div>
      </Section>

      {/* 7. Case Studies List */}
      <Section>
        <h2 className="text-4xl font-black mb-12">FEATURED WORK</h2>
        <div className="space-y-8">
            {[1, 2].map(i => (
                <div key={i} className="group grid grid-cols-1 md:grid-cols-2 gap-8 items-center border-b border-gray-100 pb-12 last:border-0">
                    <div className="order-2 md:order-1">
                        <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-2">Nike • Campaign</h3>
                        <h4 className="text-3xl font-bold mb-4">Redefining Urban Movement</h4>
                        <p className="text-gray-500 mb-6 max-w-md">We challenged the status quo of urban running with a raw, community-first documentary series that sparked a movement.</p>
                        <a href="#" className="inline-flex items-center font-bold text-black border-b-2 border-brand-red hover:text-brand-red transition-colors pb-1">
                            Read Case Study <ArrowRight size={16} className="ml-2" />
                        </a>
                    </div>
                    <div className="order-1 md:order-2 overflow-hidden rounded-lg">
                        <img 
                            src={`https://picsum.photos/800/600?random=${i+10}&grayscale`} 
                            alt="Case Study" 
                            className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-700"
                        />
                    </div>
                </div>
            ))}
        </div>
      </Section>

      {/* 8. Final CTA */}
      <Section id="contact" className="bg-gray-50">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
                <h2 className="text-5xl md:text-6xl font-black mb-6 leading-none">READY TO<br/>GROW?</h2>
                <p className="text-xl text-gray-600 mb-8 max-w-md">
                    Stop blending in. Let's build a strategy that commands attention and drives real business results.
                </p>
                <div className="hidden lg:block">
                    <p className="text-sm text-gray-400 uppercase tracking-widest font-bold mb-4">Contact Info</p>
                    <p className="text-xl font-bold mb-2">hello@boldagency.com</p>
                    <p className="text-xl font-bold">+1 (555) 123-4567</p>
                </div>
            </div>
            <div className="bg-white p-8 md:p-12 shadow-xl rounded-xl">
                <ContactForm />
            </div>
        </div>
      </Section>
    </div>
  );
};

export default Home;