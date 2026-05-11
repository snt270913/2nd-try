import React, { useEffect, useState } from 'react';
import { collection, query, orderBy, onSnapshot, limit, where, doc } from 'firebase/firestore';
import { db } from '../firebase';
import { ClubEvent, Member, ClubStats, Announcement } from '../types';
import { motion } from 'motion/react';
import { ArrowRight, Calendar, MapPin, Users, Camera, Heart, Shield, BarChart3, Megaphone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Logo } from '../components/Logo';

export default function Home() {
  const [upcomingEvents, setUpcomingEvents] = useState<ClubEvent[]>([]);
  const [members, setMembers] = useState<Member[]>([]);
  const [stats, setStats] = useState<ClubStats | null>(null);
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);

  useEffect(() => {
    const eventsQuery = query(
      collection(db, 'events'),
      where('isUpcoming', '==', true),
      orderBy('date', 'asc'),
      limit(3)
    );
    const membersQuery = query(collection(db, 'members'), orderBy('order', 'asc'), limit(4));
    const announcementsQuery = query(collection(db, 'announcements'), orderBy('createdAt', 'desc'), limit(1));

    const unsubEvents = onSnapshot(eventsQuery, (snapshot) => {
      setUpcomingEvents(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as ClubEvent)));
    }, (err) => console.error(err));

    const unsubMembers = onSnapshot(membersQuery, (snapshot) => {
      setMembers(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Member)));
    }, (err) => console.error(err));

    const unsubAnnouncements = onSnapshot(announcementsQuery, (snapshot) => {
      setAnnouncements(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Announcement)));
    }, (err) => console.error(err));

    const unsubStats = onSnapshot(doc(db, 'settings', 'stats'), (snapshot) => {
      if (snapshot.exists()) {
        setStats(snapshot.data() as ClubStats);
      }
    });

    return () => {
      unsubEvents();
      unsubMembers();
      unsubAnnouncements();
      unsubStats();
    };
  }, []);

  const statsDisplay = [
    { label: 'Total People Served', value: stats?.peopleServed || '5,000+', icon: Heart },
    { label: 'Total Volunteers', value: stats?.volunteers || '100+', icon: Users },
    { label: 'Total Volunteer Hours', value: stats?.volunteerHours || '10,000+', icon: Calendar },
    { label: 'Total Funds Donated', value: stats?.fundsDonated || 'LKR 2M+', icon: BarChart3 },
  ];

  return (
    <div className="pt-20 min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Layer */}
        <div className="absolute inset-0 z-0">
          <motion.div 
            initial={{ scale: 1.1, opacity: 0 }}
            animate={{ scale: 1, opacity: 0.3 }}
            transition={{ duration: 2 }}
            className="w-full h-full"
          >
            <img 
              src="https://images.unsplash.com/photo-1544027993-37dbfe43562a?q=80&w=2670&auto=format&fit=crop" 
              alt="Hero Background" 
              className="w-full h-full object-cover"
            />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-b from-dark-bg/40 via-dark-bg/80 to-dark-bg"></div>
          
          {/* Animated Glows */}
          <div className="absolute top-1/4 -left-20 w-96 h-96 bg-lions-gold/10 blur-[120px] rounded-full animate-pulse"></div>
          <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-lions-gold/5 blur-[120px] rounded-full animate-pulse transition-all duration-[5000ms]"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
          <div className="space-y-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="flex justify-center mb-8"
            >
              <Logo size={120} showText={false} className="hover:scale-110 transition-transform duration-700" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="inline-flex items-center gap-3 bg-white/5 backdrop-blur-xl border border-white/10 px-6 py-2 rounded-full shadow-2xl"
            >
              <div className="w-2 h-2 rounded-full bg-lions-gold animate-ping"></div>
              <span className="text-[10px] sm:text-xs uppercase font-bold text-lions-gold tracking-[0.4em]">District 306 B1 • Kurunegala Apex Roar</span>
            </motion.div>

            <div className="space-y-6">
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.2 }}
                className="text-6xl md:text-9xl font-bold leading-[0.9] tracking-tighter"
              >
                WE SERVE <br/>
                <span className="italic font-serif text-lions-gold gold-text-glow">DISTINCTION</span>
              </motion.h1>
              
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 0.5 }}
                className="text-lg md:text-2xl text-white/50 max-w-2xl mx-auto font-light leading-relaxed italic"
              >
                Transforming communities through visionary leadership <br className="hidden md:block" /> and heart-led service missions.
              </motion.p>
            </div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-8"
            >
              <Link 
                to="/signup" 
                className="w-full sm:w-auto gold-gradient text-lions-blue px-12 py-6 rounded-[2rem] font-bold uppercase tracking-widest hover:scale-105 active:scale-95 transition-all shadow-[0_20px_50px_rgba(255,177,20,0.3)] text-sm"
              >
                Join the Pride
              </Link>
              <Link 
                to="/about" 
                className="w-full sm:w-auto bg-white/5 backdrop-blur-2xl border border-white/10 text-white px-12 py-6 rounded-[2rem] font-bold uppercase tracking-widest hover:bg-white/10 transition-all text-sm group"
              >
                <span>Discover Missions</span>
                <ArrowRight className="inline-block ml-3 group-hover:translate-x-2 transition-transform" size={18} />
              </Link>
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 opacity-30"
        >
          <span className="text-[8px] uppercase tracking-[0.5em] font-bold">Scroll</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-lions-gold to-transparent"></div>
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="py-20 relative">
        <div className="max-w-7xl mx-auto px-6">
          {announcements.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-16"
            >
              <Link to="/announcements" className="group">
                <div className="glass p-6 md:p-8 rounded-[2.5rem] border border-lions-gold/20 bg-lions-gold/5 flex flex-col md:flex-row items-center justify-between gap-6 hover:bg-lions-gold/10 transition-all duration-500">
                  <div className="flex items-center gap-6">
                    <div className="w-12 h-12 rounded-2xl bg-lions-gold/20 flex items-center justify-center text-lions-gold">
                      <Megaphone size={24} />
                    </div>
                    <div>
                      <span className="text-[10px] uppercase font-bold text-lions-gold tracking-[0.3em] block mb-1">Latest Announcement</span>
                      <h3 className="text-xl font-bold text-white group-hover:text-lions-gold transition-colors">{announcements[0].title}</h3>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 text-white/40 group-hover:text-white transition-colors">
                    <span className="text-[10px] font-bold uppercase tracking-widest">{announcements[0].date || 'Read More'}</span>
                    <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
                  </div>
                </div>
              </Link>
            </motion.div>
          )}

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-12">
            {statsDisplay.map((stat, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.8 }}
                className="glass p-8 sm:p-12 rounded-[3rem] text-center border-white/5 hover:border-lions-gold/20 transition-all duration-700 group relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-lions-gold/0 group-hover:bg-lions-gold/[0.02] transition-colors duration-700"></div>
                <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-2xl bg-lions-gold/10 flex items-center justify-center text-lions-gold mx-auto mb-8 group-hover:scale-110 transition-transform shadow-2xl">
                  <stat.icon size={28} />
                </div>
                <div className="text-3xl sm:text-5xl font-bold text-white mb-4 tracking-tighter group-hover:text-lions-gold transition-colors">{stat.value}</div>
                <div className="text-[10px] uppercase tracking-[0.4em] font-bold text-white/30 group-hover:text-white/50">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming Missions */}
      <section className="py-40 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-lions-gold/5 blur-[120px] rounded-full -z-10"></div>
        
        <div className="max-w-7xl mx-auto px-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8"
          >
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 bg-lions-gold/10 border border-lions-gold/20 px-3 py-1 rounded-full w-fit">
                <span className="w-1.5 h-1.5 rounded-full bg-lions-gold animate-pulse"></span>
                <span className="text-[10px] uppercase font-bold text-lions-gold tracking-[0.3em]">Upcoming Missions</span>
              </div>
              <h2 className="text-5xl md:text-7xl font-bold tracking-tight">Active <br/><span className="italic font-serif text-lions-gold">Engagement</span></h2>
            </div>
            <Link 
              to="/events" 
              className="group flex items-center gap-4 text-white/40 hover:text-lions-gold transition-colors text-xs font-bold uppercase tracking-[0.3em] pb-2 border-b border-white/5 hover:border-lions-gold/30"
            >
              <span>Explore All Missions</span>
              <ArrowRight className="group-hover:translate-x-2 transition-transform" size={16} />
            </Link>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-12">
            {upcomingEvents.length > 0 ? upcomingEvents.map((event, i) => (
              <motion.div 
                key={event.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.8 }}
                className="group relative"
              >
                <div className="absolute inset-0 bg-lions-gold/20 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 -z-10"></div>
                <div className="bg-white/5 backdrop-blur-3xl border border-white/10 rounded-[4rem] p-8 h-full flex flex-col hover:bg-white/10 transition-all duration-700 overflow-hidden shadow-2xl">
                  <div className="relative aspect-[4/5] rounded-[3rem] overflow-hidden mb-10 shadow-3xl">
                    <img 
                      src={event.imageUrl || "https://images.unsplash.com/photo-1544027993-37dbfe43562a?q=80&w=2670&auto=format&fit=crop"} 
                      alt={event.title}
                      className="w-full h-full object-cover transition-transform duration-[1.5s] group-hover:scale-110"
                    />
                    <div className="absolute top-8 left-8 bg-black/40 backdrop-blur-xl px-5 py-3 rounded-2xl border border-white/10 text-white text-center shadow-2xl">
                      <div className="text-2xl font-bold font-serif">{new Date(event.date).getDate()}</div>
                      <div className="text-[8px] uppercase tracking-[0.2em] font-bold text-lions-gold">
                        {new Date(event.date).toLocaleString('default', { month: 'short' })}
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex-grow space-y-6">
                    <h3 className="text-3xl font-bold text-white group-hover:text-lions-gold transition-colors leading-tight italic font-serif">
                      {event.title}
                    </h3>
                    
                    <div className="flex items-center gap-6 text-white/30 text-[10px] uppercase tracking-[0.2em] font-bold">
                      <div className="flex items-center gap-3">
                        <MapPin size={16} className="text-lions-gold/50" />
                        <span>{event.location}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )) : (
              <div className="col-span-3 text-center py-40 glass rounded-[6rem] border-dashed">
                <p className="text-white/20 italic text-2xl font-light">The council is preparing new missions. Check back soon.</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="py-60 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-t from-lions-blue/20 via-transparent to-transparent opacity-50"></div>
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[120%] aspect-square bg-lions-gold/5 blur-[150px] rounded-full"></div>
        </div>
        
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            <div className="inline-flex items-center gap-2 bg-lions-gold/10 border border-lions-gold/20 px-4 py-2 rounded-full mb-12">
              <Shield size={14} className="text-lions-gold" />
              <span className="text-[10px] uppercase font-bold text-lions-gold tracking-[0.4em]">Become a Lion</span>
            </div>
            
            <h2 className="text-6xl md:text-9xl font-bold mb-12 tracking-tighter leading-none">
              READY TO <br/>
              <span className="italic font-serif text-white/10 group-hover:text-lions-gold transition-colors duration-1000">ROAR?</span>
            </h2>
            
            <p className="text-white/40 text-xl font-light mb-16 leading-relaxed italic max-w-2xl mx-auto border-x border-white/5 px-12 py-4">
              Step into the spotlight of humanitarian distinction. Join the Lions Club of Kurunegala and steer the future of community service.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-10">
              <a 
                href="mailto:lionsapexroar@gmail.com" 
                className="gold-gradient text-lions-blue px-16 py-7 rounded-[2.5rem] font-bold uppercase tracking-[0.3em] shadow-[0_30px_60px_rgba(255,177,20,0.3)] hover:scale-105 active:scale-95 transition-all text-xs"
              >
                Summon the Pride
              </a>
            </div>
          </motion.div>
        </div>
      </section>
      
      <footer className="py-12 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-white/30 text-[10px] uppercase tracking-[0.4em] font-bold">
            &copy; {new Date().getFullYear()} Lions Kurunegala Apex Roar
          </div>
          <div className="flex items-center gap-4">
            <div className="bg-emerald-500/10 border border-emerald-500/20 px-4 py-2 rounded-full flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-400">Firebase Live</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
