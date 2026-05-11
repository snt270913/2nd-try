import React, { useEffect, useState } from 'react';
import { collection, query, orderBy, onSnapshot } from 'firebase/firestore';
import { db } from '../firebase';
import { ClubEvent } from '../types';
import { motion } from 'motion/react';
import { Calendar, MapPin, Search } from 'lucide-react';
import { format } from 'date-fns';

export default function Events() {
  const [events, setEvents] = useState<ClubEvent[]>([]);
  const [filter, setFilter] = useState<'all' | 'upcoming' | 'past'>('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(collection(db, 'events'), orderBy('date', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      setEvents(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as ClubEvent)));
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  const filteredEvents = events.filter(event => {
    if (filter === 'upcoming') return event.isUpcoming;
    if (filter === 'past') return !event.isUpcoming;
    return true;
  });

  return (
    <div className="pt-32 pb-24 px-4 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <header className="mb-24 text-center">
          <div className="inline-flex items-center gap-2 bg-lions-gold/10 border border-lions-gold/20 px-4 py-1.5 rounded-full w-fit mb-6 mx-auto">
            <span className="text-[10px] uppercase font-bold text-lions-gold tracking-[0.3em]">The Legacy</span>
          </div>
          <h1 className="text-5xl md:text-8xl font-bold tracking-tight mb-8">
            Mission <span className="italic font-serif text-lions-gold">Timeline</span>
          </h1>
          
          <div className="flex justify-center flex-wrap gap-4 mt-12 bg-white/5 backdrop-blur-xl p-2 rounded-2xl border border-white/5 w-fit mx-auto">
            {['all', 'upcoming', 'past'].map((type) => (
              <button
                key={type}
                onClick={() => setFilter(type as any)}
                className={`px-8 py-3 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all ${
                  filter === type 
                  ? 'bg-lions-gold text-dark-bg shadow-xl scale-105' 
                  : 'text-white/40 hover:text-white'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </header>

        {loading ? (
          <div className="flex justify-center py-20">
            <div className="w-12 h-12 border-4 border-white/5 border-t-lions-gold rounded-full animate-spin"></div>
          </div>
        ) : (
          <div className="grid gap-16">
            {filteredEvents.map((event, i) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className={`flex flex-col ${i % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-12 group glass p-8 rounded-[4rem]`}
              >
                <div className="w-full lg:w-1/2 aspect-video overflow-hidden rounded-[3rem] shadow-2xl relative">
                  <img 
                    src={event.imageUrl || "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=2669&auto=format&fit=crop"} 
                    alt={event.title}
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                  />
                  {!event.isUpcoming && (
                    <div className="absolute top-8 left-8 bg-black/60 backdrop-blur-md px-6 py-2 rounded-xl border border-white/20 text-white text-[10px] uppercase tracking-widest font-bold">
                      Mission Completed
                    </div>
                  )}
                </div>

                <div className="w-full lg:w-1/2 flex flex-col justify-center px-4">
                  <div className="flex items-center space-x-6 mb-8">
                    <div className="w-16 h-16 rounded-2xl bg-lions-gold/10 flex items-center justify-center text-lions-gold border border-lions-gold/20">
                      <Calendar size={24} />
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-white mb-1">
                        {format(new Date(event.date), 'MMMM dd, yyyy')}
                      </div>
                      <div className="text-[10px] uppercase font-bold text-white/40 tracking-widest flex items-center">
                        <MapPin size={12} className="mr-2 text-lions-gold" />
                        {event.location}
                      </div>
                    </div>
                  </div>
                  
                  <h3 className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight group-hover:text-lions-gold transition-colors">
                    {event.title}
                  </h3>
                  
                  <p className="text-white/50 font-light leading-relaxed text-lg mb-8 italic">
                    {event.description}
                  </p>
                  
                  <div className="h-[1px] w-20 bg-lions-gold/30 group-hover:w-full transition-all duration-700"></div>
                </div>
              </motion.div>
            ))}
            
            {filteredEvents.length === 0 && (
              <div className="text-center py-20 glass rounded-[4rem]">
                <p className="text-white/30 italic text-xl">No missions found in this category.</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
