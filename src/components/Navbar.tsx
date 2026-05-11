import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { auth } from '../firebase';
import { Menu, X, Shield, LogIn, UserPlus, LogOut } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useAuth } from '../hooks/useAuth';
import { Logo } from './Logo';

export const Navbar = () => {
  const [isOpen, setIsOpen] = React.useState(false);
  const [isScrolled, setIsScrolled] = React.useState(false);
  const location = useLocation();
  const { user, isAdmin, logout } = useAuth();

  React.useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Projects', path: '/projects' },
    { name: 'Announcements', path: '/announcements' },
    { name: 'Events', path: '/events' },
    { name: 'Officers', path: '/officers' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-500 ${
      isScrolled ? 'py-4' : 'py-8'
    }`}>
      <div className="max-w-7xl mx-auto px-6">
        <div className={`glass rounded-[2rem] border border-white/10 px-8 py-3 flex items-center justify-between transition-all duration-500 shadow-2xl relative overflow-hidden ${
          isScrolled ? 'bg-dark-bg/80 backdrop-blur-3xl border-white/20' : 'bg-white/5 backdrop-blur-xl'
        }`}>
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-4 group z-10">
            <Logo size={44} showText={true} />
          </Link>

          {/* Desktop Nav - Centered */}
          <div className="hidden lg:flex items-center bg-white/5 rounded-2xl p-1 border border-white/5">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`px-5 py-2 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all relative group/item ${
                  location.pathname === link.path 
                    ? 'text-lions-gold' 
                    : 'text-white/40 hover:text-white'
                }`}
              >
                {location.pathname === link.path && (
                  <motion.div 
                    layoutId="nav-pill"
                    className="absolute inset-0 bg-white/10 rounded-xl"
                    transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                  />
                )}
                <span className="relative z-10">{link.name}</span>
              </Link>
            ))}
          </div>

          {/* Auth Buttons - Right Side */}
          <div className="hidden lg:flex items-center space-x-3 z-10">
            {user ? (
              <>
                {isAdmin && (
                  <Link 
                    to="/admin" 
                    className="p-3 bg-lions-gold/10 text-lions-gold hover:bg-lions-gold hover:text-dark-bg rounded-xl transition-all border border-lions-gold/20 shadow-lg shadow-lions-gold/5"
                    title="Portal"
                  >
                    <Shield size={18} />
                  </Link>
                )}
                <button
                  onClick={() => logout()}
                  className="flex items-center space-x-3 bg-white/5 hover:bg-red-500/10 text-white/40 hover:text-red-400 px-6 py-3 rounded-xl border border-white/5 transition-all text-xs font-bold uppercase tracking-widest"
                >
                  <LogOut size={14} />
                  <span>Exit</span>
                </button>
              </>
            ) : (
              <div className="flex items-center gap-3">
                <Link 
                  to="/login" 
                  className="px-6 py-3 text-white/40 hover:text-white transition-all text-[10px] font-bold uppercase tracking-widest"
                >
                  Member LogIn
                </Link>
                <Link 
                  to="/signup" 
                  className="px-6 py-3 bg-lions-gold text-lions-blue rounded-2xl font-black uppercase tracking-widest text-[10px] shadow-2xl shadow-lions-gold/30 hover:scale-105 active:scale-95 transition-all"
                >
                  Sign Up
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 text-lions-gold hover:bg-lions-gold/10 rounded-xl transition-all"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="lg:hidden fixed inset-x-0 top-32 px-6"
          >
            <div className="glass rounded-[3rem] border border-white/10 p-8 shadow-3xl overflow-hidden relative">
              <div className="absolute top-0 right-0 w-32 h-32 bg-lions-gold/10 blur-3xl -z-10" />
              <div className="flex flex-col space-y-2">
                {navLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={() => setIsOpen(false)}
                    className={`px-6 py-4 rounded-2xl text-sm font-bold uppercase tracking-widest transition-all ${
                      location.pathname === link.path 
                        ? 'bg-lions-gold text-lions-blue' 
                        : 'text-white/60 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    {link.name}
                  </Link>
                ))}
                
                <div className="pt-6 mt-6 border-t border-white/10 flex flex-col space-y-4">
                  {!user && (
                    <>
                      <Link 
                        to="/login"
                        onClick={() => setIsOpen(false)}
                        className="flex items-center justify-center space-x-2 text-white/60 py-4"
                      >
                        <LogIn size={18} />
                        <span className="font-bold uppercase tracking-widest text-xs">Login</span>
                      </Link>
                      <Link 
                        to="/signup"
                        onClick={() => setIsOpen(false)}
                        className="flex items-center justify-center space-x-2 bg-lions-gold text-lions-blue py-5 rounded-2xl font-bold uppercase tracking-widest text-xs shadow-xl"
                      >
                        <UserPlus size={18} />
                        <span>Join Pride</span>
                      </Link>
                    </>
                  )}
                  {user && (
                    <>
                      {isAdmin && (
                        <Link 
                          to="/admin"
                          onClick={() => setIsOpen(false)}
                          className="flex items-center justify-center space-x-2 bg-white/10 text-lions-gold py-5 rounded-2xl font-bold uppercase tracking-widest text-xs"
                        >
                          <Shield size={18} />
                          <span>Admin Portal</span>
                        </Link>
                      )}
                      <button 
                        onClick={() => { logout(); setIsOpen(false); }}
                        className="flex items-center justify-center space-x-2 text-red-400 py-5 font-bold uppercase tracking-widest text-xs"
                      >
                        <LogOut size={18} />
                        <span>Logout of Pride</span>
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
