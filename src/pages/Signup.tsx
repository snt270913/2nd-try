import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { UserPlus } from 'lucide-react';
import { Logo } from '../components/Logo';

export default function Signup() {
  const { login, user, loading } = useAuth();

  if (loading) return null;
  if (user) return <Navigate to="/" />;

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="max-w-md w-full glass rounded-[3rem] p-10 flex flex-col items-center">
        <div className="text-center mb-10 w-full">
          <Logo size={80} showText={false} className="mb-10" />
          <h1 className="text-4xl font-bold text-white mb-2 tracking-tight uppercase">Join the Pride</h1>
          <p className="text-white/40 text-[10px] uppercase tracking-[0.2em] font-bold">Lions Kurunegala Apex Roar</p>
        </div>
        
        <button
          onClick={login}
          className="w-full flex items-center justify-center space-x-4 bg-white/5 border border-white/10 text-white py-5 rounded-2xl font-bold uppercase tracking-widest hover:bg-lions-gold hover:text-dark-bg transition-all group active:scale-[0.98] shadow-xl"
        >
          <UserPlus className="group-hover:translate-x-1 transition-transform" />
          <span>Genesis Registration</span>
        </button>
        
        <div className="mt-12 pt-8 border-t border-white/5 text-center w-full">
          <p className="text-white/20 text-[8px] uppercase tracking-widest font-bold">
            District 306 B1 • We Serve
          </p>
        </div>
      </div>
    </div>
  );
}
