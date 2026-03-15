
import React, { useState } from 'react';
import { Send, CheckCircle, Lock, User, Building2, Phone, MessageSquare, X, Loader2, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const FeedbackForm: React.FC = () => {
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({ name: '', dept: '', phone: '', message: '' });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    const payload = {
      ho_ten: formData.name, 
      bo_phan: formData.dept, 
      so_dien_thoai: formData.phone, 
      noi_dung_phan_hoi: formData.message,
      source: 'Landing Page Công Đoàn', 
      timestamp: new Date().toISOString()
    };
    const webhookUrl = 'https://us-central1-zenleads-ai.cloudfunctions.net/publicWebhook/MnFrL3LOMIWT1hmu3Arj';

    try {
      const response = await fetch(webhookUrl, {
        method: 'POST', 
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!response.ok) throw new Error('Error');
      const responseData = await response.json();
      if (responseData.redirectTo) { 
        window.location.href = responseData.redirectTo; 
        return; 
      }
      setShowSuccessModal(true);
      setFormData({ name: '', dept: '', phone: '', message: '' });
      setTimeout(() => setShowSuccessModal(false), 5000);
    } catch (error) {
      alert('Đã có lỗi xảy ra. Vui lòng thử lại sau.');
    } finally { 
      setIsSubmitting(false); 
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    const stateKey = name === 'ho_ten' ? 'name' : name === 'bo_phan' ? 'dept' : name === 'so_dien_thoai' ? 'phone' : 'message';
    setFormData(prev => ({ ...prev, [stateKey]: value }));
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="bg-white rounded-[2.5rem] shadow-xl border border-gray-100 overflow-hidden relative">
        <div className="p-6 md:p-10">
          <form onSubmit={handleSubmit} className="space-y-4 md:space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="flex items-center gap-2 text-[8px] font-black text-gray-400 uppercase tracking-widest ml-1">
                  <User className="w-3 h-3 text-plum-red" /> Họ và Tên
                </label>
                <input 
                  type="text" name="ho_ten" value={formData.name} onChange={handleInputChange} required
                  className="w-full px-5 py-3.5 bg-gray-50 border-2 border-transparent rounded-xl focus:bg-white focus:border-plum-red/30 outline-none font-bold text-gray-900 text-sm transition-all"
                  placeholder="Nguyễn Văn A"
                />
              </div>
              <div className="space-y-1.5">
                <label className="flex items-center gap-2 text-[8px] font-black text-gray-400 uppercase tracking-widest ml-1">
                  <Building2 className="w-3 h-3 text-plum-red" /> Bộ phận
                </label>
                <div className="relative">
                  <select 
                    name="bo_phan" value={formData.dept} onChange={handleInputChange} required
                    className="w-full px-5 py-3.5 bg-gray-50 border-2 border-transparent rounded-xl focus:bg-white focus:border-plum-red/30 outline-none font-bold text-gray-900 text-sm appearance-none cursor-pointer"
                  >
                    <option value="" disabled>Chọn bộ phận...</option>
                    <option value="Sản xuất">Khối Sản xuất</option>
                    <option value="Văn phòng">Khối Văn phòng</option>
                    <option value="Khác">Bộ phận Khác</option>
                  </select>
                  <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none text-gray-400">
                    <Building2 className="w-4 h-4" />
                  </div>
                </div>
              </div>
            </div>
            
            <div className="space-y-1.5">
              <label className="flex items-center gap-2 text-[8px] font-black text-gray-400 uppercase tracking-widest ml-1">
                <Phone className="w-3 h-3 text-plum-red" /> Số điện thoại
              </label>
              <input 
                type="tel" name="so_dien_thoai" value={formData.phone} onChange={handleInputChange} required
                className="w-full px-5 py-3.5 bg-gray-50 border-2 border-transparent rounded-xl focus:bg-white focus:border-plum-red/30 outline-none font-bold text-gray-900 text-sm transition-all"
                placeholder="09xx.xxx.xxx"
              />
            </div>
            
            <div className="space-y-1.5">
              <label className="flex items-center gap-2 text-[8px] font-black text-gray-400 uppercase tracking-widest ml-1">
                <MessageSquare className="w-3 h-3 text-plum-red" /> Nội dung phản hồi
              </label>
              <textarea 
                name="noi_dung_phan_hoi" value={formData.message} onChange={handleInputChange} required rows={3}
                className="w-full px-5 py-3.5 bg-gray-50 border-2 border-transparent rounded-xl focus:bg-white focus:border-plum-red/30 outline-none font-bold text-gray-900 text-sm resize-none transition-all"
                placeholder="Mô tả chi tiết thắc mắc hoặc ý kiến của bạn..."
              ></textarea>
            </div>
            
            <div className="pt-2 flex flex-col items-center gap-5">
              <button 
                type="submit" disabled={isSubmitting}
                className={`w-full ${isSubmitting ? 'bg-gray-400' : 'bg-plum-red hover:bg-[#600000]'} text-white py-4 rounded-2xl font-black text-base md:text-lg shadow-lg hover:shadow-xl active:scale-[0.98] transition-all flex items-center justify-center gap-3`}
              >
                {isSubmitting ? <Loader2 className="animate-spin w-5 h-5" /> : <>GỬI PHẢN HỒI <Send className="w-4 h-4" /></>}
              </button>
              
              <div className="flex items-center gap-2 px-5 py-2 bg-gray-50 rounded-full border border-gray-100">
                <ShieldCheck className="w-3.5 h-3.5 text-union-gold" />
                <span className="text-[9px] font-bold text-gray-500 uppercase tracking-widest">
                  Cam kết bảo mật <span className="text-plum-red font-black">100% thông tin</span>
                </span>
              </div>
            </div>
          </form>
        </div>
      </div>
      
      <AnimatePresence>
        {showSuccessModal && (
          <div className="fixed inset-0 z-[2000] flex items-center justify-center p-4 bg-black/60 backdrop-blur-md">
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-white w-full max-w-sm rounded-[2.5rem] p-8 text-center relative border-b-4 border-union-gold shadow-2xl">
              <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="w-10 h-10 text-green-500" />
              </div>
              <h3 className="text-lg font-black mb-2 uppercase tracking-tight">Gửi thành công!</h3>
              <p className="text-gray-500 text-xs font-medium mb-6">Cảm ơn bạn. Ý kiến của bạn đã được chuyển đến Ban Chấp Hành Công Đoàn.</p>
              <button onClick={() => setShowSuccessModal(false)} className="w-full bg-plum-red text-white py-3 rounded-xl font-black text-xs uppercase tracking-widest shadow-md">Đóng</button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default FeedbackForm;
