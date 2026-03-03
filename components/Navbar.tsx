
import * as React from 'react';
import { useState, useEffect } from 'react';
import { Link, useLocation } from "react-router-dom";
import { Menu, X, MessageCircle } from 'lucide-react';
import { BRAND_NAME, WHATSAPP_NUMBER } from '../constants';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const firstName = BRAND_NAME.split(' ')[0];
  const secondName = BRAND_NAME.split(' ')[1];

  const handleWhatsAppHelp = () => {
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=Hello, I need assistance with your leather collection.`, '_blank');
  };

  return (
    <nav 
      className={`fixed w-full z-50 transition-all duration-500 ${
        scrolled 
          ? 'bg-black/90 backdrop-blur-xl py-3 border-b border-white/10 shadow-2xl' 
          : 'bg-transparent py-8'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <Link to="/" className="group flex flex-col items-center">
          <span className="text-2xl md:text-3xl font-serif font-bold tracking-[0.2em] gold-accent leading-none group-hover:scale-105 transition-transform duration-500">
            {firstName}
          </span>
          <span className="text-[8px] md:text-[9px] tracking-[0.5em] text-white/50 uppercase font-light mt-1">
            {secondName} – LEATHER
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-12">
          {['Home', 'Shop', 'Contact'].map((item) => (
            <Link 
              key={item}
              to={item === 'Home' ? '/' : `/${item.toLowerCase()}`} 
              className={`text-[10px] tracking-[0.3em] uppercase font-bold transition-all duration-300 hover:text-[#c5a059] relative group ${
                (location.pathname === '/' && item === 'Home') || location.pathname === `/${item.toLowerCase()}` 
                  ? 'text-gold' 
                  : 'text-white/70'
              }`}
            >
              {item}
              <span className={`absolute -bottom-1 left-0 h-[1px] bg-gold transition-all duration-300 ${
                (location.pathname === '/' && item === 'Home') || location.pathname === `/${item.toLowerCase()}` ? 'w-full' : 'w-0 group-hover:w-full'
              }`}></span>
            </Link>
          ))}
          
          <button 
            onClick={handleWhatsAppHelp}
            className="flex items-center space-x-2 bg-gold/10 border border-gold/30 px-5 py-2.5 hover:bg-gold hover:text-black transition-all duration-300 group"
          >
            <MessageCircle size={14} className="group-hover:text-black" />
            <span className="text-[10px] font-black tracking-widest uppercase">WhatsApp Support</span>
          </button>
        </div>

        {/* Mobile Toggle */}
        <button 
          onClick={() => setIsOpen(!isOpen)} 
          className="md:hidden text-white/80 hover:text-gold transition-colors p-2"
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <div 
        className={`md:hidden absolute top-full left-0 w-full bg-black/95 backdrop-blur-3xl border-b border-white/5 transition-all duration-500 ease-in-out overflow-hidden ${
          isOpen ? 'max-h-[500px] opacity-100 py-10 shadow-2xl' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="flex flex-col items-center space-y-8">
          {['Home', 'Shop', 'Contact'].map((item) => (
            <Link 
              key={item}
              to={item === 'Home' ? '/' : `/${item.toLowerCase()}`} 
              className="text-xs tracking-[0.5em] uppercase font-bold text-white/80 hover:text-gold transition-colors"
            >
              {item}
            </Link>
          ))}
          <button 
            onClick={handleWhatsAppHelp}
            className="w-4/5 py-4 bg-gold text-black text-[10px] font-black uppercase tracking-widest flex items-center justify-center space-x-2"
          >
            <MessageCircle size={18} />
            <span>Instant Support</span>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
