import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { 
  Eye, 
  EyeOff, 
  Sparkles,
  Users,
  ShieldCheck,
  Award
} from 'lucide-react';
import { Button, Input } from '../../components/common';

export const UserAuth = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);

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
    if (!loginEmail || !loginPassword) {
      alert("Please enter both email and password.");
      return;
    }
    try {
      await login('user');
      navigate('/choose-experience');
    } catch (err) {
      alert("Authentication failed.");
    }
  };

  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    if (!regName || !regEmail || !regPhone || !regPassword || !regConfirmPassword) {
      alert("Please fill in all details.");
      return;
    }
    if (regPassword !== regConfirmPassword) {
      alert("Passwords do not match.");
      return;
    }
    if (!agreeTerms) {
      alert("You must agree to the Terms & Privacy Policy.");
      return;
    }
    try {
      await login('user');
      navigate('/choose-experience');
    } catch (err) {
      alert("Registration failed.");
    }
  };

  return (
    <div className="flex h-screen w-screen bg-[#FFFFFF] text-[#242428] font-sans selection:bg-[#FF6B35] selection:text-[#242428] overflow-hidden">
      
      {/* LEFT COLUMN: Large Motivational Panel (Vertically Centered content, Tighter typography & chips) */}
      <div className="hidden lg:flex lg:w-1/2 bg-[#242428] text-white flex-col justify-center p-8 xl:p-12 relative overflow-hidden h-full">
        
        {/* Subtle background decoration */}
        <div className="absolute -top-32 -left-32 w-80 h-80 border border-white/5 rounded-full pointer-events-none" />
        
        {/* Centered Hero content */}
        <div className="space-y-4 text-left relative z-10 max-w-sm">
          <div className="flex items-center space-x-1.5 text-[#FF6B35] font-mono text-[8px] font-extrabold uppercase tracking-widest">
            <Sparkles className="h-3 w-3 animate-pulse" />
            <span>AI Matching ecosystem</span>
          </div>

          <h2 className="text-6xl xl:text-7xl font-black tracking-tight leading-none uppercase font-heading">
            NEVER<br />
            LIFT<br />
            ALONE<span className="text-[#FF6B35]">.</span>
          </h2>

          <p className="text-[11px] text-gray-400 font-medium leading-relaxed font-sans">
            LiftLink connects you with the right workout partner, verified gyms and certified trainers through intelligent matching.
          </p>

          {/* Smaller, compact feature chips */}
          <div className="flex flex-col gap-2 pt-2">
            {[
              { text: 'AI Partner Matching', icon: <Users className="h-3 w-3 text-[#FF6B35]" /> },
              { text: 'Verified Gyms', icon: <ShieldCheck className="h-3 w-3 text-[#FF6B35]" /> },
              { text: 'Certified Trainers', icon: <Award className="h-3 w-3 text-[#FF6B35]" /> }
            ].map((chip, idx) => (
              <div key={idx} className="flex items-center space-x-2 bg-white/5 border border-white/10 rounded-[6px] px-2.5 py-1.5 w-fit text-[9px] font-bold uppercase tracking-wider">
                {chip.icon}
                <span>{chip.text}</span>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* RIGHT COLUMN: Premium Authentication card (Fits 100% inside viewport, no scrolling) */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center p-4 sm:p-6 bg-[#F7F7FA] h-full overflow-hidden">
        
        {/* Center Card Container */}
        <div className="max-w-md w-full mx-auto flex flex-col justify-center">
          
          <div className="bg-white border border-[#E5E5E5] rounded-[20px] p-5 sm:p-6 shadow-sm relative overflow-hidden transition-all duration-300">
            
            {/* LOGIN MODE FORM */}
            <div className={`transition-all duration-300 ease-in-out ${
              isLogin 
                ? 'opacity-100 scale-100 translate-y-0 pointer-events-auto' 
                : 'opacity-0 scale-95 -translate-y-4 pointer-events-none absolute inset-x-5 sm:inset-x-6'
            }`}>
              {isLogin && (
                <div className="space-y-4">
                  {/* Header */}
                  <div className="text-left space-y-0.5">
                    <span className="text-[8px] font-extrabold uppercase tracking-widest text-gray-400 font-mono block">Sign in portal</span>
                    <h3 className="text-3xl font-black tracking-tight uppercase font-heading text-[#242428] leading-none">
                      Welcome Back<span className="text-[#FF6B35]">.</span>
                    </h3>
                    <p className="text-[9.5px] text-gray-500 font-medium">
                      Continue your fitness journey.
                    </p>
                  </div>

                  {/* Form */}
                  <form onSubmit={handleLoginSubmit} className="space-y-3 text-left">
                    <Input 
                      label="Email Address" 
                      type="email" 
                      value={loginEmail}
                      onChange={(e) => setLoginEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="h-9 rounded-[5px] text-[11px]"
                      required
                    />
                    
                    <div className="relative">
                      <Input 
                        label="Password" 
                        type={showLoginPassword ? 'text' : 'password'} 
                        value={loginPassword}
                        onChange={(e) => setLoginPassword(e.target.value)}
                        placeholder="Enter passcode"
                        className="h-9 rounded-[5px] text-[11px] pr-10"
                        required
                      />
                      <button
                        type="button"
                        onClick={() => setShowLoginPassword(!showLoginPassword)}
                        className="absolute right-3 top-[28px] p-0.5 text-gray-400 hover:text-[#242428] transition-colors"
                      >
                        {showLoginPassword ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                      </button>
                    </div>

                    {/* Options */}
                    <div className="flex justify-between items-center text-[10px] font-medium pt-0.5">
                      <label className="flex items-center space-x-2 text-gray-500 hover:text-[#242428] cursor-pointer">
                        <input 
                          type="checkbox"
                          checked={rememberMe}
                          onChange={(e) => setRememberMe(e.target.checked)}
                          className="h-3.5 w-3.5 border border-[#E5E5E5] rounded-[3px] accent-[#242428] cursor-pointer"
                        />
                        <span>Remember me</span>
                      </label>

                      <button 
                        type="button"
                        onClick={() => navigate('/forgot-password')}
                        className="font-bold text-[#242428] hover:underline"
                      >
                        Forgot Password?
                      </button>
                    </div>

                    <Button
                      type="submit"
                      className="w-full bg-[#FF6B35] hover:bg-[#E85C27] text-white border border-[#FF6B35] hover:border-[#E85C27] font-heading text-xs font-bold uppercase tracking-widest h-9.5 rounded-[5px] transition-all duration-300 mt-1"
                    >
                      Continue
                    </Button>
                  </form>

                  {/* Divider */}
                  <div className="relative flex py-0.5 items-center">
                    <div className="flex-grow border-t border-gray-150"></div>
                    <span className="flex-shrink mx-3 text-[8px] font-extrabold uppercase text-gray-400 font-mono tracking-widest">OR</span>
                    <div className="flex-grow border-t border-gray-150"></div>
                  </div>

                  {/* Google OAuth (ONLY Google) */}
                  <button 
                    onClick={() => alert("Connecting via Google Authentication...")}
                    className="w-full flex items-center justify-center space-x-2 border border-[#E5E5E5] hover:border-black bg-white hover:bg-gray-50 text-[#242428] font-heading text-[9px] font-bold uppercase tracking-wider h-9 rounded-[5px] transition-colors"
                  >
                    <svg className="h-3 w-3" viewBox="0 0 24 24">
                      <path fill="#EA4335" d="M12.24 10.285V14.4h6.887c-.275 1.565-1.88 4.604-6.887 4.604-4.33 0-7.866-3.577-7.866-8s3.536-8 7.866-8c2.46 0 4.105 1.025 5.047 1.926l3.245-3.13C18.425 2.11 15.626 1 12.24 1 6.13 1 1.15 5.93 1.15 12s4.98 11 11.09 11c6.38 0 10.61-4.45 10.61-10.8 0-.727-.08-1.284-.175-1.915H12.24z"/>
                    </svg>
                    <span>Continue with Google</span>
                  </button>

                  {/* Footer toggle */}
                  <div className="text-center text-[10.5px] font-medium text-gray-500 pt-1">
                    <span>Don't have an account? </span>
                    <button 
                      onClick={() => setIsLogin(false)}
                      className="font-bold text-[#242428] hover:underline"
                    >
                      Create Account
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* CREATE ACCOUNT MODE FORM */}
            <div className={`transition-all duration-300 ease-in-out ${
              !isLogin 
                ? 'opacity-100 scale-100 translate-y-0 pointer-events-auto' 
                : 'opacity-0 scale-95 translate-y-4 pointer-events-none absolute inset-x-5 sm:inset-x-6'
            }`}>
              {!isLogin && (
                <div className="space-y-3.5">
                  {/* Header */}
                  <div className="text-left space-y-0.5">
                    <span className="text-[8px] font-extrabold uppercase tracking-widest text-gray-400 font-mono block">Registration terminal</span>
                    <h3 className="text-2xl font-black tracking-tight uppercase font-heading text-[#242428] leading-none">
                      Create Account<span className="text-[#FF6B35]">.</span>
                    </h3>
                  </div>

                  {/* Form */}
                  <form onSubmit={handleRegisterSubmit} className="space-y-2 text-left">
                    <Input 
                      label="Full Name" 
                      value={regName}
                      onChange={(e) => setRegName(e.target.value)}
                      placeholder="e.g. Vikram Sen"
                      className="h-8.5 rounded-[5px] text-[11px]"
                      required
                    />

                    <div className="grid grid-cols-2 gap-2">
                      <Input 
                        label="Email Address" 
                        type="email" 
                        value={regEmail}
                        onChange={(e) => setRegEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="h-8.5 rounded-[5px] text-[11px]"
                        required
                      />
                      <Input 
                        label="Phone Number" 
                        value={regPhone}
                        onChange={(e) => setRegPhone(e.target.value)}
                        placeholder="+91 99999 99999"
                        className="h-8.5 rounded-[5px] text-[11px]"
                        required
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div className="relative">
                        <Input 
                          label="Password" 
                          type={showRegPassword ? 'text' : 'password'} 
                          value={regPassword}
                          onChange={(e) => setRegPassword(e.target.value)}
                          placeholder="Passcode"
                          className="h-8.5 rounded-[5px] text-[11px] pr-8"
                          required
                        />
                        <button
                          type="button"
                          onClick={() => setShowRegPassword(!showRegPassword)}
                          className="absolute right-2 top-[26px] p-0.5 text-gray-400 hover:text-[#242428] transition-colors"
                        >
                          {showRegPassword ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                        </button>
                      </div>

                      <div className="relative">
                        <Input 
                          label="Confirm Password" 
                          type={showRegConfirmPassword ? 'text' : 'password'} 
                          value={regConfirmPassword}
                          onChange={(e) => setRegConfirmPassword(e.target.value)}
                          placeholder="Re-enter"
                          className="h-8.5 rounded-[5px] text-[11px] pr-8"
                          required
                        />
                        <button
                          type="button"
                          onClick={() => setShowRegConfirmPassword(!showRegConfirmPassword)}
                          className="absolute right-2 top-[26px] p-0.5 text-gray-400 hover:text-[#242428] transition-colors"
                        >
                          {showRegConfirmPassword ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                        </button>
                      </div>
                    </div>

                    {/* Agree terms */}
                    <label className="flex items-center space-x-2 text-[9.5px] font-medium pt-0.5 text-gray-500 hover:text-[#242428] cursor-pointer">
                      <input 
                        type="checkbox"
                        checked={agreeTerms}
                        onChange={(e) => setAgreeTerms(e.target.checked)}
                        className="h-3.5 w-3.5 border border-[#E5E5E5] rounded-[3px] accent-[#242428] cursor-pointer"
                        required
                      />
                      <span>Agree to Terms & Privacy Policy</span>
                    </label>

                    <Button
                      type="submit"
                      className="w-full bg-[#FF6B35] hover:bg-[#E85C27] text-white border border-[#FF6B35] hover:border-[#E85C27] font-heading text-xs font-bold uppercase tracking-widest h-9 rounded-[5px] transition-all duration-300 mt-1"
                    >
                      Create Account
                    </Button>
                  </form>

                  {/* Divider */}
                  <div className="relative flex py-0.5 items-center">
                    <div className="flex-grow border-t border-gray-150"></div>
                    <span className="flex-shrink mx-3 text-[8px] font-extrabold uppercase text-gray-400 font-mono tracking-widest">OR</span>
                    <div className="flex-grow border-t border-gray-150"></div>
                  </div>

                  {/* Google OAuth (ONLY Google) */}
                  <button 
                    onClick={() => alert("Connecting via Google Authentication...")}
                    className="w-full flex items-center justify-center space-x-2 border border-[#E5E5E5] hover:border-black bg-white hover:bg-gray-50 text-[#242428] font-heading text-[9px] font-bold uppercase tracking-wider h-8.5 rounded-[5px] transition-colors"
                  >
                    <svg className="h-3 w-3" viewBox="0 0 24 24">
                      <path fill="#EA4335" d="M12.24 10.285V14.4h6.887c-.275 1.565-1.88 4.604-6.887 4.604-4.33 0-7.866-3.577-7.866-8s3.536-8 7.866-8c2.46 0 4.105 1.025 5.047 1.926l3.245-3.13C18.425 2.11 15.626 1 12.24 1 6.13 1 1.15 5.93 1.15 12s4.98 11 11.09 11c6.38 0 10.61-4.45 10.61-10.8 0-.727-.08-1.284-.175-1.915H12.24z"/>
                    </svg>
                    <span>Continue with Google</span>
                  </button>

                  {/* Footer toggle */}
                  <div className="text-center text-[10.5px] font-medium text-gray-500 pt-0.5">
                    <span>Already have an account? </span>
                    <button 
                      onClick={() => setIsLogin(true)}
                      className="font-bold text-[#242428] hover:underline"
                    >
                      Login
                    </button>
                  </div>
                </div>
              )}
            </div>

          </div>

        </div>

      </div>

    </div>
  );
};

export default UserAuth;
