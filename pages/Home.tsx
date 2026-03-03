
import * as React from 'react';
import { useEffect, useRef } from 'react';
import { Link } from "react-router-dom";
import { ArrowRight, ShieldCheck, Truck, RefreshCcw, Award } from 'lucide-react';
import { PRODUCTS, BRAND_SLOGAN } from '../constants';

const Home: React.FC = () => {
  const featured = PRODUCTS.slice(0, 3);
  const scrollRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1 }
    );

    scrollRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/70 to-[#0a0a0a] z-10" />
          <img
            src="/hero.png"
            alt="Stride Shoes Leather"
            className="w-full h-full object-cover animate-[scaleOut_20s_ease-in-out_infinite]"
          />
        </div>

        <div className="relative z-20 text-center px-6 max-w-5xl">
          <div className="mb-10">
            <h1 className="text-6xl md:text-9xl font-serif font-bold tracking-[0.2em] mb-4 text-white drop-shadow-[0_5px_15px_rgba(0,0,0,0.5)] animate-fade-in-up">
              STRIDE SHOES
            </h1>
            <p className="text-2xl md:text-3xl font-serif font-bold tracking-[0.1em] text-gold mb-6 animate-fade-in-up delay-200">
              LEATHER
            </p>
            <p className="text-[10px] md:text-xs font-bold tracking-[0.8em] text-gold/80 uppercase mb-12 animate-fade-in-up delay-300">
              Crafted for the Discerning Gentleman
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-6 sm:space-y-0 sm:space-x-8 animate-fade-in-up delay-500">
            <Link 
              to="/shop" 
              className="group relative px-14 py-5 overflow-hidden bg-gold text-black text-[11px] font-black tracking-[0.3em] uppercase transition-all duration-500 hover:text-white"
            >
              <span className="relative z-10">Shop Collection</span>
              <div className="absolute inset-0 bg-black translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
            </Link>
          </div>
        </div>
      </section>

      {/* Trust Indicators Bar */}
      <section className="bg-black py-10 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="flex flex-col items-center text-center space-y-2">
            <Award className="gold-accent" size={20} />
            <span className="text-[9px] uppercase tracking-widest font-black">100% Genuine Leather</span>
          </div>
          <div className="flex flex-col items-center text-center space-y-2">
            <ShieldCheck className="gold-accent" size={20} />
            <span className="text-[9px] uppercase tracking-widest font-black">Cash on Delivery</span>
          </div>
          <div className="flex flex-col items-center text-center space-y-2">
            <Truck className="gold-accent" size={20} />
            <span className="text-[9px] uppercase tracking-widest font-black">Fast Shipping Morocco</span>
          </div>
          <div className="flex flex-col items-center text-center space-y-2">
            <RefreshCcw className="gold-accent" size={20} />
            <span className="text-[9px] uppercase tracking-widest font-black">Easy Size Exchange</span>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-32 px-6 bg-[#0a0a0a] featured-products-bg">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-24 reveal-on-scroll" ref={(el) => (scrollRefs.current[0] = el)}>
            <div>
              <p className="gold-accent text-[9px] tracking-[0.4em] uppercase mb-4 font-black">Premium Selection</p>
              <h2 className="text-4xl md:text-6xl font-serif font-bold tracking-tight">Handcrafted Icons</h2>
            </div>
            <Link to="/shop" className="group mt-8 md:mt-0 flex items-center space-x-3 text-gold tracking-[0.2em] uppercase text-[10px] font-black">
              <span>View All</span>
              <ArrowRight size={14} className="group-hover:translate-x-2 transition-transform duration-300" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16">
            {featured.map((product, index) => (
              <div key={product.id} className="group flex flex-col reveal-on-scroll" ref={(el) => (scrollRefs.current[index + 1] = el)}>
                <Link to={`/product/${product.id}`} className="relative aspect-[4/5] overflow-hidden bg-[#111] mb-8 shadow-2xl group">
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="w-full h-full object-cover transition-all duration-1000 group-hover:scale-105"
                  />
                  {product.secondaryImage && (
                    <img 
                      src={product.secondaryImage} 
                      alt={product.name} 
                      className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-700"
                    />
                  )}
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-all duration-500"></div>
                  <div className="absolute bottom-6 left-6">
                    <span className="bg-black/60 backdrop-blur-md px-4 py-1.5 text-[8px] tracking-[0.4em] uppercase font-black text-gold border border-gold/20">
                      {product.category}
                    </span>
                  </div>
                </Link>
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-2xl font-serif font-bold mb-1 tracking-tight group-hover:text-gold transition-colors">{product.name}</h3>
                    <p className="text-white/40 text-[10px] tracking-widest uppercase font-black">{product.color}</p>
                  </div>
                  <p className="text-xl font-serif font-bold text-beige">{product.price} MAD</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* B2B Partnerships */}
     <section className="py-32 px-6 bg-[#0a0a0a] b2b-partnerships-bg">
  <div className="max-w-7xl mx-auto">
    <div
      className="text-center mb-24 reveal-on-scroll"
      ref={(el) => (scrollRefs.current[4] = el)}
    >
      <p className="gold-accent text-[9px] tracking-[0.4em] uppercase mb-4 font-black">
        Partnerships
      </p>
      <h2 className="text-4xl md:text-6xl font-serif font-bold tracking-tight mb-8">
        Trusted by Brands
      </h2>
      <p className="text-white/60 text-lg max-w-2xl mx-auto leading-relaxed">
        Beyond our direct-to-consumer offerings, we design and manufacture premium
        shoes for leading brands. Partner companies purchase our expertly crafted
        footwear to sell under their own labels, benefiting from our decades of
        experience, unwavering reliability, and commitment to exceptional
        craftsmanship.
      </p>
    </div>

    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-12 lg:gap-16">
      {/* Box 1 */}
      <div
        className="flex flex-col items-center reveal-on-scroll"
        ref={(el) => (scrollRefs.current[5] = el)}
      >
        <div className="w-32 h-32 bg-gradient-to-br from-black/30 to-gold/5 mb-4 flex items-center justify-center rounded border border-gold/20 shadow-lg hover:shadow-2xl hover:border-gold/40 transition-all duration-300">
          <a
            href="https://www.charika.ma/societe-arnex-205395"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gold text-2xl font-serif font-bold text-center uppercase tracking-wider"
          >
            Arnex
          </a>
        </div>
      </div>

      {/* Box 2 */}
      <div
        className="flex flex-col items-center reveal-on-scroll"
        ref={(el) => (scrollRefs.current[6] = el)}
      >
        <div className="w-32 h-32 bg-gradient-to-br from-black/30 to-gold/5 mb-4 flex items-center justify-center rounded border border-gold/20 shadow-lg hover:shadow-2xl hover:border-gold/40 transition-all duration-300">
          <a
            href="https://www.charika.ma/societe-pretty-shoes-327672"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gold text-2xl font-serif font-bold text-center uppercase tracking-wider"
          >
            Pretty Shoes
          </a>
        </div>
      </div>

      {/* Box 3 */}
      <div
        className="flex flex-col items-center reveal-on-scroll"
        ref={(el) => (scrollRefs.current[7] = el)}
      >
        <div className="w-32 h-32 bg-gradient-to-br from-black/30 to-gold/5 mb-4 flex items-center justify-center rounded border border-gold/20 shadow-lg hover:shadow-2xl hover:border-gold/40 transition-all duration-300">
          <a
            href="https://www.charika.ma/societe-ste-nouvelle-de-l-industrie-de-la-chaussure-60233"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gold text-2xl font-serif font-bold text-center uppercase tracking-wider"
          >
            Sonic
          </a>
        </div>
      </div>
    </div>
  </div>
</section>

      {/* Videos Section */}
      <section className="py-32 px-6 bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-24 reveal-on-scroll" ref={(el) => (scrollRefs.current[8] = el)}>
            <p className="gold-accent text-[9px] tracking-[0.4em] uppercase mb-4 font-black">Craftsmanship</p>
            <h2 className="text-4xl md:text-6xl font-serif font-bold tracking-tight mb-8">Behind the Craft: Making Our Shoes</h2>
            <p className="text-white/60 text-lg max-w-2xl mx-auto leading-relaxed">
              Witness the meticulous process behind every pair of Stride Shoes. From selecting the finest materials to the final polish, our master craftsmen pour their expertise into creating timeless footwear.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16">
            <div className="flex flex-col reveal-on-scroll" ref={(el) => (scrollRefs.current[9] = el)}>
              <video controls className="w-full aspect-video mb-6 bg-[#111] rounded">
                <source src="/video1.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
              <h3 className="text-xl font-serif font-bold mb-2">Material Selection</h3>
              <p className="text-white/60 text-sm">Carefully choosing and preparing premium leather materials for durability and comfort.</p>
            </div>
            <div className="flex flex-col reveal-on-scroll" ref={(el) => (scrollRefs.current[10] = el)}>
              <video controls className="w-full aspect-video mb-6 bg-[#111] rounded">
                <source src="/video2.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
              <h3 className="text-xl font-serif font-bold mb-2">Stitching & Assembly</h3>
              <p className="text-white/60 text-sm">Expert craftsmanship in stitching and assembling the shoe components with precision.</p>
            </div>
            <div className="flex flex-col reveal-on-scroll" ref={(el) => (scrollRefs.current[11] = el)}>
              <video controls className="w-full aspect-video mb-6 bg-[#111] rounded">
                <source src="/video3.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
              <h3 className="text-xl font-serif font-bold mb-2">Finishing Touches</h3>
              <p className="text-white/60 text-sm">Final polishing and quality inspection to ensure perfection in every detail.</p>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        .reveal-on-scroll {
          opacity: 0;
          transform: translateY(40px);
          transition: all 1s ease-out;
        }
        .reveal-on-scroll.visible {
          opacity: 1;
          transform: translateY(0);
        }
        @keyframes scaleOut {
          from { transform: scale(1); }
          50% { transform: scale(1.1); }
          to { transform: scale(1); }
        }
        .animate-fade-in-up {
          animation: fadeInUp 1s ease-out forwards;
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .delay-200 { animation-delay: 0.2s; }
        .delay-500 { animation-delay: 0.5s; }

        .b2b-partnerships-bg {
          position: relative;
          background:
            linear-gradient(
              to right,
              #000 0%,
              rgba(0, 0, 0, 0.5) 50%,
              transparent 100%
            ),
            url("/lvl8/leather.jpg");
          background-size: cover;
          background-position: center;
          background-repeat: no-repeat;
      `}</style>
    </div>
  );
};

export default Home;
