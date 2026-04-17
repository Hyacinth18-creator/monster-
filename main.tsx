import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Filter, ChevronDown, Search, Grid, List as ListIcon, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { PRODUCTS } from '@/data';
import { motion } from 'motion/react';
import { useCart } from '@/hooks/useCart';

export default function Catalogue() {
  const [category, setCategory] = useState('all');
  const [search, setSearch] = useState('');
  const { addToCart } = useCart();

  const filteredProducts = PRODUCTS.filter(p => {
    const matchesCategory = category === 'all' || p.category === category;
    const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase()) || 
                         p.flavor.toLowerCase().includes(search.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen pb-20">
      {/* Header */}
      <header className="bg-monster-black/50 backdrop-blur-md pt-20 pb-12 border-b border-glass-border">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div>
              <nav className="flex items-center gap-2 text-[10px] text-white/30 uppercase tracking-[0.2em] mb-4">
                <Link to="/" className="hover:text-monster-green">Home</Link>
                <span>/</span>
                <span className="text-white/70">Catalogue</span>
              </nav>
              <h1 className="text-5xl md:text-7xl font-heading leading-none font-black">
                THE <span className="text-monster-green">COLLECTION</span>
              </h1>
            </div>
            <div className="flex items-center gap-4">
              <div className="relative w-full md:w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                <Input 
                  placeholder="SEARCH FLAVORS..." 
                  className="pl-10 bg-glass border-glass-border text-white placeholder:text-white/20 uppercase text-xs tracking-widest h-12"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Filters & Grid */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="flex flex-col lg:flex-row gap-12">
          {/* Sidebar Filters */}
          <aside className="w-full lg:w-64 space-y-10">
            <div>
              <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-white/50 mb-6 flex items-center gap-2">
                <Filter className="w-3 h-3" /> Categories
              </h4>
              <div className="space-y-2">
                {['all', 'original', 'ultra', 'juice', 'reign'].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setCategory(cat)}
                    className={`w-full text-left px-4 py-3 rounded-lg text-sm uppercase font-bold tracking-widest transition-all ${
                      category === cat 
                        ? 'bg-monster-green text-black' 
                        : 'text-white/50 hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="p-6 bg-monster-green/10 frosted-glass rounded-2xl">
              <h4 className="text-monster-green font-heading text-lg mb-2 font-black">BUNDLE & SAVE</h4>
              <p className="text-white/50 text-xs mb-4 leading-relaxed">Buy 12 cans and get 15% off. Mix and match your favorites.</p>
              <Button className="w-full bg-monster-green text-black font-bold text-xs uppercase">Build Bundle</Button>
            </div>
          </aside>

          {/* Product Grid */}
          <div className="flex-1">
            <div className="flex justify-between items-center mb-8">
              <p className="text-xs text-white/30 uppercase tracking-widest font-bold">
                Showing {filteredProducts.length} Products
              </p>
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="icon" className="text-monster-green bg-white/5"><Grid className="w-4 h-4" /></Button>
                <Button variant="ghost" size="icon" className="text-white/30"><ListIcon className="w-4 h-4" /></Button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8">
              {filteredProducts.map((product, index) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.05 }}
                  className="group frosted-glass rounded-2xl p-6 hover:border-monster-green/50 transition-all hover:monster-border-glow flex flex-col"
                >
                  <div className="relative aspect-[3/4] mb-6 overflow-hidden rounded-xl bg-black/20">
                    {product.isNew && (
                      <Badge className="absolute top-4 left-4 z-10 bg-monster-green text-black font-bold">NEW</Badge>
                    )}
                    {product.isBestseller && (
                      <Badge className="absolute top-4 right-4 z-10 bg-white text-black font-bold">BESTSELLER</Badge>
                    )}
                    <img 
                      src={product.image} 
                      alt={product.name} 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-6 text-center">
                      <p className="text-white text-xs leading-relaxed line-clamp-3">{product.description}</p>
                    </div>
                  </div>
                  
                  <div className="flex-1">
                    <h3 className="text-xl font-bold mb-1 text-white group-hover:text-monster-green transition-colors">{product.name}</h3>
                    <p className="text-white/50 text-[10px] uppercase tracking-[0.2em] mb-4">{product.flavor}</p>
                  </div>

                  <div className="flex items-center justify-between mt-auto pt-6 border-t border-white/5">
                    <div className="flex flex-col">
                      <span className="text-2xl font-heading text-white">${product.price}</span>
                      {product.bundlePrice && (
                        <span className="text-[10px] text-monster-green font-bold uppercase tracking-tighter">
                          12-PACK: ${product.bundlePrice}
                        </span>
                      )}
                    </div>
                    <div className="flex gap-2">
                      <Link to={`/product/${product.id}`}>
                        <Button variant="outline" size="sm" className="border-white/10 text-white hover:bg-white/10 font-bold uppercase text-[10px]">Details</Button>
                      </Link>
                      <Button 
                        size="icon" 
                        className="bg-monster-green text-black hover:bg-monster-green/90 rounded-lg"
                        onClick={() => addToCart(product)}
                      >
                        <Plus className="w-5 h-5" />
                      </Button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {filteredProducts.length === 0 && (
              <div className="py-20 text-center">
                <p className="text-white/30 font-heading text-2xl uppercase">No flavors found matching your search.</p>
                <Button variant="link" className="text-monster-green mt-4" onClick={() => {setSearch(''); setCategory('all');}}>Clear All Filters</Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
