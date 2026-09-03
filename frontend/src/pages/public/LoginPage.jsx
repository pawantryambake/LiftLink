import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Eye, EyeOff, Mail, Lock, User } from 'lucide-react';
import { Button } from '../../components/common';

const GoogleIcon = () => (
  <svg className="h-5 w-5 shrink-0" viewBox="0 0 24 24">
    <path
      fill="#4285F4"
      d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v3.92h6.69a5.74 5.74 0 0 1-2.5 3.77v3.13h4.05c2.37-2.18 3.75-5.4 3.75-8.75z"
    />
    <path
      fill="#34A853"
      d="M12 24c3.24 0 5.97-1.08 7.96-2.91l-4.05-3.13c-1.12.75-2.55 1.2-3.91 1.2-3.02 0-5.58-2.04-6.49-4.78H1.31v3.24A12 12 0 0 0 12 24z"
    />
    <path
      fill="#FBBC05"
      d="M5.51 14.38a7.16 7.16 0 0 1 0-4.76V6.38H1.31a12 12 0 0 0 0 11.24l4.2-3.24z"
    />
    <path
      fill="#EA4335"
      d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.43-3.43A11.93 11.93 0 0 0 12 0 12 12 0 0 0 1.31 6.38l4.2 3.24c.91-2.74 3.47-4.78 6.49-4.78z"
    />
  </svg>
);

