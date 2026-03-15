
import React, { useState, useEffect } from 'react';
import { Play, MonitorPlay, Youtube, ExternalLink } from 'lucide-react';
import { VIDEO_PLAYLIST } from '../../content';

const CompanyVideo: React.FC = () => {
  const [currentVideo, setCurrentVideo] = useState(VIDEO_PLAYLIST[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [origin, setOrigin] = useState('');

  useEffect(() => {
    setOrigin(window.location.origin);
    setIsPlaying(false);
  }, [currentVideo.id]);

  const embedUrl = `https://www.youtube-nocookie.com/embed/${currentVideo.id}?rel=0&modestbranding=1&enablejsapi=1&origin=${encodeURIComponent(origin)}&autoplay=1`;
  const thumbnailUrl = `https://img.youtube.com/vi/${currentVideo.id}/maxresdefault.jpg`;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="bg-[#020617] rounded-[2.5rem] p-4 md:p-6 relative overflow-hidden shadow-2xl border border-white/5">
        <div className="relative z-10">
          <div className="flex flex-col sm:flex-row items-center justify-between mb-6 gap-4 px-2">
            <div className="flex items-center gap-3">
              <div className="bg-red-600/10 p-2 rounded-xl">
                <Youtube className="w-5 h-5 text-red-500" />
              </div>
              <div>
                <h2 className="text-lg md:text-xl font-black text-white uppercase tracking-tight">
                  Media <span className="text-blue-400">Center</span>
                </h2>
                <p className="text-slate-500 text-[9px] font-bold uppercase tracking-wider">Thư viện video nội bộ</p>
              </div>
            </div>
            <a 
              href="https://www.youtube.com/@trolyaiva" target="_blank" rel="noopener noreferrer"
              className="bg-white/5 hover:bg-white/10 text-white/70 px-4 py-2 rounded-xl font-bold text-[10px] uppercase tracking-widest flex items-center gap-2 transition-all border border-white/10"
            >
              Youtube Channel <ExternalLink className="w-3 h-3" />
            </a>
          </div>

          <div className="flex flex-col lg:flex-row gap-6">
            <div className="flex-1">
              <div className="relative aspect-video rounded-2xl overflow-hidden bg-black shadow-inner border border-white/10">
                {isPlaying ? (
                  <iframe 
                    key={currentVideo.id} className="w-full h-full" src={embedUrl}
                    title={currentVideo.title} frameBorder="0" allowFullScreen
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  ></iframe>
                ) : (
                  <div className="relative w-full h-full cursor-pointer group" onClick={() => setIsPlaying(true)}>
                    <img src={thumbnailUrl} alt={currentVideo.title} className="w-full h-full object-cover opacity-60" />
                    <div className="absolute inset-0 flex items-center justify-center">
                       <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform">
                          <Play className="w-5 h-5 text-white fill-current ml-1" />
                       </div>
                    </div>
                  </div>
                )}
              </div>
              <p className="mt-3 font-bold text-xs text-blue-400 uppercase tracking-tight px-1 truncate">
                Đang phát: {currentVideo.title}
              </p>
            </div>

            <div className="w-full lg:w-56 shrink-0 flex flex-col">
              <div className="text-slate-500 font-black text-[9px] uppercase tracking-[0.2em] mb-3 flex items-center gap-2">
                <MonitorPlay className="w-3 h-3" /> Danh sách
              </div>
              <div className="flex flex-col gap-1.5 max-h-[160px] overflow-y-auto no-scrollbar">
                {VIDEO_PLAYLIST.map((video) => (
                  <button
                    key={video.id} onClick={() => setCurrentVideo(video)}
                    className={`flex items-center gap-3 p-2 rounded-xl border transition-all text-left ${
                      currentVideo.id === video.id ? 'bg-blue-600/10 border-blue-500/30 text-white' : 'bg-white/5 border-transparent text-slate-500 hover:bg-white/10'
                    }`}
                  >
                    <div className={`w-5 h-5 rounded flex items-center justify-center shrink-0 ${currentVideo.id === video.id ? 'bg-blue-600 text-white' : 'bg-white/10'}`}>
                      <Play className="w-2 h-2 fill-current" />
                    </div>
                    <span className="font-bold text-[10px] truncate">{video.title}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompanyVideo;
