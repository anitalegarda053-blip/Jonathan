import { ReactNode } from 'react';
import { motion } from 'motion/react';

interface SectionProps {
  children: ReactNode;
  id: string;
  title?: string;
  className?: string;
}

export function Section({ children, id, title, className = "" }: SectionProps) {
  return (
    <section id={id} className={`py-32 border-b border-sage/10 relative overflow-hidden ${className}`}>
      <div className="container mx-auto px-6 max-w-6xl">
        {title && (
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="mb-20"
          >
            <div className="flex items-center gap-4 mb-4">
              <span className="w-12 h-[1px] bg-accent" />
              <span className="mono-label !text-accent">Section_{id}</span>
            </div>
            <h2 className="text-5xl font-serif italic text-primary leading-tight">{title}</h2>
          </motion.div>
        )}
        {children}
      </div>
    </section>
  );
}
