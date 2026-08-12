import React, { useState, useRef, useEffect } from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
  LayoutDashboard,
  Building,
  ClipboardList,
  Users,
  TrendingUp,
  Settings,
  LogOut,
  Menu,
  X,
  Bell,
  ChevronDown,
  User as UserIcon,
  UserCheck,
  CalendarCheck,
  ShoppingBag,
  Star
} from 'lucide-react';
import Button from '../common/Button';

export const GymOwnerLayout = () => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  // Navigation Sidebar States
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Dropdown States
  const [showGymSwitcher, setShowGymSwitcher] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);

  // Mock Registered Gyms
  const registeredGyms = [
    { id: 'gym-1', name: 'Gold\'s Gym - Downtown' },
    { id: 'gym-2', name: 'Iron Forge Club - Uptown' },
    { id: 'gym-3', name: 'Powerhouse Fitness' }
  ];
  const [currentGym, setCurrentGym] = useState(registeredGyms[0]);

  const switcherRef = useRef(null);
  const notifRef = useRef(null);
  const profileRef = useRef(null);

  const isPreview = location.pathname.startsWith('/owner-preview');
  const base = isPreview ? '/owner-preview' : '/owner';

  const menuItems = [
    { name: 'Dashboard', path: `${base}/dashboard`, icon: LayoutDashboard },
    { name: 'My Gym', path: `${base}/gym`, icon: Building },
    { name: 'Membership Plans', path: `${base}/memberships`, icon: ClipboardList },
    { name: 'Members', path: `${base}/members`, icon: Users },
    { name: 'Trainers', path: `${base}/trainers`, icon: UserCheck },
    { name: 'Attendance', path: `${base}/attendance`, icon: CalendarCheck },
    { name: 'Products', path: `${base}/products`, icon: ShoppingBag },
    { name: 'Analytics', path: `${base}/analytics`, icon: TrendingUp },
    { name: 'Reviews', path: `${base}/reviews`, icon: Star },
    { name: 'Profile', path: `${base}/profile`, icon: UserIcon },
    { name: 'Settings', path: `${base}/settings`, icon: Settings },
  ];

  const handleLogout = () => {
    logout();
    navigate('/choose-experience');
  };

  // Close dropdowns on outside click
  useEffect(() => {
    const clickOutside = (e) => {
      if (switcherRef.current && !switcherRef.current.contains(e.target)) {
        setShowGymSwitcher(false);
      }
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
      {/* Mobile Drawer Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-lift-dark/30 backdrop-blur-sm lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar for Desktop & Mobile */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-[#E5E5E5] bg-white transition-transform duration-200 lg:static lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Sidebar Brand Header */}
        <div className="flex h-16 items-center justify-between border-b border-[#E5E5E5] px-5">
          <Link to="/" className="flex items-center space-x-2.5 text-xl font-bold">
            <div className="flex h-8 w-8 items-center justify-center border border-[#E5E5E5] bg-lift-accent text-lift-dark rounded-[8px]">
              <svg className="h-4.5 w-4.5 animate-pulse" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2L2 7l10 5 10-5-10-5Z" />
                <path d="M2 17l10 5 10-5" />
                <path d="M2 12l10 5 10-5" />
              </svg>
            </div>
            <span className="font-heading tracking-widest text-2xl pt-1">
              LIFT<span className="text-lift-dark">LINK</span>
            </span>
          </Link>
          <button onClick={() => setSidebarOpen(false)} className="lg:hidden border border-[#E5E5E5] p-1 hover:bg-gray-100 rounded-[8px]">
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Sidebar Owner Portal Header Indicator */}
        <div className="border-b border-gray-100 bg-gray-50/50 px-5 py-3 text-left">
          <p className="text-[10px] font-extrabold uppercase tracking-widest text-lift-dark">Management Mode</p>
          <p className="text-xs font-bold text-gray-500 uppercase mt-0.5">Gym Owner Portal</p>
        </div>

        {/* Sidebar Navigation */}
        <nav className="flex-grow space-y-1.5 px-3 py-6 overflow-y-auto">
          {menuItems.map((item) => {
            const isActive = location.pathname === item.path;
            const Icon = item.icon;
            return (
              <Link
                key={item.name}
                to={item.path}
                onClick={() => setSidebarOpen(false)}
                className={`group flex items-center rounded-[8px] transition-all duration-200 py-2.5 text-xs font-extrabold uppercase tracking-wider ${
                  isActive
                    ? 'bg-[#FF6B35]/8 text-[#FF6B35] border-l-2 border-l-[#FF6B35] pl-2.5 pr-3 font-extrabold shadow-sm'
                    : 'text-lift-dark hover:text-[#FF6B35] hover:bg-[#FF6B35]/4 hover:translate-x-0.5 pl-3 pr-3 border-l-2 border-l-transparent cursor-pointer'
                }`}
              >
                <Icon className="mr-3 h-5 w-5 flex-shrink-0" />
                <span>{item.name}</span>
              </Link>
            );
          })}
        </nav>

        {/* Sidebar Footer Profile */}
        <div className="border-t border-gray-100 p-4 bg-gray-50/50">
          <Button
            variant="outline"
            onClick={handleLogout}
            className="w-full py-2 flex items-center justify-center space-x-2 border-red-500/20 text-red-600 hover:bg-red-50 hover:border-red-500"
          >
            <LogOut className="h-4 w-4" />
            <span>Logout</span>
          </Button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex flex-1 flex-col overflow-hidden w-full max-w-full">
        {/* Top Navbar */}
        <header className="flex h-16 items-center justify-between border-b border-[#E5E5E5] bg-white px-3 sm:px-6 w-full max-w-full">
          <div className="flex items-center space-x-2 sm:space-x-4 min-w-0 flex-1 mr-2">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden border border-[#E5E5E5] p-2 hover:bg-gray-100 focus:outline-none rounded-[8px] flex-shrink-0"
            >
              <Menu className="h-4.5 w-4.5" />
            </button>

            {/* Breadcrumb */}
            <div className="hidden sm:flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-gray-400">
              <span>LiftLink</span>
              <span>/</span>
              <span className="text-[#FF6B35]">
                {menuItems.find((item) => item.path === location.pathname)?.name || 'Dashboard'}
              </span>
            </div>

            {/* GYM SWITCHER DROPDOWN */}
            <div className="relative z-30 min-w-0" ref={switcherRef}>
              <button
                onClick={() => setShowGymSwitcher(!showGymSwitcher)}
                className="flex items-center space-x-1.5 sm:space-x-2.5 border border-[#E5E5E5] bg-white px-2 py-1.5 sm:px-3 text-xs font-bold uppercase tracking-wider sm:tracking-widest text-lift-dark hover:bg-gray-50 transition-colors rounded-[8px] max-w-[130px] xs:max-w-[200px] sm:max-w-none"
              >
                <Building className="h-3.5 w-3.5 flex-shrink-0" />
                <span className="truncate">{currentGym.name}</span>
                <ChevronDown className="h-3.5 w-3.5 text-lift-dark/40 flex-shrink-0" />
              </button>

              {showGymSwitcher && (
                <div className="absolute left-0 mt-2.5 w-64 max-w-[calc(100vw-2rem)] border border-[#E5E5E5] bg-white shadow-lg rounded-[12px] animate-in fade-in slide-in-from-top-2 z-50">
                  <p className="border-b border-gray-100 px-4 py-2 text-[10px] font-extrabold uppercase tracking-widest text-gray-400">
                    Switch Managed Gyms
                  </p>
                  <div className="p-1.5 space-y-1">
                    {registeredGyms.map((gym) => (
                      <button
                        key={gym.id}
                        onClick={() => {
                          setCurrentGym(gym);
                          setShowGymSwitcher(false);
                        }}
                        className={`flex w-full items-center rounded-[8px] px-3 py-2 text-left text-xs font-bold uppercase tracking-wider transition-colors ${
                          currentGym.id === gym.id
                            ? 'bg-[#FF6B35] text-white'
                            : 'hover:bg-gray-50 text-lift-dark'
                        }`}
                      >
                        {gym.name}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Action Tools */}
          <div className="flex items-center space-x-2 sm:space-x-4 flex-shrink-0">
            
            {/* NOTIFICATION BELL */}
            <div className="relative" ref={notifRef}>
              <button
                onClick={() => setShowNotifications(!showNotifications)}
                className="relative rounded-[8px] border border-[#E5E5E5] p-2 hover:bg-gray-50 transition-colors"
              >
                <Bell className="h-4.5 w-4.5" />
                <span className="absolute top-1 right-1 flex h-2 w-2 rounded-full bg-lift-dark" />
              </button>
              
              {showNotifications && (
                <div className="absolute right-0 mt-3 w-80 max-w-[calc(100vw-2rem)] border border-[#E5E5E5] bg-white p-4 shadow-lg rounded-[12px] z-50 animate-in fade-in slide-in-from-top-2">
                  <h4 className="text-base font-heading tracking-widest text-lift-dark border-b border-gray-100 pb-2 mb-2 uppercase">
                    Alerts
                  </h4>
                  <div className="space-y-3.5 text-xs text-lift-dark">
                    <div className="border-b border-gray-100 pb-2 hover:bg-gray-50/50 p-1">
                      <p className="font-bold uppercase tracking-wider text-[10px] text-gray-400">Verifications</p>
                      <p className="font-medium mt-0.5">Admin successfully verified Alpha Power credentials.</p>
                    </div>
                    <div className="pb-1 hover:bg-gray-50/50 p-1">
                      <p className="font-bold uppercase tracking-wider text-[10px] text-gray-400">Registration</p>
                      <p className="font-medium mt-0.5">2 new member registrations received today.</p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* PROFILE DROPDOWN */}
            <div className="relative" ref={profileRef}>
              <button
                onClick={() => setShowProfileDropdown(!showProfileDropdown)}
                className="flex items-center space-x-1.5 sm:space-x-2 border border-[#E5E5E5] p-1.5 px-2.5 sm:px-3 hover:bg-gray-50 transition-colors cursor-pointer rounded-[8px]"
              >
                <UserIcon className="h-4 w-4" />
                <span className="hidden text-xs font-bold uppercase tracking-wider sm:inline">
                  {user?.name || 'Owner'}
                </span>
              </button>

              {showProfileDropdown && (
                <div className="absolute right-0 mt-3 w-56 max-w-[calc(100vw-2rem)] border border-[#E5E5E5] bg-white p-4 shadow-lg rounded-[12px] z-50 animate-in fade-in slide-in-from-top-2">
                  <div className="border-b border-gray-100 pb-3 mb-3 text-left">
                    <p className="text-sm font-bold uppercase tracking-wider text-lift-dark">{user?.name || 'Gym Owner'}</p>
                    <p className="text-[10px] font-semibold text-gray-400 mt-0.5">{user?.email || 'owner@liftlink.com'}</p>
                  </div>
                  <div className="space-y-2">
                    <Link to={`${base}/profile`} onClick={() => setShowProfileDropdown(false)} className="flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-lift-dark hover:text-gray-500 py-1 transition-colors">
                      <UserIcon className="h-4 w-4" />
                      <span>My Profile</span>
                    </Link>
                    <Link to={`${base}/settings`} onClick={() => setShowProfileDropdown(false)} className="flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-lift-dark hover:text-gray-500 py-1 transition-colors">
                      <Settings className="h-4 w-4" />
                      <span>Settings</span>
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
        <main className="flex-1 overflow-y-auto overflow-x-hidden p-3 sm:p-6 bg-lift-bg w-full max-w-full">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default GymOwnerLayout;
