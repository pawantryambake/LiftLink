import React, { useState } from 'react';
import { 
  Sparkles, 
  Flame, 
  Clock, 
  Award, 
  Trophy, 
  Search, 
  ChevronRight, 
  Download, 
  Calendar, 
  Filter, 
  Share2, 
  X, 
  Heart, 
  Eye, 
  Zap, 
  Target,
  RefreshCw 
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  Tooltip as RechartsTooltip, 
  CartesianGrid 
} from 'recharts';
import { useNavigate } from 'react-router-dom';

export const WorkoutHistory = () => {
  const navigate = useNavigate();

  // State controls
  const [searchQuery, setSearchQuery] = useState('');
  const [filterPeriod, setFilterPeriod] = useState('month');
  const [filterType, setFilterType] = useState('all');
  const [selectedWorkout, setSelectedWorkout] = useState(null); // For details drawer
  const [isEmptyState, setIsEmptyState] = useState(false);

  // Mock data for weekly Recharts chart
  const weeklyWorkoutMinutes = [
    { week: 'W1', minutes: 120 },
    { week: 'W2', minutes: 240 },
    { week: 'W3', minutes: 180 },
    { week: 'W4', minutes: 300 },
    { week: 'W5', minutes: 210 },
  ];

  // GitHub-style activity heat map data (7 rows [Mon-Sun] x 12 columns [weeks])
  // values range from 0 (none) to 4 (high workout completion)
  const heatmapData = [
    [4, 0, 2, 3, 0, 1, 4, 0, 2, 1, 3, 4],
    [0, 1, 3, 0, 2, 4, 0, 1, 3, 0, 2, 0],
    [3, 2, 0, 1, 4, 0, 2, 3, 0, 1, 4, 3],
    [0, 0, 4, 2, 0, 1, 3, 0, 4, 2, 0, 1],
    [4, 3, 0, 1, 3, 4, 0, 2, 1, 3, 4, 0],
    [0, 1, 2, 0, 0, 0, 3, 4, 0, 1, 0, 2],
    [2, 0, 1, 4, 3, 0, 1, 0, 2, 4, 3, 0]
  ];

  const days = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];

  // History list
  const workoutsHistory = [
    {
      id: 1,
      name: 'Upper Body Blast',
      type: 'strength',
      date: 'Aug 02, 2026',
      time: '08:30 AM',
      duration: '55 mins',
      calories: '420 kcal',
      exercisesCount: 5,
      difficulty: 'Intermediate',
      partner: 'Rohan Mehta',
      gym: "Gold's Gym, Okhla",
      trainer: 'Aryan Kumar',
      exercises: [
        { name: 'Flat Bench Press', sets: 4, reps: 8, weight: '70kg' },
        { name: 'Incline Dumbbell Press', sets: 3, reps: 10, weight: '24kg' },
        { name: 'Military Press', sets: 3, reps: 10, weight: '40kg' },
        { name: 'Lat Pulldowns', sets: 4, reps: 12, weight: '55kg' },
        { name: 'Hammer Curls', sets: 3, reps: 12, weight: '16kg' }
      ],
      notes: 'Pushed sets to failure on bench. Aryan spotted me on the final set.'
    },
    {
      id: 2,
      name: 'Cardio Core Split',
      type: 'cardio',
      date: 'Jul 30, 2026',
      time: '06:00 PM',
      duration: '45 mins',
      calories: '510 kcal',
      exercisesCount: 4,
      difficulty: 'Advanced',
      partner: 'None',
      gym: 'Home Workout',
      trainer: 'None',
      exercises: [
        { name: 'Treadmill Interval', sets: 1, reps: '20m', weight: '-' },
        { name: 'Hanging Leg Raises', sets: 4, reps: 15, weight: '-' },
        { name: 'Plank Hold', sets: 3, reps: '60s', weight: '-' },
        { name: 'Russian Twists', sets: 3, reps: 25, weight: '10kg' }
      ],
      notes: 'High intensity HIIT run followed by quick ab check. Sweat index maximum.'
    },
    {
      id: 3,
      name: 'Ashtanga Vinyasa Yoga',
      type: 'yoga',
      date: 'Jul 28, 2026',
      time: '07:00 AM',
      duration: '60 mins',
      calories: '280 kcal',
      exercisesCount: 6,
      difficulty: 'Beginner',
      partner: 'Priya Verma',
      gym: 'Ozone Gym, Saket',
      trainer: 'Ananya Sen',
      exercises: [
        { name: 'Sun Salutations', sets: 5, reps: 'Cycle', weight: '-' },
        { name: 'Warrior I & II', sets: 3, reps: 'Hold', weight: '-' },
        { name: 'Triangle Pose', sets: 3, reps: 'Hold', weight: '-' },
        { name: 'Bridge Pose Pose', sets: 3, reps: 'Hold', weight: '-' }
      ],
      notes: 'Deep stretching and breath focus. Great restoration split.'
    }
  ];

  const filteredWorkouts = workoutsHistory.filter(w => {
    const matchesSearch = w.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = filterType === 'all' || w.type === filterType;
    return matchesSearch && matchesType;
  });

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#242428] font-sans selection:bg-[#FF6B35] selection:text-[#242428] pb-12">
      
      {/* HEADER SECTION */}
      <div className="mb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="text-left">
          <h2 className="text-5xl font-black tracking-tight uppercase font-heading text-[#242428] leading-none">
            Workout History
          </h2>
          <p className="text-xs text-gray-500 font-medium tracking-wide mt-1">
            Every workout completed is another step toward your goal.
          </p>
        </div>

        {/* Top actions */}
        <div className="flex items-center space-x-2 text-[10px] font-heading font-bold uppercase tracking-widest w-full md:w-auto shrink-0 pb-1 md:pb-0 overflow-x-auto">
          <button 
            onClick={() => alert("Exporting history file (workouts_log.csv)...")}
            className="flex items-center space-x-1.5 border border-[#E5E5E5] hover:border-black text-[#242428] bg-white h-9 px-3.5 rounded-[6px] transition-colors shrink-0"
          >
            <Download className="h-4 w-4" />
            <span>Export History</span>
          </button>
          
          <button 
            onClick={() => setIsEmptyState(!isEmptyState)}
            className="flex items-center space-x-1.5 border border-dashed border-[#E5E5E5] hover:border-black text-gray-400 hover:text-black bg-white h-9 px-3.5 rounded-[6px] transition-colors shrink-0"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            <span>Toggle Empty State</span>
          </button>
        </div>
      </div>

      {isEmptyState ? (
        /* EMPTY STATE RENDER */
        <div className="bg-white border border-[#E5E5E5] rounded-[24px] p-12 text-center shadow-sm max-w-lg mx-auto space-y-6">
          <div className="h-20 w-20 rounded-full bg-gray-50 border-2 border-dashed border-[#E5E5E5] flex items-center justify-center mx-auto text-3xl">
            💪
          </div>
          <div className="space-y-1.5">
            <h3 className="text-2xl font-bold tracking-tight text-[#242428]">No Workouts Logged Yet</h3>
            <p className="text-xs text-gray-500 max-w-xs mx-auto leading-relaxed">
              Complete your first workout to begin your journey and visualize your fitness charts.
            </p>
          </div>
          <button 
            onClick={() => navigate('/user/workouts')}
            className="bg-[#FF6B35] hover:bg-[#E85C27] text-white border border-[#FF6B35] hover:border-[#E85C27] font-heading text-[10px] font-bold uppercase tracking-widest px-6 py-3 rounded-[6px] transition-colors"
          >
            Start Workout
          </button>
        </div>
      ) : (
        /* FULL HISTORY LOGS PANEL */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT SECTION: Search, heatmap, charts, workout list (8/12 span) */}
          <div className="lg:col-span-8 space-y-8">
            
            {/* STATS OVERVIEW CARDS */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-left">
              {[
                { title: "Total Workouts", val: "24 Done", sub: "Since June 2026", icon: <Trophy className="h-4 w-4 text-amber-500" /> },
                { title: "Current Streak", val: "5 Days", sub: "Best streak: 12 days", icon: <Flame className="h-4 w-4 text-red-500" /> },
                { title: "Training Hours", val: "22 Hours", sub: "1,320 total minutes", icon: <Clock className="h-4 w-4 text-indigo-500" /> },
                { title: "Calories Burned", val: "10,240 kcal", sub: "Weekly avg: 2,400 kcal", icon: <Target className="h-4 w-4 text-emerald-500" /> }
              ].map((stat, idx) => (
                <div key={idx} className="bg-white border border-[#E5E5E5] rounded-[16px] p-4 shadow-sm hover:border-[#242428] transition-colors">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-[8.5px] font-extrabold uppercase tracking-widest text-gray-400 font-mono">{stat.title}</span>
                    {stat.icon}
                  </div>
                  <div className="text-xl font-bold tracking-tight text-[#242428]">{stat.val}</div>
                  <div className="text-[9.5px] text-gray-400 mt-0.5">{stat.sub}</div>
                </div>
              ))}
            </div>

            {/* PERFORMANCE CHART */}
            <div className="bg-white border border-[#E5E5E5] rounded-[20px] p-6 text-left shadow-sm">
              <div className="flex justify-between items-center mb-6">
                <div className="space-y-0.5">
                  <span className="text-[10px] font-extrabold uppercase tracking-widest text-gray-400 font-mono">Consistency Chart</span>
                  <h4 className="text-xl font-bold text-[#242428]">Weekly Workout Activity</h4>
                </div>
                <div className="text-[9px] font-mono uppercase font-bold text-gray-400 border border-[#E5E5E5] rounded-[6px] px-2.5 py-1">
                  Minutes trained/week
                </div>
              </div>

              <div className="h-48 w-full text-xs font-mono">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={weeklyWorkoutMinutes} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E5E5" />
                    <XAxis dataKey="week" axisLine={false} tickLine={false} stroke="#999999" />
                    <YAxis axisLine={false} tickLine={false} stroke="#999999" />
                    <RechartsTooltip 
                      contentStyle={{ backgroundColor: '#242428', borderColor: '#242428', borderRadius: '8px', color: 'white' }}
                      labelStyle={{ color: '#FF6B35', fontWeight: 'bold' }}
                    />
                    <Line 
                      type="monotone" 
                      dataKey="minutes" 
                      stroke="#242428" 
                      strokeWidth={2.5} 
                      dot={{ r: 4, strokeWidth: 1.5, fill: '#FF6B35', stroke: '#242428' }} 
                      activeDot={{ r: 6 }} 
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* GITHUB STYLE ACTIVITY HEATMAP */}
            <div className="bg-white border border-[#E5E5E5] rounded-[20px] p-6 text-left shadow-sm">
              <div className="flex justify-between items-center mb-4">
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-gray-400 font-mono">Activity Heatmap</span>
                <span className="text-[10px] text-gray-400 font-mono flex items-center space-x-1.5">
                  <span>Less</span>
                  <span className="h-2.5 w-2.5 bg-gray-100 rounded-[2px]" />
                  <span className="h-2.5 w-2.5 bg-emerald-100 rounded-[2px]" />
                  <span className="h-2.5 w-2.5 bg-emerald-300 rounded-[2px]" />
                  <span className="h-2.5 w-2.5 bg-emerald-500 rounded-[2px]" />
                  <span className="h-2.5 w-2.5 bg-[#242428] rounded-[2px]" />
                  <span>More</span>
                </span>
              </div>

              <div className="flex space-x-2">
                {/* Y-Axis (Days labels) */}
                <div className="flex flex-col justify-between text-[8px] font-mono text-gray-400 font-bold pr-1 py-1 h-[90px]">
                  {days.map(d => <span key={d}>{d}</span>)}
                </div>

                {/* Grid heatmap */}
                <div className="flex-grow grid grid-rows-7 grid-flow-col gap-1.5 h-[90px]">
                  {heatmapData.map((row, rIdx) => 
                    row.map((val, cIdx) => {
                      const colorMap = [
                        'bg-gray-150',
                        'bg-emerald-100 border border-emerald-200/40',
                        'bg-emerald-300',
                        'bg-emerald-500',
                        'bg-[#242428]'
                      ];
                      return (
                        <div 
                          key={`${rIdx}-${cIdx}`}
                          title={`${val} Completed sessions`}
                          className={`h-2.5 w-2.5 rounded-[2px] transition-colors hover:scale-125 ${colorMap[val]}`}
                        />
                      );
                    })
                  )}
                </div>
              </div>
            </div>

            {/* INTERACTIVE SEARCH & FILTER TOOLBAR */}
            <div className="bg-white border border-[#E5E5E5] rounded-[16px] p-4 flex flex-col md:flex-row md:items-center justify-between gap-4 text-left">
              
              {/* Search */}
              <div className="relative max-w-xs w-full">
                <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                <input 
                  type="text" 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search workouts..."
                  className="w-full border border-[#E5E5E5] rounded-[6px] h-9 text-xs pl-9 pr-3 bg-white outline-none focus:border-black font-semibold"
                />
              </div>

              {/* Filters list */}
              <div className="flex items-center space-x-3 text-xs">
                <div className="flex items-center space-x-1.5">
                  <Filter className="h-4 w-4 text-gray-400" />
                  <span className="text-[9px] font-bold uppercase tracking-wider text-gray-400 font-mono">Workout type</span>
                </div>

                <div className="flex border border-[#E5E5E5] rounded-[6px] overflow-hidden bg-white h-9 text-[10.5px] font-heading font-bold uppercase tracking-wider shrink-0">
                  {[
                    { id: 'all', label: 'All' },
                    { id: 'strength', label: 'Strength' },
                    { id: 'cardio', label: 'Cardio' },
                    { id: 'yoga', label: 'Yoga' }
                  ].map((t) => (
                    <button
                      key={t.id}
                      onClick={() => setFilterType(t.id)}
                      className={`px-4 h-full border-r last:border-r-0 border-gray-200 transition-colors ${
                        filterType === t.id ? 'bg-[#242428] text-white' : 'hover:bg-gray-50 text-gray-500'
                      }`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
              </div>

            </div>

            {/* WORKOUT HISTORY LIST */}
            <div className="space-y-4 text-left">
              {filteredWorkouts.map((w) => {
                const isStrength = w.type === 'strength';
                const isCardio = w.type === 'cardio';
                
                return (
                  <div key={w.id} className="bg-white border border-[#E5E5E5] rounded-[20px] p-5 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-5 hover:border-black transition-colors">
                    
                    {/* Routine Details */}
                    <div className="space-y-3">
                      <div className="flex items-center space-x-2 flex-wrap gap-y-1">
                        <h4 className="text-xl font-bold tracking-tight text-[#242428]">{w.name}</h4>
                        <span className={`font-mono text-[8px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                          isStrength ? 'bg-[#242428] text-white' :
                          isCardio ? 'bg-red-50 text-red-600 border border-red-100' : 'bg-indigo-50 text-indigo-600 border border-indigo-100'
                        }`}>
                          {w.type}
                        </span>
                        <span className="bg-emerald-50 text-emerald-600 border border-emerald-100 font-mono text-[8px] font-extrabold px-2 py-0.5 rounded-full uppercase tracking-wider">
                          Completed
                        </span>
                      </div>

                      {/* Stat chips row */}
                      <div className="grid grid-cols-3 sm:grid-cols-4 gap-x-4 gap-y-2 text-xs font-sans text-gray-500">
                        <div>
                          <span className="text-[9px] font-bold text-gray-400 uppercase font-mono block">Date & Time</span>
                          <span className="font-bold text-[#242428]">{w.date} &bull; {w.time}</span>
                        </div>
                        <div>
                          <span className="text-[9px] font-bold text-gray-400 uppercase font-mono block">Duration</span>
                          <span className="font-bold text-[#242428]">{w.duration}</span>
                        </div>
                        <div>
                          <span className="text-[9px] font-bold text-gray-400 uppercase font-mono block">Burn</span>
                          <span className="font-bold text-[#242428]">{w.calories}</span>
                        </div>
                        <div className="hidden sm:block">
                          <span className="text-[9px] font-bold text-gray-400 uppercase font-mono block">Exercises</span>
                          <span className="font-bold text-[#242428]">{w.exercisesCount} Exercises</span>
                        </div>
                      </div>
                    </div>

                    {/* Actions split */}
                    <div className="flex items-center space-x-3 md:self-stretch shrink-0 border-t md:border-t-0 md:border-l border-gray-150 pt-4 md:pt-0 md:pl-6 text-[10px] font-heading font-bold uppercase tracking-widest">
                      <button 
                        onClick={() => setSelectedWorkout(w)}
                        className="border border-[#E5E5E5] hover:border-black text-[#242428] px-4 py-2.5 rounded-[5px] transition-colors flex items-center space-x-1"
                      >
                        <Eye className="h-4 w-4" />
                        <span>Details</span>
                      </button>

                      <button 
                        onClick={() => alert(`Importing ${w.name} parameters as today's active schedule...`)}
                        className="bg-[#FF6B35] hover:bg-[#E85C27] text-white border border-[#FF6B35] hover:border-[#E85C27] px-4 py-2.5 rounded-[5px] transition-colors"
                      >
                        Repeat
                      </button>

                      <button 
                        onClick={() => alert("Generating share badge card preview...")}
                        className="border border-[#E5E5E5] hover:border-black text-gray-400 hover:text-black p-2.5 rounded-[5px] transition-colors"
                      >
                        <Share2 className="h-4 w-4" />
                      </button>
                    </div>

                  </div>
                );
              })}
            </div>

          </div>

          {/* RIGHT PANEL: Badges, personal bests, AI recommendations (4/12 span) */}
          <div className="lg:col-span-4 space-y-8 text-left">
            
            {/* AI RECOMMENDATION CARD */}
            <div className="bg-[#242428] text-white rounded-[24px] p-6 shadow-sm border border-white/5 relative overflow-hidden">
              <div className="absolute -bottom-20 -right-20 w-44 h-44 bg-white/5 rounded-full pointer-events-none" />
              
              <div className="space-y-4 relative z-10 font-sans">
                <div className="flex items-center space-x-2 text-[#FF6B35] font-mono text-[9px] font-extrabold uppercase tracking-widest">
                  <Sparkles className="h-3.5 w-3.5 animate-pulse" />
                  <span>Coach Insights</span>
                </div>

                <h4 className="text-2xl font-black uppercase font-heading tracking-tight leading-none">
                  AI Trend Analysis
                </h4>

                <div className="space-y-3 text-xs leading-relaxed text-gray-300">
                  {[
                    "You train most consistently on Mondays.",
                    "Leg workouts have increased by 20% in the last 14 days.",
                    "Recommendation: Try adding one more cardio conditioning session this week."
                  ].map((ins, index) => (
                    <div key={index} className="flex items-start space-x-2.5 border-b border-white/5 pb-2.5 last:border-b-0 last:pb-0">
                      <Zap className="h-4 w-4 text-[#FF6B35] shrink-0 mt-0.5" />
                      <p>{ins}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* ACHIEVEMENTS BADGES PANEL */}
            <div className="bg-white border border-[#E5E5E5] rounded-[24px] p-5 shadow-sm space-y-4">
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-gray-400 font-mono block">Milestone Badges</span>
              
              <div className="grid grid-cols-2 gap-3 text-center font-sans text-xs">
                {[
                  { badge: '🔥 7-Day Streak', desc: 'Weekly split' },
                  { badge: '💪 50 Workouts', desc: 'Lifting volume' },
                  { badge: '🏆 100 Hours', desc: 'Active split' },
                  { badge: '⚡ Consist. Pro', desc: 'Accountability master' }
                ].map((item, idx) => (
                  <div key={idx} className="border border-gray-100 bg-gray-50/50 p-3.5 rounded-[12px] space-y-1">
                    <div className="font-bold text-[#242428]">{item.badge}</div>
                    <div className="text-[9px] text-gray-400 uppercase tracking-widest font-mono">{item.desc}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* PERSONAL BESTS RECORD */}
            <div className="bg-white border border-[#E5E5E5] rounded-[24px] p-5 shadow-sm space-y-4">
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-gray-400 font-mono block">Personal Records (PRs)</span>
              
              <div className="space-y-3.5 text-xs font-sans">
                {[
                  { metric: 'Longest Session', val: '90 Mins', detail: 'Full Body Endurance' },
                  { metric: 'Highest Burn', val: '640 kcal', detail: 'Treadmill Interval + HIIT' },
                  { metric: 'Fastest 5K Run', val: '22:15 Mins', detail: 'Morning conditioning' },
                  { metric: 'Most Active Week', val: '380 Mins', detail: '5 workouts completed' }
                ].map((pr, idx) => (
                  <div key={idx} className="flex justify-between items-center border-b border-gray-100 pb-3 last:border-b-0 last:pb-0">
                    <div className="space-y-0.5">
                      <div className="font-bold text-[#242428]">{pr.metric}</div>
                      <div className="text-[10px] text-gray-400">{pr.detail}</div>
                    </div>
                    <span className="font-mono font-bold text-xs bg-[#FF6B35]/25 border border-[#FF6B35] text-[#242428] px-2.5 py-0.5 rounded-[4px] shrink-0">
                      {pr.val}
                    </span>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>
      )}

      {/* 4. WORKOUT DETAILS SLIDE-OUT DRAWER PANEL */}
      {selectedWorkout && (
        <div className="fixed inset-0 z-50 overflow-hidden text-left select-none">
          <div className="absolute inset-0 bg-black/45 backdrop-blur-sm transition-opacity" onClick={() => setSelectedWorkout(null)} />
          
          <div className="absolute inset-y-0 right-0 max-w-md w-full bg-white shadow-xl flex flex-col justify-between border-l border-gray-200 z-50 animate-in slide-in-from-right duration-300">
            
            {/* Drawer Header */}
            <div className="p-6 border-b border-gray-150 flex justify-between items-center">
              <div className="space-y-1">
                <span className="text-[9px] font-extrabold uppercase tracking-widest text-gray-400 font-mono block">Performance details</span>
                <h3 className="text-2xl font-black uppercase font-heading text-[#242428] leading-none">
                  {selectedWorkout.name}
                </h3>
              </div>
              
              <button 
                onClick={() => setSelectedWorkout(null)}
                className="border border-[#E5E5E5] hover:border-black p-1.5 rounded-[6px] text-gray-500 hover:text-black transition-colors"
              >
                <X className="h-4.5 w-4.5" />
              </button>
            </div>

            {/* Drawer Body (Scrollable) */}
            <div className="p-6 overflow-y-auto flex-grow space-y-6">
              
              {/* Metadata Stats Grid */}
              <div className="grid grid-cols-3 gap-3.5 bg-gray-50 border border-gray-150 rounded-[12px] p-3.5 text-center text-xs">
                <div>
                  <div className="text-[8px] font-bold text-gray-400 font-mono uppercase">Duration</div>
                  <div className="font-bold text-[#242428] mt-0.5">{selectedWorkout.duration}</div>
                </div>
                <div>
                  <div className="text-[8px] font-bold text-gray-400 font-mono uppercase">Calories</div>
                  <div className="font-bold text-[#242428] mt-0.5">{selectedWorkout.calories}</div>
                </div>
                <div>
                  <div className="text-[8px] font-bold text-gray-400 font-mono uppercase">Difficulty</div>
                  <div className="font-bold text-[#242428] mt-0.5">{selectedWorkout.difficulty}</div>
                </div>
              </div>

              {/* Exercises completed detail list */}
              <div className="space-y-3 text-xs">
                <span className="text-[8.5px] font-bold uppercase tracking-wider text-gray-400 font-mono block">Completed Exercises</span>
                <div className="space-y-2.5">
                  {selectedWorkout.exercises.map((ex, idx) => (
                    <div key={idx} className="flex justify-between items-center p-3 border border-gray-150 rounded-[8px] bg-white shadow-xs">
                      <span className="font-bold text-[#242428]">{ex.name}</span>
                      <span className="font-mono text-gray-400 font-bold">{ex.sets} Sets &bull; {ex.reps} &bull; {ex.weight}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Workout Partner & Location split */}
              <div className="space-y-4 border-t border-gray-150 pt-5 text-xs text-gray-500 leading-relaxed font-sans">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <span className="text-[8.5px] font-bold text-gray-400 uppercase font-mono block mb-0.5">Workout Partner</span>
                    <strong className="text-[#242428]">{selectedWorkout.partner}</strong>
                  </div>
                  <div>
                    <span className="text-[8.5px] font-bold text-gray-400 uppercase font-mono block mb-0.5">Gym Station</span>
                    <strong className="text-[#242428]">{selectedWorkout.gym}</strong>
                  </div>
                  <div>
                    <span className="text-[8.5px] font-bold text-gray-400 uppercase font-mono block mb-0.5">Assigned Trainer</span>
                    <strong className="text-[#242428]">{selectedWorkout.trainer}</strong>
                  </div>
                  <div>
                    <span className="text-[8.5px] font-bold text-gray-400 uppercase font-mono block mb-0.5">Completion Time</span>
                    <strong className="text-[#242428]">{selectedWorkout.date} @ {selectedWorkout.time}</strong>
                  </div>
                </div>

                <div className="border-t border-gray-100 pt-3">
                  <span className="text-[8.5px] font-bold text-gray-400 uppercase font-mono block mb-1">Workout Notes</span>
                  <p className="italic font-medium">"{selectedWorkout.notes}"</p>
                </div>
              </div>

            </div>

            {/* Drawer Footer actions */}
            <div className="p-6 border-t border-gray-150 flex space-x-3 text-[10px] font-heading font-bold uppercase tracking-widest bg-gray-50/50">
              <button 
                onClick={() => alert(`Importing ${selectedWorkout.name} parameters as today's active schedule...`)}
                className="w-full bg-[#FF6B35] hover:bg-[#E85C27] text-white border border-[#FF6B35] hover:border-[#E85C27] h-10.5 rounded-[6px] transition-colors"
              >
                Repeat Workout Split
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};

export default WorkoutHistory;
