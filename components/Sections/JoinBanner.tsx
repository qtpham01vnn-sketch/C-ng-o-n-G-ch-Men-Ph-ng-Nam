
import React from 'react';
import { UserPlus, ShieldCheck, Heart, Zap, Sparkles, ArrowRight } from 'lucide-react';

const JoinBanner: React.FC = () => {
  const handleJoinClick = () => {
    const feedbackSection = document.getElementById('feedback');
    if (feedbackSection) {
      feedbackSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mb-16 md:mb-24">
      <div className="bg-union-gold rounded-[2rem] md:rounded-[3rem] p-6 md:p-12 relative overflow-hidden shadow-xl border border-yellow-400/50">
        <div className="absolute top-0 left-0 w-64 h-64 bg-white/30 rounded-full -ml-32 -mt-32 blur-3xl" />
        <div className="absolute bottom-0 right-0 w-48 h-48 bg-plum-red/10 rounded-full -mr-24 -mb-24 blur-3xl" />
        
        <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8 md:gap-12">
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 bg-black/5 px-3 py-1.5 rounded-full mb-4 text-black font-black text-[8px] uppercase tracking-[0.2em]">
              <Sparkles className="w-3.5 h-3.5 text-plum-red" /> Cộng đồng Phương Nam
            </div>
            <h2 className="text-2xl md:text-5xl font-black text-black mb-4 uppercase tracking-tighter leading-none">
              Gia Nhập <span className="text-plum-red">Công Đoàn</span>
            </h2>
            <p className="text-black/70 text-sm md:text-lg font-bold max-w-xl mx-auto lg:mx-0 leading-relaxed">
              Cùng 500+ đồng nghiệp xây dựng môi trường làm việc hạnh phúc và bền vững.
            </p>
            
            <div className="flex flex-wrap justify-center lg:justify-start gap-3 mt-6">
              {[
                { icon: <ShieldCheck className="w-3.5 h-3.5" />, label: "Bảo vệ" },
                { icon: <Heart className="w-3.5 h-3.5" />, label: "Chăm sóc" },
                { icon: <Zap className="w-3.5 h-3.5" />, label: "Hỗ trợ" }
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-2 bg-white/40 px-3 py-1.5 rounded-xl backdrop-blur-sm border border-white/20">
                  <div className="text-plum-red">{item.icon}</div>
                  <span className="font-black text-[9px] uppercase tracking-widest">{item.label}</span>
                </div>
              ))}
            </div>
          </div>
          
          <div className="shrink-0 w-full lg:w-auto">
            <button 
              onClick={handleJoinClick}
              className="w-full lg:w-auto bg-plum-red text-white px-8 py-5 md:py-6 rounded-2xl font-black text-sm md:text-lg shadow-2xl active:scale-95 transition-all flex items-center justify-center gap-4 group border-2 border-white/20"
            >
              <UserPlus className="w-5 h-5 md:w-6 md:h-6 text-union-gold" />
              <span>ĐĂNG KÝ NGAY</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <p className="text-center mt-3 text-[9px] font-black text-black/50 uppercase tracking-[0.2em]">Chỉ mất 30 giây để bắt đầu</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JoinBanner;
