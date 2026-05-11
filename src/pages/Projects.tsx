import React, { useState, useEffect } from 'react';
import { collection, onSnapshot, query, orderBy } from 'firebase/firestore';
import { db } from '../firebase';
import { Project } from '../types';
import { motion } from 'motion/react';
import { LayoutDashboard, ArrowRight } from 'lucide-react';

export default function Projects() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('All');

  useEffect(() => {
    const q = query(collection(db, 'projects'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      setProjects(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Project)));
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const categories = ['All', ...Array.from(new Set(projects.map(p => p.category).filter(Boolean)))];
  const filteredProjects = activeCategory === 'All' 
    ? projects 
    : projects.filter(p => p.category === activeCategory);

  return (
    <div className="pt-32 pb-24 px-4 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <header className="mb-16 text-center">
          <div className="inline-flex items-center gap-2 bg-lions-gold/10 border border-lions-gold/20 px-4 py-1.5 rounded-full w-fit mb-6 mx-auto">
            <span className="text-[10px] uppercase font-bold text-lions-gold tracking-[0.3em]">Our Impact</span>
          </div>
          <h1 className="text-5xl md:text-8xl font-bold tracking-tight mb-8">
            Service <span className="italic font-serif text-lions-gold">Projects</span>
          </h1>
          <p className="text-white/50 max-w-2xl mx-auto font-light leading-relaxed text-lg italic mb-12">
            Sustainable initiatives and dedicated missions that are transforming lives in Kurunegala and beyond.
          </p>

          {/* Categories Horizontal Menu (Spaceship Style) */}
          <div className="flex justify-center mb-12">
            <div className="bg-white/5 backdrop-blur-2xl p-2 rounded-3xl flex border border-white/10 shadow-2xl overflow-x-auto max-w-full no-scrollbar">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat || 'All')}
                  className={`flex items-center space-x-2 px-8 py-4 rounded-2xl transition-all text-[10px] font-bold uppercase tracking-widest flex-shrink-0 relative overflow-hidden ${
                    activeCategory === cat ? 'text-dark-bg' : 'text-white/40 hover:text-white'
                  }`}
                >
                  {activeCategory === cat && (
                    <motion.div 
                      layoutId="cat-bg"
                      className="absolute inset-0 bg-lions-gold -z-10 shadow-lg"
                      transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              ))}
            </div>
          </div>
        </header>

        {loading ? (
          <div className="flex justify-center py-20">
            <div className="w-12 h-12 border-4 border-white/5 border-t-lions-gold rounded-full animate-spin"></div>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-12">
            {filteredProjects.map((project, i) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass p-8 rounded-[4rem] group hover:bg-white/10 transition-all duration-500"
              >
                <div className="relative aspect-video rounded-[3rem] overflow-hidden mb-8 shadow-2xl">
                  <img 
                    src={project.imageUrl || "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=2670&auto=format&fit=crop"} 
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  {project.impact && (
                    <div className="absolute bottom-6 left-6 bg-lions-gold text-lions-blue px-6 py-2 rounded-2xl font-bold text-xs uppercase tracking-widest shadow-xl">
                      {project.impact}
                    </div>
                  )}
                </div>
                
                <h3 className="text-3xl font-bold text-white mb-6 group-hover:text-lions-gold transition-colors">{project.title}</h3>
                <p className="text-white/40 font-light leading-relaxed mb-10 italic">
                  {project.description}
                </p>
                <div className="h-[1px] w-full bg-white/5 group-hover:bg-lions-gold/20 transition-colors"></div>
              </motion.div>
            ))}
            
            {projects.length === 0 && (
              <div className="col-span-2 text-center py-24 glass rounded-[5rem]">
                <p className="text-white/20 italic text-xl">Loading humanitarian projects into the record...</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
