
import * as React from 'react';
// Standardizing react-router-dom imports to resolve named export errors
import { Link } from "react-router-dom";
import { Instagram, MessageCircle, Mail, MapPin } from 'lucide-react';
import { BRAND_NAME, INSTAGRAM_HANDLE, WHATSAPP_NUMBER } from '../constants';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black border-t border-white/5 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand Info */}
          <div className="col-span-1 md:col-span-1">
            <h3 className="text-xl font-bold gold-accent tracking-widest mb-4">{BRAND_NAME}</h3>
            <p className="text-sm text-gray-400 leading-relaxed mb-6">
              Exquisite craftsmanship and premium leather. Redefining masculine elegance, one step at a time.
            </p>
            <div className="flex space-x-4">
              <a href={`https://instagram.com/${INSTAGRAM_HANDLE.replace('@', '')}`} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-gold transition-colors group">
                <Instagram size={18} className="group-hover:text-black" />
              </a>
              <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-gold transition-colors group">
                <MessageCircle size={18} className="group-hover:text-black" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-widest mb-6">Explore</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li><Link to="/" className="hover:text-[#c5a059] transition-colors">Home</Link></li>
              <li><Link to="/shop" className="hover:text-[#c5a059] transition-colors">Shop All</Link></li>
              <li><Link to="/shop" className="hover:text-[#c5a059] transition-colors">Boots Collection</Link></li>
              <li><Link to="/shop" className="hover:text-[#c5a059] transition-colors">Loafers</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-widest mb-6">Customer Care</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li><Link to="/contact" className="hover:text-[#c5a059] transition-colors">Contact Us</Link></li>
              <li><a href="#" className="hover:text-[#c5a059] transition-colors">Shipping & Returns</a></li>
              <li><a href="#" className="hover:text-[#c5a059] transition-colors">Size Guide</a></li>
              <li><a href="#" className="hover:text-[#c5a059] transition-colors">Terms of Service</a></li>
            </ul>
          </div>

          {/* Newsletter / Contact Details */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-widest mb-6">Visit Our Atelier</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li className="flex items-start space-x-3">
                <MapPin size={18} className="gold-accent flex-shrink-0 mt-0.5" />
                <span>123 Avenue des FAR, Casablanca, Morocco</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail size={18} className="gold-accent flex-shrink-0" />
                <span>contact@strideshoes.ma</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 text-center text-xs text-gray-500 tracking-widest uppercase">
          &copy; {currentYear} {BRAND_NAME}. All rights reserved. Crafted with passion.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
