
import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, Home, Shield, Award, Camera, HelpCircle, MessageSquare, Search } from 'lucide-react';
import { NAV_LINKS } from '../../content';
import GlobalSearch from './GlobalSearch';
import { motion, AnimatePresence } from 'framer-motion';

const IconMap: Record<string, React.ReactNode> = {
  Home: <Home className="w-5 h-5" />,
  Shield: <Shield className="w-5 h-5" />,
  Award: <Award className="w-5 h-5" />,
  Camera: <Camera className="w-5 h-5" />,
  HelpCircle: <HelpCircle className="w-5 h-5" />,
  MessageSquare: <MessageSquare className="w-5 h-5" />,
};

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Hàm cuộn trang thủ công chính xác cao
  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const id = href.replace('#', '');
    
    if (id === '') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
    setIsOpen(false); // Đóng menu mobile
  };

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${
        scrolled ? 'bg-white/95 backdrop-blur-lg shadow-md py-2' : 'bg-transparent py-4'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="flex justify-between h-14 md:h-16 items-center">
            {/* Logo Group */}
            <a href="#" onClick={(e) => scrollToSection(e, '#')} className="flex items-center gap-3 shrink-0 group">
              <div className="w-10 h-10 md:w-12 md:h-12 bg-white rounded-xl flex items-center justify-center shadow-xl border border-gray-100 overflow-hidden transition-transform group-hover:scale-105 active:scale-95">
                <img 
                  src="https://i.postimg.cc/Y05gMP31/logo.png" 
                  alt="Logo Phương Nam Hub" 
                  className="w-full h-full object-contain p-1.5"
                />
              </div>
              <div className="flex flex-col">
                <span className={`text-[8px] uppercase tracking-[0.3em] font-black leading-tight transition-colors ${scrolled ? 'text-gray-400' : 'text-white/50'}`}>Công đoàn cơ sở</span>
                <span className={`font-black uppercase leading-none text-xs md:text-lg transition-colors ${scrolled ? 'text-plum-red' : 'text-white'}`}>Phương Nam Hub</span>
              </div>
            </a>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-2">
              <button 
                onClick={() => setIsSearchOpen(true)} 
                className={`p-3 transition-colors active:scale-90 ${scrolled ? 'text-gray-400 hover:text-plum-red' : 'text-white/70 hover:text-white'}`}
              >
                <Search className="w-5 h-5" />
              </button>
              {NAV_LINKS.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href}
                  onClick={(e) => scrollToSection(e, link.href)}
                  className={`flex items-center gap-2 px-4 py-2 font-bold text-[clamp(0.75rem,1vw,0.85rem)] transition-all hover:bg-plum-red/5 rounded-xl uppercase tracking-wider ${
                    scrolled ? 'text-gray-600 hover:text-plum-red' : 'text-white/80 hover:text-white'
                  }`}
                >
                  {link.name}
                </a>
              ))}
              <div className="pl-4">
                <a href="tel:0123456789" className="bg-plum-red text-white px-6 py-3.5 rounded-2xl font-black text-xs flex items-center gap-3 shadow-xl active:scale-95 transition-transform hover:-translate-y-0.5">
                  <Phone className="w-4 h-4" /> 0123.456.789
                </a>
              </div>
            </div>

            {/* Mobile Actions */}
            <div className="lg:hidden flex items-center gap-1">
              <button 
                onClick={() => setIsSearchOpen(true)} 
                className={`p-4 transition-colors ${scrolled ? 'text-gray-400' : 'text-white/70'}`}
              >
                <Search className="w-6 h-6" />
              </button>
              <button 
                onClick={() => setIsOpen(!isOpen)} 
                className={`p-4 transition-all active:rotate-90 ${scrolled ? 'text-plum-red' : 'text-union-gold'}`}
              >
                {isOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-white border-b border-gray-100 shadow-2xl overflow-hidden"
            >
              <div className="px-4 pt-6 pb-12 space-y-8 max-h-[80vh] overflow-y-auto">
                <div className="grid grid-cols-2 gap-4">
                  {NAV_LINKS.map((link) => (
                    <a 
                      key={link.name} 
                      href={link.href} 
                      onClick={(e) => scrollToSection(e, link.href)}
                      className="flex flex-col items-center gap-4 p-8 rounded-[2rem] bg-gray-50/50 border border-gray-100 active:scale-95 transition-transform"
                    >
                      <span className="text-plum-red bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
                        {IconMap[link.iconName]}
                      </span>
                      <span className="text-[10px] font-black text-gray-800 uppercase tracking-[0.2em]">{link.name}</span>
                    </a>
                  ))}
                </div>
                <a href="tel:0123456789" className="flex items-center justify-center gap-4 bg-plum-red text-white py-6 rounded-[2rem] font-black shadow-xl active:scale-[0.98] transition-transform">
                  <Phone className="w-6 h-6" /> HỖ TRỢ KHẨN CẤP
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
      <GlobalSearch isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
    </>
  );
};

export default Navbar;
