
import React, { useState, useEffect, useRef } from 'react';
import { Search, X, ChevronRight, FileText, HelpCircle, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { POLICIES, FAQS } from '../../content';

interface GlobalSearchProps {
  isOpen: boolean;
  onClose: () => void;
}

const GlobalSearch: React.FC<GlobalSearchProps> = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
  }, [isOpen]);

  const filteredPolicies = query.trim() === '' ? [] : POLICIES.filter(p => 
    p.title.toLowerCase().includes(query.toLowerCase()) || 
    p.desc.toLowerCase().includes(query.toLowerCase()) ||
    p.code.toLowerCase().includes(query.toLowerCase())
  );

  const filteredFaqs = query.trim() === '' ? [] : FAQS.filter(f => 
    f.q.toLowerCase().includes(query.toLowerCase()) || 
    f.a.toLowerCase().includes(query.toLowerCase())
  );

  const totalResults = filteredPolicies.length + filteredFaqs.length;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[1000] flex items-start justify-center pt-20 px-4 md:px-0">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-gray-900/80 backdrop-blur-md"
            onClick={onClose}
          />
          
          <motion.div 
            initial={{ scale: 0.95, opacity: 0, y: -20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: -20 }}
            className="bg-white w-full max-w-2xl rounded-[2.5rem] shadow-2xl relative z-10 overflow-hidden border border-gray-100"
          >
            <div className="p-6 border-b border-gray-100 flex items-center gap-4">
              <Search className="w-6 h-6 text-plum-red" />
              <input 
                ref={inputRef}
                type="text" 
                placeholder="Tìm chính sách, câu hỏi FAQ, mã văn bản..."
                className="flex-1 bg-transparent border-none outline-none text-xl font-bold text-gray-900 placeholder:text-gray-300"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              <button 
                onClick={onClose}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                <X className="w-6 h-6 text-gray-400" />
              </button>
            </div>

            <div className="max-h-[60vh] overflow-y-auto p-4 custom-scrollbar">
              {query.trim() === '' ? (
                <div className="py-12 text-center">
                  <div className="w-16 h-16 bg-gray-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <Search className="w-8 h-8 text-gray-300" />
                  </div>
                  <p className="text-gray-400 font-bold uppercase tracking-widest text-xs">Nhập từ khóa để bắt đầu tìm kiếm</p>
                  <div className="mt-6 flex flex-wrap justify-center gap-2">
                    {['Lương', 'Bảo hiểm', 'Nghỉ phép', 'Thưởng chuyên cần'].map(tag => (
                      <button 
                        key={tag}
                        onClick={() => setQuery(tag)}
                        className="px-4 py-2 bg-gray-50 hover:bg-plum-red hover:text-white rounded-full text-sm font-bold text-gray-500 transition-all"
                      >
                        {tag}
                      </button>
                    ))}
                  </div>
                </div>
              ) : totalResults > 0 ? (
                <div className="space-y-6">
                  {filteredPolicies.length > 0 && (
                    <div>
                      <h4 className="px-4 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-3">Chính sách ({filteredPolicies.length})</h4>
                      <div className="space-y-2">
                        {filteredPolicies.map((p, idx) => (
                          <a 
                            key={idx} 
                            href="#policy" 
                            onClick={onClose}
                            className="flex items-center gap-4 p-4 hover:bg-gray-50 rounded-2xl transition-all group"
                          >
                            <div className="w-12 h-12 bg-plum-red/5 text-plum-red rounded-xl flex items-center justify-center shrink-0">
                              <FileText className="w-6 h-6" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="font-black text-gray-900 truncate">{p.title}</p>
                              <p className="text-xs text-gray-400 font-bold uppercase tracking-widest">{p.code}</p>
                            </div>
                            <ChevronRight className="w-5 h-5 text-gray-300 group-hover:text-plum-red transition-all" />
                          </a>
                        ))}
                      </div>
                    </div>
                  )}

                  {filteredFaqs.length > 0 && (
                    <div>
                      <h4 className="px-4 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-3">Hỏi đáp ({filteredFaqs.length})</h4>
                      <div className="space-y-2">
                        {filteredFaqs.map((f, idx) => (
                          <a 
                            key={idx} 
                            href="#faq" 
                            onClick={onClose}
                            className="flex items-start gap-4 p-4 hover:bg-gray-50 rounded-2xl transition-all group"
                          >
                            <div className="w-12 h-12 bg-union-gold/10 text-union-gold rounded-xl flex items-center justify-center shrink-0">
                              <HelpCircle className="w-6 h-6" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="font-bold text-gray-900 leading-tight mb-1">{f.q}</p>
                              <p className="text-sm text-gray-500 line-clamp-1">{f.a}</p>
                            </div>
                            <ArrowRight className="w-5 h-5 text-gray-300 group-hover:text-plum-red transition-all mt-1" />
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div className="py-12 text-center">
                  <p className="text-gray-400 font-bold">Không tìm thấy kết quả cho "{query}"</p>
                  <p className="text-xs text-gray-300 mt-2">Hãy thử từ khóa khác hoặc liên hệ hotline</p>
                </div>
              )}
            </div>

            <div className="p-4 bg-gray-50 border-t border-gray-100 flex justify-between items-center">
               <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Gợi ý: Tìm theo mã quyết định (vd: QĐ-05)</span>
               <div className="flex gap-2">
                  <div className="px-2 py-1 bg-white border border-gray-200 rounded text-[9px] font-bold text-gray-400">ESC để đóng</div>
               </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default GlobalSearch;
