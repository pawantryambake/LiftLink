import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Button, Input } from '../../components/common';
import { ShieldCheck, Mail, Lock } from 'lucide-react';

export const AdminLogin = () => {
  const { adminLogin } = useAuth();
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
      setError('Please fill in all credentials.');
      return;
    }
    setError('');
    setLoading(true);
    try {
      const res = await adminLogin({ email, password });
      if (res.success) {
        navigate('/admin/dashboard');
      } else {
        setError(res.message || 'Authentication failed. Please check credentials.');
      }
    } catch (err) {
      setError('Authentication failed. Please check server connection.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex h-screen w-screen overflow-hidden bg-lift-bg text-lift-dark font-sans select-none">
      
      {/* LEFT SIDE (40%) - PLATFORM COMMAND CENTER */}
      <div className="hidden w-[40%] flex-col justify-between bg-lift-dark text-white p-12 border-r border-lift-dark md:flex select-none h-full">
        
        {/* LiftLink Logo */}
        <div className="flex items-center space-x-2.5">
          <div className="flex h-8 w-8 items-center justify-center border border-white/20 bg-[#FF6B35] text-white rounded-[8px]">
            <svg className="h-4.5 w-4.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2L2 7l10 5 10-5-10-5Z" />
              <path d="M2 17l10 5 10-5" />
              <path d="M2 12l10 5 10-5" />
            </svg>
          </div>
          <span className="font-heading tracking-widest text-2xl pt-1">
            LIFT<span className="text-white">LINK</span>
          </span>
        </div>

        {/* Text Area */}
        <div className="space-y-4 my-auto">
          <h1 className="text-5xl font-extrabold tracking-wider leading-[1.05] font-heading">
            PLATFORM COMMAND<br />CENTER
          </h1>
          <p className="text-sm font-light text-gray-400 leading-relaxed font-sans max-w-sm">
            Manage users, approve gym owners, monitor trainers, resolve reports and oversee the complete LiftLink ecosystem from one secure control center.
          </p>
        </div>

        {/* Single Premium Abstract Dashboard Illustration */}
        <div className="w-full h-40 border border-white/10 bg-gray-900/30 flex items-center justify-center relative p-6">
          <svg className="w-full h-full text-lift-accent/30" viewBox="0 0 200 100" fill="none">
            {/* Minimalist Grid Nodes */}
            <circle cx="30" cy="50" r="3" fill="#FF6B35" />
            <circle cx="100" cy="20" r="3" fill="#FF6B35" />
            <circle cx="100" cy="80" r="3" fill="#FF6B35" />
            <circle cx="170" cy="50" r="3" fill="#FF6B35" />
            
            {/* Connecting architectural lines */}
            <path d="M30 50 L100 20 M30 50 L100 80 M100 20 L170 50 M100 80 L170 50" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
            
            {/* Center Status Ring */}
            <circle cx="100" cy="50" r="12" stroke="#FF6B35" strokeWidth="1.5" strokeDasharray="3 3" />
            <circle cx="100" cy="50" r="6" fill="#FF6B35" />
          </svg>
          <div className="absolute bottom-3 left-4 text-[9px] font-bold uppercase tracking-widest text-gray-500">
            SYSTEM NODE ARCHITECTURE
          </div>
        </div>

      </div>

      {/* RIGHT SIDE (60%) - CREDENTIALS FORM */}
      <div className="flex w-full flex-col justify-center bg-lift-bg px-6 md:w-[60%] lg:px-12 select-none h-full items-center">
        
        {/* Mobile Header Logo */}
        <div className="flex items-center justify-center space-x-2 md:hidden mb-6">
          <div className="flex h-8 w-8 items-center justify-center border border-lift-dark/20 bg-[#FF6B35] text-white rounded-[8px]">
            <svg className="h-4.5 w-4.5 text-lift-dark" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2L2 7l10 5 10-5-10-5Z" />
              <path d="M2 17l10 5 10-5" />
              <path d="M2 12l10 5 10-5" />
            </svg>
          </div>
          <span className="font-heading tracking-widest text-2xl pt-1">
            LIFT<span className="text-lift-dark">LINK</span>
          </span>
        </div>

        {/* Credentials Card */}
        <div className="w-full max-w-[480px] bg-white border border-[#E5E5E5] rounded-[12px] p-8 shadow-md text-left">
          
          {/* Card Title & Subtitle */}
          <div className="mb-6">
            <h2 className="text-4xl font-extrabold tracking-wide text-lift-dark font-heading">
              WELCOME BACK
            </h2>
            <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mt-1">
              Administrator Access
            </p>
          </div>

          {/* Error messages */}
          {error && (
            <div className="mb-4 border border-red-200 bg-red-50 p-3.5 text-xs font-bold uppercase tracking-wider text-red-600 rounded-[8px]">
              ⚠️ {error}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            
            {/* Email Field */}
            <Input
              label="Email Address"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@liftlink.com"
              icon={<Mail className="h-4.5 w-4.5" />}
              className="h-[52px] rounded-[12px]"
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
              className="h-[52px] rounded-[12px]"
            />

            {/* Remember Me & Forgot Password */}
            <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider">
              <label className="flex items-center space-x-2 text-lift-dark hover:text-gray-500 cursor-pointer">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="h-4 w-4 border-2 border-lift-dark rounded-[4px] accent-lift-dark cursor-pointer"
                />
                <span>Remember Me</span>
              </label>
              <a href="#forgot" className="text-lift-dark hover:underline hover:text-gray-500">
                Forgot Password?
              </a>
            </div>

            {/* ACCESS DASHBOARD Button */}
            <Button
              type="submit"
              variant="primary"
              isLoading={loading}
              className="w-full h-[52px] rounded-[12px] font-heading tracking-widest text-lg hover:shadow-none hover:translate-x-0 hover:translate-y-0 shadow-none border border-lift-dark mt-2"
            >
              Access Dashboard
            </Button>

          </form>

          {/* Security Notice */}
          <div className="mt-5 text-center text-xs font-bold uppercase tracking-widest text-gray-400 flex items-center justify-center space-x-1.5 border-t border-gray-100 pt-4">
            <ShieldCheck className="h-4 w-4 text-emerald-500 flex-shrink-0" />
            <span>Enterprise Role-Based Authentication</span>
          </div>

        </div>

      </div>

    </div>
  );
};

export default AdminLogin;