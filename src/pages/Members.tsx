import React, { useEffect, useState } from 'react';
import { collection, query, orderBy, onSnapshot } from 'firebase/firestore';
import { db } from '../firebase';
import { Member } from '../types';
import { motion } from 'motion/react';
import { Mail, Phone } from 'lucide-react';

export default function Members() {
  const [members, setMembers] = useState<Member[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(collection(db, 'members'), orderBy('order', 'asc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      setMembers(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Member)));
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  return (
    <div className="pt-32 pb-24 px-4 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <header className="mb-24 text-center">
          <div className="inline-flex items-center gap-2 bg-lions-gold/10 border border-lions-gold/20 px-4 py-1.5 rounded-full w-fit mb-6 mx-auto">
            <span className="text-[10px] uppercase font-bold text-lions-gold tracking-[0.3em]">The Pride Council</span>
          </div>
          <h1 className="text-5xl md:text-8xl font-bold tracking-tight mb-8">
            Our <span className="italic font-serif text-lions-gold">Leadership</span>
          </h1>
          <p className="text-white/50 max-w-2xl mx-auto font-light leading-relaxed text-lg italic">
            The extraordinary members of Kurunegala Apex Roar 
            who dedicate their lives to serving humanity.
          </p>
        </header>

        {loading ? (
          <div className="flex justify-center py-20">
            <div className="w-12 h-12 border-4 border-white/5 border-t-lions-gold rounded-full animate-spin"></div>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
            {members.map((member, i) => (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="group relative"
              >
                <div className="bg-white/5 backdrop-blur-2xl border border-white/10 rounded-[3.5rem] p-6 group-hover:bg-white/10 transition-all duration-500">
                  <div className="relative aspect-[4/5] rounded-[2.5rem] overflow-hidden mb-8 shadow-2xl">
                    <img 
                      src={member.imageUrl || "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=2574&auto=format&fit=crop"} 
                      alt={member.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-dark-bg/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-8">
                      <div className="flex space-x-3">
                        {member.email && (
                          <a href={`mailto:${member.email}`} className="w-10 h-10 rounded-xl bg-white/10 backdrop-blur-md hover:bg-lions-gold hover:text-dark-bg flex items-center justify-center text-white transition-all">
                            <Mail size={18} />
                          </a>
                        )}
                        {member.phone && (
                          <a href={`tel:${member.phone}`} className="w-10 h-10 rounded-xl bg-white/10 backdrop-blur-md hover:bg-lions-gold hover:text-dark-bg flex items-center justify-center text-white transition-all">
                            <Phone size={18} />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                  
                  <div className="text-center px-4">
                    <div className="text-[10px] uppercase font-bold text-lions-gold tracking-[0.2em] mb-2">{member.role}</div>
                    <h3 className="text-3xl font-bold text-white mb-4">{member.name}</h3>
                    <p className="text-white/40 text-sm font-light italic line-clamp-2 leading-relaxed">
                      {member.bio || "Dedicated member serving the community with pride and passion."}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
