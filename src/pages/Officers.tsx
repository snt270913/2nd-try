import React, { useState, useEffect } from 'react';
import { collection, onSnapshot, query, orderBy } from 'firebase/firestore';
import { db } from '../firebase';
import { Officer } from '../types';
import { motion } from 'motion/react';
import { Shield, Sparkles } from 'lucide-react';

export default function Officers() {
  const [officers, setOfficers] = useState<Officer[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(collection(db, 'officers'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      setOfficers(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Officer)));
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  return (
    <div className="pt-32 pb-24 px-4 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <header className="mb-24 text-center">
          <div className="inline-flex items-center gap-2 bg-lions-gold/10 border border-lions-gold/20 px-4 py-1.5 rounded-full w-fit mb-6 mx-auto">
            <Sparkles size={14} className="text-lions-gold" />
            <span className="text-[10px] uppercase font-bold text-lions-gold tracking-[0.3em]">Governance</span>
          </div>
          <h1 className="text-5xl md:text-8xl font-bold tracking-tight mb-8">
            Executive <span className="italic font-serif text-lions-gold">Leadership</span>
          </h1>
          <p className="text-white/50 max-w-2xl mx-auto font-light leading-relaxed text-lg italic">
            The visionary leaders steering Lions Club Kurunegala towards greater service and community impact.
          </p>
        </header>

        {loading ? (
          <div className="flex justify-center py-20">
            <div className="w-12 h-12 border-4 border-white/5 border-t-lions-gold rounded-full animate-spin"></div>
          </div>
        ) : (
          <div className="grid md:grid-cols-3 gap-12">
            {officers.map((officer, i) => (
              <motion.div
                key={officer.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group"
              >
                <div className="glass p-4 rounded-[4rem] border border-white/10 hover:border-lions-gold/30 transition-all duration-500 overflow-hidden">
                  <div className="relative aspect-[4/5] rounded-[3.5rem] overflow-hidden mb-8 shadow-2xl">
                    <img 
                      src={officer.imageUrl || "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=2574&auto=format&fit=crop"} 
                      alt={officer.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-lions-blue/90 via-transparent to-transparent opacity-60" />
                    
                    <div className="absolute bottom-10 left-0 right-0 px-8 text-center">
                      <div className="inline-flex items-center gap-2 bg-lions-gold text-lions-blue px-4 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest shadow-xl transform -translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                        {officer.year || '2023/2024'}
                      </div>
                    </div>
                  </div>
                  
                  <div className="px-6 pb-6 text-center">
                    <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-lions-gold transition-colors">{officer.name}</h3>
                    <p className="text-lions-gold/60 text-[11px] font-bold uppercase tracking-[0.2em]">
                      {officer.role}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
            
            {officers.length === 0 && (
              <div className="col-span-3 text-center py-24 glass rounded-[5rem]">
                <p className="text-white/20 italic text-xl">The council is being assembled. Please stand by.</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
