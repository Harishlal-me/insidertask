import React, { useEffect, useRef } from 'react';
import ChatMessage from './ChatMessage';
import TypingIndicator from './TypingIndicator';
import { Bot, ArrowRight, Info, Rocket, Code, Users } from 'lucide-react';
import { motion } from 'framer-motion';

const ChatArea = ({ messages, isLoading, onSendMessage }) => {
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const suggestions = [
    { text: "What is SRM Insider?", icon: <Info size={16} />, label: "About" },
    { text: "How do I join the community?", icon: <Rocket size={16} />, label: "Join" },
    { text: "What projects are you working on?", icon: <Code size={16} />, label: "Projects" },
    { text: "Who are the core committee members?", icon: <Users size={16} />, label: "Team" }
  ];

  return (
    <div className="flex-1 flex flex-col pt-8 pb-4 px-4 overflow-y-auto scroll-smooth">
      {messages.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center max-w-2xl mx-auto w-full h-full text-center">
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="w-20 h-20 rounded-2xl bg-gradient-to-br from-indigo-500/20 to-blue-500/20 flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(59,130,246,0.3)] border border-blue-500/30 backdrop-blur-md"
          >
            <Bot size={40} className="text-blue-400 drop-shadow-[0_0_15px_rgba(59,130,246,0.5)]" />
          </motion.div>
          <motion.h1 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 animate-gradient-x mb-4 pb-1"
            style={{ backgroundSize: '200% 200%' }}
          >
            Hi, I'm Insider AI
          </motion.h1>
          <motion.p 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-gray-400 mb-10 text-lg max-w-md font-medium"
          >
            Ask anything about SRM Insider — projects, teams, opportunities.
          </motion.p>
          
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full"
          >
            {suggestions.map((item, idx) => (
              <button
                key={idx}
                onClick={() => onSendMessage(item.text)}
                className="flex items-start gap-4 p-4 rounded-xl bg-[#0f111a]/60 backdrop-blur-md border border-gray-800/80 hover:border-blue-500/50 hover:bg-[#151929]/80 transition-all text-left group shadow-lg shadow-black/20 hover:shadow-blue-900/20 hover:-translate-y-1"
              >
                <div className="p-2 rounded-lg bg-gray-800/50 text-gray-400 group-hover:text-blue-400 group-hover:bg-blue-500/10 transition-colors">
                  {item.icon}
                </div>
                <div className="flex-1 pt-1">
                  <div className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-1 group-hover:text-blue-500 transition-colors">{item.label}</div>
                  <div className="text-sm font-medium text-gray-300 group-hover:text-white transition-colors leading-relaxed">
                    {item.text}
                  </div>
                </div>
              </button>
            ))}
          </motion.div>
        </div>
      ) : (
        <div className="flex-1 flex flex-col justify-end">
          <div className="space-y-6">
            {messages.map((msg, index) => (
              <ChatMessage key={msg.id || index} message={msg} />
            ))}
            {!isLoading && messages.length > 0 && messages[messages.length - 1].sender === 'bot' && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="flex flex-wrap gap-2 ml-12"
              >
                <div className="w-full text-xs text-gray-500 font-medium mb-1">Suggested Follow-ups:</div>
                <button onClick={() => onSendMessage("What else should I know about this?")} className="px-3 py-1.5 rounded-full bg-gray-900 border border-gray-800 text-xs text-gray-400 hover:text-white hover:border-blue-500/50 hover:bg-gray-800 transition-colors">What else should I know?</button>
                <button onClick={() => onSendMessage("Tell me about the recruitment process.")} className="px-3 py-1.5 rounded-full bg-gray-900 border border-gray-800 text-xs text-gray-400 hover:text-white hover:border-blue-500/50 hover:bg-gray-800 transition-colors">Recruitment process</button>
              </motion.div>
            )}
            <div ref={bottomRef} className="h-4" />
          </div>
        </div>
      )}
    </div>
  );
};

export default ChatArea;
