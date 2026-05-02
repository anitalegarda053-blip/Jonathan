import { motion } from 'motion/react';
import { PERSONAL_INFO } from '../constants';
import { Mail, MapPin, ChevronRight, Terminal } from 'lucide-react';

export function Hero() {
  return (
    <section className="min-h-[90vh] flex flex-col justify-center relative natural-grid pt-20">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-surface/50 to-surface pointer-events-none" />
      
      <div className="container mx-auto px-6 max-w-6xl relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-4xl"
        >
          <div className="flex items-center gap-3 mb-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sage/10 text-sage text-[10px] font-bold uppercase tracking-widest border border-sage/20">
              Senior AI & Systems Specialist
            </div>
            <span className="w-8 h-[1px] bg-accent" />
          </div>
          
          <h1 className="text-7xl md:text-8xl font-serif italic mb-10 leading-[0.9] text-primary">
            Architecting elegant systems with human-centric AI.
          </h1>
          
          <p className="text-xl text-sage/80 mb-12 leading-relaxed max-w-2xl font-medium">
            {PERSONAL_INFO.summary}
          </p>
          
          <div className="flex flex-wrap gap-8 items-center">
            <motion.button 
              whileHover={{ scale: 1.05 }} 
              whileTap={{ scale: 0.95 }}
              className="bg-sage text-white px-12 py-5 rounded-full flex items-center gap-3 text-xs font-bold uppercase tracking-widest shadow-xl shadow-sage/20 hover:bg-primary transition-all"
            >
              Let's collaborate
              <ChevronRight size={16} />
            </motion.button>
            
            <div className="flex items-center gap-6">
              <a href="#" className="flex items-center gap-3 text-xs font-bold uppercase tracking-widest text-sage hover:text-accent transition-colors">
                <span className="w-8 h-[1px] bg-accent"></span>
                View Projects
              </a>
            </div>
          </div>
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.5 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-10 right-10 hidden lg:block"
      >
        <div className="mono-label text-[8px] rotate-90 origin-right">
          EST. 2014 // PURDUE_CS_MASTERS // SCALE_AI_CONTRACTOR
        </div>
      </motion.div>
    </section>
  );
}
