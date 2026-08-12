import React, { useState } from 'react';
import { Outlet, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Menu, X, LogOut, ArrowRight } from 'lucide-react';
import Button from '../common/Button';

export const PublicLayout = () => {
  const { user, logout } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleDashboardRedirect = () => {
    if (!user) return;
    if (user.role === 'admin') navigate('/admin/dashboard');
    else if (user.role === 'gymOwner' || user.role === 'gym-owner') navigate('/owner/dashboard');
    else navigate('/user/dashboard');
  };

  const handleLogout = () => {
    logout();
    navigate('/choose-experience');
  };

  return (
    <div className="flex min-h-screen flex-col bg-lift-bg text-lift-dark font-sans select-none">
      {/* Top Navbar */}
      <header className="sticky top-0 z-40 border-b border-[#E5E5E5] bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          {/* Logo / Brand */}
          <Link to="/" className="flex items-center space-x-2.5 text-2xl font-bold tracking-tight text-lift-dark">
            <div className="flex h-9 w-9 items-center justify-center border border-[#E5E5E5] bg-lift-accent text-lift-dark rounded-[8px]">
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2L2 7l10 5 10-5-10-5Z" />
                <path d="M2 17l10 5 10-5" />
                <path d="M2 12l10 5 10-5" />
              </svg>
            </div>
            <span className="font-heading tracking-widest text-3xl pt-1">
              LIFT<span className="text-lift-dark">LINK</span>
            </span>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden items-center space-x-8 md:flex">
            <Link to="/" className="text-sm font-bold uppercase tracking-wider text-lift-dark hover:text-gray-500 transition-colors">
              Home
            </Link>
            <Link to="/gyms" className="text-sm font-bold uppercase tracking-wider text-lift-dark hover:text-gray-500 transition-colors">
              Explore Gyms
            </Link>
            <Link to="/about" className="text-sm font-bold uppercase tracking-wider text-lift-dark hover:text-gray-500 transition-colors">
              About
            </Link>
            <Link to="/pricing" className="text-sm font-bold uppercase tracking-wider text-lift-dark hover:text-gray-500 transition-colors">
              Pricing
            </Link>
          </nav>

          {/* Desktop CTA Button Actions */}
          <div className="hidden items-center space-x-4 md:flex font-heading">
            {user ? (
              <div className="flex items-center space-x-4">
                <Button variant="outline" size="sm" onClick={handleDashboardRedirect}>
                  Dashboard ({user.name})
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleLogout}
                  className="flex items-center space-x-1.5 border border-transparent text-red-600 hover:bg-red-50 hover:text-red-700"
                >
                  <LogOut className="h-4 w-4" />
                  <span>Logout</span>
                </Button>
              </div>
            ) : (
              <>
                <Link to="/choose-experience">
                  <Button variant="ghost" size="sm">Login</Button>
                </Link>
                <Link to="/choose-experience">
                  <Button variant="primary" size="sm" icon={<ArrowRight className="h-4 w-4" />} iconPosition="right">
                    Join Now
                  </Button>
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Action */}
          <div className="md:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="inline-flex items-center justify-center border border-[#E5E5E5] p-2 text-lift-dark hover:bg-gray-100 focus:outline-none rounded-[8px]"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Nav */}
        {mobileMenuOpen && (
          <div className="border-t border-[#E5E5E5] bg-white px-6 py-4 md:hidden">
            <div className="space-y-3 pb-4">
              <Link
                to="/"
                onClick={() => setMobileMenuOpen(false)}
                className="block text-base font-bold uppercase tracking-wider text-lift-dark hover:text-gray-500"
              >
                Home
              </Link>
              <Link
                to="/gyms"
                onClick={() => setMobileMenuOpen(false)}
                className="block text-base font-bold uppercase tracking-wider text-lift-dark hover:text-gray-500"
              >
                Explore Gyms
              </Link>
              <Link
                to="/about"
                onClick={() => setMobileMenuOpen(false)}
                className="block text-base font-bold uppercase tracking-wider text-lift-dark hover:text-gray-500"
              >
                About Us
              </Link>
              <Link
                to="/pricing"
                onClick={() => setMobileMenuOpen(false)}
                className="block text-base font-bold uppercase tracking-wider text-lift-dark hover:text-gray-500"
              >
                Pricing
              </Link>
            </div>
            
            <div className="border-t border-gray-200 pt-4">
              {user ? (
                <div className="space-y-3">
                  <div className="text-xs font-bold uppercase tracking-widest text-gray-400">Account: {user.name}</div>
                  <div className="flex flex-col gap-2">
                    <Button variant="outline" className="w-full" onClick={() => { handleDashboardRedirect(); setMobileMenuOpen(false); }}>
                      Go to Dashboard
                    </Button>
                    <Button variant="ghost" className="w-full text-red-600 hover:bg-red-50" onClick={() => { logout(); setMobileMenuOpen(false); }}>
                      Logout
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col gap-2">
                  <Link to="/login" className="w-full" onClick={() => setMobileMenuOpen(false)}>
                    <Button variant="outline" className="w-full">Login</Button>
                  </Link>
                  <Link to="/login" className="w-full" onClick={() => setMobileMenuOpen(false)}>
                    <Button variant="primary" className="w-full">Join Now</Button>
                  </Link>
                </div>
              )}
            </div>
          </div>
        )}
      </header>

      {/* Content Container */}
      <main className="flex-grow bg-lift-bg">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="border-t border-[#E5E5E5] bg-white text-lift-dark">
        <div className="mx-auto max-w-7xl px-6 py-10">
          {/* Top row */}
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-10 pb-8 border-b border-[#E5E5E5]">
            {/* Brand */}
            <div className="space-y-3">
              <div className="flex items-center space-x-2.5">
                <div className="flex h-8 w-8 items-center justify-center border border-[#E5E5E5] bg-lift-accent text-lift-dark rounded-[6px]">
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 2L2 7l10 5 10-5-10-5Z" />
                    <path d="M2 17l10 5 10-5" />
                    <path d="M2 12l10 5 10-5" />
                  </svg>
                </div>
                <span className="font-heading tracking-widest text-2xl pt-0.5">LIFT<span className="text-lift-dark">LINK</span></span>
              </div>
              <p className="text-xs text-gray-500 max-w-[220px] leading-relaxed">
                The all-in-one fitness platform for partners, gyms, and certified coaches.
              </p>
            </div>

            {/* Nav columns */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 text-xs font-bold uppercase tracking-wider">
              <div className="space-y-3">
                <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-4">Platform</p>
                <Link to="/about" className="block text-gray-600 hover:text-[#FF6B35] transition-colors">About</Link>
                <Link to="/features" className="block text-gray-600 hover:text-[#FF6B35] transition-colors">Features</Link>
                <Link to="/gyms" className="block text-gray-600 hover:text-[#FF6B35] transition-colors">Gyms</Link>
                <Link to="/trainers" className="block text-gray-600 hover:text-[#FF6B35] transition-colors">Trainers</Link>
                <Link to="/community" className="block text-gray-600 hover:text-[#FF6B35] transition-colors">Community</Link>
              </div>
              <div className="space-y-3">
                <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-4">Portals</p>
                <Link to="/login" className="block text-gray-600 hover:text-[#FF6B35] transition-colors">Athlete Login</Link>
                <Link to="/owner/login" className="block text-gray-600 hover:text-[#FF6B35] transition-colors">Gym Owners</Link>
                <Link to="/admin/login" className="block text-gray-600 hover:text-[#FF6B35] transition-colors">Admin</Link>
                <Link to="/login" className="block text-gray-600 hover:text-[#FF6B35] transition-colors">Get Started</Link>
              </div>
              <div className="space-y-3">
                <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-4">Company</p>
                <Link to="/contact" className="block text-gray-600 hover:text-[#FF6B35] transition-colors">Contact</Link>
                <a href="#" className="block text-gray-600 hover:text-[#FF6B35] transition-colors">Privacy Policy</a>
                <a href="#" className="block text-gray-600 hover:text-[#FF6B35] transition-colors">Terms of Service</a>
              </div>
            </div>
          </div>

          {/* Bottom row */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-6">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-gray-400">
              &copy; {new Date().getFullYear()} LiftLink. All rights reserved. Pune, India.
            </p>
            <p className="text-[10px] font-semibold uppercase tracking-wider text-gray-400">
              Built for athletes. Powered by community.
            </p>
          </div>
        </div>
      </footer>

    </div>
  );
};

export default PublicLayout;
