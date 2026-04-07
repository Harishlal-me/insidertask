import React from 'react';
import { motion } from 'framer-motion';
import { Users, Mail, ArrowRight, CheckCircle2 } from 'lucide-react';

const JoinArea = () => {
  return (
    <div className="flex-1 overflow-y-auto p-6 md:p-12 mb-20 scroll-smooth">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-4xl mx-auto"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-medium mb-6">
          <Users size={16} />
          Become a Member
        </div>
        
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-indigo-400">
          Join Us
        </h1>
        
        <p className="text-lg text-gray-300 leading-relaxed mb-12 max-w-2xl">
          We are always looking for passionate builders, designers, and innovators. Recruiting takes place at the start of each semester, open to all years and branches.
        </p>

        <div className="grid md:grid-cols-5 gap-8">
          <div className="md:col-span-3">
            <div className="bg-[#0f111a]/80 border border-gray-800/80 backdrop-blur-md rounded-2xl p-8 shadow-lg shadow-black/20">
              <h3 className="text-2xl font-bold text-white mb-6">Application Process</h3>
              
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="w-8 h-8 rounded-full bg-blue-500/20 border border-blue-500/30 text-blue-400 flex items-center justify-center font-bold flex-shrink-0">1</div>
                  <div>
                    <h4 className="text-lg font-bold text-white mb-1">Fill the Application Form</h4>
                    <p className="text-gray-400 text-sm">Links are distributed via Instagram and WhatsApp groups during the intake period.</p>
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <div className="w-8 h-8 rounded-full bg-purple-500/20 border border-purple-500/30 text-purple-400 flex items-center justify-center font-bold flex-shrink-0">2</div>
                  <div>
                    <h4 className="text-lg font-bold text-white mb-1">Take-home Task</h4>
                    <p className="text-gray-400 text-sm">A short 48-hour assignment specific to the domain you are applying for.</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-8 h-8 rounded-full bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 flex items-center justify-center font-bold flex-shrink-0">3</div>
                  <div>
                    <h4 className="text-lg font-bold text-white mb-1">Personal Interview</h4>
                    <p className="text-gray-400 text-sm">A casual sync with core members to gauge cultural fit and technical depth.</p>
                  </div>
                </div>
              </div>

              <button className="mt-8 w-full py-3.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-medium hover:opacity-90 transition-opacity flex items-center justify-center gap-2 shadow-lg shadow-blue-500/25">
                Apply Now <ArrowRight size={18} />
              </button>
            </div>
          </div>

          <div className="md:col-span-2 space-y-6">
            <div className="bg-[#151929]/50 border border-gray-800 rounded-2xl p-6">
              <h4 className="text-lg font-bold text-white mb-4">Why Join?</h4>
              <ul className="space-y-3">
                <li className="flex items-start gap-2">
                  <CheckCircle2 size={18} className="text-blue-400 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-300 text-sm">Exclusive access to workshops</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 size={18} className="text-blue-400 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-300 text-sm">Direct mentorship from seniors</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 size={18} className="text-blue-400 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-300 text-sm">Hands-on large scale projects</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 size={18} className="text-blue-400 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-300 text-sm">Strong alumni networking</span>
                </li>
              </ul>
            </div>
            
            <div className="bg-[#151929]/50 border border-gray-800 rounded-2xl p-6">
              <h4 className="text-lg font-bold text-white mb-3">Contact Us</h4>
              <p className="text-gray-400 text-sm mb-4">Have questions regarding recruitment? Drop us an email.</p>
              <a href="mailto:hello@srminsider.com" className="flex items-center gap-2 text-sm text-blue-400 hover:text-blue-300">
                <Mail size={16} /> hello@srminsider.com
              </a>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default JoinArea;
