
import React from 'react';
import { Radio } from 'lucide-react';
import { NEWS_TICKER } from '../../content';

const Ticker: React.FC = () => {
  return (
    <div className="bg-union-gold py-1.5 md:py-3 relative z-20 overflow-hidden shadow-lg border-y border-yellow-500/50">
      <div className="flex flex-col md:flex-row items-center">
        {/* Label - Fixed on Desktop, Top on Mobile */}
        <div className="bg-plum-red text-white px-4 md:px-6 py-1.5 md:py-2 font-black text-[9px] md:text-xs uppercase flex items-center gap-2 md:absolute left-0 z-30 shadow-xl h-full md:rounded-r-full mb-1.5 md:mb-0 shrink-0">
          <Radio className="w-3 h-3 md:w-4 md:h-4 animate-pulse" />
          <span className="tracking-tight whitespace-nowrap">Bản tin nhanh</span>
        </div>

        {/* Marquee Content */}
        <div className="animate-marquee md:pl-[180px] w-full">
          <div className="inline-flex items-center">
            {NEWS_TICKER.map((item, index) => (
              <span key={index} className="mx-6 md:mx-12 font-bold text-black text-xs md:text-base flex items-center gap-2 whitespace-nowrap">
                <div className="w-1.5 h-1.5 bg-plum-red rounded-full shrink-0" />
                {item}
              </span>
            ))}
            {/* Seamless scroll duplicate */}
            {NEWS_TICKER.map((item, index) => (
              <span key={`dup-${index}`} className="mx-6 md:mx-12 font-bold text-black text-xs md:text-base flex items-center gap-2 whitespace-nowrap">
                <div className="w-1.5 h-1.5 bg-plum-red rounded-full shrink-0" />
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Ticker;
