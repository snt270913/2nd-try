import React, { useState, useEffect } from 'react';
import { collection, onSnapshot, query, orderBy } from 'firebase/firestore';
import { db } from '../firebase';
import { Announcement } from '../types';
import { motion } from 'motion/react';
import { Megaphone, Calendar } from 'lucide-react';

export default function Announcements() {
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(collection(db, 'announcements'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      setAnnouncements(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Announcement)));
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  return (
    <div className="pt-32 pb-24 px-4 min-h-screen">
      <div className="max-w-4xl mx-auto">
        <header className="mb-24 text-center">
          <div className="inline-flex items-center gap-2 bg-lions-gold/10 border border-lions-gold/20 px-4 py-1.5 rounded-full w-fit mb-6 mx-auto">
            <Megaphone size={14} className="text-lions-gold" />
            <span className="text-[10px] uppercase font-bold text-lions-gold tracking-[0.3em]">Official Updates</span>
          </div>
          <h1 className="text-5xl md:text-8xl font-bold tracking-tight mb-8">
            Pride <span className="italic font-serif text-lions-gold">Updates</span>
          </h1>
          <p className="text-white/50 max-w-2xl mx-auto font-light leading-relaxed text-lg italic">
            Stay informed with the latest news, official bulletins, and community alerts from Lions Club Kurunegala.
          </p>
        </header>

        {loading ? (
          <div className="flex justify-center py-20">
            <div className="w-12 h-12 border-4 border-white/5 border-t-lions-gold rounded-full animate-spin"></div>
          </div>
        ) : (
          <div className="space-y-8">
            {announcements.map((ann, i) => (
              <motion.div
                key={ann.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass p-8 md:p-12 rounded-[3.5rem] border border-white/10 relative group hover:bg-lions-gold/5 transition-all duration-500"
              >
                <div className="flex flex-col md:flex-row md:items-start gap-8">
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 rounded-3xl bg-lions-gold/10 border border-lions-gold/20 flex flex-col items-center justify-center text-lions-gold">
                       <Calendar size={20} />
                    </div>
                  </div>
                  <div className="flex-grow space-y-4">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <h3 className="text-2xl font-bold text-white group-hover:text-lions-gold transition-colors">{ann.title}</h3>
                      <span className="text-[10px] font-bold uppercase tracking-widest text-white/30 italic">
                        {ann.date || (ann.createdAt ? new Date(ann.createdAt).toLocaleDateString() : 'Recent')}
                      </span>
                    </div>
                    <div className="h-[1px] w-full bg-white/5"></div>
                    <p className="text-white/40 font-light leading-relaxed italic whitespace-pre-wrap">
                      {ann.content}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
            
            {announcements.length === 0 && (
              <div className="text-center py-24 glass rounded-[5rem]">
                <p className="text-white/20 italic text-xl">All systems clear. No new announcements at this time.</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
