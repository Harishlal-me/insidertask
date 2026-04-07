import React from 'react';
import { motion } from 'framer-motion';
import { Layers, Terminal, Cpu, PenTool, Database } from 'lucide-react';

const DomainsArea = () => {
  const domains = [
    { title: "Web Development", icon: <Terminal size={24} />, desc: "Front-end and back-end wizards building robust, scalable applications.", color: "from-blue-500/20 to-cyan-500/20", borderColor: "border-blue-500/30", iconColor: "text-blue-400" },
    { title: "AI & Machine Learning", icon: <Database size={24} />, desc: "Training models, natural language processing, and predictive analytics.", color: "from-purple-500/20 to-pink-500/20", borderColor: "border-purple-500/30", iconColor: "text-purple-400" },
    { title: "Hardware & IoT", icon: <Cpu size={24} />, desc: "Bridging physical and digital worlds with embedded systems and robotics.", color: "from-emerald-500/20 to-teal-500/20", borderColor: "border-emerald-500/30", iconColor: "text-emerald-400" },
    { title: "UI/UX Design", icon: <PenTool size={24} />, desc: "Crafting beautiful, accessible, and user-centric interfaces and experiences.", color: "from-orange-500/20 to-amber-500/20", borderColor: "border-orange-500/30", iconColor: "text-orange-400" }
  ];

  return (
    <div className="flex-1 overflow-y-auto p-6 md:p-12 mb-20 scroll-smooth">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-4xl mx-auto"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-medium mb-6">
          <Layers size={16} />
          Technical Teams
        </div>
        
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-indigo-400">
          Our Domains
        </h1>
        
        <p className="text-lg text-gray-300 leading-relaxed mb-12 max-w-3xl">
          SRM Insider is divided into specialized domains. Members collaborate cross-functionally to bring comprehensive projects to life, sharing domain-specific knowledge along the way.
        </p>

        <div className="grid md:grid-cols-2 gap-6">
          {domains.map((dom, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="flex gap-5 p-6 rounded-2xl bg-[#0f111a]/80 border border-gray-800/80 backdrop-blur-md shadow-lg shadow-black/20 hover:bg-[#151929] transition-all group"
            >
              <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${dom.color} flex items-center justify-center flex-shrink-0 border ${dom.borderColor}`}>
                <div className={dom.iconColor}>{dom.icon}</div>
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">{dom.title}</h3>
                <p className="text-gray-400 leading-relaxed text-sm">
                  {dom.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default DomainsArea;
