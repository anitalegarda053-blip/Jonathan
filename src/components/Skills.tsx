import { motion } from 'motion/react';
import { SKILLS } from '../constants';
import { Section } from './Section';

export function Skills() {
  const categories = [
    { name: 'Languages', items: SKILLS.languages },
    { name: 'AI & Agentic Systems', items: SKILLS.ai },
    { name: 'Frameworks', items: SKILLS.frameworks },
    { name: 'Infrastructure & DevOps', items: SKILLS.devops }
  ];

  return (
    <Section id="stack" title="Technical Proficiency">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {categories.map((cat, i) => (
          <motion.div
            key={cat.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="group"
          >
            <h3 className="text-[10px] uppercase tracking-[0.3em] font-bold text-accent mb-6 flex items-center gap-3">
              {cat.name}
              <span className="flex-grow h-[1px] bg-sage/10" />
            </h3>
            <div className="flex flex-wrap gap-2">
              {cat.items.map((skill) => (
                <span 
                  key={skill}
                  className="px-5 py-2 glass-panel rounded-full text-xs font-semibold text-sage hover:bg-white hover:shadow-sm transition-all cursor-default"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
