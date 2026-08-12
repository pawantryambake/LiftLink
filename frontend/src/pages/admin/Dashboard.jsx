import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button, Table, Badge } from '../../components/common';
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
  FileText
} from 'lucide-react';

export const AdminDashboard = () => {
  const navigate = useNavigate();
  const [dbStats, setDbStats] = useState(null);
  const [loading, setLoading] = useState(true);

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
  const cardStyle = "bg-white border border-[#E5E5E5] rounded-[12px] p-6 shadow-sm";

  // Statistics Data
  const stats = [
    {
      id: 'stat-1',
      label: 'Total Users',
      value: dbStats ? dbStats.totalUsers.toLocaleString() : '4,528',
      change: '+12.4%',
      isPositive: true,
      icon: <Users className="h-5 w-5 text-lift-dark" />,
    },
    {
      id: 'stat-2',
      label: 'Total Gym Owners',
      value: dbStats ? dbStats.totalGymOwners.toLocaleString() : '324',
      change: '+8.2%',
      isPositive: true,
      icon: <Building className="h-5 w-5 text-lift-dark" />,
    },
    {
      id: 'stat-3',
      label: 'Total Gyms',
      value: dbStats ? dbStats.totalGyms.toLocaleString() : '312',
      change: '+5.1%',
      isPositive: true,
      icon: <Activity className="h-5 w-5 text-lift-dark" />,
    },
    {
      id: 'stat-4',
      label: 'Total Trainers',
      value: dbStats ? dbStats.totalTrainers.toLocaleString() : '154',
      change: '+15.3%',
      isPositive: true,
      icon: <UserCheck className="h-5 w-5 text-lift-dark" />,
    },
    {
      id: 'stat-5',
      label: 'Active Memberships',
      value: dbStats ? dbStats.totalMemberships.toLocaleString() : '2,890',
      change: '-1.2%',
      isPositive: false,
      icon: <CreditCard className="h-5 w-5 text-lift-dark" />,
    },
    {
      id: 'stat-6',
      label: 'Reports Pending',
      value: dbStats ? dbStats.pendingReports.toLocaleString() : '12',
      change: '-25.0%',
      isPositive: true,
      icon: <AlertTriangle className="h-5 w-5 text-lift-dark" />,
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
    <div className="space-y-8 font-sans">
      
      {/* 1. Header & Quick Actions */}
      <div className="flex flex-col justify-between border-b border-[#E5E5E5] pb-6 lg:flex-row lg:items-center gap-4">
        <div>
          <h2 className="text-4xl font-extrabold tracking-wide text-lift-dark font-heading">
            Welcome Back, Admin
          </h2>
          <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mt-1">
            {currentDate}
          </p>
        </div>

        {/* Quick Action Buttons */}
        <div className="flex flex-wrap items-center gap-2.5 font-heading">
          <button
            onClick={() => navigate('/admin/gym-owners', { state: { openAddOwner: true } })}
            className="flex items-center space-x-1.5 bg-[#FF6B35] hover:bg-[#E85C27] text-white text-xs font-bold uppercase tracking-wider h-10 px-4 rounded-[12px] transition-all shadow-sm cursor-pointer whitespace-nowrap border-0"
          >
            <Plus className="h-4 w-4" />
            <span>Add Gym Owner</span>
          </button>
          <button
            onClick={() => navigate('/admin/users', { state: { openAddUser: true } })}
            className="flex items-center space-x-1.5 bg-[#FF6B35] hover:bg-[#E85C27] text-white text-xs font-bold uppercase tracking-wider h-10 px-4 rounded-[12px] transition-all shadow-sm cursor-pointer whitespace-nowrap border-0"
          >
            <Plus className="h-4 w-4" />
            <span>Add User</span>
          </button>
          <button
            onClick={() => navigate('/admin/gyms')}
            className="flex items-center space-x-1.5 bg-white hover:bg-gray-50 text-[#242428] border border-[#E5E5E5] text-xs font-bold uppercase tracking-wider h-10 px-4 rounded-[12px] transition-all shadow-sm cursor-pointer whitespace-nowrap"
          >
            <Building className="h-4 w-4 text-[#FF6B35]" />
            <span>Gyms Registry</span>
          </button>
          <button
            onClick={() => navigate('/admin/reports')}
            className="flex items-center space-x-1.5 bg-white hover:bg-gray-50 text-[#242428] border border-[#E5E5E5] text-xs font-bold uppercase tracking-wider h-10 px-4 rounded-[12px] transition-all shadow-sm cursor-pointer whitespace-nowrap"
          >
            <FileText className="h-4 w-4 text-[#FF6B35]" />
            <span>Audit Reports</span>
          </button>
        </div>
      </div>

      {/* 2. Statistics Cards Grid (6) */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {stats.map((s) => (
          <div key={s.id} className={cardStyle}>
            <div className="flex items-center justify-between">
              <div className="border border-lift-dark/15 p-2.5 rounded-none bg-gray-50">
                {s.icon}
              </div>
              <div className={`flex items-center space-x-1 text-xs font-bold uppercase tracking-wider ${
                s.isPositive ? 'text-emerald-600' : 'text-red-500'
              }`}>
                <span>{s.change}</span>
                {s.isPositive ? <ArrowUpRight className="h-4.5 w-4.5" /> : <ArrowDownRight className="h-4.5 w-4.5" />}
              </div>
            </div>
            <div className="mt-4">
              <h3 className="text-4xl font-extrabold tracking-wider text-lift-dark font-heading">
                {s.value}
              </h3>
              <p className="text-[11px] font-bold uppercase tracking-widest text-gray-400 mt-0.5">
                {s.label}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* 3. Platform Analytics Chart */}
      <div className="border border-[#E5E5E5] bg-white rounded-[12px] p-6 shadow-sm">
        <div className="flex flex-col justify-between border-b border-gray-100 pb-4 mb-6 sm:flex-row sm:items-center">
          <div>
            <h3 className="text-2xl font-bold tracking-wider font-heading text-lift-dark uppercase">
              Platform Growth Analytics
            </h3>
            <p className="text-xs font-medium text-gray-400 mt-0.5">
              Registration trends comparison (User vs Gym listings)
            </p>
          </div>
          <div className="mt-3 flex items-center space-x-4 text-xs font-bold uppercase tracking-wider sm:mt-0">
            <span className="flex items-center space-x-1.5 text-lift-dark">
              <span className="h-3 w-3 border border-lift-dark bg-lift-dark" />
              <span>Users</span>
            </span>
            <span className="flex items-center space-x-1.5 text-lift-dark">
              <span className="h-3 w-3 border border-lift-dark bg-lift-accent" />
              <span>Gyms</span>
            </span>
          </div>
        </div>

        {/* Minimalist SVG Graph Line Chart */}
        <div className="relative h-64 w-full">
          {/* Chart Graph Vector Grid Lines */}
          <div className="absolute inset-0 flex flex-col justify-between border-b border-gray-200">
            <div className="w-full border-t border-dashed border-gray-200/60" />
            <div className="w-full border-t border-dashed border-gray-200/60" />
            <div className="w-full border-t border-dashed border-gray-200/60" />
            <div className="w-full border-t border-dashed border-gray-200/60" />
          </div>

          {/* SVG Vector Drawing Lines */}
          <svg className="absolute inset-0 h-full w-full" viewBox="0 0 600 200" preserveAspectRatio="none">
            {/* User Growth Line (Dark #242428) */}
            <path
              d="M0,180 L80,165 L160,150 L240,110 L320,105 L400,70 L480,50 L600,10"
              fill="none"
              stroke="#242428"
              strokeWidth="2.5"
            />
            {/* Gym Growth Line (Accent #FF6B35) */}
            <path
              d="M0,195 L80,185 L160,180 L240,160 L320,150 L400,120 L480,100 L600,70"
              fill="none"
              stroke="#FF6B35"
              strokeWidth="2.5"
            />
          </svg>
        </div>

        {/* Chart X-axis month ticks */}
        <div className="mt-4 flex justify-between text-[10px] font-bold uppercase tracking-widest text-gray-400 px-1">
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

      {/* Tables section: Approvals and Reports (Side by Side in Large Screen) */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        
        {/* 4. Pending Approvals Table */}
        <div className="border border-[#E5E5E5] bg-white rounded-[12px] p-6 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between border-b border-gray-100 pb-4 mb-4">
              <h3 className="text-2xl font-bold tracking-wider font-heading text-lift-dark uppercase">
                Pending Gym Approvals
              </h3>
              <Badge variant="warning" className="text-[10px] px-2 py-0.5">Verification Required</Badge>
            </div>
            <Table>
              <Table.Header>
                <Table.Row>
                  <Table.HeaderCell>Gym Name</Table.HeaderCell>
                  <Table.HeaderCell>Owner</Table.HeaderCell>
                  <Table.HeaderCell>Status</Table.HeaderCell>
                  <Table.HeaderCell align="right">Action</Table.HeaderCell>
                </Table.Row>
              </Table.Header>
              <Table.Body>
                {pendingApprovals.map((app) => (
                  <Table.Row key={app.id}>
                    <Table.Cell className="font-bold">{app.name}</Table.Cell>
                    <Table.Cell className="text-gray-500">{app.owner}</Table.Cell>
                    <Table.Cell>
                      <span className="inline-flex items-center rounded-none bg-amber-50 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-amber-700 border border-amber-200">
                        {app.status}
                      </span>
                    </Table.Cell>
                    <Table.Cell align="right">
                      <Button variant="outline" size="sm" className="px-3 py-1 font-heading text-xs rounded-none border border-lift-dark">
                        Audit
                      </Button>
                    </Table.Cell>
                  </Table.Row>
                ))}
              </Table.Body>
            </Table>
          </div>
          <div className="mt-4 pt-4 border-t border-gray-100 text-right">
            <Link to="/admin/gyms" className="inline-flex items-center space-x-1.5 text-xs font-bold uppercase tracking-wider text-lift-dark hover:underline">
              <span>View All Gym Approvals</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        {/* 5. Recent Reports Table */}
        <div className="border border-[#E5E5E5] bg-white rounded-[12px] p-6 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between border-b border-gray-100 pb-4 mb-4">
              <h3 className="text-2xl font-bold tracking-wider font-heading text-lift-dark uppercase">
                Recent Reports
              </h3>
              <Badge variant="error" className="text-[10px] px-2 py-0.5">Security Logs</Badge>
            </div>
            <Table>
              <Table.Header>
                <Table.Row>
                  <Table.HeaderCell>Report ID</Table.HeaderCell>
                  <Table.HeaderCell>Type</Table.HeaderCell>
                  <Table.HeaderCell>Reported By</Table.HeaderCell>
                  <Table.HeaderCell align="right">Status</Table.HeaderCell>
                </Table.Row>
              </Table.Header>
              <Table.Body>
                {recentReports.map((rep) => (
                  <Table.Row key={rep.id}>
                    <Table.Cell className="font-bold">{rep.id}</Table.Cell>
                    <Table.Cell className="text-gray-500">{rep.type}</Table.Cell>
                    <Table.Cell>{rep.reportedBy}</Table.Cell>
                    <Table.Cell align="right">
                      <Badge
                        variant={rep.status === 'High Priority' ? 'error' : rep.status === 'Medium Priority' ? 'warning' : 'info'}
                        className="text-[9px]"
                      >
                        {rep.status}
                      </Badge>
                    </Table.Cell>
                  </Table.Row>
                ))}
              </Table.Body>
            </Table>
          </div>
          <div className="mt-4 pt-4 border-t border-gray-100 text-right">
            <Link to="/admin/reports" className="inline-flex items-center space-x-1.5 text-xs font-bold uppercase tracking-wider text-lift-dark hover:underline">
              <span>Inspect All Reports</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

      </div>

      {/* 6. Quick Actions Grid */}
      <div className="border border-[#E5E5E5] bg-white rounded-[12px] p-6 shadow-sm">
        <h3 className="text-2xl font-bold tracking-wider font-heading text-lift-dark uppercase border-b border-gray-100 pb-4 mb-6">
          Administrator Quick Operations
        </h3>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          <Link to="/admin/users" className="border border-[#E5E5E5] bg-gray-50 hover:bg-lift-accent/15 hover:border-lift-dark p-4 text-center rounded-[8px] transition-colors block">
            <Users className="h-5 w-5 mx-auto text-lift-dark mb-2.5" />
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-lift-dark block">Manage Users</span>
          </Link>
          <Link to="/admin/gym-owners" className="border border-[#E5E5E5] bg-gray-50 hover:bg-lift-accent/15 hover:border-lift-dark p-4 text-center rounded-[8px] transition-colors block">
            <Building className="h-5 w-5 mx-auto text-lift-dark mb-2.5" />
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-lift-dark block">Gym Owners</span>
          </Link>
          <Link to="/admin/gyms" className="border border-[#E5E5E5] bg-gray-50 hover:bg-lift-accent/15 hover:border-lift-dark p-4 text-center rounded-[8px] transition-colors block">
            <Activity className="h-5 w-5 mx-auto text-lift-dark mb-2.5" />
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-lift-dark block">Manage Gyms</span>
          </Link>
          <Link to="/admin/trainers" className="border border-[#E5E5E5] bg-gray-50 hover:bg-lift-accent/15 hover:border-lift-dark p-4 text-center rounded-[8px] transition-colors block">
            <UserCheck className="h-5 w-5 mx-auto text-lift-dark mb-2.5" />
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-lift-dark block">Trainers</span>
          </Link>
          <Link to="/admin/reports" className="border border-[#E5E5E5] bg-gray-50 hover:bg-lift-accent/15 hover:border-lift-dark p-4 text-center rounded-[8px] transition-colors block">
            <AlertTriangle className="h-5 w-5 mx-auto text-lift-dark mb-2.5" />
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-lift-dark block">Reports Log</span>
          </Link>
          <Link to="/admin/settings" className="border border-[#E5E5E5] bg-gray-50 hover:bg-lift-accent/15 hover:border-lift-dark p-4 text-center rounded-[8px] transition-colors block">
            <Settings className="h-5 w-5 mx-auto text-lift-dark mb-2.5" />
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-lift-dark block">Platform Config</span>
          </Link>
        </div>
      </div>

      {/* Bottom Grid: Platform Health & Timeline */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        
        {/* 7. Platform Health (Grid of small telemetry cards) */}
        <div className="border border-[#E5E5E5] bg-white rounded-[12px] p-6 shadow-sm lg:col-span-1 space-y-5">
          <h3 className="text-2xl font-bold tracking-wider font-heading text-lift-dark uppercase border-b border-gray-100 pb-3">
            System Live Telemetry
          </h3>
          <div className="space-y-4">
            
            {/* Online Users */}
            <div className="flex items-center justify-between border-b border-gray-50 pb-2">
              <div className="flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-gray-500">
                <Users className="h-4 w-4 text-lift-dark/60" />
                <span>Online Users</span>
              </div>
              <span className="text-sm font-bold font-sans">1,248</span>
            </div>

            {/* Active Gyms */}
            <div className="flex items-center justify-between border-b border-gray-50 pb-2">
              <div className="flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-gray-500">
                <Building className="h-4 w-4 text-lift-dark/60" />
                <span>Active Gyms</span>
              </div>
              <span className="text-sm font-bold font-sans">284</span>
            </div>

            {/* Server Status */}
            <div className="flex items-center justify-between border-b border-gray-50 pb-2">
              <div className="flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-gray-500">
                <Cpu className="h-4 w-4 text-lift-dark/60" />
                <span>Server Status</span>
              </div>
              <Badge variant="success" className="text-[9px]">Operational</Badge>
            </div>

            {/* Platform Uptime */}
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-gray-500">
                <Clock className="h-4 w-4 text-lift-dark/60" />
                <span>Uptime</span>
              </div>
              <span className="text-xs font-bold font-sans tracking-wide text-emerald-600">99.98%</span>
            </div>

          </div>
        </div>

        {/* 8. Recent Activity Timeline */}
        <div className="border border-[#E5E5E5] bg-white rounded-[12px] p-6 shadow-sm lg:col-span-2 space-y-5">
          <h3 className="text-2xl font-bold tracking-wider font-heading text-lift-dark uppercase border-b border-gray-100 pb-3">
            System Operations Log
          </h3>
          <div className="relative border-l border-lift-dark/10 pl-6 space-y-6">
            {activities.map((a) => (
              <div key={a.id} className="relative group text-left">
                {/* Timeline node icon */}
                <div className="absolute left-[-32px] top-0 bg-white border border-[#E5E5E5] p-1.5 rounded-none z-10">
                  {a.icon}
                </div>
                <div>
                  <div className="flex items-center space-x-2">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-lift-dark">
                      {a.title}
                    </h4>
                    <span className="text-[9px] font-bold text-gray-400 uppercase">
                      &bull; {a.time}
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 font-sans mt-1 leading-relaxed">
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