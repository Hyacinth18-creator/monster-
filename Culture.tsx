import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingCart, Menu, X, Instagram, Twitter, Youtube, Facebook, ChevronRight, Trash2, Plus, Minus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { useCart } from '@/hooks/useCart';
import { motion, AnimatePresence } from 'motion/react';

export default function Layout({ children }: { children: React.ReactNode }) {
  const { cart, totalItems, totalPrice, updateQuantity, removeFromCart } = useCart();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Products', path: '/catalogue' },
    { name: 'Culture', path: '/culture' },
  ];

  const [showExitPopup, setShowExitPopup] = useState(false);

  useEffect(() => {
    const handleMouseOut = (e: MouseEvent) => {
      if (e.clientY <= 0 && !localStorage.getItem('monster-popup-shown')) {
        setShowExitPopup(true);
        localStorage.setItem('monster-popup-shown', 'true');
      }
    };
    document.addEventListener('mouseout', handleMouseOut);
    return () => document.removeEventListener('mouseout', handleMouseOut);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-monster-green selection:text-black relative overflow-x-hidden">
      {/* Mesh Background */}
      <div className="fixed inset-0 mesh-bg pointer-events-none z-0" />

      {/* Exit Intent Popup */}
      <Dialog open={showExitPopup} onOpenChange={setShowExitPopup}>
        <DialogContent className="frosted-glass max-w-lg p-0 overflow-hidden">
          <div className="relative p-12 text-center space-y-6">
            <div className="absolute top-0 left-0 w-full h-1 bg-monster-green animate-pulse" />
            <Badge className="bg-monster-green text-black font-black px-4 py-1 tracking-widest uppercase">WAIT! DON'T GO EMPTY HANDED</Badge>
            <h2 className="text-5xl font-heading text-white leading-none">GET <span className="text-monster-green">15% OFF</span> <br /> YOUR FIRST ORDER</h2>
            <p className="text-white/50 text-sm uppercase tracking-widest font-bold">Join the inner circle and unleash the beast.</p>
            <div className="space-y-4">
              <Input placeholder="EMAIL ADDRESS" className="bg-white/5 border-white/10 h-14 text-center font-bold tracking-widest" />
              <Button className="w-full h-14 bg-monster-green text-black font-black text-lg uppercase tracking-tighter" onClick={() => setShowExitPopup(false)}>
                Claim My Discount
              </Button>
            </div>
            <button className="text-[10px] text-white/30 uppercase tracking-widest hover:text-white" onClick={() => setShowExitPopup(false)}>No thanks, I'll pay full price</button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-black/50 backdrop-blur-md border-b border-glass-border h-[70px] flex items-center">
        <div className="max-w-7xl mx-auto px-4 w-full flex items-center justify-between">
          <div className="flex items-center gap-8">
            <Link to="/" className="flex items-center gap-2 group">
              <span className="font-heading text-2xl tracking-tighter text-monster-green font-black uppercase">MONSTER</span>
            </Link>

            <div className="hidden md:flex items-center gap-6">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`text-sm uppercase font-bold tracking-widest hover:text-monster-green transition-colors ${
                    location.pathname === link.path ? 'text-monster-green' : 'text-white/70'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-4">
            <Link to="/catalogue" className="hidden sm:block">
              <Button variant="outline" className="border-monster-green text-monster-green hover:bg-monster-green hover:text-black font-bold uppercase tracking-tighter">
                Shop Now
              </Button>
            </Link>

            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="relative hover:text-monster-green bg-glass border border-glass-border rounded-full w-10 h-10">
                  <ShoppingCart className="w-5 h-5" />
                  {totalItems > 0 && (
                    <Badge className="absolute -top-1 -right-1 bg-monster-green text-black font-bold px-1.5 min-w-[1.25rem] h-5 flex items-center justify-center">
                      {totalItems}
                    </Badge>
                  )}
                </Button>
              </SheetTrigger>
              <SheetContent className="frosted-glass w-full sm:max-w-md p-0 flex flex-col">
                <SheetHeader className="p-6 border-b border-glass-border">
                  <SheetTitle className="text-2xl font-heading text-white flex items-center gap-2">
                    YOUR STASH <Badge variant="outline" className="border-monster-green text-monster-green">{totalItems} ITEMS</Badge>
                  </SheetTitle>
                </SheetHeader>
                
                <ScrollArea className="flex-1 p-6">
                  {cart.length === 0 ? (
                    <div className="h-full flex flex-col items-center justify-center text-center gap-4 py-20">
                      <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center">
                        <ShoppingCart className="w-10 h-10 text-white/20" />
                      </div>
                      <p className="text-white/50 font-medium">Your stash is empty. Time to fuel up.</p>
                      <Link to="/catalogue">
                        <Button className="bg-monster-green text-black font-bold uppercase">Browse Products</Button>
                      </Link>
                    </div>
                  ) : (
                    <div className="space-y-6">
                      {cart.map((item) => (
                        <div key={item.id} className="flex gap-4 group">
                          <div className="w-20 h-24 bg-white/5 rounded-lg overflow-hidden flex-shrink-0 border border-white/10">
                            <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform" />
                          </div>
                          <div className="flex-1 flex flex-col justify-between">
                            <div>
                              <div className="flex justify-between items-start">
                                <h4 className="font-bold text-white leading-tight">{item.name}</h4>
                                <Button 
                                  variant="ghost" 
                                  size="icon" 
                                  className="h-8 w-8 text-white/30 hover:text-red-500"
                                  onClick={() => removeFromCart(item.id)}
                                >
                                  <Trash2 className="w-4 h-4" />
                                </Button>
                              </div>
                              <p className="text-xs text-white/50 uppercase tracking-wider">{item.flavor}</p>
                            </div>
                            <div className="flex items-center justify-between mt-2">
                              <div className="flex items-center border border-white/10 rounded-md overflow-hidden bg-white/5">
                                <button 
                                  className="p-1 hover:bg-white/10 text-white/70"
                                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                >
                                  <Minus className="w-3 h-3" />
                                </button>
                                <span className="px-3 text-sm font-bold text-white">{item.quantity}</span>
                                <button 
                                  className="p-1 hover:bg-white/10 text-white/70"
                                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                >
                                  <Plus className="w-3 h-3" />
                                </button>
                              </div>
                              <span className="font-bold text-monster-green">${(item.price * item.quantity).toFixed(2)}</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </ScrollArea>

                {cart.length > 0 && (
                  <div className="p-6 bg-white/5 border-t border-white/10 space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-white/70 uppercase tracking-widest text-sm font-bold">Subtotal</span>
                      <span className="text-2xl font-heading text-white">${totalPrice.toFixed(2)}</span>
                    </div>
                    <Link to="/checkout">
                      <Button className="w-full h-14 bg-monster-green hover:bg-monster-green/90 text-black font-black text-lg uppercase tracking-tighter group">
                        Checkout Now
                        <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                      </Button>
                    </Link>
                    <p className="text-[10px] text-center text-white/30 uppercase tracking-widest">
                      Shipping & taxes calculated at checkout
                    </p>
                  </div>
                )}
              </SheetContent>
            </Sheet>

            <Button 
              variant="ghost" 
              size="icon" 
              className="md:hidden hover:text-monster-green"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-monster-black border-t border-white/10 overflow-hidden"
            >
              <div className="px-4 py-8 flex flex-col gap-6">
                {navLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={() => setIsMenuOpen(false)}
                    className={`text-2xl font-heading uppercase tracking-tighter ${
                      location.pathname === link.path ? 'text-monster-green' : 'text-white'
                    }`}
                  >
                    {link.name}
                  </Link>
                ))}
                <Separator className="bg-white/10" />
                <div className="flex gap-6">
                  <Instagram className="w-6 h-6 text-white/50 hover:text-monster-green" />
                  <Twitter className="w-6 h-6 text-white/50 hover:text-monster-green" />
                  <Youtube className="w-6 h-6 text-white/50 hover:text-monster-green" />
                  <Facebook className="w-6 h-6 text-white/50 hover:text-monster-green" />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <main className="relative z-10 pt-[70px]">
        {children}
      </main>

      {/* Footer */}
      <footer className="relative z-10 bg-monster-gray/50 backdrop-blur-md border-t border-glass-border pt-20 pb-10">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
            <div className="space-y-6">
              <Link to="/" className="flex items-center gap-2">
                <div className="w-8 h-8 bg-monster-green rounded-sm flex items-center justify-center rotate-3">
                  <span className="text-black font-black text-xl">M</span>
                </div>
                <span className="font-heading text-xl tracking-tighter monster-glow">MONSTER</span>
              </Link>
              <p className="text-white/50 text-sm leading-relaxed">
                Unleash the Beast. The meanest energy drink on the planet. Fueling athletes, musicians, and fans since 2002.
              </p>
              <div className="flex gap-4">
                <Button variant="ghost" size="icon" className="hover:text-monster-green bg-white/5">
                  <Instagram className="w-5 h-5" />
                </Button>
                <Button variant="ghost" size="icon" className="hover:text-monster-green bg-white/5">
                  <Twitter className="w-5 h-5" />
                </Button>
                <Button variant="ghost" size="icon" className="hover:text-monster-green bg-white/5">
                  <Youtube className="w-5 h-5" />
                </Button>
              </div>
            </div>

            <div>
              <h4 className="font-heading text-white mb-6 tracking-widest text-sm">Products</h4>
              <ul className="space-y-4 text-sm text-white/50">
                <li><Link to="/catalogue" className="hover:text-monster-green transition-colors">Original Monster</Link></li>
                <li><Link to="/catalogue" className="hover:text-monster-green transition-colors">Monster Ultra</Link></li>
                <li><Link to="/catalogue" className="hover:text-monster-green transition-colors">Juice Monster</Link></li>
                <li><Link to="/catalogue" className="hover:text-monster-green transition-colors">Reign Body Fuel</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-heading text-white mb-6 tracking-widest text-sm">Company</h4>
              <ul className="space-y-4 text-sm text-white/50">
                <li><Link to="/culture" className="hover:text-monster-green transition-colors">Our Athletes</Link></li>
                <li><Link to="/culture" className="hover:text-monster-green transition-colors">Events</Link></li>
                <li><Link to="#" className="hover:text-monster-green transition-colors">Sustainability</Link></li>
                <li><Link to="#" className="hover:text-monster-green transition-colors">Careers</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-heading text-white mb-6 tracking-widest text-sm">Newsletter</h4>
              <p className="text-white/50 text-sm mb-4">Get the latest drops and event invites.</p>
              <div className="flex gap-2">
                <input 
                  type="email" 
                  placeholder="EMAIL ADDRESS" 
                  className="bg-white/5 border border-white/10 rounded-md px-4 py-2 text-sm w-full focus:outline-none focus:border-monster-green"
                />
                <Button className="bg-monster-green text-black font-bold px-4">JOIN</Button>
              </div>
            </div>
          </div>

          <Separator className="bg-white/10 mb-8" />
          
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] text-white/30 uppercase tracking-[0.2em]">
            <p>© 2026 MONSTER ENERGY COMPANY. ALL RIGHTS RESERVED.</p>
            <div className="flex gap-8">
              <Link to="#" className="hover:text-white">Privacy Policy</Link>
              <Link to="#" className="hover:text-white">Terms of Use</Link>
              <Link to="#" className="hover:text-white">Cookie Policy</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
