import { motion } from 'motion/react';
import { PERSONAL_INFO } from '../constants';
import { Terminal } from 'lucide-react';

export function Navbar() {
  const navItems = [
    { name: 'Stack', href: '#stack' },
    { name: 'Work', href: '#work' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: 'mailto:' + PERSONAL_INFO.email },
  ];

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 bg-surface/80 backdrop-blur-md border-b border-border"
    >
      <div className="container mx-auto px-6 h-20 flex items-center justify-between max-w-6xl">
        <div className="flex items-center gap-3 group cursor-pointer">
          <div className="w-8 h-8 rounded-full bg-accent"></div>
          <span className="font-bold text-xl tracking-tighter text-sage uppercase">JONES.ENG</span>
        </div>

        <div className="hidden md:flex items-center gap-10">
          {navItems.map((item) => (
            <a 
              key={item.name}
              href={item.href}
              className="text-[10px] font-semibold uppercase tracking-[0.2em] text-sage/70 hover:text-primary transition-colors"
            >
              {item.name}
            </a>
          ))}
          <a 
            href="#"
            className="text-[10px] font-bold uppercase tracking-[0.2em] bg-sage text-white px-6 py-2 rounded-full hover:bg-primary transition-all shadow-md shadow-sage/10"
          >
            Resume
          </a>
        </div>
      </div>
    </motion.nav>
  );
}
