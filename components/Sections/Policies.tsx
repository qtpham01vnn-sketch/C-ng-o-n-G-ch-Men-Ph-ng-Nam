
import React, { useState } from 'react';
import { ShieldCheck, Banknote, HeartPulse, Gift, ChevronRight, CheckCircle2, Download, FileText, Scale, Search, X, Info, ExternalLink } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { POLICIES } from '../../content';
import { PolicyItem } from '../../types';

const IconMap: Record<string, React.ReactNode> = {
  Banknote: <Banknote className="w-8 h-8 md:w-10 md:h-10" />,
  ShieldCheck: <ShieldCheck className="w-8 h-8 md:w-10 md:h-10" />,
  HeartPulse: <HeartPulse className="w-8 h-8 md:w-10 md:h-10" />,
  Gift: <Gift className="w-8 h-8 md:w-10 md:h-10" />,
};

const Policies: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPolicy, setSelectedPolicy] = useState<PolicyItem | null>(null);

  const filteredPolicies = POLICIES.filter(p => 
    p.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    p.code.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleQueryClick = () => {
    const feedbackSection = document.getElementById('feedback');
    if (feedbackSection) {
      feedbackSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-10 md:mb-16 px-4">
        <div className="inline-flex items-center gap-2 bg-plum-red/5 text-plum-red px-4 py-2 rounded-full font-black text-[9px] uppercase tracking-widest mb-4 border border-plum-red/10">
          <Scale className="w-4 h-4" /> Pháp lý minh bạch
        </div>
        <h3 className="text-2xl md:text-5xl font-black text-gray-900 mb-4 tracking-tight leading-tight">Quyền Lợi Của Bạn <br className="hidden md:block" /> Trách Nhiệm Chúng Tôi</h3>
        <p className="text-gray-500 max-w-2xl mx-auto text-sm md:text-lg mb-8 font-medium">
          Đảm bảo quyền lợi tốt nhất cho CBCNV. Giám sát thực thi 100% chính sách.
        </p>
        
        <div className="max-w-xl mx-auto relative mb-8">
          <div className="absolute inset-y-0 left-5 flex items-center text-gray-300"><Search className="w-5 h-5" /></div>
          <input 
            type="text" placeholder="Tìm mã chính sách (vd: QĐ-05)..."
            className="w-full bg-gray-50 border-2 border-transparent focus:bg-white focus:border-plum-red px-14 py-3.5 rounded-2xl outline-none font-bold text-sm"
            value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
          />
          {searchQuery && <button onClick={() => setSearchQuery('')} className="absolute inset-y-0 right-5 text-gray-400"><X className="w-5 h-5" /></button>}
        </div>

        <div className="inline-flex items-center gap-2 bg-green-50 text-green-700 px-5 py-2.5 rounded-2xl font-bold text-xs">
          <CheckCircle2 className="w-4 h-4 text-green-500" /> Đã hỗ trợ 100% CBCNV năm 2024
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
        {filteredPolicies.map((p, idx) => (
          <div 
            key={idx} 
            onClick={() => setSelectedPolicy(p)}
            className={`${p.color} p-6 md:p-8 rounded-[2rem] border border-transparent hover:border-gray-200 transition-all group flex flex-col relative cursor-pointer active:scale-[0.98]`}
          >
            {p.badge && <span className="absolute top-6 right-6 bg-plum-red text-white text-[8px] font-black px-2.5 py-1 rounded-full z-10">{p.badge}</span>}
            <div className={`mb-6 p-4 w-fit rounded-2xl bg-white shadow-sm ${p.accent}`}>{IconMap[p.iconName]}</div>
            <h4 className="text-xl md:text-2xl font-black text-gray-900 mb-3">{p.title}</h4>
            <p className="text-gray-500 text-xs md:text-base mb-8 leading-relaxed font-medium flex-grow">{p.desc}</p>
            <div className="flex items-center justify-between mt-auto pt-6 border-t border-gray-200/50">
              <span className="text-[10px] font-black uppercase text-gray-400">{p.code}</span>
              <button className="bg-white p-2 rounded-full text-plum-red shadow-sm group-hover:bg-plum-red group-hover:text-white transition-all"><ChevronRight className="w-5 h-5" /></button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-12 md:mt-20 bg-gray-900 p-8 md:p-16 rounded-[2.5rem] flex flex-col md:flex-row items-center gap-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-plum-red/10 rounded-full -mr-32 -mt-32 blur-3xl" />
        <div className="flex-1 text-center md:text-left z-10">
          <h4 className="text-xl md:text-4xl font-black text-white mb-4">Giải đáp thắc mắc</h4>
          <p className="text-gray-400 text-sm md:text-xl font-medium">Luôn đứng về phía người lao động.</p>
        </div>
        <button 
          onClick={handleQueryClick}
          className="w-full md:w-auto bg-union-gold text-black px-8 py-5 rounded-[1.5rem] font-black shadow-2xl flex items-center justify-center gap-3 z-10 active:scale-95 transition-all hover:bg-yellow-500"
        >
          <Download className="w-5 h-5" /> TRA CỨU NGAY
        </button>
      </div>

      {/* Modal chi tiết chính sách */}
      <AnimatePresence>
        {selectedPolicy && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[1000] flex items-center justify-center p-4 bg-black/60 backdrop-blur-md"
            onClick={() => setSelectedPolicy(null)}
          >
            <motion.div 
              initial={{ scale: 0.9, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 50 }}
              className="bg-white w-full max-w-2xl rounded-[2.5rem] overflow-hidden shadow-2xl relative border-b-8 border-plum-red"
              onClick={(e) => e.stopPropagation()}
            >
              <div className={`p-8 md:p-12 ${selectedPolicy.color}`}>
                <div className="flex justify-between items-start mb-8">
                  <div className={`p-5 rounded-[1.5rem] bg-white shadow-sm ${selectedPolicy.accent}`}>
                    {IconMap[selectedPolicy.iconName]}
                  </div>
                  <button 
                    onClick={() => setSelectedPolicy(null)}
                    className="p-3 bg-white/50 hover:bg-white rounded-full transition-all"
                  >
                    <X className="w-6 h-6 text-gray-500" />
                  </button>
                </div>

                <div className="flex items-center gap-3 text-[10px] font-black text-plum-red uppercase tracking-[0.2em] mb-3">
                   <Info className="w-4 h-4" /> Chi tiết quy định {selectedPolicy.code}
                </div>
                <h3 className="text-3xl md:text-5xl font-black text-gray-900 mb-6 tracking-tighter uppercase leading-none">
                  {selectedPolicy.title}
                </h3>
                
                <div className="bg-white/80 backdrop-blur-sm p-6 md:p-10 rounded-[2rem] shadow-inner border border-white">
                  <div className="prose prose-sm md:prose-base max-w-none">
                    {selectedPolicy.details?.split('\n').map((line, i) => (
                      <p key={i} className="text-gray-700 font-bold mb-4 last:mb-0 flex gap-3">
                        <span className="text-plum-red">•</span>
                        {line}
                      </p>
                    ))}
                  </div>
                </div>

                <div className="mt-10 flex flex-col sm:flex-row gap-4">
                  {/* Nút xem văn bản gốc (Nếu có link) */}
                  {selectedPolicy.documentUrl && (
                    <a 
                      href={selectedPolicy.documentUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 bg-white border-2 border-plum-red text-plum-red py-5 rounded-2xl font-black text-xs uppercase tracking-widest shadow-lg active:scale-95 transition-all flex items-center justify-center gap-3 hover:bg-plum-red hover:text-white"
                    >
                      <FileText className="w-5 h-5" /> XEM VĂN BẢN GỐC (PDF)
                    </a>
                  )}
                  
                  <button 
                    onClick={() => setSelectedPolicy(null)}
                    className="flex-1 bg-plum-red text-white py-5 rounded-2xl font-black text-sm uppercase tracking-widest shadow-xl active:scale-95 transition-all"
                  >
                    ĐÃ HIỂU
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Policies;
