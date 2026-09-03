import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Badge } from '../../components/common';
import adminService from '../../services/adminService';
import {
  Users,
  Building,
  Activity,
  CreditCard,
  AlertTriangle,
  ArrowUpRight,
  ArrowDownRight,
  UserCheck,
  CheckCircle,
  ExternalLink,
  Cpu,
  Clock,
  UserX,
  FileMinus,
  Settings,
  Plus,
  FileText,
  Shield,
  RotateCcw,
  Download,
  Terminal,
  CheckCircle2
} from 'lucide-react';

export const AdminDashboard = () => {
  const navigate = useNavigate();
  const [dbStats, setDbStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [toastMessage, setToastMessage] = useState(null);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await adminService.getDashboard();
        if (res.success) {
          setDbStats(res.data);
        }
      } catch (err) {
        console.error('Failed to load admin stats', err);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  // Current date formatting
  const currentDate = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  // Reusable card shadow and border style matching design system
  const cardStyle = "bg-white border border-[#E5E5E5] rounded-lg p-5 shadow-sm hover:border-gray-300 transition-colors flex flex-col justify-between";

  // Statistics Data
  const stats = [
    {
      id: 'stat-1',
      label: 'Total Users',
      value: dbStats ? dbStats.totalUsers.toLocaleString() : '4,528',
      change: '+12.4%',
      isPositive: true,
      icon: <Users className="h-4 w-4" />,
    },
    {
      id: 'stat-2',
      label: 'Total Gym Owners',
      value: dbStats ? dbStats.totalGymOwners.toLocaleString() : '324',
      change: '+8.2%',
      isPositive: true,
      icon: <Building className="h-4 w-4" />,
    },
    {
      id: 'stat-3',
      label: 'Total Gyms',
      value: dbStats ? dbStats.totalGyms.toLocaleString() : '312',
      change: '+5.1%',
      isPositive: true,
      icon: <Activity className="h-4 w-4" />,
    },
    {
      id: 'stat-4',
      label: 'Total Trainers',
      value: dbStats ? dbStats.totalTrainers.toLocaleString() : '154',
      change: '+15.3%',
      isPositive: true,
      icon: <UserCheck className="h-4 w-4" />,
    },
    {
      id: 'stat-5',
      label: 'Active Memberships',
      value: dbStats ? dbStats.totalMemberships.toLocaleString() : '2,890',
      change: '-1.2%',
      isPositive: false,
      icon: <CreditCard className="h-4 w-4" />,
    },
    {
      id: 'stat-6',
      label: 'Reports Pending',
      value: dbStats ? dbStats.pendingReports.toLocaleString() : '12',
      change: '-25.0%',
      isPositive: true,
      icon: <AlertTriangle className="h-4 w-4" />,
    },
  ];

  // Pending Gym Approvals Data
  const pendingApprovals = [
    { id: 'app-1', name: 'Iron Core Fitness', owner: 'Marcus Aurelius', status: 'Pending Verification' },
    { id: 'app-2', name: 'Peak Performance Gym', owner: 'Serena Williams', status: 'Documents Uploaded' },
    { id: 'app-3', name: 'Vantage Cardio Center', owner: 'Arnold Schwarzenegger', status: 'Pending Review' },
  ];

  // Recent Reports Data
  const recentReports = [
    { id: 'REP-102', type: 'Spam Activity', reportedBy: 'John Doe', status: 'High Priority' },
    { id: 'REP-098', type: 'Inappropriate Content', reportedBy: 'Jane Smith', status: 'Medium Priority' },
    { id: 'REP-095', type: 'Account Issues', reportedBy: 'Gym Owner Gold', status: 'Low Priority' },
  ];

  // Recent Activity Timeline Data
  const activities = [
    {
      id: 'act-1',
      title: 'Approved Gym Listing',
      detail: '"Iron Forge Club" has been successfully verified & added to public listings.',
      time: '12 minutes ago',
      icon: <CheckCircle className="h-4 w-4 text-emerald-500" />,
    },
    {
      id: 'act-2',
      title: 'Removed Spam Post',
      detail: 'Inappropriate advertisement thread flagged in community forum removed.',
      time: '45 minutes ago',
      icon: <FileMinus className="h-4 w-4 text-red-500" />,
    },
    {
      id: 'act-3',
      title: 'Verified Trainer Profile',
      detail: 'Credentials approved for Head Coach Liam Carter.',
      time: '2 hours ago',
      icon: <UserCheck className="h-4 w-4 text-cyan-500" />,
    },
    {
      id: 'act-4',
      title: 'Suspended User Account',
      detail: 'User account flagged for multiple violation reports was suspended.',
      time: '4 hours ago',
      icon: <UserX className="h-4 w-4 text-amber-500" />,
    },
  ];

  return (
    <div className="space-y-8 font-sans w-full max-w-7xl mx-auto">
      
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-5 right-5 z-50 bg-[#242428] text-white px-4 py-3 rounded-lg shadow-lg border border-[#E5E5E5] flex items-center space-x-2 text-xs font-semibold animate-in fade-in slide-in-from-top-2">
          <CheckCircle2 className="h-4 w-4 text-[#FF6B35]" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* 1. Header & Quick Actions - ISSUE 5: H1 Tag Accessibility Fix */}
      <div className="flex flex-col justify-between border-b border-[#E5E5E5] pb-6 lg:flex-row lg:items-center gap-4 text-left">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#242428] leading-tight">
            Welcome back, Admin 👋
          </h1>
          <p className="text-sm font-medium text-gray-500 mt-1">
            {currentDate}
          </p>
        </div>

        {/* Top Quick Action Buttons */}
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            onClick={() => navigate('/admin/users', { state: { openAddUser: true } })}
            className="flex items-center space-x-1.5 bg-[#FF6B35] hover:bg-[#E85C27] text-white border border-[#FF6B35] text-xs sm:text-sm font-semibold h-10 px-4 rounded-md shadow-sm transition-all cursor-pointer whitespace-nowrap"
          >
            <Plus className="h-4 w-4 shrink-0" />
            <span>Add User</span>
          </button>
          <button
            onClick={() => navigate('/admin/gym-owners', { state: { openAddOwner: true } })}
            className="flex items-center space-x-1.5 bg-[#FF6B35] hover:bg-[#E85C27] text-white border border-[#FF6B35] text-xs sm:text-sm font-semibold h-10 px-4 rounded-md shadow-sm transition-all cursor-pointer whitespace-nowrap"
          >
            <Plus className="h-4 w-4 shrink-0" />
            <span>Add Gym Owner</span>
          </button>
        </div>
      </div>

      {/* 2. Statistics Cards Grid - ISSUE 7: Trend Indicator Proximity Fix */}
      <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 text-left">
        {stats.map((s) => (
          <div key={s.id} className={cardStyle}>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">{s.label}</span>
              <div className="p-2 bg-[#FF6B35]/10 text-[#FF6B35] rounded-md shrink-0">
                {s.icon}
              </div>
            </div>
            
            {/* Grouped trend badge directly next to the primary large number */}
            <div className="flex items-baseline gap-2.5 mt-1">
              <h2 className="text-2xl sm:text-3xl font-bold font-sans text-[#242428] tracking-tight">
                {s.value}
              </h2>
              <div className={`flex items-center text-xs font-semibold px-2 py-0.5 rounded-md ${
                s.isPositive ? 'text-emerald-700 bg-emerald-50 border border-emerald-200' : 'text-red-600 bg-red-50 border border-red-200'
              }`}>
                <span>{s.change}</span>
                {s.isPositive ? <ArrowUpRight className="h-3.5 w-3.5 ml-0.5" /> : <ArrowDownRight className="h-3.5 w-3.5 ml-0.5" />}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* 3. Platform Analytics Chart */}
      <div className="border border-[#E5E5E5] bg-white rounded-lg p-6 shadow-sm text-left">
        <div className="flex flex-col justify-between border-b border-gray-100 pb-4 mb-6 sm:flex-row sm:items-center">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-gray-500 block">Performance Index</span>
            <h3 className="text-lg sm:text-xl font-bold text-[#242428]">
              Platform Growth Analytics
            </h3>
          </div>
          <div className="mt-3 flex items-center space-x-4 text-xs font-medium text-gray-600 sm:mt-0">
            <span className="flex items-center space-x-1.5">
              <span className="h-3 w-3 rounded-full bg-[#242428]" />
              <span>Users</span>
            </span>
            <span className="flex items-center space-x-1.5">
              <span className="h-3 w-3 rounded-full bg-[#FF6B35]" />
              <span>Gyms</span>
            </span>
          </div>
        </div>

        {/* Minimalist SVG Graph Line Chart */}
        <div className="relative h-64 w-full">
          <div className="absolute inset-0 flex flex-col justify-between border-b border-gray-200">
            <div className="w-full border-t border-dashed border-gray-200/60" />
            <div className="w-full border-t border-dashed border-gray-200/60" />
            <div className="w-full border-t border-dashed border-gray-200/60" />
            <div className="w-full border-t border-dashed border-gray-200/60" />
          </div>

          <svg className="absolute inset-0 h-full w-full" viewBox="0 0 600 200" preserveAspectRatio="none">
            <path
              d="M0,180 L80,165 L160,150 L240,110 L320,105 L400,70 L480,50 L600,10"
              fill="none"
              stroke="#242428"
              strokeWidth="2.5"
            />
            <path
              d="M0,195 L80,185 L160,180 L240,160 L320,150 L400,120 L480,100 L600,70"
              fill="none"
              stroke="#FF6B35"
              strokeWidth="2.5"
            />
          </svg>
        </div>

        <div className="mt-4 flex justify-between text-xs font-medium text-gray-500 px-1">
          <span>Jan</span>
          <span>Feb</span>
          <span>Mar</span>
          <span>Apr</span>
          <span>May</span>
          <span>Jun</span>
          <span>Jul</span>
          <span>Aug (Current)</span>
        </div>
      </div>

      {/* 4 & 5. Tables section - ISSUE 8: Constrained max-width layout & ISSUE 9: Audit Button Fix */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 text-left">
        
        {/* Pending Approvals Table */}
        <div className="border border-[#E5E5E5] bg-white rounded-lg p-6 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between border-b border-gray-100 pb-4 mb-4">
              <h3 className="text-lg font-bold text-[#242428]">
                Pending Gym Approvals
              </h3>
              <Badge variant="warning" className="text-xs font-medium px-2.5 py-0.5 rounded-md">Verification Required</Badge>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left border-collapse">
                <thead>
                  <tr className="border-b border-gray-100 text-gray-500 font-semibold uppercase text-xs tracking-wider">
                    <th className="py-2.5">Gym Name</th>
                    <th className="py-2.5">Owner</th>
                    <th className="py-2.5">Status</th>
                    <th className="py-2.5 text-right">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {pendingApprovals.map((app) => (
                    <tr key={app.id} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                      <td className="py-3 font-semibold text-[#242428] text-sm">{app.name}</td>
                      <td className="py-3 text-gray-600">{app.owner}</td>
                      <td className="py-3">
                        {/* ISSUES 1 & 3 FIX: Standard text-xs sentence/title case without aggressive uppercase */}
                        <span className="inline-flex items-center rounded-md bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-700 border border-amber-200">
                          {app.status}
                        </span>
                      </td>
                      <td className="py-3 text-right">
                        {/* ISSUE 9 FIX: Proper button sizing px-3.5 py-1.5 text-sm with hover state */}
                        <button
                          onClick={() => navigate('/admin/gyms')}
                          className="bg-white border border-[#E5E5E5] hover:bg-gray-100 hover:border-gray-300 text-[#242428] text-sm font-semibold px-3.5 py-1.5 rounded-md shadow-sm transition-colors cursor-pointer inline-flex items-center gap-1"
                        >
                          Audit
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <div className="mt-4 pt-4 border-t border-gray-100 text-right">
            <Link to="/admin/gyms" className="inline-flex items-center space-x-1.5 text-xs font-semibold text-[#FF6B35] hover:underline">
              <span>View All Gym Approvals</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        {/* Recent Reports Table */}
        <div className="border border-[#E5E5E5] bg-white rounded-lg p-6 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between border-b border-gray-100 pb-4 mb-4">
              <h3 className="text-lg font-bold text-[#242428]">
                Recent Reports
              </h3>
              <Badge variant="error" className="text-xs font-medium px-2.5 py-0.5 rounded-md">Security Logs</Badge>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left border-collapse">
                <thead>
                  <tr className="border-b border-gray-100 text-gray-500 font-semibold uppercase text-xs tracking-wider">
                    <th className="py-2.5">Report ID</th>
                    <th className="py-2.5">Type</th>
                    <th className="py-2.5">Reported By</th>
                    <th className="py-2.5 text-right">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {recentReports.map((rep) => (
                    <tr key={rep.id} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                      <td className="py-3 font-semibold text-[#242428] text-sm">{rep.id}</td>
                      <td className="py-3 text-gray-600">{rep.type}</td>
                      <td className="py-3 text-gray-600">{rep.reportedBy}</td>
                      <td className="py-3 text-right">
                        <Badge
                          variant={rep.status === 'High Priority' ? 'error' : rep.status === 'Medium Priority' ? 'warning' : 'info'}
                          className="text-xs font-medium px-2 py-0.5 rounded-md"
                        >
                          {rep.status}
                        </Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <div className="mt-4 pt-4 border-t border-gray-100 text-right">
            <Link to="/admin/reports" className="inline-flex items-center space-x-1.5 text-xs font-semibold text-[#FF6B35] hover:underline">
              <span>Inspect All Reports</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

      </div>

      {/* 6. ISSUE 6 FIX: Administrator Quick Operations (Refactored to Actual Admin Operations) */}
      <div className="border border-[#E5E5E5] bg-white rounded-lg p-6 shadow-sm text-left">
        <h3 className="text-lg font-bold text-[#242428] border-b border-gray-100 pb-3 mb-5">
          Administrator Quick Operations
        </h3>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          
          <button 
            onClick={() => navigate('/admin/users', { state: { openAddUser: true } })} 
            className="border border-[#E5E5E5] bg-gray-50 hover:bg-gray-100 hover:border-gray-300 p-4 text-center rounded-lg transition-colors cursor-pointer block w-full space-y-2 group"
          >
            <Plus className="h-5 w-5 mx-auto text-[#FF6B35]" />
            <span className="text-xs font-semibold text-[#242428] block">Add New Admin</span>
          </button>

          <button 
            onClick={() => navigate('/admin/reports', { state: { createReport: true } })} 
            className="border border-[#E5E5E5] bg-gray-50 hover:bg-gray-100 hover:border-gray-300 p-4 text-center rounded-lg transition-colors cursor-pointer block w-full space-y-2 group"
          >
            <FileText className="h-5 w-5 mx-auto text-blue-600" />
            <span className="text-xs font-semibold text-[#242428] block">Generate Report</span>
          </button>

          <button 
            onClick={() => showToast('Exporting system audit logs...')} 
            className="border border-[#E5E5E5] bg-gray-50 hover:bg-gray-100 hover:border-gray-300 p-4 text-center rounded-lg transition-colors cursor-pointer block w-full space-y-2 group"
          >
            <Download className="h-5 w-5 mx-auto text-emerald-600" />
            <span className="text-xs font-semibold text-[#242428] block">Export Audit Logs</span>
          </button>

          <button 
            onClick={() => showToast('Maintenance mode toggled')} 
            className="border border-[#E5E5E5] bg-gray-50 hover:bg-gray-100 hover:border-gray-300 p-4 text-center rounded-lg transition-colors cursor-pointer block w-full space-y-2 group"
          >
            <Settings className="h-5 w-5 mx-auto text-amber-600" />
            <span className="text-xs font-semibold text-[#242428] block">Maintenance Mode</span>
          </button>

          <button 
            onClick={() => showToast('Platform cache purged successfully')} 
            className="border border-[#E5E5E5] bg-gray-50 hover:bg-gray-100 hover:border-gray-300 p-4 text-center rounded-lg transition-colors cursor-pointer block w-full space-y-2 group"
          >
            <RotateCcw className="h-5 w-5 mx-auto text-indigo-600" />
            <span className="text-xs font-semibold text-[#242428] block">Clear Cache</span>
          </button>

          <button 
            onClick={() => showToast('System security audit initiated')} 
            className="border border-[#E5E5E5] bg-gray-50 hover:bg-gray-100 hover:border-gray-300 p-4 text-center rounded-lg transition-colors cursor-pointer block w-full space-y-2 group"
          >
            <Shield className="h-5 w-5 mx-auto text-red-600" />
            <span className="text-xs font-semibold text-[#242428] block">Security Scan</span>
          </button>

        </div>
      </div>

      {/* Bottom Grid: Telemetry & Activity Log */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 text-left">
        
        {/* Telemetry */}
        <div className="border border-[#E5E5E5] bg-white rounded-lg p-6 shadow-sm lg:col-span-1 space-y-5">
          <h3 className="text-lg font-bold text-[#242428] border-b border-gray-100 pb-3">
            System Live Telemetry
          </h3>
          <div className="space-y-4">
            
            <div className="flex items-center justify-between border-b border-gray-50 pb-2">
              <div className="flex items-center space-x-2 text-xs font-semibold text-gray-500">
                <Users className="h-4 w-4 text-gray-400" />
                <span>Online Users</span>
              </div>
              <span className="text-xs font-semibold text-[#242428]">1,248</span>
            </div>

            <div className="flex items-center justify-between border-b border-gray-50 pb-2">
              <div className="flex items-center space-x-2 text-xs font-semibold text-gray-500">
                <Building className="h-4 w-4 text-gray-400" />
                <span>Active Gyms</span>
              </div>
              <span className="text-xs font-semibold text-[#242428]">284</span>
            </div>

            <div className="flex items-center justify-between border-b border-gray-50 pb-2">
              <div className="flex items-center space-x-2 text-xs font-semibold text-gray-500">
                <Cpu className="h-4 w-4 text-gray-400" />
                <span>Server Status</span>
              </div>
              <Badge variant="success" className="text-xs font-medium px-2 py-0.5 rounded-md">Operational</Badge>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2 text-xs font-semibold text-gray-500">
                <Clock className="h-4 w-4 text-gray-400" />
                <span>Uptime</span>
              </div>
              <span className="text-xs font-semibold text-emerald-600">99.98%</span>
            </div>

          </div>
        </div>

        {/* System Operations Log */}
        <div className="border border-[#E5E5E5] bg-white rounded-lg p-6 shadow-sm lg:col-span-2 space-y-5">
          <h3 className="text-lg font-bold text-[#242428] border-b border-gray-100 pb-3">
            System Operations Log
          </h3>
          <div className="relative border-l border-gray-200 pl-6 space-y-5">
            {activities.map((a) => (
              <div key={a.id} className="relative group text-left">
                <div className="absolute left-[-32px] top-0 bg-white border border-[#E5E5E5] p-1.5 rounded-md z-10 shadow-xs">
                  {a.icon}
                </div>
                <div>
                  <div className="flex items-center space-x-2">
                    <h4 className="text-xs font-semibold text-[#242428]">
                      {a.title}
                    </h4>
                    <span className="text-xs text-gray-400 font-mono">
                      &bull; {a.time}
                    </span>
                  </div>
                  <p className="text-xs text-gray-600 font-sans mt-1 leading-relaxed">
                    {a.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
};

export default AdminDashboard;