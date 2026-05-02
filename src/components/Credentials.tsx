import { motion } from 'motion/react';
import { CERTIFICATIONS, EDUCATION } from '../constants';
import { Section } from './Section';
import { Award, GraduationCap } from 'lucide-react';

export function Credentials() {
  return (
    <Section id="credentials" title="Validation & Academic Foundation">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
        <div>
          <h3 className="text-[10px] uppercase tracking-[0.3em] text-accent mb-10 font-bold">// Prof_Certs</h3>
          <div className="space-y-4">
            {CERTIFICATIONS.map((cert, i) => (
              <motion.div
                key={cert.name}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="flex items-center gap-6 p-6 glass-panel rounded-3xl hover:bg-white hover:shadow-xl hover:shadow-sage/5 transition-all duration-300"
              >
                <div className="p-3 bg-accent text-white rounded-2xl shadow-lg shadow-accent/20">
                  <Award size={20} />
                </div>
                <div>
                  <p className="font-bold text-sm tracking-tight">{cert.name}</p>
                  <p className="text-xs text-sage/50 mt-1 uppercase tracking-widest font-bold">{cert.issuer} • {cert.year}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-[10px] uppercase tracking-[0.3em] text-accent mb-10 font-bold">// Academic_Path</h3>
          <div className="space-y-12">
            {EDUCATION.map((edu, i) => (
              <motion.div
                key={edu.degree}
                initial={{ opacity: 0, x: 10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex gap-8"
              >
                <div className="mt-1 p-3 bg-sage/5 text-sage rounded-2xl h-fit border border-sage/10">
                  <GraduationCap size={24} />
                </div>
                <div>
                  <h4 className="text-2xl font-serif italic mb-2 leading-tight">{edu.degree}</h4>
                  <p className="text-accent font-bold uppercase tracking-widest text-[10px] mb-3">{edu.school}</p>
                  <div className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-widest text-sage/40">
                    <span>{edu.year}</span>
                    <span className="w-1 h-1 rounded-full bg-accent/30" />
                    <span>{edu.focus}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
