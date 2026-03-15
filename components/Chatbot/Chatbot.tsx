
import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Loader2, Bot, User } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { GoogleGenAI } from "@google/genai";
import { STORIES, POLICIES, FAQS, NEWS_TICKER } from '../../content';

const genAI = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

interface Message {
  role: 'user' | 'bot';
  text: string;
}

const Chatbot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: 'bot', text: 'Xin chào! Tôi là trợ lý ảo của Phương Nam Hub. Tôi có thể giúp gì cho bạn về chính sách, lương thưởng hay các hoạt động của công ty?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setIsLoading(true);

    try {
      const model = "gemini-3-flash-preview";
      const systemInstruction = `
        Bạn là trợ lý ảo chính thức của "Phương Nam Hub" - Cổng thông tin nội bộ của Công ty Gạch men Phương Nam.
        Nhiệm vụ của bạn là trả lời các câu hỏi của CBCNV dựa trên dữ liệu sau:

        CHÍNH SÁCH (POLICIES):
        ${JSON.stringify(POLICIES, null, 2)}

        CÂU HỎI THƯỜNG GẶP (FAQs):
        ${JSON.stringify(FAQS, null, 2)}

        TIN TỨC MỚI (NEWS):
        ${JSON.stringify(NEWS_TICKER, null, 2)}

        CÂU CHUYỆN DI SẢN (STORIES):
        ${JSON.stringify(STORIES, null, 2)}

        HƯỚNG DẪN TRẢ LỜI:
        1. Luôn trả lời bằng tiếng Việt, lịch sự, chuyên nghiệp và thân thiện.
        2. Nếu câu hỏi không có trong dữ liệu, hãy khuyên người dùng liên hệ trực tiếp với Ban Chấp Hành Công đoàn hoặc sử dụng form "Gia nhập ngay/Góp ý".
        3. Trình bày câu trả lời rõ ràng, sử dụng bullet points nếu cần thiết.
        4. Tập trung vào các vấn đề: Lương, phụ cấp, bảo hiểm, phúc lợi, lịch khám sức khỏe, và các hoạt động công đoàn.
      `;

      const response = await genAI.models.generateContent({
        model: model,
        contents: [
          { role: "user", parts: [{ text: userMessage }] }
        ],
        config: {
          systemInstruction: systemInstruction,
          temperature: 0.7,
        }
      });

      const botResponse = response.text || "Xin lỗi, tôi gặp chút trục trặc khi xử lý câu hỏi. Bạn vui lòng thử lại sau nhé.";
      setMessages(prev => [...prev, { role: 'bot', text: botResponse }]);
    } catch (error) {
      console.error("Chatbot Error:", error);
      setMessages(prev => [...prev, { role: 'bot', text: "Rất tiếc, hệ thống đang bận. Bạn có thể thử lại sau hoặc liên hệ trực tiếp với phòng nhân sự." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="bg-plum-red text-white p-4 rounded-2xl shadow-2xl hover:scale-110 transition-all border-2 border-white z-[201] flex items-center justify-center"
        title="Hỏi đáp trợ lý ảo"
      >
        {isOpen ? <X className="w-6 h-6" /> : <MessageCircle className="w-6 h-6" />}
      </button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-24 right-4 md:bottom-32 md:right-8 w-[calc(100vw-2rem)] md:w-96 h-[500px] bg-white rounded-3xl shadow-2xl border border-gray-100 flex flex-col overflow-hidden z-[201]"
          >
            {/* Header */}
            <div className="bg-plum-red p-4 text-white flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="bg-white/20 p-2 rounded-xl">
                  <Bot className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-sm">Trợ lý Phương Nam</h3>
                  <p className="text-[10px] opacity-80">Đang trực tuyến</p>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="hover:bg-white/10 p-1 rounded-lg">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50/50">
              {messages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`flex gap-2 max-w-[85%] ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${msg.role === 'user' ? 'bg-union-gold' : 'bg-plum-red text-white'}`}>
                      {msg.role === 'user' ? <User className="w-4 h-4 text-black" /> : <Bot className="w-4 h-4" />}
                    </div>
                    <div
                      className={`p-3 rounded-2xl text-sm shadow-sm ${
                        msg.role === 'user'
                          ? 'bg-plum-red text-white rounded-tr-none'
                          : 'bg-white text-gray-800 border border-gray-100 rounded-tl-none'
                      }`}
                    >
                      {msg.text}
                    </div>
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="flex gap-2 items-center bg-white p-3 rounded-2xl border border-gray-100 shadow-sm">
                    <Loader2 className="w-4 h-4 animate-spin text-plum-red" />
                    <span className="text-xs text-gray-500 italic">Đang suy nghĩ...</span>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="p-4 bg-white border-t border-gray-100">
              <div className="relative flex items-center">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Nhập câu hỏi của bạn..."
                  className="w-full pl-4 pr-12 py-3 bg-gray-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-plum-red/20 transition-all"
                />
                <button
                  onClick={handleSend}
                  disabled={!input.trim() || isLoading}
                  className="absolute right-2 p-2 bg-plum-red text-white rounded-lg hover:bg-red-900 disabled:opacity-50 disabled:hover:bg-plum-red transition-colors"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
              <p className="text-[10px] text-gray-400 text-center mt-2">
                Trợ lý ảo có thể nhầm lẫn. Hãy kiểm tra lại thông tin quan trọng.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Chatbot;
