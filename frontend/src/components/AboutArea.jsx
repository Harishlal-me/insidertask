import React from 'react';
import { motion } from 'framer-motion';
import { Info, Target, Flag } from 'lucide-react';

const AboutArea = () => {
  return (
    <div className="flex-1 overflow-y-auto p-6 md:p-12 mb-20 scroll-smooth">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-4xl mx-auto"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-medium mb-6">
          <Info size={16} />
          About Us
        </div>
        
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-indigo-400">
          The Premier Tech Community
        </h1>
        
        <p className="text-lg text-gray-300 leading-relaxed mb-12 max-w-3xl">
          SRM Insider is the official tech community dedicated to fostering innovation, collaboration, and technical excellence among students. We build real-world products, host hackathons, and bridge the gap between academia and industry.
        </p>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="p-6 rounded-2xl bg-[#0f111a]/80 border border-gray-800/80 backdrop-blur-md shadow-lg shadow-black/20">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500/20 to-indigo-500/20 flex items-center justify-center mb-4 border border-blue-500/20">
              <Target className="text-blue-400" size={24} />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">Our Mission</h3>
            <p className="text-gray-400 leading-relaxed">
              To empower students with the technical skills and hands-on experience necessary to thrive in the modern tech ecosystem. We believe in learning by building.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[#0f111a]/80 border border-gray-800/80 backdrop-blur-md shadow-lg shadow-black/20">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500/20 to-pink-500/20 flex items-center justify-center mb-4 border border-purple-500/20">
              <Flag className="text-purple-400" size={24} />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">Our Vision</h3>
            <p className="text-gray-400 leading-relaxed">
              To be the central hub of technical innovation at our university, where every student has the tools and mentorship to turn their ideas into reality.
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default AboutArea;
