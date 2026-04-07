import React from 'react';
import { motion } from 'framer-motion';
import { Code, ExternalLink } from 'lucide-react';

const ProjectsArea = () => {
  const projects = [
    {
      title: "Insider Chatbot",
      desc: "A premium AI assistant to help students navigate campus life, club recruitment, and community domains.",
      tech: ["React", "Flask", "Ollama LFMs", "Tailwind"],
      link: "#"
    },
    {
      title: "Campus Events Portal",
      desc: "Centralized hub for all tech symposiums, hackathons, and workshops happening in real-time.",
      tech: ["Next.js", "PostgreSQL", "Prisma"],
      link: "#"
    },
    {
      title: "Alumni Network App",
      desc: "Connect current students with graduated insiders now working at top tech firms globally.",
      tech: ["Flutter", "Firebase", "Node.js"],
      link: "#"
    }
  ];

  return (
    <div className="flex-1 overflow-y-auto p-6 md:p-12 mb-20 scroll-smooth">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-4xl mx-auto"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-medium mb-6">
          <Code size={16} />
          Our Work
        </div>
        
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-indigo-400">
          Projects
        </h1>
        
        <p className="text-lg text-gray-300 leading-relaxed mb-12 max-w-3xl">
          Explore the cutting-edge products our members are building. From sophisticated AI assistants to campus utilities, we solve real problems with modern tech stacks.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((proj, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="flex flex-col p-6 rounded-2xl bg-[#0f111a]/80 border border-gray-800/80 backdrop-blur-md shadow-lg shadow-black/20 hover:-translate-y-1 hover:border-blue-500/50 transition-all group"
            >
              <h3 className="text-xl font-bold text-white mb-3 group-hover:text-blue-400 transition-colors">{proj.title}</h3>
              <p className="text-gray-400 leading-relaxed mb-6 flex-1 text-sm">
                {proj.desc}
              </p>
              
              <div className="flex flex-wrap gap-2 mb-6">
                {proj.tech.map(t => (
                  <span key={t} className="px-2.5 py-1 rounded-md bg-gray-800/50 text-gray-300 text-xs font-medium border border-gray-700/50">
                    {t}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-4 pt-4 border-t border-gray-800">
                <a href={proj.link} className="flex items-center gap-1.5 text-sm font-medium text-blue-400 hover:text-blue-300 transition-colors">
                  <ExternalLink size={16} /> Repository
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default ProjectsArea;
