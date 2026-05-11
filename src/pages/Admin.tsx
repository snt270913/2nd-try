import React, { useState, useEffect, useCallback } from 'react';
import { 
  collection, 
  addDoc, 
  updateDoc, 
  setDoc,
  deleteDoc, 
  doc, 
  onSnapshot, 
  query, 
  orderBy, 
  Timestamp,
  serverTimestamp 
} from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { db, storage } from '../firebase';
import { Member, ClubEvent, GalleryItem, Project, ClubStats, Announcement, Officer } from '../types';
import { 
  Users, 
  Calendar, 
  Camera, 
  Plus, 
  Trash2, 
  Edit, 
  Save, 
  X, 
  Upload,
  CheckCircle2,
  AlertCircle,
  Shield,
  LayoutDashboard,
  BarChart3,
  ArrowRight,
  Megaphone,
  UserCheck
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useDropzone } from 'react-dropzone';
import imageCompression from 'browser-image-compression';

type Tab = 'members' | 'events' | 'gallery' | 'projects' | 'stats' | 'announcements' | 'officers';

export default function Admin() {
  const [activeTab, setActiveTab] = useState<Tab>('members');
  const [members, setMembers] = useState<Member[]>([]);
  const [events, setEvents] = useState<ClubEvent[]>([]);
  const [gallery, setGallery] = useState<GalleryItem[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [officers, setOfficers] = useState<Officer[]>([]);
  const [stats, setStats] = useState<ClubStats | null>(null);
  
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState<any>({});
  const [imageFile, setImageFile] = useState<File | null>(null);

  useEffect(() => {
    const unsubMembers = onSnapshot(query(collection(db, 'members'), orderBy('order', 'asc')), (s) => 
      setMembers(s.docs.map(d => ({ id: d.id, ...d.data() } as Member))));
    const unsubEvents = onSnapshot(query(collection(db, 'events'), orderBy('date', 'desc')), (s) => 
      setEvents(s.docs.map(d => ({ id: d.id, ...d.data() } as ClubEvent))));
    const unsubGallery = onSnapshot(query(collection(db, 'gallery'), orderBy('createdAt', 'desc')), (s) => 
      setGallery(s.docs.map(d => ({ id: d.id, ...d.data() } as GalleryItem))));
    const unsubProjects = onSnapshot(query(collection(db, 'projects'), orderBy('createdAt', 'desc')), (s) =>
      setProjects(s.docs.map(d => ({ id: d.id, ...d.data() } as Project))));
    const unsubAnnouncements = onSnapshot(query(collection(db, 'announcements'), orderBy('createdAt', 'desc')), (s) =>
      setAnnouncements(s.docs.map(d => ({ id: d.id, ...d.data() } as Announcement))));
    const unsubOfficers = onSnapshot(query(collection(db, 'officers'), orderBy('createdAt', 'desc')), (s) =>
      setOfficers(s.docs.map(d => ({ id: d.id, ...d.data() } as Officer))));
    const unsubStats = onSnapshot(doc(db, 'settings', 'stats'), (s) => {
      if (s.exists()) setStats(s.data() as ClubStats);
    });

    return () => {
      unsubMembers();
      unsubEvents();
      unsubGallery();
      unsubProjects();
      unsubAnnouncements();
      unsubOfficers();
      unsubStats();
    };
  }, []);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    if (acceptedFiles.length > 0) {
      setImageFile(acceptedFiles[0]);
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'image/*': [] },
    multiple: false
  });

  const handleImageUpload = async (file: File, path: string) => {
    // Compression options
    const options = {
      maxSizeMB: 1,
      maxWidthOrHeight: 1920,
      useWebWorker: true,
    };

    try {
      console.log(`Original size: ${(file.size / 1024 / 1024).toFixed(2)} MB`);
      const compressedFile = await imageCompression(file, options);
      console.log(`Compressed size: ${(compressedFile.size / 1024 / 1024).toFixed(2)} MB`);
      
      const storageRef = ref(storage, `${path}/${Date.now()}_${compressedFile.name}`);
      const snapshot = await uploadBytes(storageRef, compressedFile);
      return getDownloadURL(snapshot.ref);
    } catch (error) {
      console.error('Image compression or upload failed:', error);
      throw error;
    }
  };

  const handleSave = async () => {
    setLoading(true);
    try {
      let finalData = { ...formData };
      if (imageFile) {
        const url = await handleImageUpload(imageFile, activeTab);
        finalData.imageUrl = url;
      }

      if (activeTab === 'members') {
        const memberData = {
          ...finalData,
          order: Number(finalData.order) || 0
        };
        if (editingId) await updateDoc(doc(db, 'members', editingId), memberData);
        else await addDoc(collection(db, 'members'), memberData);
      } else if (activeTab === 'events') {
        const eventData = {
          ...finalData,
          isUpcoming: Boolean(finalData.isUpcoming),
          createdAt: serverTimestamp()
        };
        if (editingId) await updateDoc(doc(db, 'events', editingId), eventData);
        else await addDoc(collection(db, 'events'), eventData);
      } else if (activeTab === 'gallery') {
        const galleryData = {
          ...finalData,
          createdAt: serverTimestamp()
        };
        if (editingId) await updateDoc(doc(db, 'gallery', editingId), galleryData);
        else await addDoc(collection(db, 'gallery'), galleryData);
      } else if (activeTab === 'projects') {
        const projectData = {
          ...finalData,
          createdAt: serverTimestamp()
        };
        if (editingId) await updateDoc(doc(db, 'projects', editingId), projectData);
        else await addDoc(collection(db, 'projects'), projectData);
      } else if (activeTab === 'announcements') {
        const annData = {
          ...finalData,
          createdAt: serverTimestamp()
        };
        if (editingId) await updateDoc(doc(db, 'announcements', editingId), annData);
        else await addDoc(collection(db, 'announcements'), annData);
      } else if (activeTab === 'officers') {
        const offData = {
          ...finalData,
          createdAt: serverTimestamp()
        };
        if (editingId) await updateDoc(doc(db, 'officers', editingId), offData);
        else await addDoc(collection(db, 'officers'), offData);
      } else if (activeTab === 'stats') {
        await setDoc(doc(db, 'settings', 'stats'), finalData, { merge: true });
      }

      resetForm();
    } catch (err) {
      console.error(err);
      alert('Error saving data. Check permissions.');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Are you sure?')) return;
    try {
      await deleteDoc(doc(db, activeTab, id));
    } catch (err) {
      console.error(err);
      alert('Permission denied.');
    }
  };

  const resetForm = () => {
    setEditingId(null);
    setIsAdding(false);
    setFormData({});
    setImageFile(null);
  };

  const startEdit = (item: any) => {
    setEditingId(item.id);
    setFormData(item);
    setIsAdding(true);
  };

  return (
    <div className="pt-32 pb-24 px-4 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <header className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div>
            <div className="inline-flex items-center gap-2 bg-lions-gold/10 border border-lions-gold/20 px-4 py-1.5 rounded-full w-fit mb-4">
              <Shield size={12} className="text-lions-gold" />
              <span className="text-[10px] uppercase font-bold text-lions-gold tracking-[0.3em]">Authorized Access Only</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-2">Command <span className="italic font-serif text-lions-gold">Center</span></h1>
            <p className="text-white/40 uppercase tracking-[0.2em] text-[10px] font-bold">Lions Kurunegala Management Portal</p>
          </div>
          
          <div className="bg-white/5 backdrop-blur-2xl p-2 rounded-3xl flex border border-white/10 shadow-2xl overflow-x-auto max-w-full no-scrollbar">
            {[
              { id: 'announcements', icon: Megaphone, label: 'Announcements' },
              { id: 'events', icon: Calendar, label: 'Events' },
              { id: 'projects', icon: LayoutDashboard, label: 'Projects' },
              { id: 'officers', icon: UserCheck, label: 'Officers' },
              { id: 'members', icon: Users, label: 'Pride' },
              { id: 'gallery', icon: Camera, label: 'Memory' },
              { id: 'stats', icon: BarChart3, label: 'Settings' },
            ].map((t) => (
              <button
                key={t.id}
                onClick={() => { setActiveTab(t.id as Tab); resetForm(); }}
                className={`flex items-center space-x-2 px-6 py-3 rounded-2xl transition-all text-[10px] font-bold uppercase tracking-widest flex-shrink-0 ${
                  activeTab === t.id ? 'bg-lions-gold text-dark-bg shadow-lg' : 'text-white/40 hover:text-white'
                }`}
              >
                <t.icon size={16} />
                <span className="hidden sm:inline">{t.label}</span>
              </button>
            ))}
          </div>
        </header>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* List Column */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex justify-between items-center mb-10">
              <h2 className="text-2xl font-bold text-white tracking-tight">
                {activeTab === 'stats' ? 'Global Metrics' : `Active ${activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}`}
              </h2>
              {!isAdding && activeTab !== 'stats' && (
                <button
                  onClick={() => setIsAdding(true)}
                  className="bg-lions-gold text-dark-bg p-4 rounded-2xl shadow-[0_0_20px_rgba(255,177,20,0.3)] hover:scale-110 transition-all active:scale-95"
                >
                  <Plus size={24} />
                </button>
              )}
            </div>

            {activeTab === 'stats' ? (
              <div className="glass p-12 rounded-[3.5rem] border border-white/10 space-y-10">
                <div className="grid md:grid-cols-2 gap-8">
                  {[
                    { key: 'peopleServed', label: 'Total People Served', icon: Users },
                    { key: 'volunteers', label: 'Total Volunteers', icon: Shield },
                    { key: 'volunteerHours', label: 'Total Volunteer Hours', icon: Calendar },
                    { key: 'fundsDonated', label: 'Total Funds Donated', icon: ArrowRight },
                  ].map((field) => (
                    <div key={field.key} className="space-y-4">
                      <label className="text-[10px] uppercase font-bold text-white/40 tracking-widest flex items-center gap-2">
                        <field.icon size={12} className="text-lions-gold" />
                        {field.label}
                      </label>
                      <input
                        type="text"
                        value={formData[field.key] || stats?.[field.key as keyof ClubStats] || ''}
                        onChange={(e) => setFormData({ ...formData, [field.key]: e.target.value })}
                        onFocus={() => { if (!formData[field.key]) setFormData({ ...formData, ...stats }); }}
                        className="w-full bg-white/5 border border-white/5 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-lions-gold/30 outline-none transition-all text-white placeholder:text-white/10"
                        placeholder="e.g. 5,000+"
                      />
                    </div>
                  ))}
                </div>
                <button
                  onClick={handleSave}
                  disabled={loading}
                  className="w-full gold-gradient text-lions-blue py-6 rounded-2xl font-bold uppercase tracking-[0.3em] shadow-[0_0_40px_rgba(255,177,20,0.2)] hover:brightness-110 transition-all text-xs"
                >
                  {loading ? 'Processing...' : 'Synchronize Metrics'}
                </button>
              </div>
            ) : (
              <div className="grid gap-6">
                {(activeTab === 'members' ? members : activeTab === 'events' ? events : activeTab === 'projects' ? projects : activeTab === 'announcements' ? announcements : activeTab === 'officers' ? officers : gallery).map((item: any) => (
                <motion.div
                  layout
                  key={item.id}
                  className="bg-white/5 backdrop-blur-xl p-6 rounded-[2.5rem] border border-white/5 flex items-center justify-between group hover:bg-white/10 transition-all duration-500"
                >
                  <div className="flex items-center space-x-6">
                    {activeTab !== 'announcements' && (
                      <div className="w-20 h-20 rounded-[1.5rem] overflow-hidden bg-white/5 flex-shrink-0 border border-white/10 group-hover:scale-105 transition-transform duration-500">
                        <img src={item.imageUrl || "https://placehold.co/100x100?text=No+Img"} className="w-full h-full object-cover" />
                      </div>
                    )}
                    <div>
                      <h4 className="text-xl font-bold text-white mb-1">{item.header || item.name || item.title || 'Untitled'}</h4>
                      <p className="text-[10px] uppercase font-bold text-lions-gold tracking-widest opacity-60">{item.role || item.location || item.category || 'General'}</p>
                    </div>
                  </div>
                  <div className="flex space-x-2 opacity-0 group-hover:opacity-100 transition-all translate-x-4 group-hover:translate-x-0">
                    <button onClick={() => startEdit(item)} className="p-4 bg-white/5 hover:bg-white/10 text-white/50 hover:text-white rounded-2xl transition-all border border-white/5">
                      <Edit size={20} />
                    </button>
                    <button onClick={() => handleDelete(item.id)} className="p-4 bg-white/5 hover:bg-red-500/20 text-white/50 hover:text-red-400 rounded-2xl transition-all border border-white/5">
                      <Trash2 size={20} />
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>

          {/* Form Column */}
          <div className="lg:col-span-1">
            <AnimatePresence mode="wait">
              {isAdding ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="bg-white/5 backdrop-blur-3xl p-8 rounded-[3.5rem] border border-white/10 shadow-2xl sticky top-32"
                >
                  <div className="flex justify-between items-center mb-10">
                    <h3 className="text-2xl font-bold text-white tracking-tight">{editingId ? 'Modify' : 'Initialize'}</h3>
                    <button onClick={resetForm} className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/30 hover:text-white hover:bg-white/10 transition-all">
                      <X size={20} />
                    </button>
                  </div>

                  <div className="space-y-8">
                    <div>
                      <div 
                        {...getRootProps()}
                        className={`relative group overflow-hidden rounded-[2rem] border-2 border-dashed transition-all cursor-pointer ${
                          isDragActive ? 'border-lions-gold bg-lions-gold/10' : 'border-white/10 bg-white/5 hover:border-lions-gold/40 hover:bg-lions-gold/5'
                        }`}
                      >
                        <input {...getInputProps()} />
                        <div className="w-full h-48 flex flex-col items-center justify-center text-white/20 transition-all group-hover:text-lions-gold">
                          {imageFile ? (
                            <div className="text-center p-6">
                              <CheckCircle2 size={40} className="text-lions-gold mx-auto mb-4" />
                              <p className="text-[10px] uppercase font-bold tracking-widest truncate max-w-[200px]">{imageFile.name}</p>
                            </div>
                          ) : formData.imageUrl ? (
                            <img src={formData.imageUrl} className="w-full h-full object-cover" />
                          ) : (
                            <>
                              <Upload size={40} className="mb-4" />
                              <span className="text-[10px] font-bold uppercase tracking-[0.2em]">{isDragActive ? 'Drop Asset' : 'Select or Drop Asset'}</span>
                            </>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Common Fields */}
                    <div className="space-y-4">
                      <div>
                        <label className="block text-[10px] uppercase font-bold text-white/30 tracking-[0.3em] mb-3 ml-2">Identities</label>
                        <input
                          type="text"
                          value={formData.name || formData.title || ''}
                          onChange={(e) => setFormData({ ...formData, [ (activeTab === 'members' || activeTab === 'officers') ? 'name' : 'title']: e.target.value })}
                          className="w-full bg-white/5 border border-white/5 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-lions-gold/30 outline-none transition-all text-white font-medium placeholder:text-white/10"
                          placeholder={(activeTab === 'members' || activeTab === 'officers') ? 'Name' : 'Title'}
                        />
                      </div>

                      {activeTab === 'announcements' && (
                        <div className="space-y-4">
                          <input
                             type="date"
                             value={formData.date || ''}
                             onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                             className="w-full bg-white/5 border border-white/5 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-lions-gold/30 outline-none transition-all text-white"
                          />
                          <textarea
                            placeholder="Announcement Content"
                            value={formData.content || ''}
                            onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                            className="w-full bg-white/5 border border-white/5 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-lions-gold/30 outline-none transition-all text-white placeholder:text-white/10 min-h-[160px] resize-none"
                          />
                        </div>
                      )}

                      {activeTab === 'officers' && (
                        <div className="space-y-4">
                          <input
                            type="text"
                            placeholder="Designation / Role"
                            value={formData.role || ''}
                            onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                            className="w-full bg-white/5 border border-white/5 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-lions-gold/30 outline-none transition-all text-white placeholder:text-white/10"
                          />
                          <input
                            type="text"
                            placeholder="Service Year (e.g. 2024/25)"
                            value={formData.year || ''}
                            onChange={(e) => setFormData({ ...formData, year: e.target.value })}
                            className="w-full bg-white/5 border border-white/5 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-lions-gold/30 outline-none transition-all text-white placeholder:text-white/10"
                          />
                        </div>
                      )}

                      {activeTab === 'members' && (
                        <div className="space-y-4">
                          <input
                            type="text"
                            placeholder="Council Role"
                            value={formData.role || ''}
                            onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                            className="w-full bg-white/5 border border-white/5 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-lions-gold/30 outline-none transition-all text-white placeholder:text-white/10"
                          />
                          <input
                            type="number"
                            placeholder="Hierarchy Order"
                            value={formData.order || ''}
                            onChange={(e) => setFormData({ ...formData, order: e.target.value })}
                            className="w-full bg-white/5 border border-white/5 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-lions-gold/30 outline-none transition-all text-white placeholder:text-white/10"
                          />
                          <textarea
                            placeholder="Brief Bio"
                            value={formData.bio || ''}
                            onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                            className="w-full bg-white/5 border border-white/5 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-lions-gold/30 outline-none transition-all text-white placeholder:text-white/10 min-h-[120px] resize-none"
                          />
                        </div>
                      )}

                      {activeTab === 'events' && (
                        <div className="space-y-4">
                          <input
                            type="datetime-local"
                            value={formData.date || ''}
                            onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                            className="w-full bg-white/5 border border-white/5 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-lions-gold/30 outline-none transition-all text-white"
                          />
                          <input
                            type="text"
                            placeholder="Coordinates / Location"
                            value={formData.location || ''}
                            onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                            className="w-full bg-white/5 border border-white/5 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-lions-gold/30 outline-none transition-all text-white placeholder:text-white/10"
                          />
                          <div className="flex items-center space-x-4 px-2 py-2">
                            <input
                              type="checkbox"
                              id="isUpcoming"
                              checked={formData.isUpcoming || false}
                              onChange={(e) => setFormData({ ...formData, isUpcoming: e.target.checked })}
                              className="w-6 h-6 rounded-lg bg-white/5 border-white/10 accent-lions-gold cursor-pointer"
                            />
                            <label htmlFor="isUpcoming" className="text-[10px] font-bold uppercase tracking-widest text-white/40 cursor-pointer">Active Mission</label>
                          </div>
                          <textarea
                            placeholder="Mission Brief"
                            value={formData.description || ''}
                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                            className="w-full bg-white/5 border border-white/5 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-lions-gold/30 outline-none transition-all text-white placeholder:text-white/10 min-h-[120px] resize-none"
                          />
                        </div>
                      )}

                      {activeTab === 'projects' && (
                        <div className="space-y-4">
                          <input
                            type="text"
                            placeholder="Project Category (e.g. Healthcare, Education)"
                            value={formData.category || ''}
                            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                            className="w-full bg-white/5 border border-white/5 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-lions-gold/30 outline-none transition-all text-white placeholder:text-white/10"
                          />
                          <input
                            type="text"
                            placeholder="Impact Metric (e.g. 500+ families)"
                            value={formData.impact || ''}
                            onChange={(e) => setFormData({ ...formData, impact: e.target.value })}
                            className="w-full bg-white/5 border border-white/5 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-lions-gold/30 outline-none transition-all text-white placeholder:text-white/10"
                          />
                          <textarea
                            placeholder="Project Roadmap"
                            value={formData.description || ''}
                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                            className="w-full bg-white/5 border border-white/5 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-lions-gold/30 outline-none transition-all text-white placeholder:text-white/10 min-h-[120px] resize-none"
                          />
                        </div>
                      )}

                      {activeTab === 'gallery' && (
                        <div className="space-y-4">
                          <input
                            type="text"
                            placeholder="Collection Category"
                            value={formData.category || ''}
                            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                            className="w-full bg-white/5 border border-white/5 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-lions-gold/30 outline-none transition-all text-white placeholder:text-white/10"
                          />
                          <textarea
                            placeholder="Visual Commentary"
                            value={formData.description || ''}
                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                            className="w-full bg-white/5 border border-white/5 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-lions-gold/30 outline-none transition-all text-white placeholder:text-white/10 min-h-[120px] resize-none"
                          />
                        </div>
                      )}
                    </div>

                    <button
                      onClick={handleSave}
                      disabled={loading}
                      className="w-full gold-gradient text-lions-blue py-5 rounded-2xl font-bold uppercase tracking-[0.3em] shadow-[0_0_30px_rgba(255,177,20,0.2)] hover:brightness-110 active:scale-[0.98] transition-all disabled:opacity-50 text-xs"
                    >
                      {loading ? 'Encrypting Data...' : 'Commit to Record'}
                    </button>
                  </div>
                </motion.div>
              ) : (
                <div className="text-center py-32 glass rounded-[4rem]">
                  <div className="w-24 h-24 rounded-full border-2 border-dashed border-white/10 mx-auto mb-8 flex items-center justify-center text-white/10 group">
                    <Plus size={40} className="group-hover:scale-110 transition-transform" />
                  </div>
                  <p className="text-white/20 font-bold uppercase tracking-[0.3em] text-[10px] max-w-[200px] mx-auto leading-relaxed">Select a record to modify or initialize a legacy entry.</p>
                </div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
