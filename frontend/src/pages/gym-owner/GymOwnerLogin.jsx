import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Eye, EyeOff, AlertCircle, ArrowRight, ChevronLeft } from 'lucide-react';
import Logo from '../../components/common/Logo';

export const GymOwnerLogin = () => {
  const { login, logout } = useAuth();
  const navigate = useNavigate();

  // Form States
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setEmail('');
    setPassword('');
    setError('');
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Please enter your owner email and password.');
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
          setError(`Access denied. Please use the ${roleTitle} portal.`);
        } else {
          setPassword('');
          navigate('/owner/dashboard');
        }
      } else {
        setError(res.message || 'Authentication failed. Please verify owner credentials.');
      }
    } catch (err) {
      setError('Authentication error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="h-screen w-screen bg-[#F9F9F9] text-[#242428] font-sans flex overflow-hidden select-none">
      
      {/* LEFT PANEL (50%): Gym Partner Editorial Wall */}
      <div className="hidden lg:flex w-1/2 bg-[#18181B] text-white flex-col justify-between p-10 xl:p-12 pb-10 xl:pb-12 h-full relative overflow-hidden shrink-0 border-r border-gray-800">
        {/* Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-[0.20] grayscale contrast-125 mix-blend-luminosity pointer-events-none"
          style={{ backgroundImage: `url('https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&w=1200&q=80')` }}
        />

        {/* Top Branding */}
        <div className="flex items-center justify-between z-10">
          <Link to="/">
            <Logo size="md" textColor="text-white" />
          </Link>
          <span className="text-xs font-medium px-3 py-1 bg-white/10 text-gray-300 rounded-[6px] border border-white/10">
            Gym Partner Terminal
          </span>
        </div>

        {/* Hero Editorial Block (Title Case & Balanced Size - Issue 1 Fix) */}
        <div className="my-auto z-10 space-y-4 text-left max-w-md">
          <h1 className="text-2xl xl:text-3xl font-bold tracking-tight text-white/90 leading-snug font-sans">
            Power Your<br />
            Facility Operations<span className="text-[#FF6B35]">.</span>
          </h1>

          <p className="text-xs text-gray-400 leading-relaxed font-sans">
            Oversee facility operations, track member registrations, manage trainer rosters, monitor daily attendance logs, and boost recurring revenue.
          </p>

          {/* Feature Badges — Non-button static indicators (Issue 5 Fix) */}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-1 text-xs font-medium text-gray-400">
            <span>• Member Check-in Telemetry</span>
            <span>• Trainer Roster Verification</span>
            <span>• Revenue Analytics</span>
          </div>
        </div>

        {/* Footer Bar (Generous padding & Title Case - Issues 2 & 4 Fixes) */}
        <div className="flex items-center justify-between z-10 border-t border-white/10 pt-6 pb-2 text-xs font-medium text-gray-400">
          <span>LiftLink Gym Partners</span>
          <span>Est. 2026</span>
        </div>
      </div>

      {/* RIGHT PANEL (50%): Focal Form Container (Centered - Issue 3 Fix) */}
      <div className="w-full lg:w-1/2 bg-white flex flex-col justify-center p-6 sm:p-10 xl:p-12 h-full overflow-hidden">
        
        {/* Form Container Container (Strictly centered w-full max-w-[380px] mx-auto - Issue 3 Fix) */}
        <div className="w-full max-w-[380px] mx-auto space-y-5 text-left">
          
          {/* Top Contextual Header Bar (Issue 5 Fix) */}
          <div className="flex items-center justify-between border-b border-gray-100 pb-3">
            <Link to="/" className="inline-flex items-center space-x-1 text-xs font-medium text-gray-500 hover:text-gray-900 transition-colors">
              <ChevronLeft className="h-3.5 w-3.5" />
              <span>Back to home</span>
            </Link>
            <span className="text-xs font-medium text-gray-400">
              Partner Access
            </span>
          </div>

          {/* Form Header (Title Case - Issue 3 Fix) */}
          <div className="space-y-1 text-left">
            <span className="text-xs font-semibold text-[#FF6B35] uppercase tracking-wider block">
              Facility Management
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-gray-900 font-heading">
              Gym Owner Login
            </h2>
            <p className="text-xs font-normal text-gray-500">
              Enter your registered facility credentials to sign in
            </p>
          </div>

          {/* Error Banner */}
          {error && (
            <div className="flex items-center space-x-2 bg-red-50 border border-red-200 text-red-700 text-xs p-3 rounded-[8px]">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-3.5">
            <div className="space-y-1 text-left">
              <label className="text-xs font-medium text-gray-700 block">Owner Email</label>
              <input 
                type="email"
                autoComplete="username"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="owner@goldsgym.com"
                className="w-full border border-gray-200 rounded-[8px] h-10 px-3 bg-white text-sm text-gray-900 placeholder:text-gray-400 outline-none focus:border-gray-900 focus:ring-1 focus:ring-gray-900 transition-colors"
              />
            </div>

            <div className="space-y-1 text-left">
              <div className="flex items-center justify-between">
                <label className="text-xs font-medium text-gray-700">Password</label>
                <Link to="/forgot-password" className="text-xs font-medium text-[#FF6B35] hover:underline">
                  Forgot?
                </Link>
              </div>
              <div className="relative">
                <input 
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full border border-gray-200 rounded-[8px] h-10 pl-3 pr-9 bg-white text-sm text-gray-900 placeholder:text-gray-400 outline-none focus:border-gray-900 focus:ring-1 focus:ring-gray-900 transition-colors"
                />
                <button 
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-2.5 text-gray-400 hover:text-gray-600 cursor-pointer"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <button 
              type="submit"
              disabled={loading}
              className="w-full bg-[#242428] hover:bg-black text-white font-semibold text-sm h-11 rounded-[12px] transition-colors cursor-pointer disabled:opacity-50 flex items-center justify-center space-x-2 mt-2 shadow-xs"
            >
              <span>{loading ? 'Authenticating...' : 'Access Terminal'}</span>
              {!loading && <ArrowRight className="h-4 w-4" />}
            </button>
          </form>

          {/* Footer Link (Left-aligned - Issue 6 Fix) */}
          <div className="pt-2 text-left text-xs text-gray-500">
            Don't have a gym account?{' '}
            <Link to="/owner/register" className="text-[#FF6B35] font-bold hover:underline">
              Register facility →
            </Link>
          </div>

        </div>

      </div>

    </div>
  );
};

export default GymOwnerLogin;
