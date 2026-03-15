
import React, { useState, useMemo } from 'react';
import { Camera, Image as ImageIcon, Video, X, Maximize2, Plus, Play, Share2, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { ACTIVITIES, INITIAL_MEMORY_SHORTS } from '../../content';
import { ActivityItem, ShortVideo } from '../../types';

const ActivityLibrary: React.FC = () => {
  const [shorts] = useState<ShortVideo[]>(INITIAL_MEMORY_SHORTS);
  const [selectedItem, setSelectedItem] = useState<ActivityItem | null>(null);
  const [filter, setFilter] = useState<'all' | ActivityItem['category']>('all');
  const [currentPage, setCurrentPage] = useState(0);
  const ITEMS_PER_PAGE = 8;

  const categories = [
    { id: 'all', label: 'Tất cả' },
    { id: 'social', label: 'Sinh hoạt CĐ' },
    { id: 'sports', label: 'Thể thao' },
    { id: 'events', label: 'Sự kiện' },
    { id: 'daily', label: 'Đời thường' },
  ];

  // Lọc và phân trang dữ liệu
  const filteredItems = useMemo(() => {
    return filter === 'all' 
      ? ACTIVITIES 
      : ACTIVITIES.filter(item => item.category === filter);
  }, [filter]);

  const totalPages = Math.ceil(filteredItems.length / ITEMS_PER_PAGE);
  const currentItems = filteredItems.slice(currentPage * ITEMS_PER_PAGE, (currentPage + 1) * ITEMS_PER_PAGE);

  const handlePageChange = (newPage: number) => {
    setCurrentPage(newPage);
    // Smooth scroll lên đầu section thư viện khi chuyển trang
    const section = document.getElementById('grid-library');
    section?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="pt-6 pb-20 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Section */}
        <div className="text-center mb-10">
          <motion.div 
            initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="inline-flex items-center gap-2 bg-plum-red/5 text-plum-red px-4 py-1.5 rounded-full font-black text-[9px] uppercase tracking-widest mb-3 border border-plum-red/10"
          >
            <Camera className="w-3.5 h-3.5" /> Thư viện số nội bộ
          </motion.div>
          <h2 className="text-[clamp(1.5rem,5vw,2.5rem)] font-black text-slate-900 mb-3 tracking-tighter leading-none uppercase">
            Khoảnh Khắc <span className="text-plum-red">Phương Nam</span>
          </h2>
          <p className="text-slate-500 text-[clamp(0.8rem,1.5vw,1rem)] font-medium max-w-2xl mx-auto leading-relaxed">
            Hệ thống lưu trữ 8 ảnh/khung giúp bạn tập trung vào những kỷ niệm giá trị nhất.
          </p>
        </div>

        {/* Filter Bar */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => { setFilter(cat.id as any); setCurrentPage(0); }}
              className={`px-5 py-2.5 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all active:scale-95 border ${
                filter === cat.id 
                  ? 'bg-plum-red border-plum-red text-white shadow-xl shadow-plum-red/20' 
                  : 'bg-white border-slate-100 text-slate-500 hover:bg-slate-50'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* BENTO GRID 8 ITEMS - Visual Hierarchy Design */}
        <div id="grid-library" className="min-h-[600px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${filter}-${currentPage}`}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.5 }}
              className="grid grid-cols-2 md:grid-cols-4 grid-rows-4 md:grid-rows-2 gap-3 md:gap-4 h-auto md:h-[600px]"
            >
              {currentItems.map((item, idx) => {
                // Định nghĩa các vị trí Bento đặc biệt cho 8 ảnh
                let gridClass = "relative group cursor-pointer overflow-hidden rounded-[1.5rem] border-2 border-white shadow-sm ring-1 ring-slate-100 active:scale-[0.98] transition-all";
                
                if (idx === 0) gridClass += " col-span-2 row-span-2 md:col-span-2 md:row-span-2"; // Featured Large
                else if (idx === 1) gridClass += " col-span-2 row-span-1 md:col-span-2 md:row-span-1"; // Wide Medium
                else gridClass += " col-span-1 row-span-1"; // Standard Small

                return (
                  <motion.div
                    key={item.url}
                    className={gridClass}
                    onClick={() => setSelectedItem(item)}
                  >
                    <img 
                      src={item.url} alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[2s] ease-out"
                      loading="lazy"
                      onError={(e) => { (e.target as HTMLImageElement).src = `https://picsum.photos/seed/${idx + currentPage * 8}/800/1200`; }}
                    />
                    
                    {/* Badge type */}
                    <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-md p-1.5 rounded-xl shadow-lg">
                      {item.type === 'vid' ? <Video className="w-3 h-3 text-plum-red" /> : <ImageIcon className="w-3 h-3 text-plum-red" />}
                    </div>

                    {/* Overlay Info */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-5 opacity-0 group-hover:opacity-100 transition-all duration-500">
                      <p className="text-white font-black text-[10px] uppercase tracking-widest mb-1">{item.title}</p>
                      <div className="flex items-center gap-2 text-union-gold text-[8px] font-black uppercase">
                        <Maximize2 className="w-3 h-3" /> Xem chi tiết
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Custom Pagination UI */}
        {totalPages > 1 && (
          <div className="mt-12 flex flex-col items-center gap-6">
            <div className="flex items-center gap-4">
              <button 
                onClick={() => handlePageChange(Math.max(0, currentPage - 1))}
                disabled={currentPage === 0}
                className="p-3 rounded-full bg-white border border-slate-100 text-slate-400 hover:text-plum-red disabled:opacity-30 disabled:pointer-events-none transition-all"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              
              <div className="flex gap-2">
                {[...Array(totalPages)].map((_, i) => (
                  <button
                    key={i}
                    onClick={() => handlePageChange(i)}
                    className={`h-2 transition-all duration-500 rounded-full ${
                      currentPage === i ? 'w-10 bg-plum-red shadow-lg shadow-plum-red/20' : 'w-2 bg-slate-200 hover:bg-slate-300'
                    }`}
                  />
                ))}
              </div>

              <button 
                onClick={() => handlePageChange(Math.min(totalPages - 1, currentPage + 1))}
                disabled={currentPage === totalPages - 1}
                className="p-3 rounded-full bg-white border border-slate-100 text-slate-400 hover:text-plum-red disabled:opacity-30 disabled:pointer-events-none transition-all"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>
            <p className="text-[10px] font-black text-slate-300 uppercase tracking-[0.3em]">Trang {currentPage + 1} / {totalPages}</p>
          </div>
        )}

        {/* THƯỚC PHIM KÝ ỨC (Shorts) - Keep but refine UI */}
        <div id="memory-shorts" className="mt-24 pt-24 border-t border-slate-100">
          <div className="text-center mb-12">
            <h2 className="text-[clamp(1.5rem,5vw,2.2rem)] font-black text-slate-900 mb-3 tracking-tighter leading-none uppercase">
              Thước Phim <span className="text-plum-red">Ký Ức</span>
            </h2>
            <p className="text-slate-500 text-[clamp(0.8rem,1.5vw,1rem)] font-medium max-w-2xl mx-auto">
              Những video ngắn dọc mang đậm hơi thở đời thường tại Phương Nam.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {shorts.map((short) => (
              <motion.div 
                key={short.id}
                whileHover={{ y: -10 }}
                className="relative group rounded-[2.5rem] overflow-hidden bg-slate-900 aspect-[9/16] border-[6px] border-white shadow-2xl ring-1 ring-slate-100"
              >
                <img src={short.thumbnail} alt={short.title} className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-all duration-1000" />
                
                <div className="absolute inset-0 p-8 flex flex-col justify-between">
                  <div className="bg-plum-red text-white px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-widest w-fit">SHORTS</div>
                  
                  <div>
                    <h3 className="text-white font-black text-lg mb-4 line-clamp-2 uppercase tracking-tight leading-tight">{short.title}</h3>
                    <div className="flex items-center gap-3">
                       <div className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/30">
                          <Play className="w-5 h-5 text-white fill-current" />
                       </div>
                       <span className="text-white font-black text-[10px] tracking-widest uppercase">{short.duration}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Modern Lightbox View */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[2000] flex items-center justify-center p-4 md:p-10 bg-slate-950/95 backdrop-blur-xl"
            onClick={() => setSelectedItem(null)}
          >
            <button className="absolute top-8 right-8 text-white p-4 hover:bg-plum-red rounded-full transition-all z-20">
              <X className="w-8 h-8" />
            </button>
            
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
              className="relative max-w-5xl w-full flex flex-col items-center gap-8"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="w-full bg-white/5 p-2 rounded-[3rem] border border-white/10 shadow-2xl">
                <img 
                  src={selectedItem.url} alt={selectedItem.title} 
                  className="w-full max-h-[70vh] object-contain rounded-[2.5rem]" 
                  onError={(e) => { (e.target as HTMLImageElement).src = `https://picsum.photos/1200/800`; }} 
                />
              </div>
              <div className="text-center px-4">
                <h4 className="text-white font-black text-xl md:text-3xl uppercase tracking-tighter mb-2">{selectedItem.title}</h4>
                <div className="flex items-center justify-center gap-6 mt-6">
                   <button className="flex items-center gap-2 text-white/50 hover:text-white font-black text-[10px] uppercase tracking-widest transition-colors">
                      <Share2 className="w-4 h-4" /> Chia sẻ
                   </button>
                   <div className="h-4 w-px bg-white/10" />
                   <p className="text-union-gold font-black text-[10px] uppercase tracking-widest">Phương Nam Hub • 2024</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ActivityLibrary;