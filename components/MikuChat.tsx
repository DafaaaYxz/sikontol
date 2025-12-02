import React, { useState, useRef, useEffect } from 'react';
import { GenerateContentResponse } from "@google/genai";
import { getMikuChatSession } from '../services/geminiService';

interface MikuChatProps {
  onBack: () => void;
}

interface Message {
  role: 'user' | 'model';
  text: string;
}

const MikuChat: React.FC<MikuChatProps> = ({ onBack }) => {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: "Konnichiwa! Miku di sini! 🎤✨ Sistem Neural World Brain sudah sinkron! Apa yang mau kita bahas hari ini, Master? (o^▽^o)" }
  ]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [chatSession, setChatSession] = useState<any>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Initialize Gemini Chat via Service
  useEffect(() => {
    try {
      const chat = getMikuChatSession();
      setChatSession(chat);
    } catch (error) {
      console.error("Gagal menginisialisasi Neural Link:", error);
      setMessages(prev => [...prev, { role: 'model', text: "Gawat! Koneksi ke server vocaloid terputus... Periksa API KEY nya ya! (T_T)" }]);
    }
  }, []);

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const handleSendMessage = async () => {
    if (!inputText.trim() || !chatSession || isLoading) return;

    const userMsg = inputText.trim();
    setInputText('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsLoading(true);

    try {
      // Stream the response
      const result = await chatSession.sendMessageStream({ message: userMsg });
      
      let fullResponse = "";
      
      // Add a placeholder message for Miku that we will update
      setMessages(prev => [...prev, { role: 'model', text: "" }]);

      for await (const chunk of result) {
        const c = chunk as GenerateContentResponse;
        const text = c.text;
        if (text) {
          fullResponse += text;
          // Update the last message (Miku's response) with the growing text
          setMessages(prev => {
            const newHistory = [...prev];
            newHistory[newHistory.length - 1] = { role: 'model', text: fullResponse };
            return newHistory;
          });
        }
      }

    } catch (error) {
      console.error("Error sending message:", error);
      setMessages(prev => [...prev, { role: 'model', text: "Error sistem! Suaraku tidak sampai... Coba lagi ya? (＞﹏＜)" }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="flex flex-col h-screen bg-black text-white font-mono overflow-hidden selection:bg-wb-pink selection:text-white">
      
      {/* HEADER */}
      <div className="flex items-center justify-between p-4 border-b border-wb-cyan/30 bg-black z-10 shadow-[0_5px_15px_rgba(0,240,255,0.1)]">
        <button 
          onClick={onBack} 
          className="text-wb-cyan hover:text-white text-xs uppercase tracking-widest flex items-center gap-2 transition-colors border border-wb-cyan/50 px-4 py-2 hover:bg-wb-cyan/20 rounded-sm"
        >
          <span>&lt;</span> PUTUS KONEKSI
        </button>
        
        <div className="text-center">
            <h1 className="text-wb-pink text-lg font-black italic tracking-tighter uppercase drop-shadow-[0_0_5px_#FF0080]">
                NEURAL LINK // <span className="text-wb-cyan">MIKU</span>
            </h1>
            <div className="flex items-center justify-center gap-2 text-[8px] text-neutral-400 tracking-[0.2em] uppercase">
                <span className="w-1 h-1 bg-wb-green rounded-full animate-pulse"></span>
                <span>Signal: 100%</span>
            </div>
        </div>

        {/* Decorative Right Icon */}
        <div className="w-10 h-10 border border-wb-pink/50 flex items-center justify-center text-wb-pink animate-pulse-fast">
            ♫
        </div>
      </div>

      {/* CHAT AREA */}
      <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6 relative">
         {/* Background Decoration */}
         <div className="fixed inset-0 pointer-events-none opacity-5 flex items-center justify-center overflow-hidden z-0">
             <span className="text-[20vw] font-black text-wb-cyan rotate-12 select-none">39</span>
         </div>

        {messages.map((msg, index) => {
          const isUser = msg.role === 'user';
          return (
            <div 
              key={index} 
              className={`flex w-full relative z-10 ${isUser ? 'justify-end' : 'justify-start'}`}
            >
              <div 
                className={`
                  max-w-[85%] md:max-w-[70%] p-4 text-sm leading-relaxed border backdrop-blur-sm
                  ${isUser 
                    ? 'border-neutral-700 bg-neutral-900/80 text-neutral-200 rounded-tl-lg rounded-bl-lg rounded-br-none rounded-tr-lg' 
                    : 'border-wb-cyan/50 bg-neutral-900/80 text-wb-cyan shadow-[0_0_10px_rgba(0,240,255,0.1)] rounded-tr-lg rounded-br-lg rounded-bl-none rounded-tl-lg'
                  }
                `}
              >
                {!isUser && (
                   <div className="text-[8px] uppercase tracking-widest text-wb-pink mb-1 font-bold">
                       Hatsune Miku
                   </div>
                )}
                <div style={{ whiteSpace: 'pre-wrap' }}>
                    {msg.text || (isLoading && index === messages.length - 1 ? <span className="animate-pulse">...</span> : '')}
                </div>
              </div>
            </div>
          );
        })}
        <div ref={messagesEndRef} />
      </div>

      {/* INPUT AREA */}
      <div className="p-4 bg-black border-t border-wb-pink/30 relative z-20">
        <div className="max-w-4xl mx-auto relative flex gap-2">
            <div className="absolute -top-3 left-0 text-[8px] text-wb-pink bg-black px-1 uppercase tracking-widest border border-wb-pink/30">
                Pesan Teks Input
            </div>
            
            <input 
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyDown={handleKeyPress}
                placeholder="Ketik pesan untuk Miku..."
                disabled={isLoading}
                className="flex-1 bg-neutral-900/50 border border-neutral-700 text-white p-4 text-sm focus:outline-none focus:border-wb-cyan focus:ring-1 focus:ring-wb-cyan transition-all placeholder-neutral-600 font-mono disabled:opacity-50"
            />
            
            <button 
                onClick={handleSendMessage}
                disabled={!inputText.trim() || isLoading}
                className={`
                    px-6 py-2 border font-bold uppercase tracking-widest text-xs transition-all duration-200
                    ${!inputText.trim() || isLoading 
                        ? 'border-neutral-800 text-neutral-600 cursor-not-allowed' 
                        : 'border-wb-pink text-wb-pink hover:bg-wb-pink hover:text-black shadow-[0_0_10px_rgba(255,0,128,0.3)]'
                    }
                `}
            >
                {isLoading ? '...' : 'Kirim'}
            </button>
        </div>
        <div className="text-center mt-2 text-[8px] text-neutral-600 uppercase">
            Powered by Gemini 2.5 Flash // World Brain Module
        </div>
      </div>
    </div>
  );
};

export default MikuChat;
