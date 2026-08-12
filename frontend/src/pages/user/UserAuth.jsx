import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { 
  Eye, 
  EyeOff, 
  Sparkles,
  Users,
  ShieldCheck,
  Award,
  AlertCircle
} from 'lucide-react';
import { Button, Input } from '../../components/common';

export const UserAuth = () => {
  const { login, register, logout } = useAuth();
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);
  const [errorMessage, setErrorMessage] = useState(null);
  const [loading, setLoading] = useState(false);

  // Form Fields - Login
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [showLoginPassword, setShowLoginPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  // Form Fields - Register
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPhone, setRegPhone] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regConfirmPassword, setRegConfirmPassword] = useState('');
  const [showRegPassword, setShowRegPassword] = useState(false);
  const [showRegConfirmPassword, setShowRegConfirmPassword] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(false);

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage(null);
    if (!loginEmail || !loginPassword) {
      setErrorMessage("Please enter both email address and password.");
      return;
    }
    setLoading(true);
    try {
      const res = await login({ email: loginEmail, password: loginPassword });
      if (res.success) {
        if (res.user.role !== 'user') {
          logout();
          const roleTitle = res.user.role === 'admin' ? 'Platform Admin' : 'Gym Owner';
          setErrorMessage(`Access denied. Your account role is ${roleTitle}. Please use the ${roleTitle} login portal.`);
        } else {
          navigate('/user/dashboard');
        }
      } else {
        setErrorMessage(res.message || "Authentication failed. Please check your credentials.");
      }
    } catch (err) {
      setErrorMessage("Authentication error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage(null);
    if (!regName || !regEmail || !regPassword || !regConfirmPassword) {
      setErrorMessage("Please fill in all registration fields.");
      return;
    }
    if (regPassword !== regConfirmPassword) {
      setErrorMessage("Passwords do not match.");
      return;
    }
    if (!agreeTerms) {
      setErrorMessage("Please accept terms of service.");
      return;
    }
    setLoading(true);
    try {
      const res = await register({ name: regName, email: regEmail, password: regPassword, role: 'user' });
      if (res.success) {
        navigate('/user/onboarding');
      } else {
        setErrorMessage(res.message || "Registration failed. Please try again.");
      }
    } catch (err) {
      setErrorMessage("Registration server error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex h-screen w-screen bg-[#F9F9F9] text-[#242428] font-sans selection:bg-[#FF6B35] selection:text-white overflow-hidden">
      
      {/* LEFT COLUMN: Large Motivational Panel */}
      <div className="hidden lg:flex lg:w-1/2 bg-[#242428] text-white flex-col justify-center p-8 xl:p-12 relative overflow-hidden h-full">
        
        {/* Subtle background decoration */}
        <div className="absolute -top-32 -left-32 w-80 h-80 border border-white/5 rounded-full pointer-events-none" />
        
        {/* Centered Hero content */}
        <div className="space-y-4 text-left relative z-10 max-w-sm">
          <div className="flex items-center space-x-1.5 text-[#FF6B35] font-mono text-[8px] font-extrabold uppercase tracking-widest">
            <Sparkles className="h-3 w-3 animate-pulse text-[#FF6B35]" />
            <span>AI Matching ecosystem</span>
          </div>

          <h2 className="text-6xl xl:text-7xl font-black tracking-tight leading-none uppercase font-heading text-white">
            NEVER<br />
            LIFT<br />
            ALONE<span className="text-[#FF6B35]">.</span>
          </h2>

          <p className="text-[11px] text-gray-300 font-medium leading-relaxed font-sans">
            LiftLink connects you with the right workout partner, verified gyms and certified trainers through intelligent matching.
          </p>

          {/* Smaller, compact feature chips */}
          <div className="flex flex-col gap-2 pt-2">
            {[
              { text: 'AI Partner Matching', icon: <Users className="h-3 w-3 text-[#FF6B35]" /> },
              { text: 'Verified Gym Pass', icon: <ShieldCheck className="h-3 w-3 text-emerald-400" /> },
              { text: 'Personal Trainer Booking', icon: <Award className="h-3 w-3 text-indigo-400" /> }
            ].map((f, i) => (
              <div key={i} className="flex items-center space-x-2 bg-white/5 border border-white/10 px-3 py-1.5 rounded-[12px] text-[10px] font-bold text-gray-200">
                {f.icon}
                <span>{f.text}</span>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* RIGHT COLUMN: Vertically Centered Form Box */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center items-center p-6 sm:p-12 overflow-y-auto h-full text-left">
        
        <div className="w-full max-w-md space-y-6">
          
          {/* Top Toggle Switch Header */}
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <h3 className="text-3xl font-black uppercase font-heading text-[#242428] leading-none">
                {isLogin ? 'Member Login' : 'Create Account'}
              </h3>
              
              <div className="flex border border-[#E5E5E5] rounded-[12px] p-0.5 bg-gray-50 text-[9px] font-heading font-bold uppercase tracking-wider">
                <button
                  type="button"
                  onClick={() => { setIsLogin(true); setErrorMessage(null); }}
                  className={`px-3 py-1 rounded-[6px] transition-colors cursor-pointer ${
                    isLogin ? 'bg-[#FF6B35] text-white' : 'text-gray-500 hover:text-black'
                  }`}
                >
                  Sign In
                </button>
                <button
                  type="button"
                  onClick={() => { setIsLogin(false); setErrorMessage(null); }}
                  className={`px-3 py-1 rounded-[6px] transition-colors cursor-pointer ${
                    !isLogin ? 'bg-[#FF6B35] text-white' : 'text-gray-500 hover:text-black'
                  }`}
                >
                  Register
                </button>
              </div>
            </div>
            <p className="text-xs text-gray-500 font-medium">
              {isLogin ? 'Enter your credentials to access your LiftLink portal.' : 'Sign up today to find your ideal gym partner.'}
            </p>
          </div>

          {/* Inline Error Alert */}
          {errorMessage && (
            <div className="bg-red-50 border border-red-200 text-red-700 p-3 rounded-[12px] text-xs flex items-center space-x-2 font-medium">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{errorMessage}</span>
            </div>
          )}

          {/* LOGIN FORM */}
          {isLogin ? (
            <form onSubmit={handleLoginSubmit} className="space-y-4 text-xs font-sans">
              <div className="space-y-1">
                <label className="text-[9px] font-mono font-bold uppercase text-gray-400">Email Address</label>
                <input 
                  type="email" 
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full border border-[#E5E5E5] rounded-[12px] h-10 px-3 bg-white outline-none focus:border-black font-semibold"
                />
              </div>

              <div className="space-y-1">
                <div className="flex justify-between items-center">
                  <label className="text-[9px] font-mono font-bold uppercase text-gray-400">Password</label>
                  <a href="#forgot" onClick={(e) => { e.preventDefault(); setErrorMessage("Password reset link sent to your registered email."); }} className="text-[9px] font-mono font-bold text-gray-500 hover:text-black">Forgot?</a>
                </div>
                
                <div className="relative">
                  <input 
                    type={showLoginPassword ? 'text' : 'password'}
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full border border-[#E5E5E5] rounded-[12px] h-10 pl-3 pr-10 bg-white outline-none focus:border-black font-semibold"
                  />
                  <button 
                    type="button"
                    onClick={() => setShowLoginPassword(!showLoginPassword)}
                    className="absolute right-3 top-3 text-gray-400 hover:text-black cursor-pointer"
                  >
                    {showLoginPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between pt-1">
                <label className="flex items-center space-x-2 cursor-pointer text-gray-600">
                  <input 
                    type="checkbox" 
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="h-4 w-4 accent-[#FF6B35] rounded cursor-pointer" 
                  />
                  <span>Remember me for 30 days</span>
                </label>
              </div>

              <button 
                type="submit"
                className="w-full bg-[#FF6B35] hover:bg-[#E85C27] text-white border border-[#FF6B35] font-heading text-[10px] font-bold uppercase tracking-widest h-10.5 rounded-[12px] transition-colors cursor-pointer shadow-sm"
              >
                Sign In to Account
              </button>
            </form>
          ) : (
            /* REGISTER FORM */
            <form onSubmit={handleRegisterSubmit} className="space-y-3.5 text-xs font-sans">
              <div className="space-y-1">
                <label className="text-[9px] font-mono font-bold uppercase text-gray-400">Full Name</label>
                <input 
                  type="text"
                  value={regName}
                  onChange={(e) => setRegName(e.target.value)}
                  placeholder="Pawan Kumar"
                  className="w-full border border-[#E5E5E5] rounded-[12px] h-9.5 px-3 bg-white outline-none focus:border-black font-semibold"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[9px] font-mono font-bold uppercase text-gray-400">Email Address</label>
                  <input 
                    type="email"
                    value={regEmail}
                    onChange={(e) => setRegEmail(e.target.value)}
                    placeholder="pawan@example.com"
                    className="w-full border border-[#E5E5E5] rounded-[12px] h-9.5 px-3 bg-white outline-none focus:border-black font-semibold"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[9px] font-mono font-bold uppercase text-gray-400">Phone Number</label>
                  <input 
                    type="tel"
                    value={regPhone}
                    onChange={(e) => setRegPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full border border-[#E5E5E5] rounded-[12px] h-9.5 px-3 bg-white outline-none focus:border-black font-semibold"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[9px] font-mono font-bold uppercase text-gray-400">Password</label>
                  <div className="relative">
                    <input 
                      type={showRegPassword ? 'text' : 'password'}
                      value={regPassword}
                      onChange={(e) => setRegPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full border border-[#E5E5E5] rounded-[12px] h-9.5 pl-3 pr-9 bg-white outline-none focus:border-black font-semibold"
                    />
                    <button 
                      type="button"
                      onClick={() => setShowRegPassword(!showRegPassword)}
                      className="absolute right-2.5 top-2.5 text-gray-400 hover:text-black cursor-pointer"
                    >
                      {showRegPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[9px] font-mono font-bold uppercase text-gray-400">Confirm Password</label>
                  <div className="relative">
                    <input 
                      type={showRegConfirmPassword ? 'text' : 'password'}
                      value={regConfirmPassword}
                      onChange={(e) => setRegConfirmPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full border border-[#E5E5E5] rounded-[12px] h-9.5 pl-3 pr-9 bg-white outline-none focus:border-black font-semibold"
                    />
                    <button 
                      type="button"
                      onClick={() => setShowRegConfirmPassword(!showRegConfirmPassword)}
                      className="absolute right-2.5 top-2.5 text-gray-400 hover:text-black cursor-pointer"
                    >
                      {showRegConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>
              </div>

              <div className="pt-1">
                <label className="flex items-center space-x-2 cursor-pointer text-gray-600">
                  <input 
                    type="checkbox"
                    checked={agreeTerms}
                    onChange={(e) => setAgreeTerms(e.target.checked)}
                    className="h-4 w-4 accent-[#FF6B35] rounded cursor-pointer" 
                  />
                  <span>I agree to LiftLink Terms of Service & Privacy Policy</span>
                </label>
              </div>

              <button 
                type="submit"
                className="w-full bg-[#FF6B35] hover:bg-[#E85C27] text-white border border-[#FF6B35] font-heading text-[10px] font-bold uppercase tracking-widest h-10.5 rounded-[12px] transition-colors cursor-pointer shadow-sm"
              >
                Create LiftLink Account
              </button>
            </form>
          )}

        </div>

      </div>

    </div>
  );
};

export default UserAuth;
