import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Eye, EyeOff, AlertCircle, ArrowRight, ChevronLeft } from 'lucide-react';
import Logo from '../../components/common/Logo';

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

  // Form Fields - Register
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regConfirmPassword, setRegConfirmPassword] = useState('');
  const [showRegPassword, setShowRegPassword] = useState(false);

  useEffect(() => {
    setLoginEmail('');
    setLoginPassword('');
    setRegName('');
    setRegEmail('');
    setRegPassword('');
    setRegConfirmPassword('');
    setErrorMessage(null);
  }, [isLogin]);

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage(null);
    if (!loginEmail || !loginPassword) {
      setErrorMessage("Please enter your email and password.");
      return;
    }
    setLoading(true);
    try {
      const res = await login({ email: loginEmail, password: loginPassword });
      if (res.success) {
        if (res.user.role !== 'user') {
          logout();
          const roleTitle = res.user.role === 'admin' ? 'Platform Admin' : 'Gym Owner';
          setErrorMessage(`Access denied. Please use the ${roleTitle} portal.`);
        } else {
          setLoginPassword('');
          navigate('/user/dashboard');
        }
      } else {
        setErrorMessage(res.message || "Invalid credentials. Please try again.");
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
      setErrorMessage("Please fill in all fields.");
      return;
    }
    if (regPassword !== regConfirmPassword) {
      setErrorMessage("Passwords do not match.");
      return;
    }
    setLoading(true);
    try {
      const res = await register({ name: regName, email: regEmail, password: regPassword, role: 'user' });
      if (res.success) {
        setRegPassword('');
        setRegConfirmPassword('');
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
    <div className="h-screen w-screen bg-[#F9F9F9] text-[#242428] font-sans flex overflow-hidden select-none">
      
      {/* LEFT PANEL (50%): Editorial Visual Panel */}
      <div className="hidden lg:flex w-1/2 bg-[#18181B] text-white flex-col justify-between p-10 xl:p-12 h-full relative overflow-hidden shrink-0 border-r border-gray-800">
        {/* Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-[0.20] grayscale contrast-125 mix-blend-luminosity pointer-events-none"
          style={{ backgroundImage: `url('https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&q=80')` }}
        />

        {/* Top Branding */}
        <div className="flex items-center justify-between z-10">
          <Link to="/">
            <Logo size="md" textColor="text-white" />
          </Link>
          <span className="text-xs font-medium px-3 py-1 bg-white/10 text-gray-300 rounded-[6px] border border-white/10">
            User Gateway
          </span>
        </div>

        {/* Hero Editorial Block */}
        <div className="my-auto z-10 space-y-4 text-left max-w-md">
          <h1 className="text-2xl xl:text-3xl font-bold tracking-tight text-white/90 leading-snug font-sans">
            Train Together.<br />
            Progress Everywhere<span className="text-[#FF6B35]">.</span>
          </h1>

          <p className="text-xs text-gray-400 leading-relaxed font-sans">
            Connect with workout partners, discover verified local gyms, design custom routines, and track strength goals in real-time.
          </p>

          {/* Feature Badges */}
          <div className="flex flex-wrap gap-2 pt-1">
            <span className="text-xs font-medium px-2.5 py-1 bg-white/10 text-gray-300 rounded-[6px] border border-white/10">
              🤝 AI Partner Matching
            </span>
            <span className="text-xs font-medium px-2.5 py-1 bg-white/10 text-gray-300 rounded-[6px] border border-white/10">
              🏋️ 500+ Partner Gyms
            </span>
          </div>
        </div>

        {/* Footer Bar */}
        <div className="flex items-center justify-between z-10 border-t border-white/10 pt-4 text-xs font-medium text-gray-400">
          <span>LiftLink Athletics</span>
          <span>Secure Encrypted Gateway</span>
        </div>
      </div>

      {/* RIGHT PANEL (50%): Focal Form Container */}
      <div className="w-full lg:w-1/2 bg-white flex flex-col justify-center p-6 sm:p-10 xl:p-12 h-full overflow-hidden">
        
        {/* Form Container Container */}
        <div className="w-full max-w-[380px] mx-auto space-y-5 text-left">
          
          {/* Top Back Navigation (Streamlined single path - Issue 2 & 3 Fix) */}
          <div className="flex items-center justify-between border-b border-gray-100 pb-3">
            <Link to="/" className="inline-flex items-center space-x-1 text-xs font-medium text-gray-500 hover:text-gray-900 transition-colors">
              <ChevronLeft className="h-3.5 w-3.5" />
              <span>Back to home</span>
            </Link>
          </div>

          {/* Form Header */}
          <div className="space-y-1 text-left">
            <span className="text-xs font-semibold text-[#FF6B35] uppercase tracking-wider block">
              {isLogin ? 'Member Portal' : 'New Registration'}
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-gray-900 font-heading">
              {isLogin ? 'Sign in to LiftLink' : 'Create Account'}
            </h2>
            <p className="text-xs font-normal text-gray-500">
              {isLogin ? 'Enter your credentials below to access your account' : 'Enter your details below to set up your member profile'}
            </p>
          </div>

          {/* Error Banner */}
          {errorMessage && (
            <div className="flex items-center space-x-2 bg-red-50 border border-red-200 text-red-700 text-xs p-3 rounded-[8px]">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{errorMessage}</span>
            </div>
          )}

          {/* LOGIN FORM */}
          {isLogin ? (
            <form onSubmit={handleLoginSubmit} className="space-y-3.5">
              <div className="space-y-1 text-left">
                <label className="text-xs font-medium text-gray-700 block">Email</label>
                <input 
                  type="email"
                  autoComplete="username"
                  required
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  placeholder="alex@example.com"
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
                    type={showLoginPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    required
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full border border-gray-200 rounded-[8px] h-10 pl-3 pr-9 bg-white text-sm text-gray-900 placeholder:text-gray-400 outline-none focus:border-gray-900 focus:ring-1 focus:ring-gray-900 transition-colors"
                  />
                  <button 
                    type="button"
                    onClick={() => setShowLoginPassword(!showLoginPassword)}
                    className="absolute right-3 top-2.5 text-gray-400 hover:text-gray-600 cursor-pointer"
                  >
                    {showLoginPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              {/* Primary submit button with consistent Title Case (Issue 4 Fix) */}
              <button 
                type="submit"
                disabled={loading}
                className="w-full bg-[#FF6B35] hover:bg-[#E85C27] text-white font-semibold text-sm h-11 rounded-[12px] transition-colors cursor-pointer disabled:opacity-50 flex items-center justify-center space-x-2 mt-2 shadow-xs"
              >
                <span>{loading ? 'Signing in...' : 'Sign In'}</span>
                {!loading && <ArrowRight className="h-4 w-4" />}
              </button>
            </form>
          ) : (
            /* REGISTER FORM */
            <form onSubmit={handleRegisterSubmit} className="space-y-3">
              <div className="space-y-1 text-left">
                <label className="text-xs font-medium text-gray-700 block">Full Name</label>
                <input 
                  type="text"
                  autoComplete="name"
                  required
                  value={regName}
                  onChange={(e) => setRegName(e.target.value)}
                  placeholder="Alex Johnson"
                  className="w-full border border-gray-200 rounded-[8px] h-9.5 px-3 bg-white text-sm text-gray-900 placeholder:text-gray-400 outline-none focus:border-gray-900 focus:ring-1 focus:ring-gray-900 transition-colors"
                />
              </div>

              <div className="space-y-1 text-left">
                <label className="text-xs font-medium text-gray-700 block">Email</label>
                <input 
                  type="email"
                  autoComplete="email"
                  required
                  value={regEmail}
                  onChange={(e) => setRegEmail(e.target.value)}
                  placeholder="alex@example.com"
                  className="w-full border border-gray-200 rounded-[8px] h-9.5 px-3 bg-white text-sm text-gray-900 placeholder:text-gray-400 outline-none focus:border-gray-900 focus:ring-1 focus:ring-gray-900 transition-colors"
                />
              </div>

              <div className="grid grid-cols-2 gap-2.5 text-left">
                <div className="space-y-1">
                  <label className="text-xs font-medium text-gray-700 block">Password</label>
                  <div className="relative">
                    <input 
                      type={showRegPassword ? 'text' : 'password'}
                      autoComplete="new-password"
                      required
                      value={regPassword}
                      onChange={(e) => setRegPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full border border-gray-200 rounded-[8px] h-9.5 pl-3 pr-8 bg-white text-xs text-gray-900 placeholder:text-gray-400 outline-none focus:border-gray-900 focus:ring-1 focus:ring-gray-900 transition-colors"
                    />
                    <button 
                      type="button"
                      onClick={() => setShowRegPassword(!showRegPassword)}
                      className="absolute right-2.5 top-2.5 text-gray-400 hover:text-gray-600 cursor-pointer"
                    >
                      {showRegPassword ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                    </button>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-medium text-gray-700 block">Confirm Password</label>
                  <input 
                    type="password"
                    autoComplete="new-password"
                    required
                    value={regConfirmPassword}
                    onChange={(e) => setRegConfirmPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full border border-gray-200 rounded-[8px] h-9.5 px-3 bg-white text-xs text-gray-900 placeholder:text-gray-400 outline-none focus:border-gray-900 focus:ring-1 focus:ring-gray-900 transition-colors"
                  />
                </div>
              </div>

              {/* Primary submit button with consistent Title Case (Issue 4 Fix) */}
              <button 
                type="submit"
                disabled={loading}
                className="w-full bg-[#FF6B35] hover:bg-[#E85C27] text-white font-semibold text-sm h-11 rounded-[12px] transition-colors cursor-pointer disabled:opacity-50 flex items-center justify-center space-x-2 mt-2 shadow-xs"
              >
                <span>{loading ? 'Creating account...' : 'Create Account'}</span>
                {!loading && <ArrowRight className="h-4 w-4" />}
              </button>
            </form>
          )}

          {/* Footer Text — Left-aligned to match form's vertical axis (Issue 1 Fix) */}
          <div className="pt-2 text-left text-xs text-gray-500">
            {isLogin ? (
              <>
                Don't have an account?{' '}
                <button 
                  onClick={() => setIsLogin(false)}
                  className="text-[#FF6B35] font-bold hover:underline cursor-pointer"
                >
                  Create account
                </button>
              </>
            ) : (
              <>
                Already have an account?{' '}
                <button 
                  onClick={() => setIsLogin(true)}
                  className="text-[#FF6B35] font-bold hover:underline cursor-pointer"
                >
                  Sign in
                </button>
              </>
            )}
          </div>

        </div>

      </div>

    </div>
  );
};

export default UserAuth;