export default function LoginPage({ defaultIsLogin = true }) {
  const { login, register } = useAuth();
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(defaultIsLogin);
  const [error, setError] = useState('');

  // Form Fields - Login
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [showLoginPassword, setShowLoginPassword] = useState(false);

  // Form Fields - Signup
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regConfirmPassword, setRegConfirmPassword] = useState('');

  // Reset all form state on component mount
  useEffect(() => {
    setLoginEmail('');
    setLoginPassword('');
    setRegName('');
    setRegEmail('');
    setRegPassword('');
    setRegConfirmPassword('');
    setError('');
  }, []);

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!loginEmail || !loginPassword) {
      setError('Please enter both email and password.');
      return;
    }
    try {
      const res = await login({ email: loginEmail, password: loginPassword });
      if (res.success) {
        setLoginPassword('');
        if (res.user.role === 'admin') navigate('/admin/dashboard');
        else if (res.user.role === 'gymOwner' || res.user.role === 'gym-owner') navigate('/owner/dashboard');
        else navigate('/user/dashboard');
      } else {
        setError(res.message || 'Authentication failed. Please try again.');
      }
    } catch (err) {
      setError('Authentication failed. Please try again.');
    }
  };

  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!regName || !regEmail || !regPassword || !regConfirmPassword) {
      setError('Please fill in all fields.');
      return;
    }
    if (regPassword !== regConfirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    try {
      const res = await register({ name: regName, email: regEmail, password: regPassword, role: 'user' });
      if (res.success) {
        setRegPassword('');
        setRegConfirmPassword('');
        navigate('/user/onboarding');
      } else {
        setError(res.message || 'Registration failed. Please try again.');
      }
    } catch (err) {
      setError('Registration failed. Please try again.');
    }
  };

  const handleGoogleLogin = async () => {
    setError('');
    try {
      await login('user');
      navigate('/choose-experience');
    } catch (err) {
      setError('Google sign-in failed. Please try again.');
    }
  };

  return (
    <div className="flex h-screen w-screen bg-white text-[#232323] font-sans justify-center items-center relative px-4 overflow-hidden select-none">

      {/* Background Graphic elements */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-[#FC4C02]/10 to-amber-500/5 rounded-full blur-3xl pointer-events-none" />

      {/* Main Auth Modal Frame */}
      <div className="w-full max-w-[460px] bg-white border border-[#E8E5E1] rounded-[24px] p-8 shadow-xl relative z-10 text-left">

        {/* Header Tabs (Login / Register Switcher) */}
        <div className="flex bg-[#F5F5F7] p-1.5 rounded-[16px] mb-6">
          <button
            onClick={() => { setIsLogin(true); setError(''); }}
            className={`flex-1 py-2.5 text-xs font-bold uppercase tracking-wider rounded-[12px] transition-all cursor-pointer ${isLogin
                ? 'bg-white text-[#232323] shadow-sm font-black'
                : 'text-[#666666] hover:text-[#232323]'
              }`}
          >
            Sign In
          </button>
          <button
            onClick={() => { setIsLogin(false); setError(''); }}
            className={`flex-1 py-2.5 text-xs font-bold uppercase tracking-wider rounded-[12px] transition-all cursor-pointer ${!isLogin
                ? 'bg-white text-[#232323] shadow-sm font-black'
                : 'text-[#666666] hover:text-[#232323]'
              }`}
          >
            Register
          </button>
        </div>

        {/* Content Area */}
        <div className="relative min-h-[360px]">

          {/* LOGIN CARD */}
          <div className={`transition-all duration-500 ease-in-out ${isLogin
              ? 'opacity-100 translate-x-0 pointer-events-auto z-10'
              : 'opacity-0 -translate-x-12 pointer-events-none absolute inset-x-0 top-0 z-0'
            }`}>
            <div className="space-y-4">
              <div className="text-center space-y-1">
                <h3 className="text-3xl font-black font-heading text-[#232323] leading-none tracking-tight">Welcome Back</h3>
                <p className="text-[12px] text-[#666666]/90 leading-relaxed max-w-sm mx-auto font-medium">
                  Enter your credentials to access your workouts, partner matches, and fitness metrics.
                </p>
              </div>

              {/* Inline error banner */}
              {error && isLogin && (
                <div className="flex items-center gap-2 bg-red-50 border border-red-200 text-red-700 text-xs font-semibold px-4 py-2.5 rounded-[10px]">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
                    <circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" />
                  </svg>
                  {error}
                </div>
              )}

              <form onSubmit={handleLoginSubmit} className="space-y-3.5">
                {/* Inputs */}
                <div className="space-y-3">
                  <div className="relative font-sans">
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-[#FC4C02]/60">
                      <Mail className="h-4.5 w-4.5" />
                    </div>
                    <input
                      type="email"
                      autoComplete="username"
                      placeholder="Email"
                      value={loginEmail}
                      onChange={(e) => setLoginEmail(e.target.value)}
                      className="w-full h-[56px] pl-12 pr-4 rounded-[12px] border border-transparent bg-[#F5F5F7] text-sm text-[#232323] font-medium placeholder-gray-400/80 transition-all duration-200 outline-none focus:bg-white focus:border-[#FC4C02] focus:ring-4 focus:ring-[#FC4C02]/8"
                      required
                    />
                  </div>

                  <div className="relative font-sans">
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-[#FC4C02]/60">
                      <Lock className="h-4.5 w-4.5" />
                    </div>
                    <input
                      type={showLoginPassword ? 'text' : 'password'}
                      autoComplete="current-password"
                      placeholder="Password"
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      className="w-full h-[56px] pl-12 pr-12 rounded-[12px] border border-transparent bg-[#F5F5F7] text-sm text-[#232323] font-medium placeholder-gray-400/80 transition-all duration-200 outline-none focus:bg-white focus:border-[#FC4C02] focus:ring-4 focus:ring-[#FC4C02]/8"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowLoginPassword(!showLoginPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                    >
                      {showLoginPassword ? <EyeOff className="h-4.5 w-4.5" /> : <Eye className="h-4.5 w-4.5" />}
                    </button>
                  </div>

                  {/* Forgot Password aligned right below input */}
                  <div className="flex justify-end pr-1">
                    <Link
                      to="/forgot-password"
                      className="text-xs font-semibold text-gray-400 hover:text-[#FC4C02] transition-colors"
                    >
                      Forgot password?
                    </Link>
                  </div>
                </div>

                {/* Continue button */}
                <Button
                  type="submit"
                  className="w-full bg-gradient-to-r from-[#FC4C02] to-[#E64500] text-white border-none font-bold text-xs uppercase tracking-wider h-[52px] rounded-[14px] transition-all hover:-translate-y-0.5 shadow-sm active:translate-y-0 active:scale-[0.99] flex items-center justify-center space-x-1"
                >
                  <span>Continue →</span>
                </Button>

                {/* Divider (Dashed) */}
                <div className="relative flex py-0.5 items-center">
                  <div className="flex-grow border-t border-dashed border-[#E8E5E1]" />
                  <span className="flex-shrink mx-3 text-[9px] font-bold text-gray-400 uppercase tracking-widest">Or sign in with</span>
                  <div className="flex-grow border-t border-[#E8E5E1] border-dashed" />
                </div>

                {/* Single Google SSO Wide Button */}
                <button
                  type="button"
                  onClick={handleGoogleLogin}
                  className="w-full border border-[#E8E5E1] bg-white text-[#232323] hover:text-[#FC4C02] hover:border-[#FC4C02]/30 font-bold text-[10px] uppercase tracking-widest h-[50px] rounded-[14px] hover:bg-gray-50 flex items-center justify-center transition-all cursor-pointer shadow-sm active:scale-[0.98] space-x-2"
                >
                  <GoogleIcon />
                  <span>Continue with Google</span>
                </button>
              </form>
            </div>
          </div>

          {/* SIGNUP CARD */}
          <div className={`transition-all duration-500 ease-in-out absolute inset-x-0 top-0 ${!isLogin
              ? 'opacity-100 translate-x-0 pointer-events-auto z-10'
              : 'opacity-0 translate-x-12 pointer-events-none z-0'
            }`}>
            <div className="space-y-4">
              <div className="text-center space-y-1">
                <h3 className="text-3xl font-black font-heading text-[#232323] leading-none tracking-tight">Create Account</h3>
                <p className="text-[12px] text-[#666666]/90 leading-relaxed max-w-sm mx-auto font-medium">
                  Join the LiftLink fitness community. Connect with workout partners, discover gyms, and train with AI.
                </p>
              </div>

              {/* Inline error banner */}
              {error && !isLogin && (
                <div className="flex items-center gap-2 bg-red-50 border border-red-200 text-red-700 text-xs font-semibold px-4 py-2.5 rounded-[10px]">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
                    <circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" />
                  </svg>
                  {error}
                </div>
              )}

              <form onSubmit={handleRegisterSubmit} className="space-y-3">
                {/* Inputs */}
                <div className="space-y-2">
                  <div className="relative font-sans">
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-[#FC4C02]/60">
                      <User className="h-4.5 w-4.5" />
                    </div>
                    <input
                      type="text"
                      autoComplete="name"
                      placeholder="Full Name"
                      value={regName}
                      onChange={(e) => setRegName(e.target.value)}
                      className="w-full h-[48px] pl-12 pr-4 rounded-[12px] border border-transparent bg-[#F5F5F7] text-xs text-[#232323] font-medium placeholder-gray-400 transition-all duration-250 outline-none focus:bg-white focus:border-[#FC4C02] focus:ring-4 focus:ring-[#FC4C02]/6"
                      required
                    />
                  </div>

                  <div className="relative font-sans">
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-[#FC4C02]/60">
                      <Mail className="h-4.5 w-4.5" />
                    </div>
                    <input
                      type="email"
                      autoComplete="email"
                      placeholder="Email address"
                      value={regEmail}
                      onChange={(e) => setRegEmail(e.target.value)}
                      className="w-full h-[48px] pl-12 pr-4 rounded-[12px] border border-transparent bg-[#F5F5F7] text-xs text-[#232323] font-medium placeholder-gray-400 transition-all duration-250 outline-none focus:bg-white focus:border-[#FC4C02] focus:ring-4 focus:ring-[#FC4C02]/6"
                      required
                    />
                  </div>

                  <div className="relative font-sans">
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-[#FC4C02]/60">
                      <Lock className="h-4.5 w-4.5" />
                    </div>
                    <input
                      type="password"
                      autoComplete="new-password"
                      placeholder="Password"
                      value={regPassword}
                      onChange={(e) => setRegPassword(e.target.value)}
                      className="w-full h-[48px] pl-12 pr-4 rounded-[12px] border border-transparent bg-[#F5F5F7] text-xs text-[#232323] font-medium placeholder-gray-400 transition-all duration-250 outline-none focus:bg-white focus:border-[#FC4C02] focus:ring-4 focus:ring-[#FC4C02]/6"
                      required
                    />
                  </div>

                  <div className="relative font-sans">
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-[#FC4C02]/60">
                      <Lock className="h-4.5 w-4.5" />
                    </div>
                    <input
                      type="password"
                      autoComplete="new-password"
                      placeholder="Confirm Password"
                      value={regConfirmPassword}
                      onChange={(e) => setRegConfirmPassword(e.target.value)}
                      className="w-full h-[48px] pl-12 pr-4 rounded-[12px] border border-transparent bg-[#F5F5F7] text-xs text-[#232323] font-medium placeholder-gray-400 transition-all duration-250 outline-none focus:bg-white focus:border-[#FC4C02] focus:ring-4 focus:ring-[#FC4C02]/6"
                      required
                    />
                  </div>
                </div>

                {/* Continue button */}
                <Button
                  type="submit"
                  className="w-full bg-gradient-to-r from-[#FC4C02] to-[#E64500] text-white border-none font-bold text-xs uppercase tracking-wider h-[48px] rounded-[14px] transition-all hover:-translate-y-0.5 shadow-sm active:translate-y-0 active:scale-[0.99] flex items-center justify-center space-x-1"
                >
                  <span>Continue →</span>
                </Button>

                {/* Divider */}
                <div className="relative flex py-0.5">
                  <div className="flex-grow border-t border-dashed border-[#E8E5E1]" />
                  <span className="flex-shrink mx-2.5 text-[9px] font-bold text-gray-400 uppercase tracking-widest">Or sign in with</span>
                  <div className="flex-grow border-t border-[#E8E5E1] border-dashed" />
                </div>

                {/* Single Google SSO Wide Button */}
                <button
                  type="button"
                  onClick={handleGoogleLogin}
                  className="w-full border border-[#E8E5E1] bg-white text-[#232323] hover:text-[#FC4C02] hover:border-[#FC4C02]/30 font-bold text-[10px] uppercase tracking-widest h-[50px] rounded-[14px] hover:bg-gray-50 flex items-center justify-center transition-all cursor-pointer shadow-sm active:scale-[0.98] space-x-2"
                >
                  <GoogleIcon />
                  <span>Continue with Google</span>
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Bottom switcher text */}
        <div className="text-center text-xs text-[#666666] pt-4 border-t border-[#E8E5E1]/60 mt-4 font-semibold tracking-wide">
          {isLogin ? (
            <span>
              New to LiftLink?{' '}
              <button
                onClick={() => { setIsLogin(false); setError(''); }}
                className="font-bold text-[#FC4C02] hover:text-[#E64500] cursor-pointer outline-none transition-colors ml-1"
              >
                Create Account →
              </button>
            </span>
          ) : (
            <span>
              Already have an account?{' '}
              <button
                onClick={() => { setIsLogin(true); setError(''); }}
                className="font-bold text-[#FC4C02] hover:text-[#E64500] cursor-pointer outline-none transition-colors ml-1"
              >
                Sign In
              </button>
            </span>
          )}
        </div>
      </div>
    </div>
  );
}