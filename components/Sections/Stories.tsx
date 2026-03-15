
import React, { useState } from 'react';
import { ArrowRight, X, Clock, User, Share2, MessageCircle, History } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { STORIES } from '../../content';
import { StoryItem } from '../../types';

const Stories: React.FC = () => {
  const [selectedStory, setSelectedStory] = useState<StoryItem | null>(null);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-10 md:mb-12">
        <div className="inline-flex items-center gap-2 bg-plum-red/5 text-plum-red px-4 py-1.5 rounded-full font-black text-[9px] uppercase tracking-widest mb-3 border border-plum-red/10">
          <History className="w-3.5 h-3.5" /> Dòng thời gian lịch sử
        </div>
        <h2 className="text-xl md:text-3xl font-black text-[#0f172a] mb-2 tracking-tighter uppercase leading-tight">
          Hành Trình Di Sản <span className="text-plum-red">& Gắn Kết</span>
        </h2>
        <p className="text-gray-500 text-[10px] md:text-base font-medium max-w-2xl mx-auto leading-relaxed">
          Lưu giữ những giá trị nhân văn và câu chuyện truyền cảm hứng kiến tạo nên bản sắc Phương Nam.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
        {STORIES.map((story) => (
          <motion.div 
            key={story.id}
            whileHover={{ y: -5 }}
            className="bg-white rounded-[1.5rem] md:rounded-[2rem] overflow-hidden shadow-lg border border-gray-50 flex flex-col group h-full"
          >
            <div className="aspect-[16/9] overflow-hidden relative">
              <img 
                src={story.imageUrl} 
                alt={story.title} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors" />
            </div>
            
            <div className="p-6 md:p-8 flex flex-col flex-1">
              <h3 className="text-lg md:text-xl font-black text-gray-900 mb-3 leading-tight group-hover:text-plum-red transition-colors min-h-[2.5rem] line-clamp-2">
                {story.title}
              </h3>
              <p className="text-gray-500 text-[11px] md:text-sm mb-6 leading-relaxed font-medium flex-1 line-clamp-3">
                {story.summary}
              </p>
              
              <button 
                onClick={() => setSelectedStory(story)}
                className="inline-flex items-center gap-2 text-plum-red font-black text-[10px] md:text-xs uppercase tracking-widest hover:gap-3 transition-all w-fit"
              >
                Tìm hiểu thêm <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Modal chi tiết câu chuyện */}
      <AnimatePresence>
        {selectedStory && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[1000] flex items-center justify-center p-4 bg-black/80 backdrop-blur-xl"
            onClick={() => setSelectedStory(null)}
          >
            <motion.div 
              initial={{ scale: 0.9, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 50 }}
              className="bg-white w-full max-w-4xl rounded-[2.5rem] overflow-hidden shadow-2xl relative max-h-[90vh] flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative h-48 md:h-[350px] shrink-0">
                <img src={selectedStory.imageUrl} alt={selectedStory.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                <button 
                  onClick={() => setSelectedStory(null)}
                  className="absolute top-6 right-6 p-3 bg-white/20 hover:bg-white rounded-full transition-all group"
                >
                  <X className="w-5 h-5 text-white group-hover:text-plum-red" />
                </button>
                <div className="absolute bottom-6 left-8 right-8">
                  <h3 className="text-xl md:text-3xl font-black text-white uppercase tracking-tighter leading-tight">
                    {selectedStory.title}
                  </h3>
                </div>
              </div>

              <div className="p-8 md:p-10 overflow-y-auto no-scrollbar flex-1">
                <div className="flex flex-wrap items-center gap-4 mb-6 text-[9px] md:text-[10px] font-black text-gray-400 uppercase tracking-widest border-b border-gray-100 pb-6">
                  <div className="flex items-center gap-2">
                    <User className="w-3.5 h-3.5 text-plum-red" /> Tác giả: Công đoàn Phương Nam
                  </div>
                  <div className="flex items-center gap-2">
                    <History className="w-3.5 h-3.5 text-plum-red" /> Di sản 35 Năm
                  </div>
                </div>

                <div className="prose prose-sm md:prose-base max-w-none">
                  {selectedStory.content.split('\n\n').map((paragraph, i) => (
                    <p key={i} className="text-gray-700 font-medium leading-relaxed mb-4 last:mb-0">
                      {paragraph}
                    </p>
                  ))}
                </div>
                
                <div className="mt-8 flex justify-end">
                   <button 
                    onClick={() => setSelectedStory(null)}
                    className="bg-plum-red text-white px-8 py-3.5 rounded-xl font-black text-xs uppercase tracking-widest shadow-xl active:scale-95 transition-all"
                   >
                     Đóng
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

export default Stories;
