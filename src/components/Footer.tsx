import { PERSONAL_INFO } from '../constants';
import { Github, Linkedin, Twitter } from 'lucide-react';

export function Footer() {
  return (
    <footer className="py-24 bg-primary text-surface rounded-t-[60px] shadow-2xl relative overflow-hidden">
      <div className="absolute inset-0 natural-grid opacity-5" />
      
      <div className="container mx-auto px-6 max-w-6xl relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 mb-24">
          <div>
            <div className="flex items-center gap-3 mb-10">
              <div className="w-10 h-10 rounded-full bg-accent"></div>
              <span className="font-bold text-xl tracking-tighter uppercase text-white/90">JONES.ENG</span>
            </div>
            <h2 className="text-6xl font-serif leading-[1.05] italic mb-10 text-white">
              Cultivating the next<br />evolution of systems.
            </h2>
            <a 
              href={`mailto:${PERSONAL_INFO.email}`}
              className="inline-flex items-center gap-4 bg-accent text-white px-10 py-4 rounded-full text-xs font-bold uppercase tracking-widest shadow-lg shadow-accent/20 hover:scale-105 transition-transform"
            >
              Start a Conversation
            </a>
          </div>
          
          <div className="flex flex-col justify-between">
            <div className="bg-white/5 border border-white/10 p-10 rounded-[40px] mb-10 backdrop-blur-sm">
              <h3 className="text-[10px] uppercase tracking-[0.3em] text-accent mb-6 font-bold">Deployment Guide: Free Hosting</h3>
              <p className="text-xs text-white/60 leading-relaxed mb-6">
                Launch your portfolio for free: Host your source code on <strong>GitHub</strong>, then connect to <strong>Vercel</strong> or <strong>Netlify</strong>. They offer automated CI/CD and custom domains at zero cost.
              </p>
              <button className="border border-white/20 px-6 py-2 rounded-full text-[9px] font-bold uppercase tracking-widest hover:bg-white/10 transition-colors">
                Read More
              </button>
            </div>
            
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 text-white/40 font-mono text-[9px] uppercase tracking-[0.2em]">
              <div className="flex gap-8">
                <a href="#" className="hover:text-accent transition-colors font-bold tracking-widest">Github</a>
                <a href="#" className="hover:text-accent transition-colors font-bold tracking-widest">LinkedIn</a>
                <a href="#" className="hover:text-accent transition-colors font-bold tracking-widest">Twitter</a>
              </div>
              <div>© {new Date().getFullYear()} Jonathan Jones // V2_STABLE</div>
            </div>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between gap-4 text-[8px] uppercase font-mono text-white/20 tracking-[0.4em]">
          <span>Optimized for Neuromorphic Inference</span>
          <span>Designed with Architectural Integrity</span>
        </div>
      </div>
    </footer>
  );
}
