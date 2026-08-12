import React, { useState } from 'react';
import { 
  ResponsiveContainer, 
  LineChart, 
  Line, 
  AreaChart, 
  Area, 
  BarChart, 
  Bar, 
  PieChart, 
  Pie, 
  Cell, 
  XAxis, 
  YAxis, 
  Tooltip, 
  CartesianGrid 
} from 'recharts';
import { 
  Download, 
  FileText, 
  Check,
  Sparkles,
  ArrowUpRight,
  TrendingDown,
  CheckCircle
} from 'lucide-react';
import { Button, Card } from '../../components/common';

export const GymAnalytics = () => {
  const [toastMessage, setToastMessage] = useState(null);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  // Chart Mock Data
  const monthlyRevenueData = [
    { name: 'Jan', revenue: 45000 },
    { name: 'Feb', revenue: 52000 },
    { name: 'Mar', revenue: 61000 },
    { name: 'Apr', revenue: 58000 },
    { name: 'May', revenue: 67000 },
    { name: 'Jun', revenue: 72000 },
    { name: 'Jul', revenue: 84000 },
    { name: 'Aug', revenue: 91000 },
    { name: 'Sep', revenue: 95000 },
    { name: 'Oct', revenue: 104000 },
    { name: 'Nov', revenue: 110000 },
    { name: 'Dec', revenue: 125000 }
  ];

  const membershipSplitData = [
    { name: 'Monthly', value: 142 },
    { name: 'Quarterly', value: 428 },
    { name: 'Half-Yearly', value: 235 },
    { name: 'Annual', value: 432 }
  ];
  // Palette fitting Editorial Minimalism
  const COLORS = ['#242428', '#4B5563', '#9CA3AF', '#FF6B35'];

  const memberGrowthData = [
    { name: 'Jul 25', members: 840 },
    { name: 'Aug 25', members: 890 },
    { name: 'Sep 25', members: 920 },
    { name: 'Oct 25', members: 980 },
    { name: 'Nov 25', members: 1050 },
    { name: 'Dec 25', members: 1120 },
    { name: 'Jan 26', members: 1247 }
  ];

  const dailyAttendanceData = [
    { name: 'Mon', attendance: 95 },
    { name: 'Tue', attendance: 112 },
    { name: 'Wed', attendance: 105 },
    { name: 'Thu', attendance: 98 },
    { name: 'Fri', attendance: 120 },
    { name: 'Sat', attendance: 78 },
    { name: 'Sun', attendance: 34 }
  ];

  const peakTimingsData = [
    { name: '06 AM', count: 45 },
    { name: '08 AM', count: 90 },
    { name: '10 AM', count: 35 },
    { name: '12 PM', count: 15 },
    { name: '04 PM', count: 50 },
    { name: '06 PM', count: 110 },
    { name: '08 PM', count: 75 }
  ];

  // Trainers Table
  const trainersPerformance = [
    { name: 'Vikram Malhotra', sessions: 148, members: 14, rating: 4.9, revenue: '₹96,200' },
    { name: 'Ananya Roy', sessions: 165, members: 18, rating: 4.8, revenue: '₹89,500' },
    { name: 'Rohan Dev', sessions: 92, members: 12, rating: 4.7, revenue: '₹53,400' }
  ];

  // Top Membership Plans
  const topPlans = [
    { name: 'Quarterly Pro', enrolled: 428, revenue: '₹27.8L', renewal: '86%' },
    { name: 'Annual Legacy', enrolled: 432, revenue: '₹77.7L', renewal: '92%' },
    { name: 'Half-Yearly Elite', enrolled: 235, revenue: '₹25.8L', renewal: '78%' }
  ];

  const [dateRange, setDateRange] = useState('Last 12 Months');

  return (
    <div className="space-y-8 text-[#242428] font-sans selection:bg-[#FF6B35] selection:text-[#242428] pb-12">
      
      {/* Toast notification overlay */}
      {toastMessage && (
        <div className="fixed top-5 right-5 z-50 bg-[#242428] text-white px-4 py-3 rounded-[12px] shadow-lg border border-[#E5E5E5] flex items-center space-x-2 text-xs font-semibold animate-in fade-in slide-in-from-top-2">
          <CheckCircle className="h-4 w-4 text-[#FF6B35]" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* 1. HEADER SECTION & TOP ACTIONS */}
      <div className="flex flex-col justify-between items-start gap-4 border-b border-gray-200 pb-8 sm:flex-row sm:items-center">
        <div className="text-left space-y-1">
          <span className="text-[10px] font-extrabold uppercase tracking-widest text-gray-400 font-mono">Performance Ledger</span>
          <h1 className="text-6xl font-black tracking-tighter uppercase font-heading leading-none">
            ANALYTICS
          </h1>
          <p className="text-xs text-gray-500 font-medium">
            Monitor your gym's performance, revenue, memberships and growth with powerful insights.
          </p>
        </div>
        
        <div className="flex flex-wrap gap-3 font-heading">
          {/* Select Date Range Dropdown */}
          <div className="relative">
            <select 
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
              className="h-10 border border-[#E5E5E5] px-3.5 rounded-[6px] text-xs font-bold uppercase tracking-wider bg-white outline-none cursor-pointer"
            >
              <option value="Last 30 Days">Last 30 Days</option>
              <option value="Last 3 Months">Last 3 Months</option>
              <option value="Last 12 Months">Last 12 Months</option>
            </select>
          </div>

          <Button 
            onClick={() => showToast("Generating monthly performance PDF board...")}
            className="flex items-center space-x-1.5 bg-[#FF6B35] hover:bg-[#E85C27] text-white border border-[#FF6B35] hover:border-[#E85C27] text-xs font-bold uppercase tracking-widest h-10 px-4 rounded-[6px] transition-all duration-300"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Download Report</span>
          </Button>
          <Button 
            onClick={() => showToast("Exporting all raw metrics splits CSV...")}
            className="flex items-center space-x-1.5 bg-white hover:bg-gray-50 text-[#242428] border border-[#E5E5E5] text-xs font-bold uppercase tracking-widest h-10 px-4 rounded-[6px] transition-all"
          >
            <FileText className="h-3.5 w-3.5" />
            <span>Export CSV</span>
          </Button>
        </div>
      </div>

      {/* 2. SUMMARY KPI STATS CARDS (6 Columns Grid) */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {[
          { label: 'Total Revenue', value: '₹13.1L', change: '+14%', trend: 'up' },
          { label: 'Monthly Revenue', value: '₹1.25L', change: '+12%', trend: 'up' },
          { label: 'Active Members', value: '1,247', change: '+8%', trend: 'up' },
          { label: 'New Members', value: '128', change: '+15%', trend: 'up' },
          { label: 'Renewals Rate', value: '82%', change: '-1%', trend: 'down' },
          { label: 'PT Bookings', value: '405', change: '+6%', trend: 'up' }
        ].map((stat, idx) => (
          <div key={idx} className="border border-[#E5E5E5] bg-white rounded-[16px] p-4.5 text-left transition-all duration-300 hover:-translate-y-1 hover:shadow-md hover:border-[#242428] shadow-sm flex flex-col justify-between">
            <span className="text-[8.5px] font-extrabold uppercase tracking-widest font-mono text-gray-400 block mb-1">{stat.label}</span>
            <h3 className="text-2xl font-black font-heading text-[#242428] tracking-wide">{stat.value}</h3>
            <span className={`text-[9px] font-mono font-bold flex items-center mt-1.5 ${
              stat.trend === 'up' ? 'text-emerald-600' : 'text-red-500'
            }`}>
              {stat.trend === 'up' ? <ArrowUpRight className="h-3 w-3 mr-0.5" /> : <TrendingDown className="h-3 w-3 mr-0.5" />}
              {stat.change} vs Last Month
            </span>
          </div>
        ))}
      </div>

      {/* 3. CHARTS ROW 1: Monthly Revenue (8/12) & Membership Distribution (4/12) */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 text-left">
        
        {/* Monthly Revenue Chart */}
        <Card className="lg:col-span-8 bg-white border border-[#E5E5E5] rounded-[24px] p-6 shadow-sm space-y-4">
          <div>
            <span className="text-[9px] font-extrabold uppercase tracking-widest text-gray-400 font-mono font-bold">Financial ledger</span>
            <h4 className="text-xl font-bold font-heading uppercase text-[#242428]">Monthly Revenue Growth (INR)</h4>
          </div>
          <div className="h-68 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={monthlyRevenueData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid stroke="#F3F3F3" strokeDasharray="3 3" />
                <XAxis dataKey="name" stroke="#999999" fontSize={10} tickLine={false} />
                <YAxis stroke="#999999" fontSize={10} tickLine={false} />
                <Tooltip formatter={(value) => [`₹${value.toLocaleString()}`, 'Revenue']} contentStyle={{ background: '#242428', color: '#FFFFFF', border: 'none', borderRadius: '8px', fontSize: '11px' }} />
                <Line type="monotone" dataKey="revenue" stroke="#242428" strokeWidth={3} dot={{ fill: '#FF6B35', stroke: '#242428', strokeWidth: 1.5, r: 4 }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Membership Split Pie Chart */}
        <Card className="lg:col-span-4 bg-white border border-[#E5E5E5] rounded-[24px] p-6 shadow-sm flex flex-col justify-between">
          <div>
            <span className="text-[9px] font-extrabold uppercase tracking-widest text-gray-400 font-mono font-bold">Distribution matrix</span>
            <h4 className="text-xl font-bold font-heading uppercase text-[#242428]">Membership Splitting</h4>
          </div>
          
          <div className="h-44 w-full relative flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie 
                  data={membershipSplitData} 
                  cx="50%" 
                  cy="50%" 
                  innerRadius={50} 
                  outerRadius={65} 
                  paddingAngle={4} 
                  dataKey="value"
                >
                  {membershipSplitData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ background: '#242428', color: '#FFFFFF', border: 'none', borderRadius: '8px', fontSize: '11px' }} />
              </PieChart>
            </ResponsiveContainer>
            
            {/* Center label */}
            <div className="absolute flex flex-col items-center">
              <span className="text-2xl font-black font-heading text-[#242428] leading-none">1,247</span>
              <span className="text-[8px] font-extrabold uppercase text-gray-400 tracking-widest block mt-0.5">Members</span>
            </div>
          </div>

          {/* Custom legend grid */}
          <div className="grid grid-cols-2 gap-2 text-[10px] font-bold uppercase tracking-wider text-[#242428] border-t border-gray-50 pt-4 mt-2">
            {membershipSplitData.map((item, idx) => (
              <div key={idx} className="flex items-center space-x-1.5">
                <span className="h-2 w-2 rounded-full" style={{ backgroundColor: COLORS[idx] }} />
                <span>{item.name}: <strong className="text-[#242428]">{item.value}</strong></span>
              </div>
            ))}
          </div>

        </Card>

      </div>

      {/* 4. CHARTS ROW 2: Member Growth (6/12) & Attendance Trends (6/12) */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 text-left">
        
        {/* Member Growth Area Chart */}
        <Card className="bg-white border border-[#E5E5E5] rounded-[24px] p-6 shadow-sm space-y-4">
          <div>
            <span className="text-[9px] font-extrabold uppercase tracking-widest text-gray-400 font-mono font-bold">Growth telemetry</span>
            <h4 className="text-xl font-bold font-heading uppercase text-[#242428]">Member Registration Scale</h4>
          </div>
          <div className="h-60 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={memberGrowthData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid stroke="#F3F3F3" strokeDasharray="3 3" />
                <XAxis dataKey="name" stroke="#999999" fontSize={10} tickLine={false} />
                <YAxis stroke="#999999" fontSize={10} tickLine={false} />
                <Tooltip contentStyle={{ background: '#242428', color: '#FFFFFF', border: 'none', borderRadius: '8px', fontSize: '11px' }} />
                <Area type="monotone" dataKey="members" stroke="#242428" strokeWidth={2} fill="#F0F0F0" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Daily Attendance Bar Chart */}
        <Card className="bg-white border border-[#E5E5E5] rounded-[24px] p-6 shadow-sm space-y-4">
          <div>
            <span className="text-[9px] font-extrabold uppercase tracking-widest text-gray-400 font-mono font-bold">Attendance logs</span>
            <h4 className="text-xl font-bold font-heading uppercase text-[#242428]">Weekly Attendance Distribution</h4>
          </div>
          <div className="h-60 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={dailyAttendanceData} margin={{ top: 10, right: 15, left: 0, bottom: 0 }}>
                <CartesianGrid stroke="#F3F3F3" strokeDasharray="3 3" />
                <XAxis dataKey="name" stroke="#999999" fontSize={10} tickLine={false} />
                <YAxis stroke="#999999" fontSize={10} tickLine={false} width={35} />
                <Tooltip 
                  content={({ active, payload, label }) => {
                    if (active && payload && payload.length) {
                      return (
                        <div className="bg-white border border-[#E5E5E5] shadow-md rounded-[8px] px-3 py-2 text-xs font-sans text-[#242428]">
                          <span className="font-bold">{label} — {payload[0].value} Check-ins</span>
                        </div>
                      );
                    }
                    return null;
                  }}
                />
                <Bar dataKey="attendance" fill="#FF6B35" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

      </div>

      {/* 5. TABLES ROW 3: Trainer Performance & Top Membership Plans */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12 text-left">
        
        {/* Trainer Performance Table (7/12 Span) */}
        <div className="xl:col-span-7 bg-white border border-[#E5E5E5] rounded-[24px] p-6 shadow-sm">
          <div className="mb-6 border-b border-gray-100 pb-5">
            <span className="text-[9px] font-extrabold uppercase tracking-widest text-gray-400 font-mono font-bold">Staff audits</span>
            <h4 className="text-2xl font-bold font-heading uppercase text-[#242428]">Trainer Performance Ledger</h4>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left border-collapse border-transparent">
              <thead>
                <tr className="border-b border-gray-100 text-gray-400 font-mono uppercase text-[9px] tracking-widest">
                  <th className="py-2.5 font-extrabold">Trainer Name</th>
                  <th className="py-2.5 font-extrabold">Sessions (Mo)</th>
                  <th className="py-2.5 font-extrabold">Assigned clients</th>
                  <th className="py-2.5 font-extrabold">Rating</th>
                  <th className="py-2.5 font-extrabold text-right">Revenue Yield</th>
                </tr>
              </thead>
              <tbody>
                {trainersPerformance.map((trainer, idx) => (
                  <tr key={idx} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                    <td className="py-3 font-bold text-[#242428]">{trainer.name}</td>
                    <td className="py-3 font-mono font-bold text-[#242428]">{trainer.sessions}</td>
                    <td className="py-3 font-medium text-gray-500">{trainer.members} Clients</td>
                    <td className="py-3 text-amber-500 font-bold">{trainer.rating}★</td>
                    <td className="py-3 font-mono font-black text-[#242428] text-right">{trainer.revenue}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Top Plans Cards (5/12 Span) */}
        <div className="xl:col-span-5 bg-white border border-[#E5E5E5] rounded-[24px] p-6 shadow-sm flex flex-col justify-between">
          <div className="mb-4">
            <span className="text-[9px] font-extrabold uppercase tracking-widest text-gray-400 font-mono font-bold">Monetization split</span>
            <h4 className="text-2xl font-bold font-heading uppercase text-[#242428]">Top Membership Offerings</h4>
          </div>

          <div className="space-y-3">
            {topPlans.map((plan, idx) => (
              <div key={idx} className="border border-gray-100 rounded-[12px] p-3.5 flex justify-between items-center transition-colors hover:border-[#242428]">
                <div>
                  <span className="text-sm font-bold text-[#242428] block">{plan.name}</span>
                  <span className="text-[9.5px] font-mono text-gray-400 uppercase">Enrolled: {plan.enrolled} members</span>
                </div>
                <div className="text-right">
                  <span className="text-sm font-black font-heading text-[#242428] block">{plan.revenue} Yield</span>
                  <span className="text-[9px] font-mono font-bold text-emerald-600 block mt-0.5">{plan.renewal} Renewal Rate</span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* 6. TIMINGS & AI INSIGHTS PANEL (Split Grid) */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 text-left">
        
        {/* Peak Timings (5/12) */}
        <Card className="lg:col-span-5 bg-white border border-[#E5E5E5] rounded-[24px] p-6 shadow-sm space-y-4">
          <div>
            <span className="text-[9px] font-extrabold uppercase tracking-widest text-gray-400 font-mono font-bold">Crowd split</span>
            <h4 className="text-xl font-bold font-heading uppercase text-[#242428]">Gym Busy Schedules</h4>
          </div>
          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={peakTimingsData} margin={{ top: 10, right: 15, left: 0, bottom: 0 }}>
                <CartesianGrid stroke="#FFFFFF" strokeDasharray="3 3" />
                <XAxis dataKey="name" stroke="#999999" fontSize={10} tickLine={false} />
                <YAxis stroke="#999999" fontSize={10} tickLine={false} width={35} />
                <Tooltip 
                  content={({ active, payload, label }) => {
                    if (active && payload && payload.length) {
                      return (
                        <div className="bg-white border border-[#E5E5E5] shadow-md rounded-[8px] px-3 py-2 text-xs font-sans text-[#242428]">
                          <span className="font-bold">{label} — {payload[0].value} Check-ins</span>
                        </div>
                      );
                    }
                    return null;
                  }}
                />
                <Bar dataKey="count" fill="#FF6B35" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* AI INSIGHTS PANEL & BUSINESS INSIGHTS (7/12) */}
        <Card className="lg:col-span-7 bg-[#242428] text-white rounded-[24px] p-8 shadow-xl relative overflow-hidden flex flex-col justify-between">
          {/* Background mesh glow representation (CSS safe, no gradients) */}
          <div className="absolute top-0 right-0 h-32 w-32 bg-[#FF6B35]/10 rounded-full blur-3xl pointer-events-none" />

          <div className="space-y-6">
            <div className="flex items-center space-x-2">
              <Sparkles className="h-5 w-5 text-[#FF6B35]" />
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#FF6B35] font-mono">Core Intelligence</span>
            </div>
            
            <h4 className="text-4xl font-black font-heading uppercase tracking-wide leading-none">
              LIFTLINK AI BUSINESS REPORT
            </h4>

            {/* AI Insights bullets */}
            <ul className="space-y-3.5 text-xs font-sans text-gray-300">
              {[
                "Peak check-in frequency is detected between 06:00 PM and 08:00 PM on weekdays.",
                "Annual VIP memberships yield grew by 18% during this quarter cycle.",
                "Total billing volume is up by 12% compared to the past 30-day baseline.",
                "Recommendation: Deploy an additional strength assistant on the floor during busy 06:00 PM slots."
              ].map((bullet, idx) => (
                <li key={idx} className="flex items-start space-x-2.5">
                  <Check className="h-4.5 w-4.5 text-[#FF6B35] flex-shrink-0 mt-0.5" />
                  <span className="leading-relaxed">{bullet}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick static metrics summary tags */}
          <div className="grid grid-cols-2 gap-4 border-t border-white/10 pt-6 mt-8 text-xs font-sans">
            <div>
              <span className="text-[8px] font-extrabold text-gray-500 uppercase tracking-widest font-mono block">Highest Revenue Period</span>
              <span className="font-bold text-white block mt-0.5">December 2025</span>
            </div>
            <div>
              <span className="text-[8px] font-extrabold text-gray-500 uppercase tracking-widest font-mono block">Best Performing Trainer</span>
              <span className="font-bold text-white block mt-0.5">Vikram Malhotra (148 Sessions)</span>
            </div>
          </div>

        </Card>

      </div>

    </div>
  );
};

export default GymAnalytics;
