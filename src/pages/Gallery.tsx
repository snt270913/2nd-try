import React, { useEffect, useState } from 'react';
import { collection, query, orderBy, onSnapshot } from 'firebase/firestore';
import { db } from '../firebase';
import { GalleryItem } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { Search, X, Maximize2 } from 'lucide-react';

export default function Gallery() {
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);
  const [activeCategory, setActiveCategory] = useState('All');

  useEffect(() => {
    const q = query(collection(db, 'gallery'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      setItems(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as GalleryItem)));
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  const categories = ['All', ...Array.from(new Set(items.map(item => item.category).filter(Boolean)))];
  
  const filteredItems = activeCategory === 'All' 
    ? items 
    : items.filter(item => item.category === activeCategory);

  return (
    <div className="pt-32 pb-24 px-4 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <header className="mb-24 text-center">
          <div className="inline-flex items-center gap-2 bg-lions-gold/10 border border-lions-gold/20 px-4 py-1.5 rounded-full w-fit mb-6 mx-auto">
            <span className="text-[10px] uppercase font-bold text-lions-gold tracking-[0.3em]">The Vision</span>
          </div>
          <h1 className="text-5xl md:text-8xl font-bold tracking-tight mb-8">
            Lions <span className="italic font-serif text-lions-gold">Witness</span>
          </h1>
          
          <div className="flex justify-center flex-wrap gap-4 mt-6">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat as string)}
                className={`px-8 py-2 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all ${
                  activeCategory === cat 
                  ? 'bg-lions-gold text-dark-bg shadow-xl' 
                  : 'bg-white/5 text-white/40 border border-white/5 hover:bg-white/10 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </header>

        {loading ? (
          <div className="flex justify-center py-20">
            <div className="w-12 h-12 border-4 border-white/5 border-t-lions-gold rounded-full animate-spin"></div>
          </div>
        ) : (
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-8 space-y-8">
            <AnimatePresence mode="popLayout">
              {filteredItems.map((item, i) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.5, delay: i * 0.05 }}
                  className="break-inside-avoid group cursor-pointer"
                  onClick={() => setSelectedItem(item)}
                >
                  <div className="relative overflow-hidden rounded-[2.5rem] shadow-xl group-hover:shadow-2xl transition-all duration-500 glass p-3">
                    <img 
                      src={item.imageUrl} 
                      alt={item.title || "Gallery Item"}
                      className="w-full rounded-[2rem] transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-4 rounded-[2rem] bg-dark-bg/60 backdrop-blur-md opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center p-8 text-center border border-white/10">
                      <div className="w-12 h-12 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white mb-4 scale-0 group-hover:scale-100 transition-transform duration-500 delay-100 shadow-[0_0_20px_rgba(255,255,255,0.1)]">
                        <Maximize2 size={20} />
                      </div>
                      <h4 className="text-white font-serif italic text-xl mb-1">{item.title}</h4>
                      <p className="text-lions-gold text-[10px] uppercase tracking-widest font-bold">{item.category}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}

        {/* Lightbox */}
        <AnimatePresence>
          {selectedItem && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[100] bg-dark-bg/95 backdrop-blur-3xl flex items-center justify-center p-4 md:p-10"
              onClick={() => setSelectedItem(null)}
            >
              <button 
                className="absolute top-10 right-10 text-white/50 hover:text-white transition-colors"
                onClick={() => setSelectedItem(null)}
              >
                <X size={40} />
              </button>
              
              <div className="max-w-5xl w-full flex flex-col items-center gap-8" onClick={e => e.stopPropagation()}>
                <motion.img
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  src={selectedItem.imageUrl}
                  alt={selectedItem.title}
                  className="max-h-[70vh] w-auto rounded-[3rem] shadow-[0_0_100px_rgba(0,0,0,0.5)] border border-white/10"
                />
                <div className="text-center text-white p-8 glass rounded-[3rem] max-w-2xl">
                  <h2 className="text-3xl md:text-5xl font-bold mb-4 tracking-tight tracking-tight italic font-serif text-lions-gold">{selectedItem.title}</h2>
                  <p className="text-white/60 tracking-widest uppercase text-xs font-bold mb-6">{selectedItem.category}</p>
                  <p className="text-white/50 italic font-light leading-relaxed">{selectedItem.description}</p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
