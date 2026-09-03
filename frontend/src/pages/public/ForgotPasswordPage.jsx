import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Mail, CheckCircle } from 'lucide-react';
import { Button, Input } from '../../components/common';
import authService from '../../services/authService';

export default function ForgotPasswordPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  // Reset form states on mount
  useEffect(() => {
    setEmail('');
    setSubmitted(false);
    setError('');
    setSuccessMessage('');
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!email.trim()) {
      setError("Please enter your registered email address.");
      return;
    }

    try {
      setLoading(true);
      const res = await authService.forgotPassword(email.trim());
      if (res.success) {
        setSubmitted(true);
        setSuccessMessage(res.message || "If an account exists for this email, a password reset link has been sent.");
      } else {
        setError(res.message || "Failed to process password recovery request.");
      }
    } catch (err) {
      console.error('ForgotPassword error:', err);
      setError("Server connection error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex h-screen w-screen bg-[#FFFFFF] text-[#242428] font-sans selection:bg-[#FF6B35] selection:text-[#242428] overflow-hidden justify-center items-center">
      
      <div className="w-full max-w-md p-8 bg-white border border-[#E5E5E5] rounded-[24px] shadow-lg text-left space-y-6">
        
        {/* Header */}
        <div className="space-y-2">
          <Link 
            to="/login"
            className="inline-flex items-center space-x-1.5 text-[10px] font-extrabold uppercase tracking-widest text-gray-400 hover:text-black transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Login</span>
          </Link>
          
          <h2 className="text-4xl font-black uppercase font-heading text-[#242428] tracking-tight leading-none mt-2">
            Recover Password<span className="text-[#FF6B35]">.</span>
          </h2>
          <p className="text-xs text-gray-500 font-medium leading-relaxed">
            Enter your registered email below, and we'll transmit a secure reset link directly to your inbox.
          </p>
        </div>

        {error && (
          <div className="flex items-center gap-2 bg-red-50 border border-red-200 text-red-700 text-xs font-semibold px-4 py-2.5 rounded-[10px]">
            <span>{error}</span>
          </div>
        )}

        {submitted ? (
          <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-[12px] text-emerald-800 text-xs space-y-2">
            <div className="font-bold flex items-center space-x-1.5 text-emerald-900">
              <CheckCircle className="h-4 w-4 text-emerald-600 shrink-0" />
              <span>Password Reset Transmitted</span>
            </div>
            <p className="leading-relaxed">
              {successMessage}
            </p>
            <div className="pt-2">
              <Link to="/login" className="text-[10px] font-bold uppercase tracking-wider font-heading text-[#FF6B35] hover:underline">
                Return to login
              </Link>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-[10px] font-extrabold uppercase tracking-widest text-[#242428] font-mono block">
                Email Address
              </label>
              <Input
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full bg-[#FFFFFF] border-[#E5E5E5] focus:border-black h-11 text-xs"
              />
            </div>

            <Button
              type="submit"
              disabled={loading}
              className="w-full bg-[#FF6B35] hover:bg-[#E85C27] text-white border border-[#FF6B35] hover:border-[#E85C27] font-heading text-xs font-bold uppercase tracking-widest h-11 rounded-[8px] transition-all duration-300 disabled:opacity-50"
            >
              {loading ? 'Transmitting Link...' : 'Send Reset Link'}
            </Button>
          </form>
        )}
        
      </div>

    </div>
  );
}