import React, { useState } from 'react';
import { 
  ResponsiveContainer, 
  LineChart, 
  Line, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  CartesianGrid 
} from 'recharts';
import { 
  Plus, 
  FileText, 
  Download, 
  Search, 
  Clock, 
  Activity, 
  UserCheck, 
  ShieldAlert,
  CheckCircle,
  X
} from 'lucide-react';
import { Button, Input, Card, Badge } from '../../components/common';

export const AttendanceManagement = () => {
  // Mock Data States
  const [attendanceLogs, _setAttendanceLogs] = useState([
    {
      id: 'a-1',
      name: 'Rahul Sharma',
      checkin: '08:15 AM',
      checkout: '09:45 AM',
      plan: 'Quarterly Pro',
      trainer: 'Vikram Malhotra',
      status: 'Present',
      img: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=128&h=128&q=80'
    },
    {
      id: 'a-2',
      name: 'Simran Kaur',
      checkin: '06:30 PM',
      checkout: '--',
      plan: 'Monthly Standard',
      trainer: 'Ananya Roy',
      status: 'Present',
      img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=128&h=128&q=80'
    },
    {
      id: 'a-3',
      name: 'Kabir Mehta',
      checkin: '09:00 AM',
      checkout: '10:30 AM',
      plan: 'Annual Legacy',
      trainer: 'None',
      status: 'Present',
      img: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=128&h=128&q=80'
    },
    {
      id: 'a-4',
      name: 'Aditi Roy',
      checkin: '--',
      checkout: '--',
      plan: 'Half-Yearly Elite',
      trainer: 'Ananya Roy',
      status: 'Absent',
      img: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=128&h=128&q=80'
    },
    {
      id: 'a-5',
      name: 'Karan Sen',
      checkin: '08:30 AM',
      checkout: '10:00 AM',
      plan: 'Quarterly Pro',
      trainer: 'Vikram Malhotra',
      status: 'Late',
      img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=128&h=128&q=80'
    }
  ]);

  // Trainer Attendance Logs
  const [trainersAttendance] = useState([
    { name: 'Vikram Malhotra', checkin: '06:00 AM', checkout: '02:00 PM', sessions: 6, status: 'Present' },
    { name: 'Ananya Roy', checkin: '07:00 AM', checkout: '--', sessions: 8, status: 'Present' },
    { name: 'Rohan Dev', checkin: '--', checkout: '--', sessions: 0, status: 'On Leave' }
  ]);

  // Daily Check-ins trends (Last 30 Days sample)
  const dailyTrendsData = [
    { date: '1', checkins: 85 },
    { date: '5', checkins: 92 },
    { date: '10', checkins: 78 },
    { date: '15', checkins: 110 },
    { date: '20', checkins: 95 },
    { date: '25', checkins: 105 },
    { date: '30', checkins: 120 }
  ];

  // Peak Gym Hours
  const peakHoursData = [
    { hour: '06 AM', count: 45 },
    { hour: '08 AM', count: 90 },
    { hour: '10 AM', count: 35 },
    { hour: '12 PM', count: 15 },
    { hour: '04 PM', count: 50 },
    { hour: '06 PM', count: 110 },
    { hour: '08 PM', count: 75 }
  ];

  // Recent timeline feed
  const recentTimeline = [
    { name: 'Rahul Sharma', time: '10 mins ago', action: 'Checked-in' },
    { name: 'Kabir Mehta', time: '25 mins ago', action: 'Checked-out' },
    { name: 'Simran Kaur', time: '40 mins ago', action: 'Checked-in' }
  ];

  const [toastMessage, setToastMessage] = useState(null);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  // State for Checkin Search & Filter
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('All');

  // Mark Attendance Modal State
  const [isCheckinModalOpen, setIsCheckinModalOpen] = useState(false);
  const [checkinName, setCheckinName] = useState('');
  const [checkinRole, setCheckinRole] = useState('Member');

  // Mock Attendance Logs Database
  const [logs, setLogs] = useState([
    { id: 'att-1', name: 'Rahul Sharma', role: 'Member', time: '08:30 AM', date: '2026-08-12', status: 'On-Time', plan: 'Quarterly Pro' },
    { id: 'att-2', name: 'Vikram Malhotra', role: 'Trainer', time: '08:45 AM', date: '2026-08-12', status: 'On-Time', plan: 'Staff' },
    { id: 'att-3', name: 'Pooja Verma', role: 'Member', time: '09:15 AM', date: '2026-08-12', status: 'Late', plan: 'Monthly Standard' },
    { id: 'att-4', name: 'Ananya Roy', role: 'Trainer', time: '09:30 AM', date: '2026-08-12', status: 'On-Time', plan: 'Staff' },
    { id: 'att-5', name: 'Amit Patel', role: 'Member', time: '10:05 AM', date: '2026-08-12', status: 'On-Time', plan: 'Annual Elite' },
    { id: 'att-6', name: 'Siddharth Rao', role: 'Trainer', time: '10:30 AM', date: '2026-08-12', status: 'Late', plan: 'Staff' }
  ]);

  const handleMarkAttendanceSubmit = (e) => {
    e.preventDefault();
    if (!checkinName.trim()) return;

    const timeNow = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
    const today = new Date().toISOString().split('T')[0];

    const newLog = {
      id: `att-${Date.now()}`,
      name: checkinName,
      role: checkinRole,
      time: timeNow,
      date: today,
      status: 'On-Time',
      plan: checkinRole === 'Trainer' ? 'Staff' : 'Quarterly Pro'
    };

    setLogs([newLog, ...logs]);
    setIsCheckinModalOpen(false);
    setCheckinName('');
    showToast(`Attendance marked for ${checkinName} (${checkinRole}) at ${timeNow}!`);
  };

  // Hourly Density Peak Stats
  const peakData = [
    { hour: '06 AM', count: 42 },
    { hour: '07 AM', count: 85 },
    { hour: '08 AM', count: 120 },
    { hour: '09 AM', count: 95 },
    { hour: '10 AM', count: 45 },
    { hour: '05 PM', count: 110 },
    { hour: '06 PM', count: 145 },
    { hour: '07 PM', count: 130 },
    { hour: '08 PM', count: 75 }
  ];

  const filteredLogs = logs.filter(log => {
    const matchesSearch = log.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterType === 'All' || 
                          (filterType === 'Member' && log.role === 'Member') ||
                          (filterType === 'Trainer' && log.role === 'Trainer') ||
                          (filterType === 'Late' && log.status === 'Late');
    return matchesSearch && matchesStatus;
  });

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
          <span className="text-[10px] font-extrabold uppercase tracking-widest text-gray-400 font-mono">Telemetry Roster</span>
          <h1 className="text-6xl font-black tracking-tighter uppercase font-heading leading-none">
            ATTENDANCE
          </h1>
          <p className="text-xs text-gray-500 font-medium">
            Track daily check-ins, member attendance and trainer session activity logs.
          </p>
        </div>
        
        <div className="flex gap-3 font-heading">
          <Button 
            onClick={() => setIsCheckinModalOpen(true)}
            className="flex items-center space-x-1.5 bg-[#FF6B35] hover:bg-[#E85C27] text-white border border-[#FF6B35] hover:border-[#E85C27] text-xs font-bold uppercase tracking-wider h-10 px-4 rounded-[12px] transition-all duration-300 shadow-sm cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            <span>Mark Attendance</span>
          </Button>
          <Button 
            onClick={() => showToast("Exporting daily logs CSV...")}
            className="flex items-center space-x-1.5 bg-white hover:bg-gray-50 text-[#242428] border border-[#E5E5E5] text-xs font-bold uppercase tracking-wider h-10 px-4 rounded-[12px] transition-all shadow-sm cursor-pointer"
          >
            <FileText className="h-4 w-4" />
            <span>Export CSV</span>
          </Button>
          <Button 
            onClick={() => showToast("Generating monthly analytics PDF statement...")}
            className="flex items-center space-x-1.5 bg-white hover:bg-gray-50 text-[#242428] border border-[#E5E5E5] text-xs font-bold uppercase tracking-wider h-10 px-4 rounded-[12px] transition-all shadow-sm cursor-pointer"
          >
            <Download className="h-4 w-4" />
            <span>Download Report</span>
          </Button>
        </div>
      </div>

      {/* 2. SUMMARY COUNTER CARDS */}
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {[
          { label: "Today's Checkins", count: '120', sub: '+12% vs yesterday', icon: <Clock className="h-4 w-4" /> },
          { label: 'Present Members', count: attendanceLogs.filter(l => l.status !== 'Absent').length, sub: 'Active sync count', icon: <UserCheck className="h-4 w-4" /> },
          { label: 'Absent Members', count: attendanceLogs.filter(l => l.status === 'Absent').length, sub: 'Marked inactive', icon: <ShieldAlert className="h-4 w-4" /> },
          { label: 'Average Attendance', count: '84.5%', sub: 'Weekly metrics splits', icon: <Activity className="h-4 w-4 text-emerald-500" /> }
        ].map((stat, idx) => (
          <div key={idx} className="border border-[#E5E5E5] bg-white rounded-[16px] p-5 text-left transition-all duration-300 hover:-translate-y-1 hover:shadow-md hover:border-[#242428] shadow-sm flex flex-col justify-between">
            <div className="flex justify-between items-center text-gray-400 mb-2">
              <span className="text-[9px] font-extrabold uppercase tracking-widest font-mono text-gray-500">{stat.label}</span>
              <div className="p-2 bg-[#FF6B35]/10 border border-[#FF6B35]/20 text-[#FF6B35] rounded-[8px] flex items-center justify-center">{stat.icon}</div>
            </div>
            <h3 className="text-3xl font-black font-heading text-[#242428] tracking-wide">{stat.count}</h3>
            <span className="text-[10px] text-gray-400 font-mono block mt-1">{stat.sub}</span>
          </div>
        ))}
      </div>

      {/* 3. CHARTS SECTIONS GRID */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 text-left">
        
        {/* Line Chart (30 Days checkin trends - 7/12 Span) */}
        <Card className="lg:col-span-7 bg-white border border-[#E5E5E5] rounded-[24px] p-6 shadow-sm space-y-4">
          <div>
            <span className="text-[9px] font-extrabold uppercase tracking-widest text-gray-400 font-mono">Performance curves</span>
            <h4 className="text-xl font-bold font-heading uppercase text-[#242428]">Daily Attendance Trends (30 Days)</h4>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={dailyTrendsData} margin={{ top: 10, right: 15, left: 0, bottom: 0 }}>
                <CartesianGrid stroke="#F3F3F3" strokeDasharray="3 3" />
                <XAxis dataKey="date" stroke="#999999" fontSize={10} tickLine={false} />
                <YAxis stroke="#999999" fontSize={10} tickLine={false} width={35} />
                <Tooltip 
                  content={({ active, payload, label }) => {
                    if (active && payload && payload.length) {
                      return (
                        <div className="bg-white border border-[#E5E5E5] shadow-md rounded-[8px] px-3 py-2 text-xs font-sans text-[#242428]">
                          <span className="font-bold">Day {label} — {payload[0].value} Check-ins</span>
                        </div>
                      );
                    }
                    return null;
                  }}
                />
                <Line type="monotone" dataKey="checkins" stroke="#242428" strokeWidth={2.5} dot={{ fill: '#FF6B35', stroke: '#242428', strokeWidth: 1.5, r: 4 }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Bar Chart (Peak Hours - 5/12 Span) */}
        <Card className="lg:col-span-5 bg-white border border-[#E5E5E5] rounded-[24px] p-6 shadow-sm space-y-4">
          <div>
            <span className="text-[9px] font-extrabold uppercase tracking-widest text-gray-400 font-mono">Capacity splits</span>
            <h4 className="text-xl font-bold font-heading uppercase text-[#242428]">Peak Facility Hours</h4>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={peakHoursData} margin={{ top: 10, right: 15, left: 0, bottom: 0 }}>
                <CartesianGrid stroke="#F3F3F3" strokeDasharray="3 3" />
                <XAxis dataKey="hour" stroke="#999999" fontSize={10} tickLine={false} />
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

      </div>

      {/* 4. SPLIT GRID (LEFT: Tables / RIGHT: Timeline & Insights) */}
      <div className="grid grid-cols-1 gap-8 xl:grid-cols-12 text-left">
        
        {/* Left Column (Tables - 8/12 Span) */}
        <div className="xl:col-span-8 space-y-8">
          
          {/* Members Table */}
          <div className="bg-white border border-[#E5E5E5] rounded-[24px] p-6 shadow-sm">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6 border-b border-gray-100 pb-5">
              <div>
                <span className="text-[9px] font-extrabold uppercase tracking-widest text-gray-400 font-mono">Log Index</span>
                <h4 className="text-2xl font-bold font-heading uppercase text-[#242428]">Today's Member Check-ins</h4>
              </div>
              
              {/* Search & Filters */}
              <div className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
                <div className="relative">
                  <Input 
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search member..."
                    className="pl-9 h-9.5 rounded-[6px] text-xs"
                  />
                  <Search className="absolute left-3 top-3 h-3.5 w-3.5 text-gray-400" />
                </div>
                <select 
                  value={filterType} 
                  onChange={(e) => setFilterType(e.target.value)}
                  className="border border-[#E5E5E5] rounded-[6px] p-2 bg-white outline-none cursor-pointer"
                >
                  <option value="All">All Present</option>
                  <option value="Present">Present Only</option>
                  <option value="Absent">Absent Only</option>
                  <option value="Late">Late Only</option>
                </select>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left border-collapse">
                <thead>
                  <tr className="border-b border-gray-100 text-gray-400 font-mono uppercase text-[9px] tracking-widest">
                    <th className="py-2.5 font-extrabold">Profile</th>
                    <th className="py-2.5 font-extrabold">Member Name</th>
                    <th className="py-2.5 font-extrabold">Check-in</th>
                    <th className="py-2.5 font-extrabold">Check-out</th>
                    <th className="py-2.5 font-extrabold">Plan</th>
                    <th className="py-2.5 font-extrabold">Assigned Trainer</th>
                    <th className="py-2.5 font-extrabold text-right">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredLogs.map((log) => (
                    <tr key={log.id} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                      <td className="py-3">
                        <div className="h-8.5 w-8.5 rounded-full border border-gray-200 overflow-hidden">
                          <img src={log.img} alt={log.name} className="h-full w-full object-cover" />
                        </div>
                      </td>
                      <td className="py-3 font-bold text-[#242428]">{log.name}</td>
                      <td className="py-3 font-mono font-bold text-[#242428]">{log.checkin}</td>
                      <td className="py-3 font-mono text-gray-400">{log.checkout}</td>
                      <td className="py-3 font-medium text-gray-500">{log.plan}</td>
                      <td className="py-3 font-medium text-gray-500">{log.trainer}</td>
                      <td className="py-3 text-right">
                        <Badge 
                          variant={log.status === 'Present' ? 'accent' : 'outline'}
                          className={`text-[8.5px] uppercase tracking-wider font-bold ${
                            log.status === 'Present' 
                              ? 'bg-[#FF6B35] text-[#242428] border-transparent' 
                              : log.status === 'Late'
                                ? 'bg-amber-50 text-amber-600 border-amber-100'
                                : 'bg-red-50 text-red-600 border-red-100'
                          }`}
                        >
                          {log.status}
                        </Badge>
                      </td>
                    </tr>
                  ))}
                  {filteredLogs.length === 0 && (
                    <tr>
                      <td colSpan="7" className="py-8 text-center text-xs font-mono text-gray-400 uppercase tracking-widest">
                        No telemetry logs registered for search query
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Trainer Attendance Table */}
          <div className="bg-white border border-[#E5E5E5] rounded-[24px] p-6 shadow-sm">
            <div className="mb-6 border-b border-gray-100 pb-5">
              <span className="text-[9px] font-extrabold uppercase tracking-widest text-gray-400 font-mono">Staffing status</span>
              <h4 className="text-2xl font-bold font-heading uppercase text-[#242428]">Trainer Attendance & Activity</h4>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left border-collapse">
                <thead>
                  <tr className="border-b border-gray-100 text-gray-400 font-mono uppercase text-[9px] tracking-widest">
                    <th className="py-2.5 font-extrabold">Trainer Name</th>
                    <th className="py-2.5 font-extrabold">Check-in</th>
                    <th className="py-2.5 font-extrabold">Check-out</th>
                    <th className="py-2.5 font-extrabold">PT Sessions Conducted</th>
                    <th className="py-2.5 font-extrabold text-right">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {trainersAttendance.map((trainer, idx) => (
                    <tr key={idx} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                      <td className="py-3.5 font-bold text-[#242428]">{trainer.name}</td>
                      <td className="py-3.5 font-mono font-bold text-[#242428]">{trainer.checkin}</td>
                      <td className="py-3.5 font-mono text-gray-400">{trainer.checkout}</td>
                      <td className="py-3.5 font-mono font-bold text-[#242428]">{trainer.sessions} Sessions</td>
                      <td className="py-3.5 text-right">
                        <Badge 
                          variant={trainer.status === 'Present' ? 'accent' : 'outline'}
                          className={`text-[8.5px] uppercase tracking-wider font-bold ${
                            trainer.status === 'Present' 
                              ? 'bg-[#FF6B35] text-[#242428] border-transparent' 
                              : 'bg-gray-100 text-gray-400 border-gray-200'
                          }`}
                        >
                          {trainer.status}
                        </Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

        </div>

        {/* Right Column (Timeline & Insights - 4/12 Span) */}
        <div className="xl:col-span-4 space-y-8">
          
          {/* Recent Check-ins timeline */}
          <Card className="bg-white border border-[#E5E5E5] rounded-[24px] p-6 shadow-sm space-y-6">
            <div>
              <span className="text-[9px] font-extrabold uppercase tracking-widest text-gray-400 font-mono">Live feed</span>
              <h4 className="text-xl font-bold font-heading uppercase text-[#242428]">Recent Check-in Feed</h4>
            </div>

            <div className="space-y-5">
              {recentTimeline.map((item, idx) => (
                <div key={idx} className="flex justify-between items-start text-xs font-sans">
                  <div className="flex items-start space-x-3">
                    <div className="relative mt-1">
                      <span className="flex h-2.5 w-2.5 rounded-full bg-[#242428] border border-white relative z-10" />
                      {idx !== recentTimeline.length - 1 && (
                        <span className="absolute left-[4px] top-2 h-10 border-l border-dashed border-gray-200" />
                      )}
                    </div>
                    <div>
                      <span className="font-bold text-[#242428] block">{item.name}</span>
                      <span className="text-[9px] font-mono text-gray-400 uppercase tracking-widest">{item.action}</span>
                    </div>
                  </div>
                  <span className="text-[10px] text-gray-400 font-mono">{item.time}</span>
                </div>
              ))}
            </div>
          </Card>

          {/* Attendance Insights */}
          <Card className="bg-white border border-[#E5E5E5] rounded-[24px] p-6 shadow-sm space-y-6">
            <div>
              <span className="text-[9px] font-extrabold uppercase tracking-widest text-gray-400 font-mono">Performance insights</span>
              <h4 className="text-xl font-bold font-heading uppercase text-[#242428]">Roster Analytics</h4>
            </div>

            <div className="space-y-4 font-sans text-xs">
              {[
                { title: 'Highest Attendance Day', val: 'Friday (Peak)', desc: 'Average 132 check-ins' },
                { title: 'Lowest Attendance Day', val: 'Sunday (Rest)', desc: 'Average 34 check-ins' },
                { title: 'Most Active Member', val: 'Rahul Sharma', desc: '5 days checked-in streak' },
                { title: 'Most Active Trainer', val: 'Ananya Roy', desc: '8 sessions conducted today' }
              ].map((insight, idx) => (
                <div key={idx} className="border border-gray-100 rounded-[12px] p-3 text-left">
                  <span className="text-[8px] font-extrabold text-gray-400 uppercase tracking-widest font-mono block">{insight.title}</span>
                  <span className="font-bold text-[#242428] block mt-0.5">{insight.val}</span>
                  <span className="text-[9px] text-gray-400 mt-0.5 block">{insight.desc}</span>
                </div>
              ))}
            </div>
          </Card>

        </div>

      </div>

      {/* MARK ATTENDANCE MODAL */}
      {isCheckinModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-xs" onClick={() => setIsCheckinModalOpen(false)} />
          
          <div className="bg-white border border-[#E5E5E5] rounded-[12px] max-w-md w-full p-6 relative z-10 shadow-lg text-left space-y-4 animate-in fade-in zoom-in-95 duration-200 font-sans">
            <div className="flex justify-between items-center border-b border-gray-150 pb-3">
              <div>
                <span className="text-[9px] font-mono font-bold uppercase tracking-widest text-[#FF6B35] block">Quick Terminal</span>
                <h3 className="text-xl font-black font-heading uppercase text-[#242428] leading-none">Mark Attendance Check-in</h3>
              </div>
              <button 
                onClick={() => setIsCheckinModalOpen(false)}
                className="p-1.5 rounded-[6px] border border-[#E5E5E5] hover:border-black text-gray-500 hover:text-black transition-colors cursor-pointer"
              >
                <X className="h-4.5 w-4.5" />
              </button>
            </div>

            <form onSubmit={handleMarkAttendanceSubmit} className="space-y-3.5 text-xs">
              <div className="space-y-1">
                <label className="text-[9px] font-mono font-bold uppercase tracking-wider text-gray-500 block">Name (Member or Trainer)</label>
                <input 
                  type="text"
                  required
                  value={checkinName}
                  onChange={(e) => setCheckinName(e.target.value)}
                  placeholder="e.g. Rahul Sharma"
                  className="w-full border border-[#E5E5E5] rounded-[6px] h-9 px-3 bg-white outline-none focus:border-black font-semibold text-xs"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[9px] font-mono font-bold uppercase tracking-wider text-gray-500 block">Role</label>
                <select 
                  value={checkinRole}
                  onChange={(e) => setCheckinRole(e.target.value)}
                  className="w-full border border-[#E5E5E5] rounded-[6px] h-9 px-3 bg-white outline-none focus:border-black font-semibold text-xs"
                >
                  <option value="Member">Member</option>
                  <option value="Trainer">Trainer / Staff</option>
                </select>
              </div>

              <div className="pt-2 flex justify-end gap-2.5">
                <Button 
                  type="button"
                  variant="outline"
                  onClick={() => setIsCheckinModalOpen(false)}
                  className="border border-[#E5E5E5] text-[#242428] text-xs font-bold uppercase tracking-wider h-9 px-4 rounded-[6px]"
                >
                  Cancel
                </Button>
                <Button 
                  type="submit"
                  className="bg-[#FF6B35] hover:bg-[#E85C27] text-white border border-[#FF6B35] text-xs font-bold uppercase tracking-wider h-9 px-6 rounded-[6px]"
                >
                  Record Check-in
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

export default AttendanceManagement;
