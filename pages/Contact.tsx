import * as React from 'react';
import { MessageCircle, Instagram, Mail, Phone, MapPin, Clock } from 'lucide-react';
import { WHATSAPP_NUMBER, INSTAGRAM_HANDLE, BRAND_NAME } from '../constants';

const Contact: React.FC = () => {
  return (
    <div className="pt-32 pb-24 px-6 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <p className="gold-accent tracking-[0.4em] uppercase text-xs mb-4 font-bold">Get In Touch</p>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6">Let's Connect</h1>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg italic leading-relaxed">
            Whether you have a question about our craftsmanship, sizing, or wish to commission a bespoke pair, our specialists are ready to assist you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
          {/* Contact Details */}
          <div className="space-y-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="p-8 bg-[#0d0d0d] border border-white/5 space-y-4">
                <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center">
                  <Phone className="gold-accent" size={24} />
                </div>
                <h3 className="text-lg font-bold uppercase tracking-widest">Phone</h3>
                <p className="text-gray-400">+212 600 000 000</p>
              </div>
              <div className="p-8 bg-[#0d0d0d] border border-white/5 space-y-4">
                <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center">
                  <Mail className="gold-accent" size={24} />
                </div>
                <h3 className="text-lg font-bold uppercase tracking-widest">Email</h3>
                <p className="text-gray-400">concierge@prettyshoes.ma</p>
              </div>
              <div className="p-8 bg-[#0d0d0d] border border-white/5 space-y-4">
                <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center">
                  <MapPin className="gold-accent" size={24} />
                </div>
                <h3 className="text-lg font-bold uppercase tracking-widest">Atelier</h3>
                <p className="text-gray-400">Casablanca, Morocco</p>
              </div>
              <div className="p-8 bg-[#0d0d0d] border border-white/5 space-y-4">
                <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center">
                  <Clock className="gold-accent" size={24} />
                </div>
                <h3 className="text-lg font-bold uppercase tracking-widest">Hours</h3>
                <p className="text-gray-400">Mon-Sat: 10AM - 8PM</p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
              <a 
                href={`https://wa.me/${WHATSAPP_NUMBER}`} 
                target="_blank" 
                rel="noreferrer"
                className="flex-1 bg-gold text-black font-black uppercase tracking-widest py-6 px-8 flex items-center justify-center space-x-3 hover:bg-white transition-all shadow-xl"
              >
                <MessageCircle size={24} />
                <span>Chat on WhatsApp</span>
              </a>
              <a 
                href={`https://instagram.com/${INSTAGRAM_HANDLE.replace('@', '')}`} 
                target="_blank" 
                rel="noreferrer"
                className="flex-1 border border-white/10 text-white font-black uppercase tracking-widest py-6 px-8 flex items-center justify-center space-x-3 hover:bg-white/5 transition-all"
              >
                <Instagram size={24} />
                <span>Instagram</span>
              </a>
            </div>
          </div>

          {/* Map/Image Placeholder */}
          <div className="relative aspect-square md:aspect-video lg:aspect-square overflow-hidden rounded-sm shadow-2xl">
            <img 
              src="https://images.unsplash.com/photo-1542332213-31f87348057f?q=80&w=1000&auto=format&fit=crop" 
              alt="Stride Atelier Interior" 
              className="w-full h-full object-cover grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition-all duration-1000"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent p-12 flex flex-end items-end">
              <div className="space-y-2">
                <p className="text-gold tracking-widest uppercase text-xs font-bold">The Craftsmanship</p>
                <h2 className="text-3xl font-bold">{BRAND_NAME} Atelier</h2>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;