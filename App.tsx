
import React, { useState } from 'react';
import { 
  Phone, 
  ChevronUp, 
  UserPlus, 
  MessageSquare
} from 'lucide-react';
import Navbar from './components/Layout/Navbar';
import Hero from './components/Sections/Hero';
import Ticker from './components/Sections/Ticker';
import Policies from './components/Sections/Policies';
import CompanyVideo from './components/Sections/CompanyVideo';
import Stories from './components/Sections/Stories';
import WallOfFame from './components/Sections/WallOfFame';
import Activities from './components/Sections/Activities';
import FAQ from './components/Sections/FAQ';
import FeedbackForm from './components/Sections/FeedbackForm';
import JoinBanner from './components/Sections/JoinBanner';
import Footer from './components/Sections/Footer';
import Chatbot from './components/Chatbot/Chatbot';

const App: React.FC = () => {
  const [showScrollTop, setShowScrollTop] = useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 500);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleJoinClick = () => {
    const feedbackSection = document.getElementById('feedback');
    if (feedbackSection) {
      feedbackSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col relative overflow-x-hidden selection:bg-plum-red selection:text-white bg-gray-50">
      <Navbar />

      <main>
        <Hero />
        <Ticker />
        
        {/* Nút "Chính sách" -> Quyền lợi của bạn */}
        <section id="policy" className="py-8 md:py-16 lg:py-24 bg-white scroll-mt-24">
          <Policies />
        </section>

        <section id="video" className="py-8 md:py-12 bg-white border-t border-gray-50 scroll-mt-24">
          <CompanyVideo />
        </section>

        {/* Nút "Di sản" -> HÀNH TRÌNH DI SẢN... */}
        <section id="stories" className="py-6 md:py-12 bg-gray-50/50 scroll-mt-24">
          <Stories />
        </section>

        <section id="fame" className="py-4 md:py-10 lg:py-14 bg-gray-50 overflow-hidden border-t border-gray-100 scroll-mt-24">
          <WallOfFame />
        </section>

        {/* Nút "Thư viện" -> KHOẢNH KHẮC PHƯƠNG NAM */}
        <section id="activities" className="py-8 md:py-12 bg-white border-t border-gray-100 scroll-mt-24">
          <Activities />
        </section>

        {/* Nút "Hỏi đáp" -> HỎI NHANH - ĐÁP GỌN */}
        <section id="faq" className="py-6 md:py-10 bg-gray-50 border-t border-gray-100 scroll-mt-24">
          <FAQ />
        </section>

        <section id="feedback" className="py-4 md:py-8 bg-gray-50 scroll-mt-24">
          <FeedbackForm />
        </section>
        
        <section className="bg-white pt-8">
          <JoinBanner />
        </section>
      </main>

      <Footer />

      {/* Floating Action Buttons */}
      <div className="fixed bottom-4 right-3 md:bottom-8 md:right-8 flex flex-col gap-2 md:gap-4 z-[200]">
        <button 
          onClick={handleJoinClick}
          className="bg-union-gold text-black px-4 py-3.5 md:px-6 md:py-5 rounded-[2rem] shadow-2xl hover:scale-105 transition-all flex items-center justify-center border-2 md:border-4 border-white group relative"
        >
          <UserPlus className="w-5 h-5 md:w-7 md:h-7 group-hover:scale-110 transition-transform" />
          <span className="max-w-0 overflow-hidden group-hover:max-w-xs group-hover:ml-3 transition-all duration-500 font-black text-[10px] md:text-sm whitespace-nowrap uppercase tracking-tighter">
            Gia nhập ngay
          </span>
          <div className="absolute -top-1 -right-1 bg-plum-red text-white text-[7px] md:text-[8px] px-2 py-0.5 rounded-full font-black animate-pulse shadow-sm">HOT</div>
        </button>
        
        <div className="flex flex-col gap-2 md:gap-3 items-end">
           <Chatbot />
           <a 
            href="https://zalo.me" 
            target="_blank" 
            rel="noopener noreferrer"
            className="bg-blue-600 text-white p-3.5 md:p-5 rounded-2xl shadow-xl hover:scale-110 transition-all border border-white"
          >
            <MessageSquare className="w-5 h-5 md:w-6 md:h-6" />
          </a>
          
          <a 
            href="tel:0123456789" 
            className="bg-plum-red text-white p-3.5 md:p-5 rounded-2xl shadow-xl hover:scale-110 transition-all border border-white animate-shake"
          >
            <Phone className="w-5 h-5 md:w-6 md:h-6" />
          </a>
        </div>

        {showScrollTop && (
          <button 
            onClick={scrollToTop}
            className="bg-white text-gray-900 p-2.5 md:p-4 rounded-xl shadow-lg border border-gray-100 mt-2"
          >
            <span className="text-plum-red">↑</span>
          </button>
        )}
      </div>

      <style>{`
        @keyframes shake {
          0%, 100% { transform: rotate(0); }
          25% { transform: rotate(-8deg); }
          75% { transform: rotate(8deg); }
        }
        .animate-shake { animation: shake 0.6s infinite; }
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </div>
  );
};

export default App;
