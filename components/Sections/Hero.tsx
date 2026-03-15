
import React from 'react';
import { ArrowRight, Bell, Search } from 'lucide-react';
import { motion } from 'framer-motion';

const Hero: React.FC = () => {
  const avatars = [
    "https://i.postimg.cc/6q2nsKdh/avatar-1.png",
    "https://i.postimg.cc/WzBrTynq/avatar_2.png",
    "https://i.postimg.cc/BbrD4zg1/avatar_3.png",
    "https://i.postimg.cc/7hF7wRV2/avatar_4.png",
  ];

  return (
    <div className="relative w-full min-h-[100dvh] flex flex-col bg-[#0f172a] overflow-hidden bg-grain">
      <div className="relative z-10 flex-1 flex flex-col items-center justify-between max-w-7xl mx-auto w-full px-4 sm:px-8 py-[clamp(2.5rem,8vh,5rem)] hero-content">
        
        {/* TOP: Fluid Typography Title */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center w-full"
        >
          <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 text-union-gold px-4 py-1.5 rounded-full mb-6 backdrop-blur-md">
            <Bell className="w-3.5 h-3.5 animate-bounce" />
            <span className="text-[clamp(0.65rem,1.5vw,0.75rem)] font-black tracking-[0.3em] uppercase">Bản tin công đoàn tháng 10</span>
          </div>
          
          <h1 className="flex flex-col gap-2 md:gap-4">
            <span className="text-[clamp(1.5rem,6vw,3.5rem)] font-black text-white uppercase tracking-tight leading-[1.1]">
              Công đoàn <span className="text-union-gold">Phương Nam</span>
            </span>
            <span className="text-white/40 text-[clamp(0.7rem,1.8vw,1rem)] font-bold tracking-[0.5em] uppercase mt-1">
              Quyền lợi là số 1
            </span>
          </h1>
        </motion.div>

        {/* MIDDLE: Responsive Image with Aspect Ratio Protection */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="flex-1 w-full flex items-center justify-center my-6 md:my-10"
        >
          <div className="relative w-full h-full max-h-[45dvh] md:max-h-[60dvh] flex items-center justify-center">
            <img 
              src="https://i.postimg.cc/j2pNt1X6/hero_bg.png" 
              alt="Thông tin Công ty Gạch men Phương Nam" 
              className="max-w-full max-h-full object-contain drop-shadow-[0_20px_80px_rgba(0,0,0,0.8)] hover:scale-[1.01] transition-transform duration-1000 ease-out hero-image"
              onError={(e) => {
                (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=1600";
              }}
            />
          </div>
        </motion.div>

        {/* BOTTOM: Optimized Touch Targets & Social Proof */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-col items-center gap-10 w-full"
        >
          {/* Action Buttons with Haptic feel */}
          <div className="flex flex-col sm:flex-row justify-center gap-4 w-full sm:w-auto px-4">
            <a 
              href="#feedback"
              className="bg-plum-red hover:bg-red-700 text-white px-10 py-5 rounded-2xl font-black text-[clamp(0.75rem,2vw,0.85rem)] shadow-2xl transition-all active:scale-95 flex items-center justify-center gap-4 border border-white/10 uppercase tracking-[0.2em]"
            >
              GỬI TÂM TƯ
              <ArrowRight className="w-5 h-5" />
            </a>
            <button 
              className="bg-union-gold hover:bg-yellow-500 text-[#0f172a] px-10 py-5 rounded-2xl font-black text-[clamp(0.75rem,2vw,0.85rem)] transition-all flex items-center justify-center gap-4 shadow-2xl active:scale-95 border border-white/10 uppercase tracking-[0.2em]"
            >
              <Search className="w-5 h-5" />
              TRA CỨU LƯƠNG
            </button>
          </div>

          {/* High-end Social Proof */}
          <div className="bg-white/[0.03] backdrop-blur-xl p-1.5 px-6 rounded-full border border-white/10 shadow-2xl">
            <div className="flex items-center gap-5">
              <div className="flex -space-x-3">
                {avatars.map((url, i) => (
                  <div key={i} className="w-8 h-8 rounded-full border-2 border-[#0f172a] bg-slate-800 overflow-hidden shadow-inner">
                    <img 
                      src={url} 
                      alt="Member" 
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = `https://api.dicebear.com/7.x/avataaars/svg?seed=fallback-${i}`;
                      }}
                    />
                  </div>
                ))}
              </div>
              <div className="h-5 w-px bg-white/10" />
              <p className="text-[clamp(0.7rem,1.5vw,0.8rem)] text-white/50 font-bold uppercase tracking-[0.25em]">
                <span className="text-union-gold font-black">+500</span> CBCNV tin dùng
              </p>
            </div>
          </div>
        </motion.div>

      </div>
    </div>
  );
};

export default Hero;