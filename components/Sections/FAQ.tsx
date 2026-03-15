
import React, { useState } from 'react';
import { HelpCircle, ChevronDown, Banknote, ShieldCheck, Info, Search, X, MessageCircle, FileText, HeartPulse, Gift } from 'lucide-react';
import { FAQS } from '../../content';
import { motion, AnimatePresence } from 'framer-motion';

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [activeTab, setActiveTab] = useState<'all' | 'salary' | 'insurance' | 'contract' | 'health' | 'benefits' | 'other'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredFaqs = FAQS.filter(f => {
    const matchesTab = activeTab === 'all' || f.category === activeTab;
    const matchesSearch = f.q.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTab && matchesSearch;
  });

  const tabs = [
    { id: 'all', label: 'Tất cả', icon: <HelpCircle className="w-3.5 h-3.5" /> },
    { id: 'salary', label: 'Lương', icon: <Banknote className="w-3.5 h-3.5" /> },
    { id: 'insurance', label: 'Bảo hiểm', icon: <ShieldCheck className="w-3.5 h-3.5" /> },
    { id: 'contract', label: 'Hợp đồng', icon: <FileText className="w-3.5 h-3.5" /> },
    { id: 'health', label: 'Sức khỏe', icon: <HeartPulse className="w-3.5 h-3.5" /> },
    { id: 'benefits', label: 'Phúc lợi', icon: <Gift className="w-3.5 h-3.5" /> },
    { id: 'other', label: 'Khác', icon: <Info className="w-3.5 h-3.5" /> },
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-8">
      <div className="text-center mb-10 md:mb-12">
        <div className="inline-flex items-center justify-center w-12 h-12 bg-plum-red/5 text-plum-red rounded-2xl mb-4 border border-plum-red/10">
          <HelpCircle className="w-6 h-6" />
        </div>
        <h2 className="text-[clamp(1.5rem,4vw,2.5rem)] font-black text-slate-900 mb-2 tracking-tight uppercase leading-none">Hỏi Nhanh - Đáp Gọn</h2>
        <p className="text-slate-500 text-[clamp(0.85rem,1.5vw,1rem)] font-medium max-w-lg mx-auto leading-relaxed">
          Giải đáp nhanh chóng các thắc mắc về quyền lợi và chính sách của bạn tại Phương Nam.
        </p>
      </div>

      <div className="space-y-6 mb-10">
        {/* Modern Search Bar */}
        <div className="relative group">
          <div className="absolute inset-y-0 left-6 flex items-center text-slate-300">
            <Search className="w-5 h-5 group-focus-within:text-plum-red transition-colors" />
          </div>
          <input 
            type="text" placeholder="Tìm câu hỏi của bạn..."
            className="w-full bg-white border-2 border-slate-100 px-16 py-5 rounded-[1.5rem] outline-none font-bold text-slate-900 shadow-sm text-base focus:border-plum-red/20 focus:bg-white transition-all"
            value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
          />
          {searchQuery && (
            <button onClick={() => setSearchQuery('')} className="absolute inset-y-0 right-6 text-slate-400 p-2 active:scale-90">
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Improved Scrollable Tab Filters */}
        <div className="flex overflow-x-auto gap-3 no-scrollbar py-2 -mx-4 px-4 sm:mx-0 sm:px-0">
          {tabs.map(tab => (
            <button
              key={tab.id} onClick={() => { setActiveTab(tab.id as any); setOpenIndex(null); }}
              className={`flex items-center gap-3 px-6 py-3 rounded-2xl font-black text-[clamp(0.7rem,1.2vw,0.8rem)] transition-all border shrink-0 uppercase tracking-widest active:scale-95 ${
                activeTab === tab.id ? 'bg-plum-red border-plum-red text-white shadow-xl shadow-plum-red/20' : 'bg-white border-slate-100 text-slate-500 hover:border-plum-red/30'
              }`}
            >
              {tab.icon} <span>{tab.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* FAQ List with Better Spacing */}
      <div className="space-y-3 mb-12">
        <AnimatePresence mode="popLayout">
          {filteredFaqs.length > 0 ? (
            filteredFaqs.map((faq, idx) => (
              <motion.div 
                key={idx}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden transition-all hover:border-plum-red/10"
              >
                <button
                  onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                  className="w-full flex items-center justify-between p-6 text-left group"
                >
                  <span className={`font-black text-[clamp(0.9rem,1.8vw,1.1rem)] leading-tight pr-6 transition-colors ${openIndex === idx ? 'text-plum-red' : 'text-slate-800'}`}>
                    {faq.q}
                  </span>
                  <div className={`shrink-0 transition-all duration-500 p-2 rounded-xl ${openIndex === idx ? 'rotate-180 bg-plum-red/5 text-plum-red' : 'text-slate-300'}`}>
                    <ChevronDown className="w-5 h-5" />
                  </div>
                </button>
                <AnimatePresence>
                  {openIndex === idx && (
                    <motion.div 
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-8 text-slate-600 text-[clamp(0.85rem,1.5vw,1rem)] leading-relaxed font-medium bg-slate-50/50">
                        <div className="h-px w-full bg-slate-100 mb-6" />
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))
          ) : (
            <div className="py-20 text-center bg-white rounded-[2rem] border-2 border-dashed border-slate-100">
              <p className="text-slate-400 font-bold italic">Không tìm thấy câu hỏi phù hợp với từ khóa "{searchQuery}"</p>
            </div>
          )}
        </AnimatePresence>
      </div>

      {/* Footer Info Upgrade */}
      <div className="text-center p-8 bg-slate-100/50 rounded-[2.5rem] border border-slate-100">
        <div className="inline-flex items-center gap-3 bg-white px-6 py-2 rounded-full shadow-sm mb-3">
          <MessageCircle className="w-4 h-4 text-plum-red" />
          <span className="text-slate-900 font-black uppercase tracking-[0.2em] text-[10px]">Cần giải đáp riêng tư?</span>
        </div>
        <p className="text-slate-400 font-bold uppercase tracking-tight text-[11px] md:text-xs">
          Vui lòng sử dụng hộp thư góp ý bên dưới để nhận phản hồi trực tiếp từ Ban Chấp Hành.
        </p>
      </div>
    </div>
  );
};

export default FAQ;