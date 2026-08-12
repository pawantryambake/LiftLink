import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Button, Input } from '../../components/common';
import { Mail, Lock, ChevronLeft, Building2 } from 'lucide-react';

// Custom Premium Logo (Layered Diamond representing overloading splits and connection)
const LogoIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2L2 7L12 12L22 7L12 2Z" fill="currentColor" />
    <path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const GymOwnerLogin = () => {
  const { login, logout } = useAuth();
  const navigate = useNavigate();

  // Form States
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Please enter your registered gym credentials.');
      return;
    }
    setError('');
    setLoading(true);
    try {
      const res = await login({ email, password });
      if (res.success) {
        if (res.user.role !== 'gymOwner' && res.user.role !== 'gym-owner') {
          logout();
          const roleTitle = res.user.role === 'admin' ? 'Platform Admin' : 'Regular User';
          setError(`Access denied. Your account role is ${roleTitle}. The Gym Owner portal requires Gym Owner credentials.`);
        } else {
          navigate('/owner/dashboard');
        }
      } else {
        setError(res.message || 'Authentication failed. Please verify owner credentials.');
      }
    } catch (err) {
      setError('Authentication server error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex h-screen w-screen overflow-hidden bg-[#FFFFFF] text-[#242428] font-sans select-none">
      
      {/* LEFT SIDE (45%) - BRAND CAMPAIGN & ABSTRACT ART */}
      <div className="hidden w-[45%] flex-col justify-between bg-[#242428] text-white p-12 lg:p-16 border-r border-[#242428] md:flex select-none h-full relative overflow-hidden">
        
        {/* Subtle geometric background path for premium depth */}
        <div className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-[0.06] grayscale contrast-125 pointer-events-none"
          style={{ backgroundImage: `url('https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&w=800&q=80')` }}
        />

        {/* LiftLink Logo */}
        <div className="flex items-center space-x-2.5 z-10">
          <div className="flex h-8.5 w-8.5 items-center justify-center border border-white/20 bg-[#FF6B35] text-[#242428] rounded-[6px]">
            <LogoIcon className="h-5 w-5" />
          </div>
          <span className="font-heading tracking-widest text-2xl pt-1">
            LIFT<span className="text-white">LINK</span>
          </span>
        </div>

        {/* Heavy Stacked Campaign Header */}
        <div className="space-y-6 my-auto z-10 text-left">
          <span className="text-[10px] font-extrabold uppercase tracking-widest text-gray-400 font-mono">01 / TERMINAL</span>
          <h1 className="text-7xl lg:text-8xl xl:text-[100px] font-black tracking-tighter leading-[0.82] font-heading uppercase text-white">
            MANAGE<br />
            YOUR<br />
            GYM<span className="text-[#FF6B35]">.</span>
          </h1>
          <p className="text-sm font-light text-gray-400 leading-relaxed font-sans max-w-sm">
            Manage memberships, trainers, attendance, revenue and analytics from one powerful dashboard.
          </p>
        </div>

        {/* Bottom Actions and Navigation */}
        <div className="flex items-center justify-between z-10">
          <Link 
            to="/" 
            className="inline-flex items-center space-x-1.5 text-xs font-bold uppercase tracking-widest text-[#E5E5E5] hover:text-white border border-white/15 hover:border-white rounded-[6px] py-2 px-4 transition-all duration-300 bg-white/5"
          >
            <ChevronLeft className="h-4 w-4" />
            <span>Back to Home</span>
          </Link>
          <span className="text-[9px] font-mono text-gray-500 uppercase tracking-widest">
            EST. 2026 / REGISTRY
          </span>
        </div>

      </div>

      {/* RIGHT SIDE (55%) - PREMIUM LOGIN WINDOW */}
      <div className="flex w-full flex-col justify-center bg-[#F7F7FA] px-6 md:w-[55%] lg:px-16 xl:px-24 select-none h-full items-center">
        
        {/* Mobile Header Logo */}
        <div className="flex items-center justify-center space-x-2 md:hidden mb-8">
          <div className="flex h-8.5 w-8.5 items-center justify-center border border-[#242428] bg-[#FF6B35] text-[#242428] rounded-[6px]">
            <LogoIcon className="h-5 w-5" />
          </div>
          <span className="font-heading tracking-widest text-2xl pt-1">
            LIFT<span className="text-[#242428]">LINK</span>
          </span>
        </div>

        {/* Credentials Form Box */}
        <div className="w-full max-w-[440px] bg-white border border-[#E5E5E5] rounded-[16px] p-8 lg:p-10 shadow-sm text-left relative">
          
          {/* Neon accent top indicator bar */}
          <div className="absolute top-0 left-0 right-0 h-1.5 bg-[#FF6B35]" />

          {/* Form Header */}
          <div className="mb-6 pt-2">
            <span className="text-[9px] font-bold uppercase tracking-widest text-gray-400 font-mono flex items-center space-x-1.5 mb-1">
              <Building2 className="h-3.5 w-3.5 text-[#FF6B35]" />
              <span>Registered Gyms Hub</span>
            </span>
            <h2 className="text-4xl font-extrabold tracking-wide text-[#242428] font-heading">
              OWNER PORTAL
            </h2>
          </div>

          {/* Error notifications */}
          {error && (
            <div className="mb-5 border border-red-200 bg-red-50 p-3.5 text-xs font-bold uppercase tracking-wider text-red-600 rounded-[8px]">
              ⚠️ {error}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            
            {/* Gym Owner Email */}
            <Input
              label="Gym Owner Email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="owner@goldsgym.com"
              icon={<Mail className="h-4.5 w-4.5" />}
              className="h-[50px] rounded-[8px]"
            />

            {/* Password Field */}
            <Input
              label="Password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••••••"
              icon={<Lock className="h-4.5 w-4.5" />}
              className="h-[50px] rounded-[8px]"
            />

            {/* Remember Me & Forgot Password links */}
            <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-widest pt-1">
              <label className="flex items-center space-x-2 text-[#242428] hover:text-[#242428] cursor-pointer">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="h-4 w-4 border border-[#E5E5E5] rounded-[4px] accent-[#242428] cursor-pointer"
                />
                <span>Remember Me</span>
              </label>
              <a href="#forgot" className="text-[#242428] hover:underline hover:text-black">
                Forgot Password?
              </a>
            </div>

            {/* Submit CTA Button with Neon Hover Response */}
            <Button
              type="submit"
              variant="primary"
              isLoading={loading}
              className="w-full h-[50px] bg-[#242428] text-white border border-[#242428] rounded-[8px] font-heading font-black tracking-widest text-lg hover:bg-[#FF6B35] hover:text-[#242428] hover:border-[#242428] transition-all duration-300 mt-2 shadow-sm"
            >
              Login to Dashboard
            </Button>

          </form>

          {/* Footer Registration Tag */}
          <div className="mt-6 border-t border-gray-100 pt-5 text-center text-xs font-sans">
            <span className="text-gray-400 font-normal">Don't have a gym account? </span>
            <Link to="/signup" className="text-[#242428] font-bold hover:underline">
              Apply for Registration
            </Link>
          </div>

        </div>

        {/* Floating Back Button for Mobile View */}
        <Link 
          to="/" 
          className="flex md:hidden items-center justify-center space-x-1.5 text-[10px] font-bold uppercase tracking-widest text-[#555555] hover:text-black mt-8"
        >
          <ChevronLeft className="h-4.5 w-4.5" />
          <span>Back to Home</span>
        </Link>

      </div>

    </div>
  );
};

export default GymOwnerLogin;
