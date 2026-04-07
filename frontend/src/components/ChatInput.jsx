import React, { useState, useRef, useEffect } from 'react';
import { Send, Sparkles } from 'lucide-react';
import clsx from 'clsx';

const ChatInput = ({ onSendMessage, isLoading }) => {
  const [input, setInput] = useState('');
  const textareaRef = useRef(null);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = Math.min(textareaRef.current.scrollHeight, 150) + 'px';
    }
  }, [input]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim() && !isLoading) {
      onSendMessage(input);
      setInput('');
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto p-4 md:px-8 bg-transparent">
      <form 
        onSubmit={handleSubmit}
        className="relative flex items-end gap-2 bg-[#0f111a]/80 backdrop-blur-md border border-gray-700/60 rounded-2xl p-2 shadow-xl shadow-black/20 focus-within:border-blue-500/50 focus-within:ring-1 focus-within:ring-blue-500/50 transition-all"
      >
        <div className="p-2 ml-1 text-blue-400 hidden sm:block">
          <Sparkles size={20} className={isLoading ? "animate-pulse" : ""} />
        </div>
        <textarea
          ref={textareaRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Ask about SRM Insider..."
          disabled={isLoading}
          rows={1}
          className="flex-1 max-h-40 bg-transparent text-gray-100 placeholder-gray-500 resize-none py-2.5 px-2 focus:outline-none disabled:opacity-50"
          style={{ minHeight: '44px' }}
        />
        <button
          type="submit"
          disabled={!input.trim() || isLoading}
          className={clsx(
            "p-3 rounded-xl flex items-center justify-center transition-all mb-0.5 mr-0.5",
            input.trim() && !isLoading 
              ? "bg-gradient-to-br from-blue-600 to-indigo-600 text-white hover:opacity-90 shadow-lg shadow-blue-600/30 -translate-y-0.5" 
              : "bg-gray-800 border border-gray-700 text-gray-500"
          )}
        >
          <Send size={18} className={input.trim() && !isLoading ? "translate-x-0.5 drop-shadow-md" : ""} />
        </button>
      </form>
      <div className="text-center mt-3 mb-2 flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 opacity-80 hover:opacity-100 transition-opacity">
        <Sparkles size={12} className="text-blue-400" />
        <p className="text-xs text-gray-500 font-medium">
          Powered by SRM Insider data. Responses based on official community information.
        </p>
      </div>
    </div>
  );
};

export default ChatInput;
