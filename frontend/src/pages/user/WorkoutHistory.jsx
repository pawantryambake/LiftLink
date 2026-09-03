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
  RefreshCw,
  CheckCircle,
  Copy,
  Repeat,
  Plus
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
  const [selectedWorkout, setSelectedWorkout] = useState(null);
  const [isEmptyState, setIsEmptyState] = useState(false);

  // Share Modal & Toast State
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const [shareWorkoutItem, setShareWorkoutItem] = useState(null);
  const [toastMessage, setToastMessage] = useState(null);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  // Mock data for weekly Recharts chart
  const weeklyWorkoutMinutes = [
    { week: 'W1', minutes: 120 },
    { week: 'W2', minutes: 240 },
    { week: 'W3', minutes: 180 },
    { week: 'W4', minutes: 300 },
    { week: 'W5', minutes: 210 },
  ];

  // GitHub-style activity heat map data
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

  const handleExportCSV = () => {
    const csvHeader = "ID,Name,Type,Date,Duration,Calories,Gym\n";
    const csvRows = workoutsHistory.map(w => `${w.id},"${w.name}",${w.type},"${w.date}","${w.duration}","${w.calories}","${w.gym}"`).join("\n");
    const blob = new Blob([csvHeader + csvRows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", "liftlink_workouts_log.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast("Exported liftlink_workouts_log.csv!");
  };

  const handleRepeatWorkout = (name) => {
    showToast(`Repeated split "${name}" added to today's active schedule!`);
  };

  const handleOpenShare = (workout) => {
    setShareWorkoutItem(workout);
    setIsShareModalOpen(true);
  };

  return (
    <div className="space-y-8 text-[#242428] font-sans selection:bg-[#FF6B35] selection:text-white pb-12">
      
      {/* Toast notification overlay */}
      {toastMessage && (
        <div className="fixed top-5 right-5 z-50 bg-[#242428] text-white px-4 py-3 rounded-[12px] shadow-lg border border-[#E5E5E5] flex items-center space-x-2 text-xs font-semibold animate-in fade-in slide-in-from-top-2">
          <CheckCircle className="h-4 w-4 text-[#FF6B35]" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* HEADER SECTION */}
      <div className="mb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="text-left">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight uppercase font-heading text-[#242428] leading-none">
            Workout History
          </h2>
          <p className="text-xs text-gray-500 font-medium tracking-wide mt-1">
            Review your past training sessions, volume progression, and logged splits.
          </p>
        </div>

        {/* Action controls */}
        <div className="flex items-center space-x-2 text-[10px] font-heading font-bold uppercase tracking-widest w-full md:w-auto shrink-0 pb-1 md:pb-0 overflow-x-auto">
          <button 
            onClick={() => navigate('/user/workouts', { state: { openLogger: true } })}
            className="flex items-center space-x-1.5 bg-[#FF6B35] hover:bg-[#E85C27] text-white border border-[#FF6B35] h-9 px-3.5 rounded-[12px] transition-colors shrink-0 shadow-sm cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            <span>+ Log Workout Entry</span>
          </button>

          <button 
            onClick={handleExportCSV}
            className="flex items-center space-x-1.5 border border-[#E5E5E5] hover:border-black text-[#242428] bg-white h-9 px-3.5 rounded-[12px] transition-colors shrink-0 shadow-sm cursor-pointer"
          >
            <Download className="h-4 w-4 text-[#FF6B35]" />
            <span>Export CSV</span>
          </button>
          
          <button 
            onClick={() => setIsEmptyState(!isEmptyState)}
            className="flex items-center space-x-1.5 border border-dashed border-[#E5E5E5] hover:border-black text-gray-500 hover:text-black bg-white h-9 px-3.5 rounded-[12px] transition-colors shrink-0 cursor-pointer"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            <span>Toggle Empty State</span>
          </button>
        </div>
      </div>

      {/* QUICK STATS CARDS ROW */}
      <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-3.5 mb-8 text-left">
        {[
          { label: "Total Workouts", val: "28 Sessions", icon: <Flame className="h-5 w-5 text-[#FF6B35]" /> },
          { label: "Total Time Logged", val: "32.5 Hours", icon: <Clock className="h-5 w-5 text-indigo-500" /> },
          { label: "Total Calories Burned", val: "14,250 Kcal", icon: <Zap className="h-5 w-5 text-amber-500" /> },
          { label: "Longest Streak", val: "12 Days", icon: <Trophy className="h-5 w-5 text-emerald-600" /> }
        ].map((stat, idx) => (
          <div key={idx} className="bg-white border border-[#E5E5E5] rounded-[12px] p-4.5 shadow-sm hover:border-[#242428] transition-colors flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-[8.5px] font-extrabold uppercase tracking-widest text-gray-400 font-mono block">{stat.label}</span>
              <div className="text-xl font-bold text-[#242428]">{stat.val}</div>
            </div>
            <div className="h-10 w-10 bg-gray-50 rounded-[12px] flex items-center justify-center border border-[#E5E5E5] shrink-0">
              {stat.icon}
            </div>
          </div>
        ))}
      </div>

      {/* RECHARTS & HEATMAP DUAL PANELS */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-8 text-left">
        
        {/* RECHARTS LINE CHART (8/12 span) */}
        <div className="lg:col-span-7 bg-white border border-[#E5E5E5] rounded-[12px] p-6 shadow-sm flex flex-col justify-between">
          <div className="flex justify-between items-center mb-4">
            <div className="space-y-0.5">
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-gray-400 font-mono">Volume Trends</span>
              <h4 className="text-xl font-bold text-[#242428]">Weekly Active Minutes</h4>
            </div>
            <span className="text-[9px] font-mono uppercase font-bold text-gray-400 border border-[#E5E5E5] rounded-[6px] px-2.5 py-1">
              Past 5 Weeks
            </span>
          </div>

          <div className="h-44 w-full text-xs font-mono">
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
                  stroke="#FF6B35" 
                  strokeWidth={2.5} 
                  dot={{ r: 4, strokeWidth: 1.5, fill: '#FF6B35', stroke: '#242428' }} 
                  activeDot={{ r: 6 }} 
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* GITHUB-STYLE HEATMAP (5/12 span) */}
        <div className="lg:col-span-5 bg-white border border-[#E5E5E5] rounded-[12px] p-6 shadow-sm flex flex-col justify-between">
          <div className="space-y-0.5 mb-4">
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-gray-400 font-mono">Consistency Grid</span>
            <h4 className="text-xl font-bold text-[#242428]">Workout Activity Heatmap</h4>
          </div>

          {/* Grid representation */}
          <div className="space-y-1.5 overflow-x-auto pb-2 select-none">
            {heatmapData.map((row, rIdx) => (
              <div key={rIdx} className="flex items-center space-x-1.5">
                <span className="text-[8px] font-mono text-gray-400 w-6 font-bold">{days[rIdx]}</span>
                <div className="flex space-x-1.5">
                  {row.map((val, cIdx) => {
                    const colorMap = [
                      'bg-gray-100 border-gray-200',
                      'bg-[#10B981]/25 border-[#10B981]/35 text-emerald-800',
                      'bg-[#10B981]/50 border-[#10B981]/60',
                      'bg-[#10B981]/80 border-[#059669]',
                      'bg-[#10B981] border-[#047857]'
                    ];
                    return (
                      <div 
                        key={cIdx} 
                        title={`Activity level: ${val}`}
                        className={`h-4 w-4 rounded-[3px] border ${colorMap[val]} transition-transform hover:scale-125 cursor-pointer`}
                      />
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-between items-center text-[8.5px] font-mono text-gray-400 pt-3 border-t border-gray-100">
            <span>Less</span>
            <div className="flex space-x-1 items-center">
              <span className="h-2.5 w-2.5 bg-gray-100 border border-gray-200 rounded-[2px]" />
              <span className="h-2.5 w-2.5 bg-[#10B981]/30 rounded-[2px]" />
              <span className="h-2.5 w-2.5 bg-[#10B981]/70 rounded-[2px]" />
              <span className="h-2.5 w-2.5 bg-[#10B981] rounded-[2px]" />
            </div>
            <span>More</span>
          </div>
        </div>

      </div>

      {/* FILTER & SEARCH BAR */}
      <div className="bg-white border border-[#E5E5E5] rounded-[12px] p-5 shadow-sm space-y-4 mb-8 text-left">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="relative flex-grow">
            <Search className="absolute left-3 top-2.5 h-4.5 w-4.5 text-gray-400" />
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search logged workout names..."
              className="w-full border border-[#E5E5E5] rounded-[12px] h-10 pl-10 pr-3 text-xs bg-white outline-none focus:border-black font-semibold"
            />
          </div>

          <div className="flex space-x-2 text-[9px] font-heading font-bold uppercase tracking-wider shrink-0">
            {['all', 'strength', 'cardio', 'yoga'].map(t => (
              <button
                key={t}
                onClick={() => setFilterType(t)}
                className={`px-4 py-2 rounded-[6px] border transition-colors cursor-pointer ${
                  filterType === t 
                    ? 'border-[#FF6B35] bg-[#FF6B35] text-white' 
                    : 'border-[#E5E5E5] bg-white text-gray-600 hover:border-black'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>
      </div>

      {isEmptyState || filteredWorkouts.length === 0 ? (
        /* EMPTY STATE */
        <div className="bg-white border border-[#E5E5E5] rounded-[12px] p-12 text-center shadow-sm max-w-lg mx-auto space-y-6">
          <div className="h-20 w-20 rounded-full bg-gray-50 border-2 border-dashed border-[#E5E5E5] flex items-center justify-center mx-auto text-3xl">
            📊
          </div>
          <div className="space-y-1.5 text-center">
            <h3 className="text-2xl font-bold tracking-tight text-[#242428]">No Workout Logs Found</h3>
            <p className="text-xs text-gray-500 max-w-xs mx-auto leading-relaxed">
              No matching workout logs found for your search filters. Complete a session to populate history.
            </p>
          </div>
        </div>
      ) : (
        /* LOGGED WORKOUT CARDS LIST */
        <div className="space-y-4 text-left">
          <h4 className="text-xl font-heading font-black tracking-widest text-[#242428] uppercase">Workout Log Timeline</h4>

          <div className="space-y-4">
            {filteredWorkouts.map(w => (
              <div key={w.id} className="bg-white border border-[#E5E5E5] rounded-[12px] p-6 shadow-sm hover:border-black transition-colors flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div className="space-y-2">
                  <div className="flex items-center space-x-3">
                    <h5 className="font-bold text-[#242428] text-xl">{w.name}</h5>
                    <span className="bg-[#FF6B35] text-white font-mono text-[8px] font-extrabold px-2 py-0.5 rounded-[4px] uppercase tracking-wider">
                      {w.type}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 text-xs font-sans text-gray-500">
                    <div className="flex items-center space-x-1">
                      <Calendar className="h-3.5 w-3.5 text-gray-400" />
                      <span>{w.date} @ {w.time}</span>
                    </div>

                    <div className="flex items-center space-x-1">
                      <Clock className="h-3.5 w-3.5 text-gray-400" />
                      <span>{w.duration}</span>
                    </div>

                    <div className="flex items-center space-x-1">
                      <Flame className="h-3.5 w-3.5 text-[#FF6B35]" />
                      <span>{w.calories}</span>
                    </div>
                  </div>
                </div>

                <div className="flex space-x-2 w-full md:w-auto text-[9.5px] font-heading font-bold uppercase tracking-wider shrink-0">
                  <button 
                    onClick={() => handleRepeatWorkout(w.name)}
                    className="border border-[#E5E5E5] hover:border-black text-[#242428] h-9 px-3.5 rounded-[12px] transition-colors cursor-pointer flex items-center space-x-1 bg-white"
                  >
                    <Repeat className="h-3.5 w-3.5" />
                    <span>Repeat Split</span>
                  </button>

                  <button 
                    onClick={() => handleOpenShare(w)}
                    className="border border-[#E5E5E5] hover:border-black text-[#242428] h-9 px-3.5 rounded-[12px] transition-colors cursor-pointer flex items-center space-x-1 bg-white"
                  >
                    <Share2 className="h-3.5 w-3.5" />
                    <span>Share Badge</span>
                  </button>

                  <button 
                    onClick={() => setSelectedWorkout(w)}
                    className="bg-[#242428] hover:bg-black text-[#FF6B35] border border-[#242428] h-9 px-4 rounded-[12px] transition-colors cursor-pointer flex items-center space-x-1"
                  >
                    <Eye className="h-3.5 w-3.5 text-[#FF6B35]" />
                    <span>View Details</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 1. WORKOUT DETAILS DRAWER/MODAL */}
      {selectedWorkout && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 font-sans">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-xs" onClick={() => setSelectedWorkout(null)} />
          
          <div className="bg-white border border-[#E5E5E5] rounded-[12px] max-w-lg w-full p-6 relative z-10 shadow-lg text-left space-y-4 animate-in fade-in zoom-in-95 duration-200">
            <div className="flex justify-between items-center border-b border-gray-150 pb-3">
              <div>
                <span className="text-[9px] font-mono font-bold uppercase tracking-widest text-[#FF6B35] block">Logged Routine Specifications</span>
                <h3 className="text-2xl font-black font-heading uppercase text-[#242428] leading-none">{selectedWorkout.name}</h3>
              </div>
              <button 
                onClick={() => setSelectedWorkout(null)}
                className="p-1.5 rounded-[6px] border border-[#E5E5E5] hover:border-black text-gray-500 hover:text-black transition-colors cursor-pointer"
              >
                <X className="h-4.5 w-4.5" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs bg-gray-50 border border-[#E5E5E5] p-3 rounded-[12px] font-mono">
              <div>Date: <strong>{selectedWorkout.date}</strong></div>
              <div>Duration: <strong>{selectedWorkout.duration}</strong></div>
              <div>Calories: <strong>{selectedWorkout.calories}</strong></div>
              <div>Location: <strong>{selectedWorkout.gym}</strong></div>
            </div>

            <div className="space-y-2 text-xs">
              <span className="text-[9px] font-mono font-bold uppercase tracking-wider text-gray-400 block">Exercise Sets & Reps</span>
              <div className="space-y-1.5">
                {selectedWorkout.exercises.map((ex, idx) => (
                  <div key={idx} className="flex justify-between items-center p-2.5 border border-[#E5E5E5] rounded-[6px] bg-white">
                    <span className="font-bold text-[#242428]">{ex.name}</span>
                    <span className="text-[10px] font-mono text-gray-500">{ex.sets} Sets x {ex.reps} @ {ex.weight}</span>
                  </div>
                ))}
              </div>
            </div>

            <p className="text-xs text-gray-500 italic bg-amber-50/50 border border-amber-200/60 p-3 rounded-[12px]">
              "{selectedWorkout.notes}"
            </p>

            <button
              onClick={() => setSelectedWorkout(null)}
              className="w-full border border-[#E5E5E5] hover:border-black text-[#242428] font-heading text-[10px] uppercase font-bold tracking-widest h-10 rounded-[12px] transition-colors cursor-pointer"
            >
              Close Details
            </button>
          </div>
        </div>
      )}

      {/* 2. SHARE ACHIEVEMENT BADGE MODAL */}
      {isShareModalOpen && shareWorkoutItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 font-sans">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-xs" onClick={() => setIsShareModalOpen(false)} />
          
          <div className="bg-[#242428] text-white border border-[#E5E5E5] rounded-[12px] max-w-sm w-full p-6 relative z-10 shadow-lg text-center space-y-5 animate-in fade-in zoom-in-95 duration-200">
            <div className="space-y-2">
              <Award className="h-12 w-12 text-[#FF6B35] mx-auto animate-bounce" />
              <h3 className="text-2xl font-black font-heading uppercase text-white leading-none">Workout Milestone</h3>
              <p className="text-xs text-gray-300">Share your training achievements with fitness buddies.</p>
            </div>

            <div className="bg-white/5 border border-white/10 p-4 rounded-[12px] space-y-2 text-left">
              <div className="font-bold text-[#FF6B35] text-sm">{shareWorkoutItem.name}</div>
              <div className="text-xs text-gray-300 font-mono">{shareWorkoutItem.duration} &bull; {shareWorkoutItem.calories}</div>
              <div className="text-[10px] text-gray-400">Completed at {shareWorkoutItem.gym}</div>
            </div>

            <button
              onClick={() => {
                navigator.clipboard.writeText(`I just completed ${shareWorkoutItem.name} (${shareWorkoutItem.duration}, ${shareWorkoutItem.calories}) on LiftLink!`);
                setIsShareModalOpen(false);
                showToast("Milestone badge text copied to clipboard!");
              }}
              className="w-full bg-[#FF6B35] hover:bg-[#E85C27] text-white font-heading text-[10px] uppercase font-bold tracking-widest h-10 rounded-[12px] transition-colors flex items-center justify-center space-x-1.5 cursor-pointer"
            >
              <Copy className="h-4 w-4" />
              <span>Copy Shareable Badge</span>
            </button>
          </div>
        </div>
      )}

    </div>
  );
};

export default WorkoutHistory;
