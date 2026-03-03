
import * as React from 'react';
import { useState } from 'react';
import { useParams, useNavigate } from "react-router-dom";
import { ChevronLeft, MessageCircle, Ruler, ShieldCheck, Truck, RefreshCcw, CheckCircle2 } from 'lucide-react';
import { PRODUCTS, WHATSAPP_NUMBER } from '../constants';

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const product = PRODUCTS.find(p => p.id === id);
  const [selectedSize, setSelectedSize] = useState<number | null>(null);
  const [activeImg, setActiveImg] = useState<string | undefined>(product?.image);

  if (!product) {
    return (
      <div className="h-screen flex flex-col items-center justify-center text-center p-6 bg-black">
        <h2 className="text-3xl font-serif font-bold mb-4 text-white">Selection Not Found</h2>
        <button onClick={() => navigate('/shop')} className="text-gold border-b border-gold font-black uppercase text-xs tracking-widest">Back to Gallery</button>
      </div>
    );
  }

  const handleWhatsAppOrder = () => {
    if (!selectedSize) {
      alert("Please select your size to proceed.");
      return;
    }
    const message = encodeURIComponent(
      `Hello Pretty Shoes! I want to order:\n\n*Product:* ${product.name}\n*Size:* ${selectedSize}\n*Price:* ${product.price} MAD\n\nPlease let me know if it's available for delivery in Morocco.`
    );
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, '_blank');
  };

  const images = [product.image, product.secondaryImage].filter(Boolean) as string[];

  return (
    <div className="pt-32 pb-24 min-h-screen bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-6">
        <button 
          onClick={() => navigate(-1)} 
          className="flex items-center space-x-2 text-white/40 hover:text-gold transition-colors mb-12 group uppercase text-[10px] tracking-[0.3em] font-black"
        >
          <ChevronLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
          <span>Return to Catalog</span>
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Gallery */}
          <div className="space-y-6">
            <div className="aspect-[4/5] bg-[#111] overflow-hidden shadow-2xl relative">
               <img 
                src={activeImg || product.image} 
                alt={product.name} 
                className="w-full h-full object-cover transition-all duration-1000 hover:scale-105"
              />
            </div>
            {images.length > 1 && (
              <div className="grid grid-cols-4 gap-4">
                {images.map((img, i) => (
                  <button 
                    key={i} 
                    onClick={() => setActiveImg(img)}
                    className={`aspect-square bg-[#111] overflow-hidden border-2 transition-all ${
                      activeImg === img ? 'border-gold' : 'border-transparent opacity-50 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt={`View ${i}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Data */}
          <div className="flex flex-col">
            <div className="mb-10 border-b border-white/10 pb-10">
              <p className="text-gold tracking-[0.5em] uppercase text-[10px] mb-4 font-black">{product.category}</p>
              <h1 className="text-4xl md:text-6xl font-serif font-bold mb-4 tracking-tight text-white">{product.name}</h1>
              <div className="flex items-baseline space-x-4">
                <p className="text-3xl text-beige font-serif font-bold">{product.price} MAD</p>
                <span className="text-white/30 text-[10px] uppercase tracking-widest font-black italic">Free Shipping</span>
              </div>
            </div>

            <div className="space-y-10 mb-12">
              <div className="space-y-4">
                <h3 className="text-[10px] uppercase tracking-[0.4em] font-black text-white/50">The Craft</h3>
                <p className="text-gray-400 text-lg leading-relaxed font-light italic">
                  "{product.description}"
                </p>
                {product.highlights && (
                   <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-6">
                      {product.highlights.map((h, i) => (
                        <li key={i} className="flex items-center space-x-2 text-xs text-white/70 font-bold uppercase tracking-widest">
                          <CheckCircle2 size={14} className="text-gold" />
                          <span>{h}</span>
                        </li>
                      ))}
                   </ul>
                )}
              </div>
              
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <span className="text-[11px] font-black tracking-[0.3em] uppercase text-white">Select Size (EU)</span>
                  <button className="flex items-center space-x-1 text-[9px] text-gold/60 hover:text-gold uppercase tracking-widest font-black transition-colors">
                    <Ruler size={12} />
                    <span>Size Guide</span>
                  </button>
                </div>
                <div className="flex flex-wrap gap-3">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`w-14 h-14 flex items-center justify-center text-xs font-black transition-all duration-300 border-2 ${
                        selectedSize === size 
                          ? 'bg-gold border-gold text-black scale-110 shadow-lg' 
                          : 'border-white/10 text-white/40 hover:border-gold/30 hover:text-white'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="sticky bottom-6 lg:relative lg:bottom-0 z-40 px-6 lg:px-0">
               <button 
                onClick={handleWhatsAppOrder}
                className="w-full py-5 bg-gold text-black font-black uppercase tracking-[0.3em] flex items-center justify-center space-x-4 shadow-[0_15px_40px_rgba(197,160,89,0.3)] hover:scale-[1.02] active:scale-95 transition-all duration-300 rounded-sm"
              >
                <MessageCircle size={22} fill="currentColor" />
                <span>Order on WhatsApp</span>
              </button>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-16 mt-10 border-t border-white/5">
              <div className="flex items-center space-x-4">
                <ShieldCheck size={20} className="gold-accent shrink-0" />
                <div className="flex flex-col">
                  <span className="text-[9px] uppercase tracking-widest font-black text-white/80">100% Genuine</span>
                  <span className="text-[8px] uppercase tracking-widest font-bold text-white/30">Moroccan Leather</span>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <Truck size={20} className="gold-accent shrink-0" />
                <div className="flex flex-col">
                  <span className="text-[9px] uppercase tracking-widest font-black text-white/80">Express Delivery</span>
                  <span className="text-[8px] uppercase tracking-widest font-bold text-white/30">Door-to-door</span>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <RefreshCcw size={20} className="gold-accent shrink-0" />
                <div className="flex flex-col">
                  <span className="text-[9px] uppercase tracking-widest font-black text-white/80">Safe Exchange</span>
                  <span className="text-[8px] uppercase tracking-widest font-bold text-white/30">Within 7 days</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
