import React, { useState, useRef, useEffect } from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {

  LayoutDashboard,
  Search,
  CreditCard,
  Flame,
  User as UserIcon,
  LogOut,
  Menu,
  X,
  Bell,
  ChevronLeft,
  ChevronRight,
  Settings,
} from 'lucide-react';
import Button from '../common/Button';

export const UserLayout = () => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  // Sidebar Layout States
  const [sidebarOpen, setSidebarOpen] = useState(false);       // Mobile slide drawer
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false); // Desktop collapse

  // Dropdown States
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);

  const notifRef = useRef(null);
  const profileRef = useRef(null);

  const menuItems = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Find Gyms', path: '/dashboard/gyms', icon: Search },
    { name: 'My Memberships', path: '/dashboard/memberships', icon: CreditCard },
    { name: 'Workout Log', path: '/dashboard/workouts', icon: Flame },
    { name: 'My Profile', path: '/dashboard/profile', icon: UserIcon },
  ];

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  // Close dropdowns on click outside
  useEffect(() => {
    const clickOutside = (e) => {
      if (notifRef.current && !notifRef.current.contains(e.target)) {
        setShowNotifications(false);
      }
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setShowProfileDropdown(false);
      }
    };
    document.addEventListener('mousedown', clickOutside);
    return () => document.removeEventListener('mousedown', clickOutside);
  }, []);

  return (
    <div className="flex h-screen overflow-hidden bg-lift-bg text-lift-dark font-sans select-none">
      {/* Mobile Drawer Backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-lift-dark/30 backdrop-blur-sm lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar Navigation */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex flex-col border-r border-[#DADADA] bg-white transition-all duration-200 lg:static lg:translate-x-0 ${
          sidebarCollapsed ? 'lg:w-20' : 'lg:w-64'
        } ${sidebarOpen ? 'w-64 translate-x-0' : 'w-64 -translate-x-full'}`}
      >
        {/* Sidebar Header */}
        <div className="flex h-16 items-center justify-between border-b border-[#DADADA] px-5">
          <Link to="/" className="flex items-center space-x-2.5 text-xl font-bold">
            <div className="flex h-8 w-8 items-center justify-center border border-[#DADADA] bg-lift-accent text-lift-dark rounded-[8px]">
              <svg className="h-4.5 w-4.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2L2 7l10 5 10-5-10-5Z" />
                <path d="M2 17l10 5 10-5" />
                <path d="M2 12l10 5 10-5" />
              </svg>
            </div>
            {!sidebarCollapsed && (
              <span className="font-heading tracking-widest text-2xl pt-1">
                LIFT<span className="text-lift-dark">LINK</span>
              </span>
            )}
          </Link>

          {/* Close mobile nav */}
          <button onClick={() => setSidebarOpen(false)} className="lg:hidden border border-[#DADADA] p-1.5 hover:bg-gray-100 rounded-[8px]">
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Navigation list */}
        <nav className="flex-grow space-y-1.5 px-3 py-6 overflow-y-auto">
          {menuItems.map((item) => {
            const isActive = location.pathname === item.path;
            const Icon = item.icon;
            return (
              <Link
                key={item.name}
                to={item.path}
                onClick={() => setSidebarOpen(false)}
                className={`group flex items-center rounded-[8px] border border-transparent px-3 py-2.5 text-sm font-bold uppercase tracking-wider transition-all ${
                  isActive
                    ? 'bg-lift-accent border-lift-accent/10 text-lift-dark'
                    : 'text-lift-dark hover:bg-gray-50'
                } ${sidebarCollapsed ? 'justify-center' : ''}`}
                title={sidebarCollapsed ? item.name : undefined}
              >
                <Icon className={`h-5 w-5 flex-shrink-0 ${sidebarCollapsed ? '' : 'mr-3'}`} />
                {!sidebarCollapsed && <span>{item.name}</span>}
              </Link>
            );
          })}
        </nav>

        {/* Collapse Sidebar Trigger Button (Desktop Only) */}
        <div className="hidden border-t border-gray-100 p-3 lg:block bg-gray-50/50">
          <button
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            className="flex w-full items-center justify-center border border-[#DADADA] py-2 hover:bg-white transition-colors rounded-[8px]"
          >
            {sidebarCollapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
          </button>
        </div>
      </aside>

      {/* Main Container */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Top Navbar */}
        <header className="flex h-16 items-center justify-between border-b border-[#DADADA] bg-white px-6">
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden border border-[#DADADA] p-2 hover:bg-gray-100 focus:outline-none rounded-[8px]"
            >
              <Menu className="h-4.5 w-4.5" />
            </button>
            <h1 className="text-3xl font-heading tracking-widest text-lift-dark">
              {menuItems.find((item) => item.path === location.pathname)?.name || 'User Dashboard'}
            </h1>
          </div>

          {/* Action Tools */}
          <div className="flex items-center space-x-4">
            
            {/* 1. NOTIFICATION BELL */}
            <div className="relative" ref={notifRef}>
              <button
                onClick={() => setShowNotifications(!showNotifications)}
                className="relative rounded-[8px] border border-[#DADADA] p-2 hover:bg-gray-50 transition-colors"
              >
                <Bell className="h-4.5 w-4.5" />
                <span className="absolute top-1 right-1 flex h-2 w-2 rounded-full bg-lift-dark" />
              </button>
              
              {showNotifications && (
                <div className="absolute right-0 mt-3 w-80 border border-[#DADADA] bg-white p-4 shadow-lg rounded-[12px] z-50 animate-in fade-in slide-in-from-top-2">
                  <h4 className="text-base font-heading tracking-widest text-lift-dark border-b border-[#DADADA] pb-2 mb-2 uppercase">
                    Notifications
                  </h4>
                  <div className="space-y-3.5 text-xs text-lift-dark">
                    <div className="border-b border-gray-100 pb-2 hover:bg-gray-50/50 p-1">
                      <p className="font-bold uppercase tracking-wider text-[10px] text-gray-400">Gym Visit</p>
                      <p className="font-medium mt-0.5">Checked in at Alpha Power Gym at 08:30 AM.</p>
                    </div>
                    <div className="pb-1 hover:bg-gray-50/50 p-1">
                      <p className="font-bold uppercase tracking-wider text-[10px] text-gray-400">Membership</p>
                      <p className="font-medium mt-0.5">Membership successfully renewed for Alpha Power.</p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* 2. PROFILE DROPDOWN */}
            <div className="relative" ref={profileRef}>
              <button
                onClick={() => setShowProfileDropdown(!showProfileDropdown)}
                className="flex items-center space-x-2 border border-[#DADADA] p-1.5 px-3 hover:bg-gray-50 transition-colors cursor-pointer rounded-[8px]"
              >
                <UserIcon className="h-4 w-4" />
                <span className="hidden text-xs font-bold uppercase tracking-wider sm:inline">
                  {user?.name || 'Member'}
                </span>
              </button>

              {showProfileDropdown && (
                <div className="absolute right-0 mt-3 w-56 border border-[#DADADA] bg-white p-4 shadow-lg rounded-[12px] z-50 animate-in fade-in slide-in-from-top-2">
                  <div className="border-b border-gray-100 pb-3 mb-3 text-left">
                    <p className="text-sm font-bold uppercase tracking-wider text-lift-dark">{user?.name || 'Member'}</p>
                    <p className="text-[10px] font-semibold text-gray-400 mt-0.5">{user?.email || 'member@liftlink.com'}</p>
                  </div>
                  <div className="space-y-2">
                    <Link to="/dashboard/profile" onClick={() => setShowProfileDropdown(false)} className="flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-lift-dark hover:text-gray-500 py-1 transition-colors">
                      <UserIcon className="h-4 w-4" />
                      <span>My Profile</span>
                    </Link>
                    <button
                      onClick={() => { handleLogout(); setShowProfileDropdown(false); }}
                      className="flex w-full items-center space-x-2 text-xs font-bold uppercase tracking-wider text-red-600 hover:text-red-700 py-1 text-left transition-colors border-t border-gray-100 pt-2"
                    >
                      <LogOut className="h-4 w-4" />
                      <span>Logout</span>
                    </button>
                  </div>
                </div>
              )}
            </div>

          </div>
        </header>

        {/* Content Panel */}
        <main className="flex-1 overflow-y-auto p-6 bg-lift-bg">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default UserLayout;
