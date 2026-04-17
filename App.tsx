import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Play, Zap, Shield, Trophy, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { PRODUCTS, ATHLETES } from '@/data';
import { motion } from 'motion/react';

export default function Home() {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Video Placeholder Background */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=2000" 
            alt="Hero Background" 
            className="w-full h-full object-cover opacity-40 grayscale"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-black" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <Badge className="mb-6 bg-monster-green text-black font-black px-4 py-1 tracking-[0.3em] uppercase animate-pulse">
              New Drop: Ultra Gold
            </Badge>
            <h1 className="text-7xl md:text-[110px] font-heading tracking-[-0.04em] mb-6 leading-[0.9] font-black uppercase">
              UNLEASH THE <br /> <span className="text-monster-green">BEAST</span>
            </h1>
            <p className="max-w-2xl mx-auto text-lg md:text-xl text-white/70 mb-10 font-medium leading-relaxed">
              Tear into a can of the meanest energy drink on the planet. 
              The ideal combo of the right ingredients in the right proportion.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/catalogue">
                <Button size="lg" className="h-16 px-10 bg-monster-green hover:bg-monster-green/90 text-black font-black text-xl uppercase tracking-tighter group">
                  Shop All Flavors
                  <ChevronRight className="ml-2 w-6 h-6 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="h-16 px-10 border-white/20 text-white hover:bg-white/10 font-bold text-xl uppercase tracking-tighter">
                <Play className="mr-2 w-5 h-5 fill-current" />
                Watch Film
              </Button>
            </div>
          </motion.div>
        </div>

        {/* Social Proof Ticker */}
        <div className="absolute bottom-0 w-full py-6 bg-monster-gray border-t border-glass-border overflow-hidden">
          <div className="flex whitespace-nowrap animate-marquee">
            {[...Array(10)].map((_, i) => (
              <div key={i} className="flex items-center gap-8 mx-8">
                <span className="text-monster-green font-heading text-sm tracking-widest uppercase flex items-center gap-2">
                  <Star className="w-4 h-4 fill-current" /> 4.9/5 RATING
                </span>
                <span className="text-white/50 font-heading text-sm tracking-widest uppercase">FREE SHIPPING ON BUNDLES</span>
                <span className="text-monster-green font-heading text-sm tracking-widest uppercase flex items-center gap-2">
                  <Trophy className="w-4 h-4 fill-current" /> ATHLETE APPROVED
                </span>
                <span className="text-white/50 font-heading text-sm tracking-widest uppercase">SUBSCRIBE & SAVE 15%</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-32 relative">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div>
              <h2 className="text-5xl md:text-7xl font-heading mb-4 leading-none font-black">
                THE <span className="text-monster-green">LINEUP</span>
              </h2>
              <p className="text-white/50 max-w-md uppercase tracking-widest text-sm font-bold">
                From the original buzz to zero sugar ultra, find your fuel.
              </p>
            </div>
            <Link to="/catalogue">
              <Button variant="link" className="text-monster-green font-bold uppercase tracking-widest group p-0">
                View Full Catalogue <ChevronRight className="ml-1 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {PRODUCTS.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group relative frosted-glass rounded-2xl p-6 hover:border-monster-green/50 transition-all hover:monster-border-glow"
              >
                {product.isNew && (
                  <Badge className="absolute top-4 left-4 bg-monster-green text-black font-bold">NEW</Badge>
                )}
                <div className="aspect-[3/4] mb-6 relative overflow-hidden rounded-xl">
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <Link to={`/product/${product.id}`}>
                      <Button className="bg-white text-black font-bold uppercase">Quick View</Button>
                    </Link>
                  </div>
                </div>
                <h3 className="text-xl font-bold mb-1 text-white">{product.name}</h3>
                <p className="text-white/50 text-xs uppercase tracking-widest mb-4">{product.flavor}</p>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-heading text-monster-green">${product.price}</span>
                  <Link to={`/product/${product.id}`}>
                    <Button size="icon" variant="ghost" className="rounded-full hover:bg-monster-green hover:text-black">
                      <Plus className="w-5 h-5" />
                    </Button>
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Culture Hub Teaser */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-20 pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-l from-monster-green/20 to-transparent" />
        </div>
        
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div>
              <h2 className="text-6xl md:text-8xl font-heading mb-8 leading-[0.9] font-black">
                MORE THAN <br /> <span className="text-monster-green">ENERGY</span>
              </h2>
              <p className="text-white/70 text-lg mb-12 leading-relaxed">
                Monster is more than a drink. It's a lifestyle. We support the scene, our bands, our athletes and our fans. We back athletes so they can make a career out of their passion.
              </p>
              
              <div className="grid grid-cols-2 gap-8 mb-12">
                <div className="space-y-2">
                  <Zap className="w-8 h-8 text-monster-green" />
                  <h4 className="font-bold text-white uppercase">High Performance</h4>
                  <p className="text-white/50 text-sm">Engineered for the elite.</p>
                </div>
                <div className="space-y-2">
                  <Shield className="w-8 h-8 text-monster-green" />
                  <h4 className="font-bold text-white uppercase">Trusted Quality</h4>
                  <p className="text-white/50 text-sm">Premium ingredients only.</p>
                </div>
              </div>

              <Link to="/culture">
                <Button size="lg" className="h-14 px-8 bg-white text-black font-black uppercase tracking-tighter hover:bg-monster-green transition-colors">
                  Explore Culture Hub
                </Button>
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="aspect-square rounded-2xl overflow-hidden border border-white/10">
                  <img src={ATHLETES[0].image} alt={ATHLETES[0].name} className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500" />
                </div>
                <div className="aspect-[3/4] rounded-2xl overflow-hidden border border-white/10">
                  <img src="https://images.unsplash.com/photo-1547447134-cd3f5c716030?auto=format&fit=crop&q=80&w=400" alt="Skate" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500" />
                </div>
              </div>
              <div className="space-y-4 pt-12">
                <div className="aspect-[3/4] rounded-2xl overflow-hidden border border-white/10">
                  <img src="https://images.unsplash.com/photo-1555597673-b21d5c935865?auto=format&fit=crop&q=80&w=400" alt="MMA" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500" />
                </div>
                <div className="aspect-square rounded-2xl overflow-hidden border border-white/10">
                  <img src={ATHLETES[1].image} alt={ATHLETES[1].name} className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Layer */}
      <section className="py-20 bg-monster-gray/50 backdrop-blur-sm border-y border-glass-border">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-30 grayscale contrast-200">
            <span className="font-heading text-3xl tracking-tighter font-black">UFC</span>
            <span className="font-heading text-3xl tracking-tighter font-black">X-GAMES</span>
            <span className="font-heading text-3xl tracking-tighter font-black">MOTOGP</span>
            <span className="font-heading text-3xl tracking-tighter font-black">WRC</span>
            <span className="font-heading text-3xl tracking-tighter font-black">ESL</span>
          </div>
        </div>
      </section>
    </div>
  );
}

function Plus(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 12h14" />
      <path d="M12 5v14" />
    </svg>
  );
}
