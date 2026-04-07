import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Bot, 
  Info, 
  Code, 
  Users, 
  Layers, 
  ChevronLeft, 
  ChevronRight,
  MessageSquarePlus
} from 'lucide-react';
import clsx from 'clsx';

const Sidebar = ({ isOpen, toggleSidebar, onNewChat, activeTab, setActiveTab }) => {
  const links = [
    { name: 'About SRM Insider', id: 'about', icon: <Info size={18} /> },
    { name: 'Projects', id: 'projects', icon: <Code size={18} /> },
    { name: 'Domains', id: 'domains', icon: <Layers size={18} /> },
    { name: 'Join Us', id: 'join', icon: <Users size={18} /> },
  ];

  return (
    <motion.div 
      initial={false}
      animate={{ width: isOpen ? 260 : 68 }}
      className="h-screen bg-[#0f111a]/95 backdrop-blur-md border-r border-[#1e293b]/50 flex flex-col pt-4 relative flex-shrink-0 transition-all duration-300 z-20 shadow-2xl shadow-blue-900/10"
    >
      <div className="flex items-center justify-between px-4 mb-8">
        <div className="flex items-center gap-3 overflow-hidden whitespace-nowrap">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-blue-500 flex items-center justify-center flex-shrink-0 shadow-[0_0_15px_rgba(59,130,246,0.5)] border border-blue-400/30">
            <Bot size={24} className="text-white" />
          </div>
          <AnimatePresence>
            {isOpen && (
              <motion.span 
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                className="font-bold text-lg bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-indigo-400"
              >
                SRM Insider
              </motion.span>
            )}
          </AnimatePresence>
        </div>
      </div>

      <button 
        onClick={toggleSidebar}
        className="absolute -right-3 top-6 w-6 h-6 rounded-full bg-[#0f111a] border-[#1e293b] border text-gray-400 hover:text-blue-400 hover:border-blue-500/50 shadow-lg flex items-center justify-center z-10 hidden md:flex transition-all"
      >
        {isOpen ? <ChevronLeft size={14} /> : <ChevronRight size={14} />}
      </button>

      <div className="flex-1 px-3 space-y-1">
        <button 
          onClick={onNewChat}
          className={clsx(
            "w-full flex items-center gap-3 p-3 rounded-xl text-sm font-medium transition-all shadow-sm border",
            isOpen ? "justify-start" : "justify-center",
            activeTab === 'chat' 
              ? "bg-blue-600/20 border-blue-500/50 text-white shadow-[0_0_15px_rgba(59,130,246,0.2)]" 
              : "bg-transparent border-transparent text-gray-400 hover:bg-[#151929] hover:text-blue-400 hover:border-[#1e293b]/80"
          )}
          title="New Chat"
        >
          <MessageSquarePlus size={18} className={activeTab === 'chat' ? "text-blue-400" : ""} />
          {isOpen && <span>New Chat</span>}
        </button>

        <div className="pt-6 pb-2">
          {isOpen && (
            <p className="text-xs font-semibold text-gray-500 mb-2 px-3 uppercase tracking-wider">
              Explore
            </p>
          )}
          {links.map((link) => (
            <button 
              key={link.id} 
              onClick={() => setActiveTab(link.id)}
              className={clsx(
                "w-full flex items-center gap-3 rounded-xl p-3 text-sm transition-all border group",
                isOpen ? "justify-start" : "justify-center",
                activeTab === link.id
                  ? "bg-[#151929] border-[#1e293b] text-blue-400 font-semibold shadow-lg shadow-black/20"
                  : "bg-transparent border-transparent text-gray-400 hover:bg-[#151929]/50 hover:text-gray-200"
              )}
              title={!isOpen ? link.name : undefined}
            >
              <div className={clsx("transition-colors", activeTab === link.id ? "text-blue-400" : "group-hover:text-blue-400")}>{link.icon}</div>
              {isOpen && <span>{link.name}</span>}
            </button>
          ))}
        </div>
      </div>

      {isOpen && (
        <div className="p-4 mx-3 mb-4 rounded-xl relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 to-indigo-600/20 opacity-50 group-hover:opacity-100 transition-opacity" />
          <div className="relative z-10 w-full">
            <h4 className="text-sm font-semibold text-white mb-1">Join the Team</h4>
            <p className="text-xs text-blue-200 mb-3">Build the future with us.</p>
            <button className="w-full py-2 px-3 rounded-lg bg-blue-600 hover:bg-blue-500 text-xs font-semibold text-white transition-colors">
              Apply Now
            </button>
          </div>
        </div>
      )}
    </motion.div>
  );
};

export default Sidebar;
