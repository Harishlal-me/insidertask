import React, { useState } from 'react';
import { Bot, User, Copy, Check } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import clsx from 'clsx';
import { motion } from 'framer-motion';
import TypingIndicator from './TypingIndicator';

const ChatMessage = ({ message }) => {
  const isBot = message.sender === 'bot';
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(message.text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={clsx(
        "flex w-full gap-4 max-w-4xl mx-auto py-2",
        isBot ? "justify-start" : "justify-end"
      )}
    >
      {isBot && (
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-blue-500 flex items-center justify-center flex-shrink-0 mt-1 shadow-[0_0_15px_rgba(59,130,246,0.5)] border border-blue-400/30">
          <Bot size={18} className="text-white" />
        </div>
      )}
      
      <div className={clsx(
        "relative max-w-[85%] sm:max-w-[75%] rounded-2xl px-5 py-3 group shadow-sm transition-all",
        isBot 
          ? "bg-gray-800/80 text-gray-100 rounded-tl-sm border border-gray-700/50 backdrop-blur-sm" 
          : "bg-gradient-to-br from-blue-600 to-indigo-600 text-white rounded-tr-sm shadow-blue-600/20",
        isBot && !message.text && message.isStreaming ? "!p-0 !bg-transparent !border-0 shadow-none" : ""
      )}>
        <article className={clsx(
          "prose prose-sm max-w-none dark:prose-invert",
          isBot ? "prose-p:leading-relaxed prose-pre:bg-gray-950 prose-pre:border prose-pre:border-gray-800" : ""
        )}>
          {isBot ? (
            <>
              {message.isStreaming && !message.text ? (
                <TypingIndicator />
              ) : (
                <>
                  <ReactMarkdown>{message.text}</ReactMarkdown>
                  {message.isStreaming && (
                    <span className="inline-block w-2 h-4 bg-blue-400 ml-1 translate-y-1 animate-pulse" />
                  )}
                </>
              )}
            </>
          ) : (
            <div className="whitespace-pre-wrap">{message.text}</div>
          )}
        </article>

        {isBot && !message.isStreaming && message.text && (
          <button 
            onClick={handleCopy}
            className="absolute -right-12 top-2 p-2 rounded-lg text-gray-500 hover:text-white hover:bg-gray-800 opacity-0 group-hover:opacity-100 transition-all focus:opacity-100"
            title="Copy response"
          >
            {copied ? <Check size={16} className="text-green-500" /> : <Copy size={16} />}
          </button>
        )}
      </div>

      {!isBot && (
        <div className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center flex-shrink-0 mt-1 shadow-lg border border-gray-700">
          <User size={18} className="text-gray-300" />
        </div>
      )}
    </motion.div>
  );
};

export default ChatMessage;
