import React, { useState, useEffect } from 'react';
import { Button, Card, Badge, Modal, Input } from '../../components/common';
import adminService from '../../services/adminService';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  BarChart,
  Bar,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';
import {
  TrendingUp,
  Users,
  Building,
  DollarSign,
  Activity,
  Download,
  Award,
  Database,
  Cpu,
  Server,
  Zap,
  Globe,
  Star,
  FileText,
  CheckCircle,
} from 'lucide-react';

export const AdminAnalytics = () => {
  const [toastMessage, setToastMessage] = useState(null);
  const [analyticsData, setAnalyticsData] = useState(null);
  const [loading, setLoading] = useState(true);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  // UI Range State
  const [timeRange, setTimeRange] = useState('Last 30 Days');
  const [showExportModal, setShowExportModal] = useState(false);

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const res = await adminService.getAnalytics();
        if (res.success && res.data) {
          setAnalyticsData(res.data);
        }
      } catch (err) {
        console.error('Failed to load platform analytics from backend API:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchAnalytics();
  }, []);

  // Fallback / Initial Insights List
  const insights = analyticsData?.insights || [
    { id: '1', text: 'User registrations increased 18% this month, driven by partnerships.' },
    { id: '2', text: 'Gym partnerships grew by 9% across metropolitan areas.' },
    { id: '3', text: 'Peak workout activity occurs daily between 6 PM and 9 PM local time.' },
    { id: '4', text: 'Workout partner AI matching matches increased by 22% this week.' },
  ];

  // Recharts Dynamic Datasets
  const growthData = analyticsData?.growthData || [
    { name: 'Jan', Users: 4000, Partners: 2400 },
    { name: 'Feb', Users: 5000, Partners: 2800 },
    { name: 'Mar', Users: 6200, Partners: 3100 },
    { name: 'Apr', Users: 7800, Partners: 3900 },
    { name: 'May', Users: 9000, Partners: 4800 },
    { name: 'Jun', Users: 11000, Partners: 5500 },
    { name: 'Jul', Users: 12450, Partners: 6800 },
  ];

  const gymRegistrationsData = analyticsData?.gymRegistrationsData || [
    { name: 'Rome', Gyms: 32 },
    { name: 'Milan', Gyms: 24 },
    { name: 'Los Angeles', Gyms: 45 },
    { name: 'Miami', Gyms: 28 },
    { name: 'Chicago', Gyms: 16 },
  ];

  const revenueData = analyticsData?.revenueData || [
    { name: 'Week 1', Revenue: 8200 },
    { name: 'Week 2', Revenue: 11400 },
    { name: 'Week 3', Revenue: 13900 },
    { name: 'Week 4', Revenue: 14750 },
  ];

  const userDistributionData = analyticsData?.userDistributionData || [
    { name: 'Regular Members', value: 7800, color: '#242428' },
    { name: 'Gym Owners', value: 3150, color: '#FF6B35' },
    { name: 'Trainers', value: 1200, color: '#9CA3AF' },
  ];

  const activityData = analyticsData?.activityData || [
    { name: 'Mon', Workouts: 1200 },
    { name: 'Tue', Workouts: 1450 },
    { name: 'Wed', Workouts: 1390 },
    { name: 'Thu', Workouts: 1600 },
    { name: 'Fri', Workouts: 1550 },
    { name: 'Sat', Workouts: 1800 },
    { name: 'Sun', Workouts: 1950 },
  ];

  // Top Performers lists
  const topGyms = analyticsData?.topGyms?.length > 0 ? analyticsData.topGyms : [
    { id: '1', name: 'Gold\'s Venice', location: 'Los Angeles', members: 1280, rating: 4.8 },
    { id: '2', name: 'Iron Forge Club', location: 'Rome', members: 420, rating: 4.9 },
    { id: '3', name: 'Peak Performance', location: 'Miami', members: 310, rating: 4.6 },
    { id: '4', name: 'Vantage Center', location: 'Chicago', members: 180, rating: 4.2 },
    { id: '5', name: 'Colosseum Strength', location: 'Rome', members: 150, rating: 4.7 },
  ];

  const topTrainers = analyticsData?.topTrainers?.length > 0 ? analyticsData.topTrainers : [
    { id: '1', name: 'Liam Carter', gym: 'Iron Forge', rating: 4.9, activeClients: 24 },
    { id: '2', name: 'Mia Toretto', gym: 'Gold\'s Venice', rating: 4.8, activeClients: 32 },
    { id: '3', name: 'Sarah Jenkins', gym: 'Peak Miami', rating: 4.7, activeClients: 12 },
    { id: '4', name: 'Clara Oswald', gym: 'Gold\'s Venice', rating: 4.9, activeClients: 15 },
    { id: '5', name: 'Marcus Aurelius', gym: 'Iron Forge', rating: 4.5, activeClients: 45 },
  ];

  const topUsers = analyticsData?.topUsers?.length > 0 ? analyticsData.topUsers : [
    { id: '1', name: 'Alessandro Rossi', workouts: 28, streak: '14 Days', level: 'Gold' },
    { id: '2', name: 'John Doe', workouts: 25, streak: '8 Days', level: 'Silver' },
    { id: '3', name: 'David Miller', workouts: 24, streak: '22 Days', level: 'Gold' },
    { id: '4', name: 'Emma Watson', workouts: 22, streak: '5 Days', level: 'Bronze' },
    { id: '5', name: 'Bruce Wayne', workouts: 21, streak: '30 Days', level: 'Platinum' },
  ];

  return (
    <div className="space-y-8 font-sans relative pb-12">

      {/* 1. Page Title & Subtitle */}
      <div className="flex flex-col justify-between border-b border-[#E5E5E5] pb-6 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-4xl font-extrabold tracking-wide text-lift-dark font-heading">
            Platform Analytics
          </h2>
          <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mt-1">
            Monitor platform growth, user engagement, gym performance and business insights in real time.
          </p>
        </div>

        {/* Date Ranges selectors */}
        <div className="flex flex-wrap items-center gap-2 mt-4 sm:mt-0 font-heading">
          {['Today', 'Last 7 Days', 'Last 30 Days', 'Last 12 Months'].map((range) => (
            <button
              key={range}
              onClick={() => setTimeRange(range)}
              className={`border px-3 py-1.5 text-xs font-bold uppercase tracking-wider rounded-[8px] transition-all duration-150 ${timeRange === range
                  ? 'border-[#FF6B35] bg-[#FF6B35] text-white shadow-xs'
                  : 'border-[#E5E5E5] bg-white text-lift-dark hover:bg-gray-50'
                }`}
            >
              {range}
            </button>
          ))}
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowExportModal(true)}
            className="flex items-center space-x-1 border border-lift-dark hover:bg-gray-50 ml-2"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Export Report</span>
          </Button>
        </div>
      </div>

      {/* 2. KPI Cards (6 cards) */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-6">
        {/* Total Users */}
        <Card className="border border-[#E5E5E5] shadow-sm">
          <Card.Body className="p-4 text-left">
            <span className="text-[9px] font-bold uppercase tracking-widest text-gray-400">Total Users</span>
            <div className="flex items-baseline space-x-2 mt-1.5">
              <h3 className="text-2xl font-extrabold tracking-wider text-lift-dark font-heading">
                {analyticsData ? analyticsData.totalUsers.toLocaleString() : '12.45K'}
              </h3>
              <span className="text-[10px] font-bold text-emerald-600">
                {analyticsData ? `${analyticsData.userGrowthPct >= 0 ? '+' : ''}${analyticsData.userGrowthPct}%` : '+12%'}
              </span>
            </div>
          </Card.Body>
        </Card>

        {/* Active Users */}
        <Card className="border border-[#E5E5E5] shadow-sm">
          <Card.Body className="p-4 text-left">
            <span className="text-[9px] font-bold uppercase tracking-widest text-gray-400">Active Users</span>
            <div className="flex items-baseline space-x-2 mt-1.5">
              <h3 className="text-2xl font-extrabold tracking-wider text-lift-dark font-heading">
                {analyticsData ? analyticsData.activeUsers.toLocaleString() : '8.92K'}
              </h3>
              <span className="text-[10px] font-bold text-emerald-600">
                {analyticsData && analyticsData.totalUsers > 0
                  ? `${((analyticsData.activeUsers / analyticsData.totalUsers) * 100).toFixed(1)}%`
                  : '71.6%'}
              </span>
            </div>
          </Card.Body>
        </Card>

        {/* Revenue */}
        <Card className="border border-[#E5E5E5] shadow-sm">
          <Card.Body className="p-4 text-left">
            <span className="text-[9px] font-bold uppercase tracking-widest text-gray-400">Revenue</span>
            <div className="flex items-baseline space-x-2 mt-1.5">
              <h3 className="text-2xl font-extrabold tracking-wider text-lift-dark font-heading">
                {analyticsData ? `$${analyticsData.totalRevenue.toLocaleString()}` : '$48.2K'}
              </h3>
              <span className="text-[10px] font-bold text-emerald-600">+18%</span>
            </div>
          </Card.Body>
        </Card>

        {/* Total Gyms */}
        <Card className="border border-[#E5E5E5] shadow-sm">
          <Card.Body className="p-4 text-left">
            <span className="text-[9px] font-bold uppercase tracking-widest text-gray-400">Total Gyms</span>
            <div className="flex items-baseline space-x-2 mt-1.5">
              <h3 className="text-2xl font-extrabold tracking-wider text-lift-dark font-heading">
                {analyticsData ? analyticsData.totalGyms : '145'}
              </h3>
              <span className="text-[10px] font-bold text-emerald-600">+9%</span>
            </div>
          </Card.Body>
        </Card>

        {/* Total Trainers */}
        <Card className="border border-[#E5E5E5] shadow-sm">
          <Card.Body className="p-4 text-left">
            <span className="text-[9px] font-bold uppercase tracking-widest text-gray-400">Total Trainers</span>
            <div className="flex items-baseline space-x-2 mt-1.5">
              <h3 className="text-2xl font-extrabold tracking-wider text-lift-dark font-heading">
                {analyticsData ? analyticsData.totalTrainers : '280'}
              </h3>
              <span className="text-[10px] font-bold text-emerald-600">+15%</span>
            </div>
          </Card.Body>
        </Card>

        {/* Platform Growth */}
        <Card className="border border-[#E5E5E5] shadow-sm">
          <Card.Body className="p-4 text-left">
            <span className="text-[9px] font-bold uppercase tracking-widest text-gray-400">Platform Growth</span>
            <div className="flex items-baseline space-x-2 mt-1.5">
              <h3 className="text-2xl font-extrabold tracking-wider text-lift-dark font-heading">
                {analyticsData ? `${analyticsData.userGrowthPct >= 0 ? '+' : ''}${analyticsData.userGrowthPct}%` : '+24%'}
              </h3>
              <span className="text-[10px] font-bold text-emerald-600">YoY</span>
            </div>
          </Card.Body>
        </Card>
      </div>

      {/* 3. CHARTS GRID SECTION */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Chart 1: Monthly User Growth (Line Chart) */}
        <Card className="lg:col-span-2 border border-[#E5E5E5] shadow-sm bg-white p-5 rounded-[12px]">
          <div className="flex justify-between items-center border-b border-gray-100 pb-4 mb-4">
            <h4 className="text-lg font-bold tracking-wider text-lift-dark font-heading uppercase flex items-center">
              <TrendingUp className="mr-2 h-4.5 w-4.5 text-gray-400" />
              <span>Monthly User & Partner Growth</span>
            </h4>
            <span className="text-[10px] font-bold text-gray-400 uppercase">Growth Telemetry</span>
          </div>
          <div className="h-64 font-sans text-xs">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={growthData} margin={{ top: 5, right: 20, left: -20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F1F1F1" />
                <XAxis dataKey="name" stroke="#9CA3AF" />
                <YAxis stroke="#9CA3AF" />
                <Tooltip contentStyle={{ borderRadius: '8px', border: '1px solid #E5E5E5' }} />
                <Legend iconType="circle" />
                <Line type="monotone" dataKey="Users" stroke="#242428" strokeWidth={2.5} activeDot={{ r: 6 }} />
                <Line type="monotone" dataKey="Partners" stroke="#FF6B35" strokeWidth={2.5} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Chart 4: User Distribution (Pie Chart) */}
        <Card className="border border-[#E5E5E5] shadow-sm bg-white p-5 rounded-[12px]">
          <div className="flex justify-between items-center border-b border-gray-100 pb-4 mb-4">
            <h4 className="text-lg font-bold tracking-wider text-lift-dark font-heading uppercase flex items-center">
              <Users className="mr-2 h-4.5 w-4.5 text-gray-400" />
              <span>User Role Distribution</span>
            </h4>
            <span className="text-[10px] font-bold text-gray-400 uppercase">Proportions</span>
          </div>
          <div className="h-64 flex flex-col justify-center items-center font-sans text-xs">
            <div className="h-44 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={userDistributionData}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={70}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {userDistributionData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => `${value} Members`} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-2 gap-2 mt-2 w-full text-left text-[10px] font-semibold text-gray-500 uppercase">
              {userDistributionData.map((entry, index) => (
                <div key={index} className="flex items-center space-x-1.5">
                  <span className="h-2 w-2 rounded-full inline-block" style={{ backgroundColor: entry.color }} />
                  <span className="truncate">{entry.name}</span>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Chart 2: Gym Registrations (Bar Chart) */}
        <Card className="border border-[#E5E5E5] shadow-sm bg-white p-5 rounded-[12px]">
          <div className="flex justify-between items-center border-b border-gray-100 pb-4 mb-4">
            <h4 className="text-lg font-bold tracking-wider text-lift-dark font-heading uppercase flex items-center">
              <Building className="mr-2 h-4.5 w-4.5 text-gray-400" />
              <span>Gym Registry by City</span>
            </h4>
            <span className="text-[10px] font-bold text-gray-400 uppercase">Regional</span>
          </div>
          <div className="h-64 font-sans text-xs">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={gymRegistrationsData} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F1F1F1" />
                <XAxis dataKey="name" stroke="#9CA3AF" />
                <YAxis stroke="#9CA3AF" />
                <Tooltip contentStyle={{ borderRadius: '8px', border: '1px solid #E5E5E5' }} />
                <Bar dataKey="Gyms" fill="#242428" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Chart 3: Membership Revenue (Area Chart) */}
        <Card className="border border-[#E5E5E5] shadow-sm bg-white p-5 rounded-[12px]">
          <div className="flex justify-between items-center border-b border-gray-100 pb-4 mb-4">
            <h4 className="text-lg font-bold tracking-wider text-lift-dark font-heading uppercase flex items-center">
              <DollarSign className="mr-2 h-4.5 w-4.5 text-gray-400" />
              <span>Membership Revenue Flow</span>
            </h4>
            <span className="text-[10px] font-bold text-gray-400 uppercase">Weekly</span>
          </div>
          <div className="h-64 font-sans text-xs">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueData} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F1F1F1" />
                <XAxis dataKey="name" stroke="#9CA3AF" />
                <YAxis stroke="#9CA3AF" />
                <Tooltip contentStyle={{ borderRadius: '8px', border: '1px solid #E5E5E5' }} />
                <Area type="monotone" dataKey="Revenue" stroke="#242428" fill="#FF6B35" fillOpacity={0.15} strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Chart 5: Workout Activity (Line Chart) */}
        <Card className="border border-[#E5E5E5] shadow-sm bg-white p-5 rounded-[12px]">
          <div className="flex justify-between items-center border-b border-gray-100 pb-4 mb-4">
            <h4 className="text-lg font-bold tracking-wider text-lift-dark font-heading uppercase flex items-center">
              <Activity className="mr-2 h-4.5 w-4.5 text-gray-400" />
              <span>Weekly Workout Activity</span>
            </h4>
            <span className="text-[10px] font-bold text-gray-400 uppercase">Daily</span>
          </div>
          <div className="h-64 font-sans text-xs">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={activityData} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F1F1F1" />
                <XAxis dataKey="name" stroke="#9CA3AF" />
                <YAxis stroke="#9CA3AF" />
                <Tooltip contentStyle={{ borderRadius: '8px', border: '1px solid #E5E5E5' }} />
                <Line type="monotone" dataKey="Workouts" stroke="#FF6B35" strokeWidth={3} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      {/* 4. TOP PERFORMERS (3 Columns Layout) */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Top 5 Gyms */}
        <div className="border border-[#E5E5E5] bg-white rounded-[12px] p-5 shadow-sm">
          <h4 className="text-xl font-bold tracking-wider font-heading text-lift-dark uppercase border-b border-gray-100 pb-3 mb-4 flex items-center justify-between">
            <span>Top 5 Gym Partners</span>
            <Building className="h-4.5 w-4.5 text-gray-400" />
          </h4>
          <div className="space-y-3.5 text-left text-xs font-sans text-lift-dark">
            {topGyms.map((gym, i) => (
              <div key={gym.id} className="flex items-center justify-between border-b border-gray-50 pb-2.5 last:border-b-0 last:pb-0">
                <div className="flex items-center space-x-2">
                  <span className="font-heading font-extrabold text-lift-dark text-sm w-4">{i + 1}.</span>
                  <div>
                    <p className="font-bold text-lift-dark">{gym.name}</p>
                    <p className="text-[10px] text-gray-400 font-light font-sans">{gym.location}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold">{gym.members} Members</p>
                  <p className="text-[10px] font-bold text-amber-500 flex items-center justify-end">
                    <Star className="h-3 w-3 fill-amber-500 stroke-amber-500 mr-0.5" />
                    {gym.rating.toFixed(1)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top 5 Trainers */}
        <div className="border border-[#E5E5E5] bg-white rounded-[12px] p-5 shadow-sm">
          <h4 className="text-xl font-bold tracking-wider font-heading text-lift-dark uppercase border-b border-gray-100 pb-3 mb-4 flex items-center justify-between">
            <span>Top 5 Fitness Trainers</span>
            <Award className="h-4.5 w-4.5 text-gray-400" />
          </h4>
          <div className="space-y-3.5 text-left text-xs font-sans text-lift-dark">
            {topTrainers.map((tr, i) => (
              <div key={tr.id} className="flex items-center justify-between border-b border-gray-50 pb-2.5 last:border-b-0 last:pb-0">
                <div className="flex items-center space-x-2">
                  <span className="font-heading font-extrabold text-lift-dark text-sm w-4">{i + 1}.</span>
                  <div>
                    <p className="font-bold text-lift-dark">{tr.name}</p>
                    <p className="text-[10px] text-gray-400 font-light font-sans">{tr.gym}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold">{tr.activeClients} Clients</p>
                  <p className="text-[10px] font-bold text-amber-500 flex items-center justify-end">
                    <Star className="h-3 w-3 fill-amber-500 stroke-amber-500 mr-0.5" />
                    {tr.rating.toFixed(1)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top 5 Active Users */}
        <div className="border border-[#E5E5E5] bg-white rounded-[12px] p-5 shadow-sm">
          <h4 className="text-xl font-bold tracking-wider font-heading text-lift-dark uppercase border-b border-gray-100 pb-3 mb-4 flex items-center justify-between">
            <span>Top 5 Active Users</span>
            <Users className="h-4.5 w-4.5 text-gray-400" />
          </h4>
          <div className="space-y-3.5 text-left text-xs font-sans text-lift-dark">
            {topUsers.map((u, i) => (
              <div key={u.id} className="flex items-center justify-between border-b border-gray-50 pb-2.5 last:border-b-0 last:pb-0">
                <div className="flex items-center space-x-2">
                  <span className="font-heading font-extrabold text-lift-dark text-sm w-4">{i + 1}.</span>
                  <div>
                    <p className="font-bold text-lift-dark">{u.name}</p>
                    <p className="text-[10px] text-gray-400 font-light font-sans">Streak: {u.streak}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold">{u.workouts} Workouts</p>
                  <p className="text-[10px] font-semibold text-lift-dark flex items-center justify-end">
                    <Badge variant="accent" className="text-[8px] py-0 px-1">{u.level}</Badge>
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 5. LIVE PLATFORM STATUS & INSIGHTS (Split 2 Columns) */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Live status indicators (1 Col) */}
        <div className="border border-[#E5E5E5] bg-white rounded-[12px] p-5 shadow-sm">
          <h4 className="text-xl font-bold tracking-wider font-heading text-lift-dark uppercase border-b border-gray-100 pb-3 mb-4 flex items-center justify-between">
            <span>Live Platform Status</span>
            <Globe className="h-4.5 w-4.5 text-gray-400" />
          </h4>
          <div className="space-y-4 text-left text-xs font-sans text-lift-dark">
            {/* Online Users */}
            <div className="flex items-center justify-between">
              <span className="font-bold text-gray-500">Online Users</span>
              <div className="flex items-center space-x-2">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                <span className="font-bold font-heading text-sm text-lift-dark">1,420 Live</span>
              </div>
            </div>

            {/* Active Gyms */}
            <div className="flex items-center justify-between">
              <span className="font-bold text-gray-500">Active Gym Terminals</span>
              <div className="flex items-center space-x-2">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                <span className="font-bold font-heading text-sm text-lift-dark">112 Engaged</span>
              </div>
            </div>

            {/* Server Health */}
            <div className="flex items-center justify-between border-t border-gray-100 pt-3">
              <span className="font-bold text-gray-500 flex items-center">
                <Server className="h-3.5 w-3.5 mr-1 text-gray-400" />
                Server Nodes Health
              </span>
              <Badge variant="success">99.98% OK</Badge>
            </div>

            {/* API Status */}
            <div className="flex items-center justify-between">
              <span className="font-bold text-gray-500 flex items-center">
                <Cpu className="h-3.5 w-3.5 mr-1 text-gray-400" />
                API Gateway latency
              </span>
              <span className="font-bold font-heading text-lift-dark">42ms Response</span>
            </div>

            {/* Database status */}
            <div className="flex items-center justify-between">
              <span className="font-bold text-gray-500 flex items-center">
                <Database className="h-3.5 w-3.5 mr-1 text-gray-400" />
                Postgres Database Replication
              </span>
              <Badge variant="neutral">Healthy Sync</Badge>
            </div>
          </div>
        </div>

        {/* Recent Insights & Quick Actions (2 Col) */}
        <div className="lg:col-span-2 border border-[#E5E5E5] bg-white rounded-[12px] p-5 shadow-sm flex flex-col justify-between">
          <div>
            <h4 className="text-xl font-bold tracking-wider font-heading text-lift-dark uppercase border-b border-gray-100 pb-3 mb-4 flex items-center justify-between">
              <span>Core Business Insights</span>
              <Zap className="h-4.5 w-4.5 text-gray-400 animate-pulse text-lift-dark" />
            </h4>
            <ul className="space-y-3.5 text-left text-xs font-sans text-lift-dark">
              {insights.map((ins) => (
                <li key={ins.id} className="flex items-start">
                  <span className="h-1.5 w-1.5 bg-lift-dark rounded-full mt-1.5 mr-2.5 flex-shrink-0" />
                  <p className="leading-relaxed font-semibold text-gray-600">{ins.text}</p>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Actions Footer buttons */}
          <div className="border-t border-gray-100 pt-4 mt-6">
            <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 text-left mb-3.5">Analytical Report Generation</p>
            <div className="flex flex-wrap gap-2.5 font-heading">
              <Button
                variant="outline"
                size="sm"
                className="flex items-center space-x-1.5 border border-lift-dark text-xs py-1.5 font-bold tracking-wide uppercase px-4 rounded-[8px]"
                onClick={() => setShowExportModal(true)}
              >
                <FileText className="h-3.5 w-3.5 text-gray-400" />
                <span>Generate Report</span>
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="flex items-center space-x-1.5 border border-[#E5E5E5] text-xs py-1.5 font-bold tracking-wide uppercase px-4 rounded-[8px]"
                onClick={() => {
                  showToast('CSV generated. Exporting...');
                }}
              >
                <Download className="h-3.5 w-3.5 text-gray-400" />
                <span>Download CSV</span>
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="flex items-center space-x-1.5 border border-[#E5E5E5] text-xs py-1.5 font-bold tracking-wide uppercase px-4 rounded-[8px]"
                onClick={() => {
                  showToast('PDF generated. Building vector charts layout...');
                }}
              >
                <Download className="h-3.5 w-3.5 text-gray-400" />
                <span>Download PDF</span>
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Export Report Modal */}
      <Modal isOpen={showExportModal} onClose={() => setShowExportModal(false)} title="Export Analytics Report Ledger" size="md">
        <form onSubmit={(e) => { e.preventDefault(); showToast('Report ledger exported successfully.'); setShowExportModal(false); }} className="space-y-4">

          <div className="text-left font-sans text-xs text-gray-500">
            Select file ledger details and range to construct high-resolution metrics summaries.
          </div>

          <Input
            label="Report Ledger Filename"
            type="text"
            required
            defaultValue="liftlink_analytics_report"
            placeholder="Report Name"
          />

          <div className="text-left font-sans">
            <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-widest text-lift-dark">File Layout Format</label>
            <select className="w-full border border-[#E5E5E5] rounded-[12px] bg-white px-4 py-3 text-sm text-lift-dark focus:outline-none focus:border-lift-dark font-sans font-semibold uppercase tracking-wider">
              <option value="csv">Comma Separated Values (.CSV)</option>
              <option value="pdf">Document Layout (.PDF)</option>
              <option value="json">Raw Data JSON (.JSON)</option>
            </select>
          </div>

          <div className="flex justify-end space-x-3 pt-4 border-t border-gray-100">
            <Button variant="outline" type="button" onClick={() => setShowExportModal(false)}>Cancel</Button>
            <Button variant="primary" type="submit">Compile & Export</Button>
          </div>
        </form>
      </Modal>

    </div>
  );
};

export default AdminAnalytics;