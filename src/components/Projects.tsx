import { motion } from 'motion/react';
import { PROJECTS } from '../constants';
import { Section } from './Section';
import { ExternalLink, Github, Zap } from 'lucide-react';

export function Projects() {
  return (
    <Section id="projects" title="Featured Systems">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {PROJECTS.map((project, i) => (
          <motion.div
            key={project.title}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="group glass-panel rounded-[40px] p-10 flex flex-col h-full hover:shadow-2xl hover:shadow-sage/5 transition-all duration-500"
          >
            <div className="flex items-start justify-between mb-8">
              <div className="w-12 h-12 rounded-2xl bg-sage/5 flex items-center justify-center text-sage group-hover:bg-accent group-hover:text-white transition-all duration-500">
                <Github size={24} />
              </div>
              {project.stats && (
                <div className="text-[10px] font-bold tracking-widest uppercase text-accent bg-accent/5 px-4 py-1.5 rounded-full border border-accent/10">
                  {project.stats}
                </div>
              )}
            </div>
            
            <h3 className="text-3xl font-serif italic mb-4 group-hover:text-accent transition-colors">{project.title}</h3>
            <p className="text-sage/70 text-sm leading-relaxed mb-8 flex-grow">
              {project.description}
            </p>
            
            <div className="flex flex-wrap gap-2 mb-8">
              {project.tags.map(tag => (
                <span key={tag} className="text-[9px] uppercase tracking-widest font-bold text-sage/40 bg-sage/5 px-3 py-1 rounded-full">
                  {tag}
                </span>
              ))}
            </div>
            
            <div className="pt-8 border-t border-sage/5 mt-auto">
              <a href="#" className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-widest text-primary hover:text-accent transition-colors">
                Technical Specification
                <ExternalLink size={14} />
              </a>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
