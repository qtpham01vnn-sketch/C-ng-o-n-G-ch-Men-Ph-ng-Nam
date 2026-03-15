
import React from 'react';
import { Trophy, Medal } from 'lucide-react';
import { motion } from 'framer-motion';
import { STARS } from '../../content';

const WallOfFame: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="flex flex-col md:flex-row items-center justify-between mb-8 md:mb-12 gap-4 text-center md:text-left"
      >
        <div className="max-w-xl">
          <div className="flex items-center gap-3 text-plum-red font-black mb-3 bg-plum-red/5 w-fit px-4 py-1.5 rounded-full border border-plum-red/10 mx-auto md:mx-0">
            <Trophy className="w-3.5 h-3.5 md:w-4 md:h-4 animate-bounce" />
            <span className="uppercase tracking-widest text-[8px] md:text-[10px]">Gương sáng Phương Nam</span>
          </div>
          <h2 className="text-xl md:text-3xl font-black text-gray-900 mb-2 tracking-tight leading-tight uppercase">
            Nỗ Lực Nhỏ, <br /><span className="text-plum-red">Thành Quả Lớn</span>
          </h2>
          <p className="text-gray-500 text-[10px] md:text-base font-medium leading-relaxed">
            Tôn vinh những cá nhân tiêu biểu đã góp phần xây dựng mái nhà chung.
          </p>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-8">
        {STARS.map((star, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className={`bg-white rounded-[1.5rem] p-6 md:p-8 shadow-lg border relative group flex flex-col ${
              star.isFeatured ? 'ring-2 ring-union-gold lg:scale-105 z-10 border-union-gold' : 'border-gray-50'
            }`}
          >
            {star.isFeatured && (
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-union-gold text-black font-black px-4 py-1.5 rounded-full shadow-md flex items-center gap-2 whitespace-nowrap border-2 border-white text-[8px] md:text-[9px]">
                <Medal className="w-3.5 h-3.5" /> TIÊU BIỂU THÁNG 10
              </div>
            )}
            <div className="flex items-center gap-3 md:gap-4 mb-4 md:mb-6">
              <img 
                src={star.img} alt={star.name}
                className={`w-14 h-14 md:w-20 md:h-20 rounded-xl object-cover ring-2 ${star.isFeatured ? 'ring-union-gold' : 'ring-plum-red/10'}`}
                onError={(e) => {
                  (e.target as HTMLImageElement).src = `https://api.dicebear.com/7.x/avataaars/svg?seed=${star.name}`;
                }}
              />
              <div className="min-w-0">
                <h4 className="text-base md:text-xl font-black text-gray-900 leading-tight truncate">{star.name}</h4>
                <p className="text-plum-red font-black text-[8px] md:text-xs uppercase tracking-wider">{star.role}</p>
                <p className="text-gray-400 text-[7px] md:text-[9px] font-bold uppercase mt-0.5 truncate">{star.dept}</p>
              </div>
            </div>
            <p className="text-gray-600 italic text-xs md:text-base leading-relaxed font-medium">
              "{star.quote}"
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default WallOfFame;
