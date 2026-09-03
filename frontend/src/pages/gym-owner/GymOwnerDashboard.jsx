import React, { useState } from 'react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip
} from 'recharts';
import {
  Plus,
  FileText,
  CreditCard,
  Users,
  Activity,
  DollarSign,
  UserCheck,
  AlertCircle,
  TrendingUp,
  Award,
  ChevronRight,
  Star,
  CheckCircle,
  ArrowRight
} from 'lucide-react';
import { Button, Badge } from '../../components/common';
import { useNavigate } from 'react-router-dom';

// Charts Colors
const COLORS = ['#242428', '#FF6B35', '#9CA3AF'];

export const GymOwnerDashboard = () => {
  const navigate = useNavigate();
  const [toastMessage, setToastMessage] = useState(null);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  // Action Handlers with routing
  const handleAction = (action) => {
    if (action === 'Add Member') {
      navigate('/owner/members', { state: { openAddMember: true } });
    } else if (action === 'Add Trainer') {
      navigate('/owner/trainers', { state: { openAddTrainer: true } });
    } else if (action === 'Create Membership' || action === 'Create Plan') {
      navigate('/owner/memberships', { state: { openAddPlan: true } });
    } else if (action === 'View Reports') {
      navigate('/owner/analytics');
    } else {
      showToast(`Action Triggered: ${action}`);
    }
  };

  // State for Gym Status toggle
  const [isGymOpen, setIsGymOpen] = useState(true);

  // Mock Performance Data
  const revenueData = [
    { month: 'Jan', revenue: 180000 },
    { month: 'Feb', revenue: 220000 },
    { month: 'Mar', revenue: 250000 },
    { month: 'Apr', revenue: 210000 },
    { month: 'May', revenue: 290000 },
    { month: 'Jun', revenue: 340000 },
    { month: 'Jul', revenue: 420000 }
  ];

  const checkinsData = [
    { day: 'Mon', count: 142 },
    { day: 'Tue', count: 185 },
    { day: 'Wed', count: 210 },
    { day: 'Thu', count: 195 },
    { day: 'Fri', count: 245 },
    { day: 'Sat', count: 160 },
    { day: 'Sun', count: 95 }
  ];

  const distributionData = [
    { name: 'Annual Pro', value: 45 },
    { name: 'Monthly Trial', value: 35 },
    { name: 'Quarterly', value: 20 }
  ];

  return (
    <div className="space-y-6 sm:space-y-8 text-[#242428] font-sans selection:bg-[#FF6B35] max-w-full overflow-x-hidden pb-12">
      {/* Toast notification overlay */}
      {toastMessage && (
        <div className="fixed top-5 right-5 z-50 bg-[#242428] text-white px-4 py-3 rounded-lg shadow-lg border border-[#E5E5E5] flex items-center space-x-2 text-xs font-semibold animate-in fade-in slide-in-from-top-2">
          <CheckCircle className="h-4 w-4 text-[#FF6B35]" />
          <span>{toastMessage}</span>
        </div>
      )}
      
      {/* 1. HEADER & TOP ACTIONS (Button Hierarchy Fix) */}
      <div className="flex flex-col justify-between items-start gap-4 sm:gap-6 border-b border-gray-200 pb-6 sm:pb-8 xl:flex-row xl:items-center w-full max-w-full">
        <div className="text-left space-y-1 w-full max-w-full">
          <div className="flex items-center space-x-2">
            <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Terminal Hub</span>
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#242428] leading-tight">
            Dashboard
          </h1>
          <p className="text-sm text-gray-500 font-medium leading-relaxed max-w-full">
            Welcome back! Here's a complete overview of your gym's performance today.
          </p>
        </div>

        {/* Quick Actions Panel: "Add Member" as Primary, others as Secondary Outline */}
        <div className="flex flex-wrap gap-2.5 sm:gap-3 w-full xl:w-auto">
          <button
            onClick={() => handleAction('Add Member')}
            className="flex items-center justify-center space-x-1.5 bg-[#FF6B35] hover:bg-[#E85C27] text-white border border-[#FF6B35] text-xs sm:text-sm font-semibold h-10 px-4 rounded-md shadow-sm transition-all cursor-pointer whitespace-nowrap"
          >
            <Plus className="h-4 w-4 shrink-0" />
            <span>Add Member</span>
          </button>
          <button
            onClick={() => handleAction('Add Trainer')}
            className="flex items-center justify-center space-x-1.5 bg-white border border-[#E5E5E5] text-[#242428] hover:bg-gray-50 hover:border-gray-300 text-xs sm:text-sm font-semibold h-10 px-4 rounded-md shadow-sm transition-all cursor-pointer whitespace-nowrap"
          >
            <Plus className="h-4 w-4 shrink-0 text-gray-500" />
            <span>Add Trainer</span>
          </button>
          <button
            onClick={() => handleAction('Create Membership')}
            className="flex items-center justify-center space-x-1.5 bg-white border border-[#E5E5E5] text-[#242428] hover:bg-gray-50 hover:border-gray-300 text-xs sm:text-sm font-semibold h-10 px-4 rounded-md shadow-sm transition-all cursor-pointer whitespace-nowrap"
          >
            <CreditCard className="h-4 w-4 shrink-0 text-gray-500" />
            <span>Create Plan</span>
          </button>
          <button
            onClick={() => handleAction('View Reports')}
            className="flex items-center justify-center space-x-1.5 bg-white border border-[#E5E5E5] text-[#242428] hover:bg-gray-50 hover:border-gray-300 text-xs sm:text-sm font-semibold h-10 px-4 rounded-md shadow-sm transition-all cursor-pointer whitespace-nowrap"
          >
            <FileText className="h-4 w-4 shrink-0 text-gray-500" />
            <span>View Reports</span>
          </button>
        </div>
      </div>

      {/* 2. SUMMARY STATS CARDS (6 Grid Layout - H2 Heading Fix & Truncate Removal) */}
      <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 xl:grid-cols-6 w-full">
        {[
          { label: 'Total Members', val: '1,480', icon: <Users className="h-4 w-4" /> },
          { label: 'Active Memberships', val: '1,242', icon: <Activity className="h-4 w-4" /> },
          { label: 'Monthly Revenue', val: '₹4.2L', icon: <DollarSign className="h-4 w-4" /> },
          { label: 'Total Trainers', val: '18', icon: <Award className="h-4 w-4" /> },
          { label: "Today's Check-ins", val: '245', icon: <UserCheck className="h-4 w-4" /> },
          { label: 'Pending Requests', val: '12', icon: <AlertCircle className="h-4 w-4" /> }
        ].map((card, idx) => (
          <div 
            key={idx}
            className="border border-[#E5E5E5] rounded-lg p-4 text-left transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:border-gray-300 bg-white shadow-sm flex flex-col justify-between w-full"
          >
            <div className="flex justify-between items-start text-gray-400 mb-2 gap-1">
              {/* Removed truncate class so labels wrap naturally */}
              <span className="text-xs font-semibold text-gray-500 leading-snug">{card.label}</span>
              <div className="p-1.5 bg-[#FF6B35]/10 border border-[#FF6B35]/20 text-[#FF6B35] rounded-md flex items-center justify-center shrink-0">
                {card.icon}
              </div>
            </div>
            {/* DOM Heading Fix: Changed h3 to h2 */}
            <h2 className="text-2xl sm:text-3xl font-bold font-sans text-[#242428] tracking-tight mt-1">
              {card.val}
            </h2>
          </div>
        ))}
      </div>

      {/* 3. CHARTS GRID SECTION */}
      <div className="grid grid-cols-1 gap-6 sm:gap-8 xl:grid-cols-12 w-full max-w-full">
        
        {/* Line Chart: Monthly Revenue */}
        <div className="xl:col-span-7 bg-white border border-[#E5E5E5] rounded-lg p-5 sm:p-6 text-left shadow-sm transition-all duration-200 hover:shadow-md hover:border-gray-300 w-full overflow-hidden">
          <div className="flex flex-col xs:flex-row xs:items-center justify-between gap-2 sm:gap-4 mb-5">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-gray-500 block">Financial Trends</span>
              <h4 className="text-lg sm:text-xl font-bold text-[#242428]">Monthly Revenue</h4>
            </div>
            <div className="flex items-center space-x-1.5 text-xs text-emerald-600 font-semibold bg-emerald-50 px-2.5 py-1 rounded-md self-start xs:self-auto border border-emerald-200">
              <TrendingUp className="h-3.5 w-3.5" />
              <span>+24% vs Last Month</span>
            </div>
          </div>
          <div className="h-[230px] sm:h-[270px] w-full max-w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={revenueData} margin={{ top: 10, right: 15, left: 10, bottom: 0 }}>
                <CartesianGrid stroke="#F3F4F6" strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="month" stroke="#666666" fontSize={11} tickLine={false} />
                <YAxis 
                  stroke="#666666" 
                  fontSize={11} 
                  tickLine={false} 
                  width={55}
                  tickFormatter={(val) => {
                    if (val === 0) return '₹0';
                    if (val >= 1000) return `₹${val / 1000}K`;
                    return `₹${val}`;
                  }}
                />
                <Tooltip 
                  content={({ active, payload, label }) => {
                    if (active && payload && payload.length) {
                      return (
                        <div className="bg-[#242428] text-white px-3 py-2 rounded-md text-xs font-sans shadow-md border border-gray-700">
                          <span className="font-semibold">{label} — ₹{payload[0].value.toLocaleString('en-IN')}</span>
                        </div>
                      );
                    }
                    return null;
                  }}
                />
                <Line type="monotone" dataKey="revenue" stroke="#FF6B35" strokeWidth={2.5} activeDot={{ r: 6, fill: '#FF6B35', stroke: '#242428', strokeWidth: 2 }} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Bar Chart: Daily Check-ins */}
        <div className="xl:col-span-5 bg-white border border-[#E5E5E5] rounded-lg p-5 sm:p-6 text-left shadow-sm transition-all duration-200 hover:shadow-md hover:border-gray-300 w-full overflow-hidden">
          <div className="mb-5">
            <span className="text-xs font-semibold uppercase tracking-wider text-gray-500 block">Attendance Nodes</span>
            <h4 className="text-lg sm:text-xl font-bold text-[#242428]">Daily Check-ins</h4>
          </div>
          <div className="h-[230px] sm:h-[270px] w-full max-w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={checkinsData} margin={{ top: 10, right: 0, left: -25, bottom: 0 }}>
                <CartesianGrid stroke="#F3F4F6" strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="day" stroke="#666666" fontSize={11} tickLine={false} />
                <YAxis stroke="#666666" fontSize={11} tickLine={false} />
                <Tooltip 
                  contentStyle={{ background: '#242428', color: '#FFF', borderRadius: '6px', border: 'none', fontSize: '12px' }}
                  cursor={{ fill: 'rgba(255, 107, 53, 0.08)' }}
                />
                <Bar dataKey="count" fill="#242428" radius={[4, 4, 0, 0]}>
                  {checkinsData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.day === 'Fri' ? '#FF6B35' : '#242428'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

      {/* 4. PIE CHART & QUICK OVERVIEW SPLIT */}
      <div className="grid grid-cols-1 gap-6 sm:gap-8 xl:grid-cols-12 w-full max-w-full">
        
        {/* Pie Chart: Membership Type Distribution */}
        <div className="xl:col-span-4 bg-white border border-[#E5E5E5] rounded-lg p-5 sm:p-6 text-left shadow-sm flex flex-col justify-between w-full overflow-hidden">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-gray-500 block">Member Shares</span>
            <h4 className="text-lg sm:text-xl font-bold text-[#242428] mb-4">Membership Splits</h4>
          </div>
          
          <div className="h-[180px] sm:h-[200px] w-full relative flex items-center justify-center my-2">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={distributionData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={70}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {distributionData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute flex flex-col items-center pointer-events-none">
              <span className="text-xs font-medium text-gray-500">Total Shares</span>
              <span className="text-2xl font-bold text-[#242428]">100%</span>
            </div>
          </div>

          <div className="space-y-2 border-t border-gray-100 pt-4 text-xs">
            {distributionData.map((item, idx) => (
              <div key={idx} className="flex justify-between items-center">
                <div className="flex items-center space-x-2 min-w-0">
                  <span className="h-2.5 w-2.5 rounded-full shrink-0" style={{ backgroundColor: COLORS[idx] }} />
                  <span className="font-medium text-gray-600 truncate">{item.name}</span>
                </div>
                <span className="font-semibold text-[#242428] ml-2 shrink-0">{item.value}%</span>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Overview (Classes, Renewals, Requests, Payments) */}
        <div className="xl:col-span-8 bg-white border border-[#E5E5E5] rounded-lg p-5 sm:p-6 text-left shadow-sm grid grid-cols-1 sm:grid-cols-2 gap-6 w-full overflow-hidden">
          
          {/* Section: Today's Classes */}
          <div className="space-y-3">
            <h5 className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-gray-500 border-b border-gray-100 pb-2">Today's Class Schedule</h5>
            <div className="space-y-3">
              {[
                { name: 'HIIT Circuit', coach: 'Coach Vikram', time: '08:00 AM' },
                { name: 'Power Yoga Flow', coach: 'Coach Priya', time: '10:00 AM' },
                { name: 'Strength Volume', coach: 'Coach Liam', time: '06:00 PM' }
              ].map((item, idx) => (
                <div key={idx} className="flex justify-between items-center text-xs gap-2 min-w-0">
                  <div className="min-w-0 flex-1">
                    <span className="font-semibold text-[#242428] block truncate text-sm">{item.name}</span>
                    <span className="text-xs text-gray-500 block truncate">{item.coach}</span>
                  </div>
                  <span className="bg-[#242428] text-white px-2.5 py-1 rounded-md text-xs font-medium shrink-0">{item.time}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Section: Upcoming Renewals */}
          <div className="space-y-3">
            <h5 className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-gray-500 border-b border-gray-100 pb-2">Upcoming Renewals</h5>
            <div className="space-y-3">
              {[
                { name: 'Rahul Sharma', expires: 'In 2 Days', type: 'Annual Pro' },
                { name: 'Simran Kaur', expires: 'In 5 Days', type: 'Monthly Trial' },
                { name: 'Nehal Verma', expires: 'In 9 Days', type: 'Quarterly' }
              ].map((item, idx) => (
                <div key={idx} className="flex justify-between items-center text-xs gap-2 min-w-0">
                  <div className="min-w-0 flex-1">
                    <span className="font-semibold text-[#242428] block truncate text-sm">{item.name}</span>
                    <span className="text-xs text-gray-500 block truncate">{item.type}</span>
                  </div>
                  <span className="bg-red-50 text-red-600 border border-red-100 px-2 py-0.5 rounded-md font-semibold text-xs shrink-0">{item.expires}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Section: New Member Requests (Approve Button Fix) */}
          <div className="space-y-3">
            <h5 className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-gray-500 border-b border-gray-100 pb-2">New Member Requests</h5>
            <div className="space-y-3">
              {[
                { name: 'Aman Gupta', ago: '1h ago', plan: 'Annual Premium' },
                { name: 'Priya Sen', ago: '4h ago', plan: 'Gold Monthly' }
              ].map((item, idx) => (
                <div key={idx} className="flex justify-between items-center text-xs gap-2 min-w-0">
                  <div className="min-w-0 flex-1">
                    <span className="font-semibold text-[#242428] block truncate text-sm">{item.name}</span>
                    <span className="text-xs text-gray-500 block truncate">{item.plan}</span>
                  </div>
                  <div className="flex space-x-2 items-center shrink-0">
                    <span className="text-xs text-gray-400 font-mono">{item.ago}</span>
                    {/* Fixed Approve button to look like clickable button with proper py-1.5 px-3 padding */}
                    <button 
                      onClick={() => showToast(`Approved membership for ${item.name}`)}
                      className="bg-[#FF6B35] hover:bg-[#E85C27] text-white border border-[#FF6B35] text-xs font-semibold px-3 py-1.5 rounded-md shadow-sm transition-colors cursor-pointer"
                    >
                      Approve
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Section: Recent Payments */}
          <div className="space-y-3">
            <h5 className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-gray-500 border-b border-gray-100 pb-2">Recent Payments</h5>
            <div className="space-y-3">
              {[
                { name: 'Kabir Mehta', amt: '₹4,500', method: 'UPI' },
                { name: 'Ritu Joshi', amt: '₹12,000', method: 'Card' }
              ].map((item, idx) => (
                <div key={idx} className="flex justify-between items-center text-xs gap-2 min-w-0">
                  <div className="min-w-0 flex-1">
                    <span className="font-semibold text-[#242428] block truncate text-sm">{item.name}</span>
                    <span className="text-xs text-gray-500 block truncate">{item.method}</span>
                  </div>
                  <span className="font-bold text-[#242428] text-sm shrink-0">{item.amt}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

      {/* 5. DATA TABLES: MEMBERS & TRAINERS */}
      <div className="grid grid-cols-1 gap-6 sm:gap-8 xl:grid-cols-12 w-full max-w-full">
        
        {/* Table: Recent Members */}
        <div className="xl:col-span-8 bg-white border border-[#E5E5E5] rounded-lg p-5 sm:p-6 text-left shadow-sm w-full overflow-hidden">
          <div className="flex justify-between items-center mb-5 min-w-0">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-gray-500 block">Directory Nodes</span>
              <h4 className="text-lg sm:text-xl font-bold text-[#242428]">Recent Members</h4>
            </div>
            {/* Standardized "View All" link */}
            <button 
              onClick={() => navigate('/owner/members')}
              className="text-xs sm:text-sm font-semibold text-[#FF6B35] hover:text-[#E85C27] hover:underline flex items-center gap-1 cursor-pointer transition-colors group"
            >
              <span>View All</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </button>
          </div>
          <div className="w-full overflow-x-auto border-t sm:border-t-0 border-gray-100 -mx-4 px-4 sm:mx-0 sm:px-0">
            <table className="w-full text-xs text-left border-collapse min-w-[420px] sm:min-w-full">
              <thead>
                <tr className="border-b border-gray-100 text-gray-500 uppercase text-xs font-semibold tracking-wider">
                  <th className="py-2.5">Profile</th>
                  <th className="py-2.5">Name</th>
                  <th className="py-2.5">Membership</th>
                  <th className="py-2.5">Joined</th>
                  <th className="py-2.5 text-right">Status</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { id: 1, name: 'Vikram Malhotra', plan: 'Gold Pro Annual', date: 'Aug 1, 2026', status: 'Active', img: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=64&h=64&q=80' },
                  { id: 2, name: 'Ananya Sen', plan: 'Elite Annual', date: 'Jul 28, 2026', status: 'Active', img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=64&h=64&q=80' },
                  { id: 3, name: 'Sameer Roy', plan: 'Monthly Trial', date: 'Jul 25, 2026', status: 'Expiring', img: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=64&h=64&q=80' }
                ].map((member) => (
                  <tr key={member.id} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                    <td className="py-2.5">
                      <div className="h-8 w-8 rounded-full border border-gray-200 overflow-hidden shrink-0">
                        <img src={member.img} alt={member.name} className="h-full w-full object-cover" />
                      </div>
                    </td>
                    <td className="py-2.5 font-semibold text-[#242428] text-sm">{member.name}</td>
                    <td className="py-2.5 font-medium text-gray-600">{member.plan}</td>
                    <td className="py-2.5 text-gray-500 font-mono">{member.date}</td>
                    <td className="py-2.5 text-right">
                      <Badge 
                        variant={member.status === 'Active' ? 'accent' : 'outline'} 
                        className={`text-xs font-semibold px-2 py-0.5 rounded-md ${
                          member.status === 'Active' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'text-amber-600 bg-amber-50 border-amber-200'
                        }`}
                      >
                        {member.status}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* List: Active Trainers (Standardized "View All" link) */}
        <div className="xl:col-span-4 bg-white border border-[#E5E5E5] rounded-lg p-5 sm:p-6 text-left shadow-sm flex flex-col justify-between w-full overflow-hidden">
          <div>
            <div className="flex justify-between items-center mb-5 min-w-0">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-gray-500 block">Specialists</span>
                <h4 className="text-lg sm:text-xl font-bold text-[#242428]">Active Trainers</h4>
              </div>
              {/* Standardized wording from "All" to "View All" */}
              <button 
                onClick={() => navigate('/owner/trainers')}
                className="text-xs sm:text-sm font-semibold text-[#FF6B35] hover:text-[#E85C27] hover:underline flex items-center gap-1 cursor-pointer transition-colors group"
              >
                <span>View All</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </button>
            </div>
            
            <div className="space-y-3.5">
              {[
                { name: 'Liam Carter', spec: 'Strength & Conditioning', rating: 4.9, img: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=64&h=64&q=80' },
                { name: 'Priya Das', spec: 'Hatha Yoga & Meditation', rating: 4.8, img: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=64&h=64&q=80' },
                { name: 'Vikram Kapoor', spec: 'Cardio & Endurance', rating: 4.7, img: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=64&h=64&q=80' }
              ].map((trainer, idx) => (
                <div key={idx} className="flex justify-between items-center pb-3 border-b border-gray-50 last:border-0 last:pb-0 min-w-0 gap-2">
                  <div className="flex items-center space-x-3 min-w-0 flex-1">
                    <div className="h-9 w-9 rounded-full border border-gray-200 overflow-hidden shrink-0">
                      <img src={trainer.img} alt={trainer.name} className="h-full w-full object-cover" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <span className="font-semibold text-sm text-[#242428] block truncate">{trainer.name}</span>
                      {/* Fixed micro-text: "Strength & Conditioning" uses text-xs */}
                      <span className="text-xs text-gray-500 block truncate">{trainer.spec}</span>
                    </div>
                  </div>
                  <div className="flex items-center space-x-1 text-xs font-semibold text-amber-500 shrink-0">
                    <Star className="h-3.5 w-3.5 fill-amber-500" />
                    <span>{trainer.rating}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>

      {/* 6. STATUS CONTROL & ANNOUNCEMENTS (Vertical Alignment & Density Fix) */}
      <div className="grid grid-cols-1 gap-6 sm:gap-8 xl:grid-cols-12 w-full max-w-full">
        
        {/* Gym Status Metrics */}
        <div className="xl:col-span-6 bg-white border border-[#E5E5E5] rounded-lg p-6 text-left shadow-sm space-y-6 w-full overflow-hidden">
          
          {/* Header with Perfect Vertical Alignment using flex items-center */}
          <div className="flex items-center justify-between min-w-0">
            <div className="min-w-0">
              <span className="text-xs font-semibold uppercase tracking-wider text-gray-500 block">Operation Node</span>
              <h4 className="text-lg sm:text-xl font-bold text-[#242428]">Gym Status</h4>
            </div>
            
            {/* Vertically Aligned Status Switch Toggle */}
            <div className="flex items-center space-x-2.5 shrink-0 ml-2">
              <span className="text-xs font-semibold text-gray-600">{isGymOpen ? 'OPEN' : 'CLOSED'}</span>
              <button 
                onClick={() => setIsGymOpen(!isGymOpen)}
                className={`relative w-11 h-6 rounded-full transition-colors duration-300 border focus:outline-none cursor-pointer ${
                  isGymOpen ? 'bg-[#FF6B35] border-[#FF6B35]' : 'bg-gray-200 border-gray-300'
                }`}
              >
                <span 
                  className={`absolute top-0.5 left-0.5 h-4.5 w-4.5 rounded-full bg-white transition-transform duration-300 shadow-sm ${
                    isGymOpen ? 'transform translate-x-5' : ''
                  }`}
                />
              </button>
            </div>
          </div>

          {/* Reduced Density with Increased Whitespace */}
          <div className="grid grid-cols-3 gap-4 border-t border-gray-100 pt-5 text-center">
            <div className="space-y-1">
              <span className="text-xs font-semibold uppercase tracking-wider text-gray-500 block truncate">Max Capacity</span>
              <span className="text-sm sm:text-base font-bold text-[#242428] block truncate">350 Nodes</span>
            </div>
            <div className="space-y-1">
              <span className="text-xs font-semibold uppercase tracking-wider text-gray-500 block truncate">Attendance Rate</span>
              <span className="text-sm sm:text-base font-bold text-[#242428] block truncate">70% / split</span>
            </div>
            <div className="space-y-1">
              <span className="text-xs font-semibold uppercase tracking-wider text-gray-500 block truncate">Peak Time</span>
              <span className="text-xs sm:text-sm font-semibold text-[#FF6B35] bg-[#242428] px-2 py-0.5 rounded-md block truncate">18:00 - 20:00</span>
            </div>
          </div>

          {/* Softened 'Current Load Density' Progress Bar (h-2, brand orange fill instead of heavy black) */}
          <div className="space-y-2 pt-2">
            <div className="flex justify-between text-xs font-medium text-gray-500">
              <span>Current Load Density</span>
              <span className="font-semibold text-[#242428]">245/350 (70%)</span>
            </div>
            <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden border border-gray-200/50">
              <div 
                className="bg-[#FF6B35] h-full transition-all duration-500 rounded-full"
                style={{ width: '70%' }}
              />
            </div>
          </div>
        </div>

        {/* Announcements Registry */}
        <div className="xl:col-span-6 bg-white border border-[#E5E5E5] rounded-lg p-6 text-left shadow-sm space-y-5 w-full overflow-hidden">
          <div className="flex items-center justify-between min-w-0">
            <div className="min-w-0">
              <span className="text-xs font-semibold uppercase tracking-wider text-gray-500 block">Public Feed</span>
              <h4 className="text-lg sm:text-xl font-bold text-[#242428]">Active Notices</h4>
            </div>
            <button 
              onClick={() => handleAction('Create Announcement')}
              className="text-xs font-semibold text-gray-600 hover:text-[#242428] bg-gray-50 hover:bg-gray-100 border border-[#E5E5E5] rounded-md px-3 py-1.5 transition-colors flex items-center space-x-1 shrink-0 ml-2 cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Create Notice</span>
            </button>
          </div>

          <div className="space-y-3.5 border-t border-gray-100 pt-5">
            {[
              { title: 'Locker Audit Notification', content: 'Zone B lockers are scheduled for safety audits on Wednesday morning. Please clear locks.', date: 'Today, 08:30 AM' },
              { title: 'Powerlifting Seminar', content: 'Special strength session with Master Coach Liam Carter scheduled this Friday at 5:00 PM.', date: 'Yesterday' }
            ].map((notice, idx) => (
              <div key={idx} className="bg-gray-50 border border-gray-100 rounded-lg p-4 text-xs space-y-1.5 hover:border-gray-200 transition-colors">
                <div className="flex justify-between items-center font-semibold gap-2 min-w-0">
                  <span className="text-[#242428] block text-sm truncate flex-1">{notice.title}</span>
                  <span className="text-xs text-gray-400 font-mono font-normal shrink-0">{notice.date}</span>
                </div>
                <p className="text-gray-600 leading-relaxed font-sans text-xs">{notice.content}</p>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
};

export default GymOwnerDashboard;
