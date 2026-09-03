import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle, Lock, ShieldCheck } from 'lucide-react';
import { Button, Input } from '../../components/common';
import authService from '../../services/authService';

export default function ResetPasswordPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token') || '';

  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  // Reset password state on mount
  useEffect(() => {
    setPassword('');
    setConfirmPassword('');
    setError('');
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!token) {
      setError('Missing or invalid reset token link.');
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

    try {
      setLoading(true);
      const res = await authService.resetPassword(token, password);

      if (res.success) {
        setPassword('');
        setConfirmPassword('');
        setSuccess(true);
      } else {
        setError(res.message || 'Invalid or expired password reset token.');
      }
    } catch (err) {
      console.error('ResetPassword error:', err);
      setError('Server connection error. Please try again.');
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
            Reset Password<span className="text-[#FF6B35]">.</span>
          </h2>
          <p className="text-xs text-gray-500 font-medium leading-relaxed">
            Enter and confirm your new secure password below.
          </p>
        </div>

        {error && (
          <div className="flex items-center gap-2 bg-red-50 border border-red-200 text-red-700 text-xs font-semibold px-4 py-2.5 rounded-[10px]">
            <span>{error}</span>
          </div>
        )}

        {success ? (
          <div className="p-5 bg-emerald-50 border border-emerald-200 rounded-[12px] text-emerald-800 text-xs space-y-3">
            <div className="font-bold flex items-center space-x-2 text-emerald-900 text-sm">
              <CheckCircle className="h-5 w-5 text-emerald-600 shrink-0" />
              <span>Password Successfully Updated!</span>
            </div>
            <p className="leading-relaxed">
              Your account password has been updated in MongoDB Atlas. You can now log in using your new credentials.
            </p>
            <div className="pt-2">
              <Button
                onClick={() => navigate('/login')}
                className="w-full bg-[#242428] hover:bg-black text-white font-heading text-xs font-bold uppercase tracking-widest h-10 rounded-[8px]"
              >
                Proceed to Login
              </Button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-[10px] font-extrabold uppercase tracking-widest text-[#242428] font-mono block">
                New Password
              </label>
              <Input
                type="password"
                autoComplete="new-password"
                placeholder="Minimum 6 characters"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full bg-[#FFFFFF] border-[#E5E5E5] focus:border-black h-11 text-xs"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-extrabold uppercase tracking-widest text-[#242428] font-mono block">
                Confirm Password
              </label>
              <Input
                type="password"
                autoComplete="new-password"
                placeholder="Repeat new password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
                className="w-full bg-[#FFFFFF] border-[#E5E5E5] focus:border-black h-11 text-xs"
              />
            </div>

            <Button
              type="submit"
              disabled={loading}
              className="w-full bg-[#FF6B35] hover:bg-[#E85C27] text-white border border-[#FF6B35] hover:border-[#E85C27] font-heading text-xs font-bold uppercase tracking-widest h-11 rounded-[8px] transition-all duration-300 disabled:opacity-50"
            >
              {loading ? 'Updating Password...' : 'Update Password'}
            </Button>
          </form>
        )}
        
      </div>

    </div>
  );
}
