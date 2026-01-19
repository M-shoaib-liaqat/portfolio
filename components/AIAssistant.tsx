
import React, { useState, useRef, useEffect } from 'react';
import { getGeminiChat } from '../services/geminiService';
import { ChatMessage } from '../types';
import { Chat } from '@google/genai';

const AIAssistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const chatRef = useRef<Chat | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const handleOpen = () => {
    setIsOpen(!isOpen);
    if (!chatRef.current) {
      chatRef.current = getGeminiChat();
      setMessages([{ role: 'model', text: "**Core Intelligence Active.**\n\nI am the Developer's Proxy. I have full access to their technical history, project architectures, and stack preferences.\n\nHow can I facilitate your inquiry?" }]);
    }
  };

  const formatText = (text: string) => {
    return text.split('\n').map((line, i) => {
      if (!line.trim()) return <div key={i} className="h-3" />;

      let formattedLine = line.replace(/\*\*(.*?)\*\*/g, '<strong class="text-white font-bold">$1</strong>');
      formattedLine = formattedLine.replace(/\*(.*?)\*/g, '<em class="text-blue-300 italic">$1</em>');
      formattedLine = formattedLine.replace(/`(.*?)`/g, '<code class="bg-blue-600/30 text-blue-200 px-1.5 py-0.5 rounded font-mono text-[11px] border border-blue-500/30">$1</code>');
      
      if (line.trim().startsWith('- ') || line.trim().startsWith('* ')) {
        const content = formattedLine.trim().substring(2);
        return (
          <div key={i} className="flex gap-3 ml-2 mb-1.5 items-start">
            <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-1.5 flex-shrink-0" />
            <span className="flex-1" dangerouslySetInnerHTML={{ __html: content }} />
          </div>
        );
      }

      return (
        <p key={i} className="mb-2.5 leading-relaxed" dangerouslySetInnerHTML={{ __html: formattedLine }} />
      );
    });
  };

  const sendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading || !chatRef.current) return;

    const userMessage = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setIsLoading(true);

    try {
      const result = await chatRef.current.sendMessage({ message: userMessage });
      const responseText = result.text || "Diagnostic failed: Response stream interrupted.";
      setMessages(prev => [...prev, { role: 'model', text: responseText }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'model', text: "**Protocol Error:** The intelligence core is currently unreachable. Please verify system credentials." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-8 right-8 z-[100]">
      {isOpen ? (
        <div className="glass w-[380px] sm:w-[500px] h-[650px] rounded-[2.5rem] overflow-hidden flex flex-col shadow-[0_30px_100px_rgba(0,0,0,0.8)] border border-gray-300 dark:border-white/10 animate-in fade-in zoom-in-95 slide-in-from-bottom-10 duration-500">
          <div className="p-7 border-b border-gray-300 dark:border-white/10 flex justify-between items-center bg-gradient-to-r from-gray-100 dark:from-white/5 to-transparent">
            <div className="flex items-center gap-4">
              <div className="relative">
                <div className="w-12 h-12 rounded-2xl bg-blue-600 flex items-center justify-center shadow-lg shadow-blue-600/20">
                  <i className="fa-solid fa-microchip text-white text-xl" aria-hidden="true"></i>
                </div>
                <div className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-green-500 border-[3px] border-white dark:border-[#0a0a0a]"></div>
              </div>
              <div>
                <h4 className="text-base font-black tracking-tight text-gray-900 dark:text-white">Career Intelligence</h4>
                <p className="text-[10px] text-gray-700 dark:text-gray-500 uppercase tracking-[0.2em] font-mono">Kernel v3.0 // ACTIVE</p>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="w-10 h-10 flex items-center justify-center rounded-xl hover:bg-gray-200 dark:hover:bg-white/5 transition-all group focus:outline-none focus:ring-2 focus:ring-blue-500/50" aria-label="Close Assistant">
              <i className="fa-solid fa-chevron-down text-gray-700 dark:text-gray-400 group-hover:text-gray-900 dark:group-hover:text-white group-hover:translate-y-0.5 transition-all"></i>
            </button>
          </div>
          
          <div ref={scrollRef} className="flex-1 overflow-y-auto p-7 space-y-8 scroll-smooth scrollbar-hide">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[92%] p-5 rounded-3xl text-[14px] leading-relaxed transition-all shadow-lg ${
                  m.role === 'user' 
                  ? 'bg-blue-600 text-white rounded-tr-none shadow-blue-600/10' 
                  : 'bg-white/10 text-gray-100 rounded-tl-none border border-white/10'
                }`}>
                  {formatText(m.text)}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-white/10 p-5 rounded-3xl text-[14px] italic text-gray-400 flex items-center gap-4 border border-white/10">
                  <div className="flex gap-1.5">
                    <span className="w-2 h-2 bg-blue-500 rounded-full animate-bounce"></span>
                    <span className="w-2 h-2 bg-blue-500 rounded-full animate-bounce [animation-delay:0.2s]"></span>
                    <span className="w-2 h-2 bg-blue-500 rounded-full animate-bounce [animation-delay:0.4s]"></span>
                  </div>
                  Retrieving career data...
                </div>
              </div>
            )}
          </div>

          <form onSubmit={sendMessage} className="p-7 border-t border-white/10 bg-[#080808]">
            <div className="relative group/input">
              <input 
                type="text" 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Query developer credentials..."
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-5 pr-16 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/40 transition-all placeholder:text-gray-600 text-white"
                aria-label="Message developer proxy"
              />
              <button type="submit" className="absolute right-3 top-1/2 -translate-y-1/2 w-12 h-12 rounded-xl bg-blue-600 flex items-center justify-center hover:bg-blue-500 transition-all active:scale-90 shadow-xl shadow-blue-600/20 group-hover/input:scale-105 focus:outline-none focus:ring-2 focus:ring-white/50" aria-label="Send message">
                <i className="fa-solid fa-terminal text-white text-sm" aria-hidden="true"></i>
              </button>
            </div>
          </form>
        </div>
      ) : (
        <div className="group relative">
           <div className="absolute -top-12 left-1/2 -translate-x-1/2 bg-white text-black px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] opacity-0 group-hover:opacity-100 transition-opacity duration-500 shadow-2xl pointer-events-none translate-y-2 group-hover:translate-y-0 whitespace-nowrap">
            Consult Proxy
          </div>
          <button 
            onClick={handleOpen}
            className="w-20 h-20 rounded-[2rem] bg-blue-600 shadow-[0_20px_50px_rgba(59,130,246,0.3)] flex items-center justify-center hover:scale-110 active:scale-95 transition-all group overflow-hidden border border-white/20 focus:outline-none focus:ring-4 focus:ring-blue-500/50"
            aria-label="Open Career Intelligence Assistant"
          >
            {/* The sliding shine element was removed from here */}
            <i className="fa-solid fa-headset text-3xl text-white relative z-10 group-hover:rotate-12 transition-transform" aria-hidden="true"></i>
          </button>
        </div>
      )}
    </div>
  );
};

export default AIAssistant;
