import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Menu, X, Phone, Mail, MapPin, ArrowRight, CheckCircle2, 
  Settings, Award, Users, ChevronRight, Download, MessageSquare, 
  Linkedin, Facebook, Twitter, ShieldCheck, Factory, Beaker, 
  TrendingUp, Search, Filter, Plus, FileText 
} from 'lucide-react';
import { data } from './data';

// --- Small Helper Components ---

const Section = ({ id, children, className = '', bg = 'white' }) => (
  <section 
    id={id} 
    className={`py-20 md:py-32 px-4 transition-colors duration-500 ${
      bg === 'dark' 
        ? 'bg-industrial-charcoal text-white' 
        : 'bg-white dark:bg-industrial-charcoal text-gray-900 dark:text-gray-100'
    } ${className}`}
  >
    <div className="max-w-7xl mx-auto">
      {children}
    </div>
  </section>
);

const Reveal = ({ children, delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
    viewport={{ once: true }}
  >
    {children}
  </motion.div>
);

// --- Main Components ---

const Navbar = ({ darkMode, setDarkMode }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Products', href: '#products' },
    { name: 'Infrastructure', href: '#infrastructure' },
    { name: 'Quality', href: '#quality' },
    { name: 'Case Studies', href: '#case-studies' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${
      scrolled 
        ? 'bg-white/90 dark:bg-industrial-charcoal/90 backdrop-blur-lg py-3 shadow-xl border-b border-gray-100 dark:border-gray-800' 
        : 'bg-transparent py-6'
    }`}>
      <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center space-x-2">
          <div className="w-10 h-10 bg-industrial-orange flex items-center justify-center rounded-sm">
            <span className="text-white font-black text-xl">K</span>
          </div>
          <div className={`font-montserrat font-black text-xl tracking-tighter ${scrolled || darkMode ? 'text-gray-900 dark:text-white' : 'text-white'}`}>
            KRPL<span className="text-industrial-orange font-bold text-xs uppercase block tracking-widest -mt-1">Industries</span>
          </div>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className={`font-semibold text-sm uppercase tracking-wider hover:text-industrial-orange transition-colors ${
                scrolled || darkMode ? 'text-gray-700 dark:text-gray-300' : 'text-white'
              }`}
            >
              {link.name}
            </a>
          ))}
          <button 
            onClick={() => setDarkMode(!darkMode)}
            className={`p-2 rounded-full transition-colors ${
              scrolled || darkMode ? 'hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300' : 'hover:bg-white/10 text-white'
            }`}
          >
            {darkMode ? <Plus className="rotate-45" size={20} /> : <Plus size={20} />}
          </button>
          <a href="#contact" className="btn-primary py-2 px-6 text-sm">Request RFQ</a>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center space-x-4">
          <button 
            onClick={() => setDarkMode(!darkMode)}
            className="p-2 text-gray-700 dark:text-white"
          >
            {darkMode ? <Plus className="rotate-45" size={20} /> : <Plus size={20} />}
          </button>
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className={scrolled || darkMode ? 'text-gray-900 dark:text-white' : 'text-white'}
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white dark:bg-industrial-charcoal-light border-b border-gray-100 dark:border-gray-800 overflow-hidden"
          >
            <div className="flex flex-col p-6 space-y-4">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  className="text-lg font-bold text-gray-800 dark:text-gray-200"
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <a href="#contact" className="btn-primary w-full" onClick={() => setIsOpen(false)}>Request RFQ</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => (
  <section className="relative h-screen flex items-center overflow-hidden bg-industrial-charcoal">
    {/* Dark Overlay with subtle industrial pattern */}
    <div className="absolute inset-0 z-10 bg-gradient-to-r from-industrial-charcoal via-industrial-charcoal/80 to-transparent"></div>
    
    {/* Background Illustration / Image Placeholder */}
    <div className="absolute inset-0 opacity-40">
      <div className="absolute inset-0 bg-[url('https://industrial-images.com/factory-bg.jpg')] bg-cover bg-center"></div>
      <div className="absolute inset-0 bg-blue-900/20 mix-blend-multiply"></div>
    </div>

    <div className="relative z-20 max-w-7xl mx-auto px-4 w-full">
      <div className="max-w-3xl">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <span className="inline-block px-4 py-1 bg-industrial-orange text-white text-sm font-bold tracking-widest uppercase mb-6">
            Engineering Excellence Since 1992
          </span>
          <h1 className="text-5xl md:text-7xl font-montserrat font-bold text-white mb-6 leading-[1.1]">
            High-Performance <span className="text-industrial-orange">Elastomer & Bearing</span> Solutions
          </h1>
          <p className="text-xl text-gray-300 mb-10 leading-relaxed font-light">
            Providing precision-engineered rubber components and structural bearings for global infrastructure projects, bridges, and heavy industrial applications.
          </p>
          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
            <a href="#quote" className="btn-primary">Request a Quote</a>
            <a href="#products" className="btn-secondary group">
              Explore Products <ArrowRight className="inline-block ml-2 group-hover:translate-x-2 transition-transform" size={18} />
            </a>
          </div>
        </motion.div>
      </div>
    </div>

    {/* Scroll Indicator */}
    <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center">
      <span className="text-white/50 text-xs uppercase tracking-widest mb-2 font-bold">Scroll</span>
      <div className="w-[1px] h-12 bg-gradient-to-b from-industrial-orange to-transparent"></div>
    </div>
  </section>
);

const Stats = () => (
  <div className="bg-white dark:bg-industrial-charcoal-light py-12 border-b border-gray-100 dark:border-gray-800">
    <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 lg:grid-cols-4 gap-8">
      {data.stats.map((stat, i) => (
        <Reveal key={i} delay={i * 0.1}>
          <div className="text-center">
            <div className="text-4xl md:text-5xl font-montserrat font-bold text-industrial-blue dark:text-industrial-orange mb-2">{stat.value}</div>
            <div className="text-xs md:text-sm font-bold text-gray-500 uppercase tracking-widest font-inter">{stat.label}</div>
          </div>
        </Reveal>
      ))}
    </div>
  </div>
);

const Products = () => (
  <Section id="products" className="bg-gray-50 dark:bg-industrial-charcoal">
    <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
      <div className="max-w-2xl">
        <h2 className="section-title text-industrial-charcoal dark:text-white">Precision <span className="text-industrial-orange">Industrial</span> Catalog</h2>
        <p className="text-gray-600 dark:text-gray-400 text-lg">Our bearing solutions are engineered to withstand extreme loads and environmental conditions with zero maintenance.</p>
      </div>
      <div className="flex items-center space-x-4">
        <button className="flex items-center space-x-2 px-4 py-2 border border-gray-200 dark:border-gray-700 rounded-sm text-sm font-bold bg-white dark:bg-industrial-charcoal text-gray-700 dark:text-gray-300">
          <Filter size={16} /> <span>Filter</span>
        </button>
        <button className="flex items-center space-x-2 px-4 py-2 border border-gray-200 dark:border-gray-700 rounded-sm text-sm font-bold bg-white dark:bg-industrial-charcoal text-gray-700 dark:text-gray-300">
          <Search size={16} /> <span>Search</span>
        </button>
      </div>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {data.products.map((product, i) => (
        <Reveal key={i} delay={i * 0.1}>
          <div className="card group h-full flex flex-col">
            <div className="relative h-64 mb-6 overflow-hidden bg-gray-100 dark:bg-industrial-charcoal">
              {/* Placeholder Image */}
              <div className="w-full h-full flex items-center justify-center text-gray-400 dark:text-gray-600">
                <Settings size={64} className="group-hover:rotate-45 transition-transform duration-700" />
              </div>
              <div className="absolute top-4 right-4 px-3 py-1 bg-industrial-blue text-white text-[10px] font-bold uppercase tracking-widest">
                {product.category}
              </div>
            </div>
            <h3 className="text-xl font-bold mb-3 dark:text-white font-montserrat">{product.name}</h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm mb-6 flex-grow">
              {product.description}
            </p>
            <div className="space-y-2 mb-8">
              {product.features.map((f, idx) => (
                <div key={idx} className="flex items-start text-xs text-gray-500 font-bold dark:text-gray-500">
                  <CheckCircle2 className="text-industrial-orange mr-2 shrink-0" size={14} />
                  <span>{f}</span>
                </div>
              ))}
            </div>
            <button className="w-full py-4 border border-gray-200 dark:border-gray-700 text-sm font-black uppercase tracking-widest hover:bg-industrial-charcoal hover:text-white dark:hover:bg-white dark:hover:text-industrial-charcoal transition-all">
              View Technical Specs
            </button>
          </div>
        </Reveal>
      ))}
    </div>
    
    <div className="mt-16 text-center">
      <button className="btn-primary flex items-center mx-auto">
        <Download className="mr-2" size={20} /> Download Complete Catalog (PDF)
      </button>
    </div>
  </Section>
);

const Infrastructure = () => (
  <Section id="infrastructure" bg="dark">
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
      <Reveal>
        <span className="text-industrial-orange font-bold uppercase tracking-[0.3em] text-sm mb-4 block">World Class Facilities</span>
        <h2 className="section-title text-white">Advanced Manufacturing & <span className="text-industrial-orange">Quality Labs</span></h2>
        <p className="text-gray-400 text-lg mb-8 leading-relaxed">
          Our manufacturing unit is equipped with state-of-the-art hydraulic presses, CNC machining centers, and testing labs capable of simulating 100 years of environmental stress.
        </p>
        
        <div className="space-y-6 mb-10">
          {data.facilities.map((fact, i) => (
            <div key={i} className="flex items-start">
              <div className="p-3 bg-industrial-charcoal-light text-industrial-orange mr-4">
                {fact.icon}
              </div>
              <div>
                <h4 className="font-bold text-white mb-1">{fact.title}</h4>
                <p className="text-sm text-gray-500">{fact.description}</p>
              </div>
            </div>
          ))}
        </div>
        
        <button className="btn-secondary">
          Take a Virtual Tour
        </button>
      </Reveal>
      
      <div className="grid grid-cols-2 gap-4">
        <Reveal delay={0.2}><div className="h-48 md:h-64 bg-industrial-charcoal-light flex items-center justify-center border border-white/5"><Factory size={48} className="text-white/10" /></div></Reveal>
        <Reveal delay={0.3}><div className="h-48 md:h-64 bg-industrial-charcoal-light flex items-center justify-center border border-white/5 transition-colors hover:border-industrial-orange"><Beaker size={48} className="text-white/10" /></div></Reveal>
        <Reveal delay={0.4}><div className="col-span-2 h-48 md:h-80 bg-industrial-charcoal-light flex items-center justify-center border border-white/5"><TrendingUp size={48} className="text-white/10" /></div></Reveal>
      </div>
    </div>
  </Section>
);

const Quality = () => (
  <Section id="quality">
    <div className="text-center max-w-3xl mx-auto mb-20">
      <h2 className="section-title">Quality Without <span className="text-industrial-blue">Compromise</span></h2>
      <p className="text-gray-600 dark:text-gray-400">KRPL follows the most stringent quality protocols validated by international certification bodies. We don't just build, we over-engineer.</p>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      {data.certifications.map((cert, i) => (
        <Reveal key={i} delay={i * 0.1}>
          <div className="p-8 border-2 border-dashed border-gray-100 dark:border-gray-800 text-center hover:border-industrial-blue transition-colors rounded-sm">
            <Award size={48} className="mx-auto mb-6 text-industrial-blue" />
            <h3 className="text-xl font-bold mb-2 dark:text-white uppercase tracking-tighter">{cert.name}</h3>
            <p className="text-sm text-gray-500 font-bold mb-4">{cert.org}</p>
            <div className="inline-block px-3 py-1 bg-green-500/10 text-green-500 text-[10px] font-black uppercase tracking-widest">Active & Verified</div>
          </div>
        </Reveal>
      ))}
    </div>
    
    <div className="mt-20 p-8 md:p-12 bg-industrial-blue text-white rounded-sm flex flex-col md:flex-row items-center justify-between">
      <div className="mb-8 md:mb-0 max-w-2xl">
        <h3 className="text-3xl font-bold mb-4">Industries We Empower</h3>
        <p className="text-white/80">From massive suspension bridges to metro rail networks, our components form the silent spine of modern infrastructure.</p>
      </div>
      <div className="flex flex-wrap justify-center gap-4">
        {['Railways', 'Bridges', 'Dams', 'Metros'].map((ind) => (
          <div key={ind} className="px-6 py-2 bg-white/10 backdrop-blur-sm border border-white/20 font-bold uppercase text-xs tracking-[0.2em]">{ind}</div>
        ))}
      </div>
    </div>
  </Section>
);

const Contact = () => (
  <Section id="contact" bg="dark">
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
      <Reveal>
        <h2 className="section-title text-white">Start Your <span className="text-industrial-orange">Technical</span> Inquiry</h2>
        <p className="text-gray-400 mb-12">Submit your requirements or drawings. Our engineering team responds to all technical RFQs within 24 hours.</p>
        
        <div className="space-y-8">
          <div className="flex items-center space-x-6">
            <div className="w-14 h-14 bg-industrial-charcoal-lighter flex items-center justify-center text-industrial-orange">
              <Phone />
            </div>
            <div>
              <p className="text-xs font-bold text-gray-600 uppercase tracking-widest">Call Technical Hotline</p>
              <p className="text-xl font-bold text-white">+91 999 000 1234</p>
            </div>
          </div>
          <div className="flex items-center space-x-6">
            <div className="w-14 h-14 bg-industrial-charcoal-lighter flex items-center justify-center text-industrial-orange">
              <Mail />
            </div>
            <div>
              <p className="text-xs font-bold text-gray-600 uppercase tracking-widest">Email RFQ / Drawings</p>
              <p className="text-xl font-bold text-white">rfq@kantarubber.com</p>
            </div>
          </div>
          <div className="flex items-center space-x-6">
            <div className="w-14 h-14 bg-industrial-charcoal-lighter flex items-center justify-center text-industrial-orange">
              <MapPin />
            </div>
            <div>
              <p className="text-xs font-bold text-gray-600 uppercase tracking-widest">Manufacturing Unit</p>
              <p className="text-xl font-bold text-white">Industrial Estate, Plot 45, Sector 6, New Delhi</p>
            </div>
          </div>
        </div>
      </Reveal>
      
      <Reveal delay={0.2}>
        <div className="bg-industrial-charcoal-lighter p-8 md:p-12 border border-white/5">
          <form className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-500 uppercase tracking-[0.2em]">Full Name</label>
                <input type="text" className="w-full bg-industrial-charcoal border-none p-4 text-white focus:ring-2 focus:ring-industrial-orange outline-none transition-all" placeholder="John Doe" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-500 uppercase tracking-[0.2em]">Company / Entity</label>
                <input type="text" className="w-full bg-industrial-charcoal border-none p-4 text-white focus:ring-2 focus:ring-industrial-orange outline-none transition-all" placeholder="Infra-Builders LLC" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-500 uppercase tracking-[0.2em]">Requirement Type</label>
              <select className="w-full bg-industrial-charcoal border-none p-4 text-white focus:ring-2 focus:ring-industrial-orange outline-none transition-all appearance-none">
                <option>Elastomeric Bearings</option>
                <option>Pot Bearings</option>
                <option>Bridge Bearings</option>
                <option>Custom Rubber Components</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-500 uppercase tracking-[0.2em]">Message / Details</label>
              <textarea rows="4" className="w-full bg-industrial-charcoal border-none p-4 text-white focus:ring-2 focus:ring-industrial-orange outline-none transition-all resize-none" placeholder="Provide dimensions, material grade, or specific load requirements..."></textarea>
            </div>
            <div className="p-6 border-2 border-dashed border-white/10 flex flex-col items-center justify-center space-y-2 hover:border-industrial-orange transition-colors cursor-pointer group">
              <FileText className="text-gray-600 group-hover:text-industrial-orange" />
              <p className="text-xs font-bold text-gray-600 uppercase">Attach Drawings/PDF (Max 10MB)</p>
            </div>
            <button className="btn-primary w-full py-5 text-xl tracking-tight">Generate B2B Inquiry</button>
          </form>
        </div>
      </Reveal>
    </div>
  </Section>
);

const Footer = () => (
  <footer className="bg-black text-white pt-24 pb-12 px-4 border-t border-white/5">
    <div className="max-w-7xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
        <div>
          <div className="flex items-center space-x-2 mb-8">
            <div className="w-8 h-8 bg-industrial-orange flex items-center justify-center">
              <span className="text-white font-black text-sm">K</span>
            </div>
            <div className="font-montserrat font-black text-xl tracking-tighter">
              KRPL<span className="text-industrial-orange font-bold text-[8px] uppercase block tracking-widest -mt-1">Industries</span>
            </div>
          </div>
          <p className="text-gray-500 text-sm leading-relaxed mb-6">
            Leading the path in structural engineering and rubber component manufacturing for global infrastructure projects.
          </p>
          <div className="flex space-x-4">
            {[Linkedin, Facebook, Twitter].map((Icon, i) => (
              <a key={i} href="#" className="w-10 h-10 bg-industrial-charcoal-lighter flex items-center justify-center hover:bg-industrial-orange hover:text-white transition-all text-gray-500">
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>
        
        {[
          { title: 'Products', links: ['Elastomer Bearings', 'Pot Bearings', 'Structural Bearings', 'Machinery Components'] },
          { title: 'Information', links: ['Manufacturing Unit', 'Quality Assurance', 'Certifications', 'Case Studies'] },
          { title: 'Contact', links: ['Request Quote', 'Privacy Policy', 'Cookie Policy', 'Terms of Service'] }
        ].map((col, i) => (
          <div key={i}>
            <h4 className="text-sm font-black uppercase tracking-[0.2em] mb-8">{col.title}</h4>
            <ul className="space-y-4">
              {col.links.map((link, j) => (
                <li key={j}><a href="#" className="text-gray-500 hover:text-industrial-orange transition-colors text-sm font-bold">{link}</a></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      
      <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-xs font-bold text-gray-600 uppercase tracking-widest">
          © 2025 Kanta Rubber Private Limited. All Rights Reserved.
        </p>
        <div className="flex items-center space-x-2 text-gray-600 uppercase text-[10px] font-black tracking-widest">
          <ShieldCheck size={14} className="text-industrial-orange" />
          <span>ISO 9001:2015 CERTIFIED PLANT</span>
        </div>
      </div>
    </div>
  </footer>
);

export default function App() {
  const [darkMode, setDarkMode] = useState(true);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  return (
    <div className="min-h-screen bg-white dark:bg-industrial-charcoal font-inter">
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
      
      <main>
        <Hero />
        <Stats />
        <Products />
        <Infrastructure />
        <Quality />
        <Contact />
      </main>
      
      <Footer />

      {/* Floating Buttons */}
      <div className="fixed bottom-8 right-8 z-40 flex flex-col space-y-4">
        <button className="w-14 h-14 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform">
          <MessageSquare size={28} />
        </button>
        <button 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="w-14 h-14 bg-industrial-charcoal-lighter text-white rounded-full flex items-center justify-center shadow-2xl hover:bg-industrial-orange transition-colors"
        >
          <ChevronRight className="-rotate-90" size={28} />
        </button>
      </div>
    </div>
  );
}
