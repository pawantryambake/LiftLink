import React, { useState, useRef, useEffect } from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
  LayoutDashboard,
  Users,
  Settings,
  LogOut,
  Menu,
  X,
  Bell,
  User as UserIcon,
  Building,
  Activity,
  UserCheck,
  AlertTriangle,
  TrendingUp,
} from 'lucide-react';
import Button from '../common/Button';
import Logo from '../common/Logo';

export const AdminLayout = () => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  // Layout Drawer States
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Dropdown States
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);

  const notifRef = useRef(null);
  const profileRef = useRef(null);

  const isPreview = location.pathname.startsWith('/admin-preview');
  const base = isPreview ? '/admin-preview' : '/admin';

  const menuItems = [
    { name: 'Dashboard', path: `${base}/dashboard`, icon: LayoutDashboard },
    { name: 'Users', path: `${base}/users`, icon: Users },
    { name: 'Gym Owners', path: `${base}/gym-owners`, icon: Building },
    { name: 'Gyms', path: `${base}/gyms`, icon: Activity },
    { name: 'Trainers', path: `${base}/trainers`, icon: UserCheck },
    { name: 'Reports', path: `${base}/reports`, icon: AlertTriangle },
    { name: 'Analytics', path: `${base}/analytics`, icon: TrendingUp },
    { name: 'Settings', path: `${base}/settings`, icon: Settings },
  ];

  const handleLogout = () => {
    logout();
    navigate('/choose-experience');
  };

  // Close menus on outside click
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

      {/* Sidebar Navigation - Fixed & Anchored at Root Layout */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-[#E5E5E5] bg-white transition-transform duration-200 lg:static lg:translate-x-0 shrink-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Brand Header */}
        <div className="flex h-16 items-center justify-between border-b border-[#E5E5E5] px-5">
          <Link to="/">
            <Logo size="md" />
          </Link>
          <button onClick={() => setSidebarOpen(false)} className="lg:hidden border border-[#E5E5E5] p-1 hover:bg-gray-100 rounded-md">
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Secure Admin Badge Panel - Title Case without aggressive uppercase */}
        <div className="border-b border-gray-100 bg-gray-50/50 px-5 py-3 text-left">
          <p className="text-xs font-semibold text-[#FF6B35]">Control Center</p>
          <p className="text-xs font-semibold text-gray-700 mt-0.5">Platform Admin Terminal</p>
        </div>

        {/* Navigation list */}
        <nav className="flex-grow space-y-1 px-3 py-4 overflow-y-auto">
          {menuItems.map((item) => {
            const isActive = location.pathname === item.path;
            const Icon = item.icon;
            return (
              <Link
                key={item.name}
                to={item.path}
                onClick={() => setSidebarOpen(false)}
                className={`group flex items-center rounded-md transition-all py-2.5 text-sm font-medium ${
                  isActive
                    ? 'bg-[#FF6B35]/10 text-[#FF6B35] font-semibold border-l-2 border-l-[#FF6B35] pl-2.5 pr-3 shadow-sm'
                    : 'text-gray-700 hover:text-[#FF6B35] hover:bg-gray-50 pl-3 pr-3 border-l-2 border-l-transparent cursor-pointer'
                }`}
              >
                <Icon className="mr-3 h-4.5 w-4.5 flex-shrink-0" />
                <span>{item.name}</span>
              </Link>
            );
          })}
        </nav>

        {/* Sidebar Footer */}
        <div className="border-t border-gray-100 p-4 bg-gray-50/50">
          <Button
            variant="outline"
            onClick={handleLogout}
            className="w-full py-2 flex items-center justify-center space-x-2 border-red-500/20 text-red-600 hover:bg-red-50 hover:border-red-500 rounded-md text-xs font-semibold"
          >
            <LogOut className="h-4 w-4" />
            <span>Logout</span>
          </Button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex flex-1 flex-col overflow-hidden w-full max-w-full">
        {/* Top Navbar */}
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-[#E5E5E5] bg-white px-3.5 sm:px-6 gap-2 sm:gap-6 w-full max-w-full">
          <div className="flex items-center space-x-2 sm:space-x-4 min-w-0">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden border border-[#E5E5E5] p-2 hover:bg-gray-100 focus:outline-none rounded-md"
            >
              <Menu className="h-4.5 w-4.5" />
            </button>

            {/* Breadcrumb */}
            <div className="hidden sm:flex items-center gap-2 text-xs font-medium text-gray-500">
              <span>LiftLink</span>
              <span>/</span>
              <span className="text-[#FF6B35] font-semibold">
                {menuItems.find((item) => item.path === location.pathname)?.name || 'Dashboard'}
              </span>
            </div>
          </div>

          {/* Action Tools */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            
            {/* NOTIFICATION CENTER */}
            <div className="relative" ref={notifRef}>
              <button
                onClick={() => setShowNotifications(!showNotifications)}
                className="relative rounded-md border border-[#E5E5E5] p-2 hover:bg-gray-50 transition-colors cursor-pointer"
              >
                <Bell className="h-4 w-4 text-gray-600" />
                <span className="absolute top-1 right-1 flex h-2 w-2 rounded-full bg-[#FF6B35]" />
              </button>
              
              {showNotifications && (
                <div className="absolute right-0 mt-3 w-80 max-w-[calc(100vw-2rem)] border border-[#E5E5E5] bg-white p-4 shadow-lg rounded-lg z-50 animate-in fade-in slide-in-from-top-2">
                  <h4 className="text-sm font-semibold text-[#242428] border-b border-gray-100 pb-2 mb-2">
                    Audits & System Logs
                  </h4>
                  <div className="space-y-3 text-xs text-[#242428]">
                    <div className="border-b border-gray-100 pb-2 hover:bg-gray-50 p-1 rounded-md">
                      <p className="font-semibold text-xs text-[#FF6B35]">Verification Pending</p>
                      <p className="font-normal text-gray-700 mt-0.5">Iron Forge submitted credentials for review.</p>
                    </div>
                    <div className="pb-1 hover:bg-gray-50 p-1 rounded-md">
                      <p className="font-semibold text-xs text-red-600">Security Warning</p>
                      <p className="font-normal text-gray-700 mt-0.5">Failed login attempt on administrator account from IP 182.x.</p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* ADMIN PROFILE */}
            <div className="relative" ref={profileRef}>
              <button
                onClick={() => setShowProfileDropdown(!showProfileDropdown)}
                className="flex items-center space-x-2 border border-[#E5E5E5] p-1.5 px-3 hover:bg-gray-50 transition-colors cursor-pointer rounded-md"
              >
                <UserIcon className="h-4 w-4 text-[#FF6B35]" />
                <span className="hidden text-xs font-semibold sm:inline text-[#242428]">
                  {user?.name || 'Demo Admin'}
                </span>
              </button>

              {showProfileDropdown && (
                <div className="absolute right-0 mt-3 w-56 max-w-[calc(100vw-2rem)] border border-[#E5E5E5] bg-white p-4 shadow-lg rounded-lg z-50 animate-in fade-in slide-in-from-top-2">
                  <div className="border-b border-gray-100 pb-3 mb-3 text-left">
                    <p className="text-sm font-semibold text-[#242428]">Admin Security</p>
                    <p className="text-xs text-gray-500 mt-0.5">{user?.email || 'admin@liftlink.com'}</p>
                  </div>
                  <div className="space-y-1">
                    <Link to={`${base}/profile`} onClick={() => setShowProfileDropdown(false)} className="flex items-center space-x-2 text-xs font-medium text-[#242428] hover:text-[#FF6B35] py-1.5 px-2 rounded-md hover:bg-gray-50 transition-colors">
                      <UserIcon className="h-4 w-4" />
                      <span>Admin Profile</span>
                    </Link>
                    <Link to={`${base}/settings`} onClick={() => setShowProfileDropdown(false)} className="flex items-center space-x-2 text-xs font-medium text-[#242428] hover:text-[#FF6B35] py-1.5 px-2 rounded-md hover:bg-gray-50 transition-colors">
                      <Settings className="h-4 w-4" />
                      <span>Security Settings</span>
                    </Link>
                    <button
                      onClick={() => { handleLogout(); setShowProfileDropdown(false); }}
                      className="flex w-full items-center space-x-2 text-xs font-medium text-red-600 hover:bg-red-50 py-1.5 px-2 rounded-md text-left transition-colors border-t border-gray-100 pt-2 mt-1 cursor-pointer"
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

        {/* Content Area */}
        <main className="flex-grow overflow-y-auto overflow-x-hidden p-3.5 sm:p-6 bg-lift-bg w-full max-w-full">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
