import { motion } from 'motion/react';
import { EXPERIENCES } from '../constants';
import { Section } from './Section';
import { Briefcase } from 'lucide-react';

export function Experience() {
  return (
    <Section id="work" title="Professional Trajectory">
      <div className="relative">
        <div className="absolute left-0 top-0 bottom-0 w-[1px] bg-sage/10 ml-4 md:ml-8" />
        
        <div className="space-y-20">
          {EXPERIENCES.map((exp, i) => (
            <motion.div
              key={exp.company + exp.period}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative pl-12 md:pl-24"
            >
              <div className="absolute left-0 w-3 h-3 bg-accent rounded-full z-10 translate-x-[11px] md:translate-x-[27px] mt-2 shadow-lg shadow-accent/20" />
              
              <div className="flex flex-col md:flex-row md:items-baseline justify-between mb-6 gap-2">
                <div>
                  <h3 className="text-3xl font-serif italic">{exp.role}</h3>
                  <p className="text-accent font-bold uppercase tracking-widest text-[10px] mt-1">{exp.company}</p>
                </div>
                <div className="text-[10px] font-bold uppercase tracking-widest text-sage/40">
                  {exp.period}
                </div>
              </div>
              
              <ul className="space-y-4">
                {exp.description.map((item, j) => (
                  <li key={j} className="text-sage/70 flex gap-4 text-sm leading-relaxed max-w-2xl">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent/30 mt-1.5 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}
