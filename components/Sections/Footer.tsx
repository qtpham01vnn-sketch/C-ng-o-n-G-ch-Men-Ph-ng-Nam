
import React from 'react';
import { Phone, Mail, MapPin, Facebook, Youtube, Send, Globe, ChevronRight, Hash, ShieldCheck } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-50 pt-24 pb-12 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          {/* Brand */}
          <div className="space-y-8">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-xl shadow-gray-200 overflow-hidden border border-gray-100">
                <img 
                  src="https://i.postimg.cc/Y05gMP31/logo.png" 
                  alt="Logo Phương Nam Hub" 
                  className="w-full h-full object-contain p-1"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = "https://api.dicebear.com/7.x/initials/svg?seed=GC&backgroundColor=800000";
                  }}
                />
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] text-gray-400 uppercase tracking-[0.3em] font-black">Công đoàn cơ sở</span>
                <span className="font-black text-plum-red leading-none uppercase text-lg">Phương Nam Hub</span>
              </div>
            </div>
            <p className="text-gray-500 leading-relaxed font-bold text-sm">
              Đơn vị bảo vệ quyền lợi hợp pháp, nâng cao đời sống tinh thần và là cầu nối vững chắc giữa người lao động và doanh nghiệp.
            </p>
            <div className="flex items-center gap-4">
              {[
                { icon: <Facebook className="w-5 h-5" />, href: "#" },
                { icon: <Youtube className="w-5 h-5" />, href: "#" },
                { icon: <Send className="w-5 h-5" />, href: "#" },
                { icon: <Globe className="w-5 h-5" />, href: "#" }
              ].map((social, i) => (
                <a key={i} href={social.href} className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-gray-400 hover:text-plum-red hover:shadow-xl hover:shadow-plum-red/10 border border-gray-100 transition-all transform hover:-translate-y-1">
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs font-black text-gray-400 mb-8 uppercase tracking-[0.3em] flex items-center gap-2">
               <Hash className="w-3 h-3 text-union-gold" />
               Thông Tin Nhanh
            </h4>
            <ul className="space-y-4">
              {[
                { name: 'Bảng tin nội bộ', href: '#' },
                { name: 'Thư viện chính sách', href: '#policy' },
                { name: 'Quy trình khiếu nại', href: '#faq' },
                { name: 'Lịch hoạt động', href: '#activities' },
                { name: 'Gia nhập Công đoàn', href: '#feedback' }
              ].map((item) => (
                <li key={item.name}>
                  <a href={item.href} className="text-gray-600 hover:text-plum-red font-black transition-all flex items-center gap-3 group text-sm">
                    <ChevronRight className="w-4 h-4 text-gray-300 group-hover:text-plum-red group-hover:translate-x-1 transition-all" />
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Policy Docs */}
          <div>
            <h4 className="text-xs font-black text-gray-400 mb-8 uppercase tracking-[0.3em] flex items-center gap-2">
               <Hash className="w-3 h-3 text-union-gold" />
               Văn Bản Gốc
            </h4>
            <ul className="space-y-4">
              {['Luật Công đoàn 2012', 'Điều lệ CĐ Việt Nam', 'Nội quy lao động', 'Thỏa ước tập thể'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-gray-600 hover:text-plum-red font-black transition-all flex items-center gap-3 group text-sm">
                    <div className="w-1.5 h-1.5 bg-gray-200 rounded-full group-hover:bg-plum-red transition-colors" />
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="text-xs font-black text-gray-400 mb-8 uppercase tracking-[0.3em] flex items-center gap-2">
               <Hash className="w-3 h-3 text-union-gold" />
               Liên Hệ Khẩn Cấp
            </h4>
            <div className="space-y-6">
              <a href="tel:0123456789" className="flex items-center gap-5 p-5 bg-white rounded-[1.5rem] border border-gray-100 group hover:border-plum-red hover:shadow-2xl transition-all">
                <div className="w-12 h-12 bg-plum-red/5 text-plum-red rounded-xl flex items-center justify-center group-hover:bg-plum-red group-hover:text-white transition-all shadow-inner">
                   <Phone className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest">Hotline 24/7</p>
                  <p className="text-lg font-black text-gray-900">0123.456.789</p>
                </div>
              </a>
              <div className="flex items-start gap-4 px-2">
                <MapPin className="w-5 h-5 text-plum-red mt-1 shrink-0" />
                <p className="text-xs text-gray-500 font-bold leading-relaxed">
                  Cụm VLXD Tân An - Xã Tân An - Vĩnh Cửu - Đồng Nai
                </p>
              </div>
              <div className="flex items-start gap-4 px-2">
                <Mail className="w-5 h-5 text-plum-red mt-1 shrink-0" />
                <p className="text-xs text-gray-500 font-bold">congdoan@gachphuongnam.com.vn</p>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-gray-200 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2 text-[10px] font-black text-gray-400 uppercase tracking-widest">
             <ShieldCheck className="w-4 h-4 text-union-gold" />
             © 2024 CĐCS Gạch Men Phương Nam • Bản quyền thuộc về CBCNV
          </div>
          <div className="flex gap-10">
            <a href="#" className="text-[10px] font-black text-gray-400 hover:text-plum-red transition-colors uppercase tracking-widest">Bảo mật</a>
            <a href="#" className="text-[10px] font-black text-gray-400 hover:text-plum-red transition-colors uppercase tracking-widest">Sơ đồ trang</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
