import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Eye, EyeOff, AlertCircle, ArrowRight, CheckCircle2 } from 'lucide-react';
import Logo from '../../components/common/Logo';

export const GymOwnerRegister = () => {
  const { register } = useAuth();
  const navigate = useNavigate();

  // Form States
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [gymName, setGymName] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  useEffect(() => {
    setName('');
    setEmail('');
    setPhone('');
    setGymName('');
    setPassword('');
    setConfirmPassword('');
    setError('');
    setSubmitted(false);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!name || !email || !password || !confirmPassword || !gymName) {
      setError('Please fill in all required fields.');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setLoading(true);
    try {
      const res = await register({
        name,
        email,
        phone,
        password,
        role: 'gymOwner',
        gymName,
      });

      if (res.success) {
        setSubmitted(true);
        setSuccessMessage(res.message || 'Registration submitted successfully. Your account is pending review.');
        setTimeout(() => {
          navigate('/owner/login');
        }, 3000);
      } else {
        setError(res.message || 'Registration failed. Please try again.');
      }
    } catch (err) {
      setError('Registration server error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="h-screen w-screen bg-[#F9F9F9] text-[#242428] font-sans flex overflow-hidden select-none">
      
      {/* LEFT PANEL (48%): Partner Editorial Wall */}
      <div className="hidden lg:flex w-[48%] bg-[#18181B] text-white flex-col justify-between p-10 xl:p-12 h-full relative overflow-hidden shrink-0 border-r border-gray-800">
        {/* Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-[0.25] grayscale contrast-125 mix-blend-luminosity pointer-events-none"
          style={{ backgroundImage: `url('https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&w=1200&q=80')` }}
        />

        {/* Top Branding */}
        <div className="flex items-center justify-between z-10">
          <Link to="/">
            <Logo size="md" textColor="text-white" />
          </Link>
          <span className="text-xs font-semibold px-3 py-1 bg-white/10 text-gray-300 rounded-[6px] border border-white/10">
            Partner Onboarding
          </span>
        </div>

        {/* Hero Editorial Block */}
        <div className="my-auto z-10 space-y-6 text-left max-w-lg">
          <h1 className="text-4xl xl:text-5xl font-extrabold font-heading tracking-tight uppercase leading-[0.98] text-white">
            EXPAND YOUR<br />
            GYM NETWORK<span className="text-[#FF6B35]">.</span>
          </h1>

          <p className="text-sm font-normal text-gray-300 leading-relaxed font-sans">
            Partner with LiftLink to gain instant discovery among thousands of active local lifters and grow recurring subscriptions.
          </p>

          {/* Feature Badges */}
          <div className="flex flex-wrap gap-2 pt-2">
            <span className="text-xs font-medium px-3 py-1.5 bg-white/10 text-gray-200 rounded-[6px] border border-white/10">
              ✨ Instant Member Discovery
            </span>
            <span className="text-xs font-medium px-3 py-1.5 bg-white/10 text-gray-200 rounded-[6px] border border-white/10">
              🔒 Verified Owner Badging
            </span>
            <span className="text-xs font-medium px-3 py-1.5 bg-white/10 text-gray-200 rounded-[6px] border border-white/10">
              📈 30-Day Zero Commission Trial
            </span>
          </div>
        </div>

        {/* Footer Bar */}
        <div className="flex items-center justify-between z-10 border-t border-white/10 pt-4 text-xs font-medium text-gray-400">
          <span>LIFTLINK ONBOARDING</span>
          <span>EST. 2026</span>
        </div>
      </div>

      {/* RIGHT PANEL (52%): Form Container (Zero Scroll) */}
      <div className="w-full lg:w-[52%] bg-white flex flex-col justify-between p-6 sm:p-10 xl:p-12 h-full overflow-hidden">
        
        {/* Navigation Bar */}
        <div className="flex items-center justify-between w-full max-w-[420px] mx-auto">
          <Link to="/owner/login" className="text-xs font-medium text-gray-500 hover:text-gray-900 transition-colors">
            ← Sign in
          </Link>
          <span className="text-[11px] font-medium text-gray-500 bg-gray-100 px-2.5 py-0.5 rounded-[6px] border border-gray-200">
            Partner Application
          </span>
        </div>

        {/* Form Container */}
        <div className="w-full max-w-[420px] mx-auto my-auto text-left">
          
          {/* Header */}
          <div className="mb-4 space-y-1">
            <span className="text-xs font-semibold text-[#FF6B35] uppercase tracking-wider block">
              Partner Registration
            </span>
            <h2 className="text-2xl font-extrabold tracking-tight text-gray-900 font-heading">
              REGISTER YOUR GYM
            </h2>
            <p className="text-xs font-normal text-gray-500">
              Fill in your facility credentials to request gym owner access
            </p>
          </div>

          {/* Success Screen */}
          {submitted ? (
            <div className="space-y-3 text-center py-6">
              <div className="h-10 w-10 bg-emerald-50 border border-emerald-200 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 className="h-5 w-5" />
              </div>
              <h3 className="text-base font-semibold text-gray-900">Application Submitted</h3>
              <p className="text-xs text-gray-500 font-normal leading-relaxed max-w-xs mx-auto">
                {successMessage}
              </p>
              <div className="pt-2">
                <Link 
                  to="/owner/login"
                  className="inline-flex items-center justify-center w-full bg-[#242428] hover:bg-black text-white text-xs font-medium px-4 py-2.5 rounded-[8px] transition-colors"
                >
                  Proceed to Login
                </Link>
              </div>
            </div>
          ) : (
            <>
              {/* Error Banner */}
              {error && (
                <div className="mb-3 flex items-center space-x-2 bg-red-50 border border-red-200 text-red-700 text-xs p-2.5 rounded-[8px]">
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-2.5">
                
                <div className="grid grid-cols-2 gap-2.5">
                  <div className="space-y-1">
                    <label className="text-xs font-medium text-gray-700 block">Owner Full Name</label>
                    <input
                      type="text"
                      autoComplete="name"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Marcus Aurelius"
                      className="w-full border border-gray-200 rounded-[8px] h-9 px-3 bg-white text-xs text-gray-900 placeholder:text-gray-400 outline-none focus:border-gray-900 focus:ring-1 focus:ring-gray-900 transition-colors"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-medium text-gray-700 block">Gym Name</label>
                    <input
                      type="text"
                      required
                      value={gymName}
                      onChange={(e) => setGymName(e.target.value)}
                      placeholder="Iron Core Fitness"
                      className="w-full border border-gray-200 rounded-[8px] h-9 px-3 bg-white text-xs text-gray-900 placeholder:text-gray-400 outline-none focus:border-gray-900 focus:ring-1 focus:ring-gray-900 transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <div className="space-y-1">
                    <label className="text-xs font-medium text-gray-700 block">Work Email</label>
                    <input
                      type="email"
                      autoComplete="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="marcus@ironcore.it"
                      className="w-full border border-gray-200 rounded-[8px] h-9 px-3 bg-white text-xs text-gray-900 placeholder:text-gray-400 outline-none focus:border-gray-900 focus:ring-1 focus:ring-gray-900 transition-colors"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-medium text-gray-700 block">Phone Number</label>
                    <input
                      type="tel"
                      autoComplete="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+1 (555) 000-0000"
                      className="w-full border border-gray-200 rounded-[8px] h-9 px-3 bg-white text-xs text-gray-900 placeholder:text-gray-400 outline-none focus:border-gray-900 focus:ring-1 focus:ring-gray-900 transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <div className="space-y-1">
                    <label className="text-xs font-medium text-gray-700 block">Password</label>
                    <div className="relative">
                      <input
                        type={showPassword ? 'text' : 'password'}
                        autoComplete="new-password"
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="••••••••"
                        className="w-full border border-gray-200 rounded-[8px] h-9 pl-3 pr-8 bg-white text-xs text-gray-900 placeholder:text-gray-400 outline-none focus:border-gray-900 focus:ring-1 focus:ring-gray-900 transition-colors"
                      />
                      <button 
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-2.5 top-2.5 text-gray-400 hover:text-gray-600 cursor-pointer"
                      >
                        {showPassword ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                      </button>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-medium text-gray-700 block">Confirm Password</label>
                    <input
                      type="password"
                      autoComplete="new-password"
                      required
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full border border-gray-200 rounded-[8px] h-9 px-3 bg-white text-xs text-gray-900 placeholder:text-gray-400 outline-none focus:border-gray-900 focus:ring-1 focus:ring-gray-900 transition-colors"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-[#242428] hover:bg-black text-white font-heading font-black tracking-widest text-base h-10 rounded-[12px] transition-colors cursor-pointer disabled:opacity-50 flex items-center justify-center space-x-2 mt-2 shadow-xs"
                >
                  <span>{loading ? 'SUBMITTING...' : 'REGISTER GYM PARTNER'}</span>
                  {!loading && <ArrowRight className="h-4 w-4" />}
                </button>

              </form>

              {/* Switch Footer */}
              <div className="mt-4 text-center text-xs text-gray-500">
                Already registered?{' '}
                <Link to="/owner/login" className="text-[#FF6B35] font-bold hover:underline">
                  Sign in →
                </Link>
              </div>
            </>
          )}

        </div>

        {/* Footer Notice */}
        <div className="text-center text-[11px] text-gray-400 font-normal">
          LiftLink Partner Verification Network
        </div>

      </div>

    </div>
  );
};

export default GymOwnerRegister;
