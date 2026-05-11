import React from 'react';
import { motion } from 'motion/react';
import { Shield, Target, Heart, Award, Sparkles } from 'lucide-react';

export default function About() {
  const values = [
    { 
      title: 'Integrity', 
      desc: 'Executing every mission with unwavering ethical standards and transparency.', 
      icon: Shield 
    },
    { 
      title: 'Vision', 
      desc: 'Identifying the most critical community needs and pioneering sustainable solutions.', 
      icon: Target 
    },
    { 
      title: 'Compassion', 
      desc: 'Serving the marginalized and underserved with genuine empathy and dedication.', 
      icon: Heart 
    },
    { 
      title: 'Excellence', 
      desc: 'Maintaining the highest quality of service across all humanitarian projects.', 
      icon: Award 
    }
  ];

  return (
    <div className="pt-32 pb-24 px-4 min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Story Section */}
        <header className="mb-32">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col lg:flex-row items-center gap-20"
          >
            <div className="lg:w-1/2 space-y-10">
              <div className="inline-flex items-center gap-2 bg-lions-gold/10 border border-lions-gold/20 px-4 py-1.5 rounded-full w-fit">
                <Sparkles size={14} className="text-lions-gold" />
                <span className="text-[10px] uppercase font-bold text-lions-gold tracking-[0.3em]">Our Legacy</span>
              </div>
              <h1 className="text-6xl md:text-8xl font-bold tracking-tight leading-[0.9]">
                Serving with <br />
                <span className="italic font-serif text-lions-gold">Distinction</span>
              </h1>
              <p className="text-white/40 text-xl font-light leading-relaxed italic max-w-xl border-l border-lions-gold/20 pl-8">
                Lions Club of Kurunegala stands as a beacon of humanitarian excellence, committed to empowering the community through visionary service.
              </p>
            </div>
            
            <div className="lg:w-1/2 relative">
              <div className="absolute inset-0 bg-lions-gold/20 blur-[120px] rounded-full -z-10" />
              <div className="glass p-6 rounded-[5rem] border border-white/10 rotate-3 hover:rotate-0 transition-transform duration-700">
                <img 
                  src="https://images.unsplash.com/photo-1543326727-cf6c39e8f84c?q=80&w=2670&auto=format&fit=crop" 
                  alt="Lions in Action"
                  className="rounded-[4rem] shadow-3xl"
                />
              </div>
            </div>
          </motion.div>
        </header>

        {/* Vision & Mission */}
        <section className="grid md:grid-cols-2 gap-12 mb-32">
          <motion.div 
            whileInView={{ opacity: 1, scale: 1 }}
            initial={{ opacity: 0, scale: 0.9 }}
            className="glass p-16 rounded-[4rem] border border-lions-gold/10 relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 p-8 text-lions-gold/20 group-hover:text-lions-gold/40 transition-colors">
              <Target size={80} />
            </div>
            <h2 className="text-4xl font-bold mb-8 italic font-serif text-lions-gold">Our Vision</h2>
            <p className="text-white/40 text-lg font-light leading-relaxed italic">
              To be the premier global leader in community and humanitarian service, fostering a spirit of understanding among all people.
            </p>
          </motion.div>

          <motion.div 
            whileInView={{ opacity: 1, scale: 1 }}
            initial={{ opacity: 0, scale: 0.9 }}
            className="glass p-16 rounded-[4rem] border border-white/10 relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 p-8 text-white/5 group-hover:text-white/10 transition-colors">
              <Shield size={80} />
            </div>
            <h2 className="text-4xl font-bold mb-8">Our Mission</h2>
            <p className="text-white/40 text-lg font-light leading-relaxed italic">
              Empowering volunteers to serve their communities, meet humanitarian needs, and promote world peace through Lions Clubs.
            </p>
          </motion.div>
        </section>

        {/* Values Grid */}
        <section>
          <div className="text-center mb-20">
            <h3 className="text-[10px] uppercase font-bold text-lions-gold tracking-[0.4em] mb-4">Core Principles</h3>
            <h4 className="text-4xl md:text-6xl font-bold">The Lions <span className="italic font-serif text-white/20">Standard</span></h4>
          </div>
          
          <div className="grid md:grid-cols-4 gap-8">
            {values.map((v, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="glass p-10 rounded-[3rem] border border-white/5 hover:bg-lions-gold/5 hover:border-lions-gold/20 transition-all duration-500 text-center group"
              >
                <div className="w-16 h-16 gold-gradient rounded-2xl mx-auto mb-8 flex items-center justify-center text-lions-blue shadow-xl">
                  <v.icon size={32} />
                </div>
                <h5 className="text-xl font-bold mb-4 group-hover:text-lions-gold transition-colors">{v.title}</h5>
                <p className="text-white/30 text-sm font-light leading-relaxed italic">
                  {v.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
