import React, { useState } from 'react';
import { 
  Sparkles, 
  Flame, 
  Award, 
  Target, 
  Trophy, 
  Clock, 
  MapPin, 
  Star, 
  Droplet, 
  Moon, 
  Calendar, 
  ChevronRight, 
  UserPlus, 
  Search, 
  Plus, 
  Minus,
  CheckCircle2,
  CheckCircle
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
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export const UserDashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const userName = user?.name || 'Pawan';

  // State for interactive water intake tracker
  const [waterCups, setWaterCups] = useState(4);
  const [toastMessage, setToastMessage] = useState(null);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  // Mock Data for Weekly Activity
  const activityData = [
    { day: 'Mon', minutes: 45 },
    { day: 'Tue', minutes: 60 },
    { day: 'Wed', minutes: 30 },
    { day: 'Thu', minutes: 90 },
    { day: 'Fri', minutes: 45 },
    { day: 'Sat', minutes: 75 },
    { day: 'Sun', minutes: 0 },
  ];

  return (
    <div className="min-h-screen bg-[#F9F9F9] text-[#242428] font-sans selection:bg-[#FF6B35] selection:text-white pb-12">
      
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
          <h2 className="text-5xl font-black tracking-tight uppercase font-heading text-[#242428] leading-none">
            Good Morning, {userName} 👋
          </h2>
          <p className="text-xs text-gray-500 font-medium tracking-wide mt-1">
            Let's crush today's workout. Your matching stats are looking optimal.
          </p>
        </div>

        {/* Quick calendar display */}
        <div className="flex items-center space-x-3 bg-white border border-[#E5E5E5] rounded-[12px] px-3.5 py-2 w-fit shadow-sm">
          <Calendar className="h-4 w-4 text-[#242428]" />
          <span className="text-[10px] font-bold uppercase tracking-widest font-mono text-[#242428]">
            {new Date().toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
          </span>
        </div>
      </div>

      {/* QUICK ACTIONS ROW */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5 mb-8 text-left">
        {[
          { label: 'Find Workout Partner', icon: <UserPlus className="h-4.5 w-4.5" />, path: '/user/partners', accent: true },
          { label: 'Explore Gyms', icon: <Search className="h-4.5 w-4.5" />, path: '/user/gyms', accent: false },
          { label: 'Find Trainers', icon: <Award className="h-4.5 w-4.5" />, path: '/user/trainers', accent: false },
          { label: 'Start Workout', icon: <Flame className="h-4.5 w-4.5 animate-pulse" />, path: '/user/workouts', accent: false },
        ].map((act, index) => (
          <button
            key={index}
            onClick={() => navigate(act.path)}
            className={`flex items-center justify-between p-4 rounded-[12px] border transition-all duration-300 font-heading text-[11px] font-bold uppercase tracking-wider group text-left cursor-pointer shadow-sm ${
              act.accent 
                ? 'bg-[#FF6B35] border-[#FF6B35] text-white hover:bg-[#E85C27]' 
                : 'bg-white border-[#E5E5E5] text-[#242428] hover:border-[#FF6B35]'
            }`}
          >
            <div className="flex items-center space-x-3">
              <span className={act.accent ? 'text-white' : 'text-[#FF6B35] group-hover:text-black'}>
                {act.icon}
              </span>
              <span>{act.label}</span>
            </div>
            <ChevronRight className="h-3.5 w-3.5 opacity-0 group-hover:opacity-100 transition-opacity ml-2" />
          </button>
        ))}
      </div>

      {/* MAIN TWO-COLUMN DASHBOARD GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* LEFT COLUMN */}
        <div className="lg:col-span-8 space-y-8">
          
          {/* SUMMARY STATS GRID */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-left">
            {[
              { title: "Today's Goal", val: "500 kcal", sub: "Daily target", icon: <Target className="h-4 w-4 text-[#FF6B35]" /> },
              { title: "Calories Burned", val: "320 kcal", sub: "64% achieved", icon: <Flame className="h-4 w-4 text-red-500" /> },
              { title: "Workout Streak", val: "5 Days", sub: "Personal Best: 12", icon: <Trophy className="h-4 w-4 text-amber-500" /> },
              { title: "Active Minutes", val: "45 Min", sub: "Target 60 min", icon: <Clock className="h-4 w-4 text-indigo-500" /> }
            ].map((stat, idx) => (
              <div key={idx} className="bg-white border border-[#E5E5E5] rounded-[12px] p-4.5 shadow-sm hover:border-[#242428] transition-colors">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-[9px] font-extrabold uppercase tracking-widest text-gray-400 font-mono">{stat.title}</span>
                  {stat.icon}
                </div>
                <div className="text-xl font-bold tracking-tight text-[#242428]">{stat.val}</div>
                <div className="text-[9.5px] text-gray-400 mt-0.5">{stat.sub}</div>
              </div>
            ))}
          </div>

          {/* AI MATCH CARD */}
          <div className="bg-[#242428] text-white rounded-[12px] p-6 shadow-sm border border-[#E5E5E5] relative overflow-hidden text-left flex flex-col md:flex-row md:items-center justify-between gap-6">
            
            <div className="space-y-4 max-w-md relative z-10">
              <div className="flex items-center space-x-2 text-[#FF6B35] font-mono text-[9px] font-extrabold uppercase tracking-widest">
                <Sparkles className="h-3.5 w-3.5 animate-pulse text-[#FF6B35]" />
                <span>AI recommendation match</span>
              </div>
              
              <h3 className="text-4xl font-black uppercase font-heading tracking-tight leading-none text-white">
                Your AI Match is Ready<span className="text-[#FF6B35]">.</span>
              </h3>

              {/* Profile Detail Split */}
              <div className="flex items-center space-x-4 pt-1 font-sans">
                <img 
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&h=120&q=80" 
                  alt="Partner Avatar" 
                  className="h-12 w-12 rounded-full object-cover border border-white/10" 
                />
                <div className="space-y-0.5 text-xs">
                  <div className="font-bold flex items-center space-x-1.5 text-white">
                    <span>Neha Sharma, 24</span>
                    <span className="bg-[#FF6B35] text-white font-mono text-[8px] font-extrabold px-1.5 py-0.5 rounded-[4px]">
                      98% MATCH
                    </span>
                  </div>
                  <div className="text-gray-300 text-[10px] flex items-center space-x-1">
                    <MapPin className="h-3 w-3 text-gray-400" />
                    <span>Okhla Phase 3 (1.2 km away)</span>
                  </div>
                  <div className="text-[#FF6B35] text-[9.5px] font-bold uppercase tracking-wider">
                    Goal: Hypertrophy & Powerlifting
                  </div>
                </div>
              </div>
            </div>

            <button 
              onClick={() => navigate('/user/partners')}
              className="bg-[#FF6B35] hover:bg-[#E85C27] text-white font-heading text-[10px] font-bold uppercase tracking-widest px-6 py-3 rounded-[12px] transition-colors relative z-10 flex items-center shrink-0 w-fit cursor-pointer border border-[#FF6B35]"
            >
              <span>View Match</span>
              <ChevronRight className="h-4 w-4 ml-1" />
            </button>

          </div>

          {/* TODAY'S WORKOUT SECTION */}
          <div className="bg-white border border-[#E5E5E5] rounded-[12px] p-6 text-left shadow-sm">
            <div className="flex justify-between items-center mb-4">
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-gray-400 font-mono">Current Routine</span>
              <span className="text-xs font-bold text-gray-500 flex items-center space-x-1">
                <Clock className="h-3.5 w-3.5 text-gray-400" />
                <span>60 min duration</span>
              </span>
            </div>

            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-1">
                <h4 className="text-2xl font-bold tracking-tight text-[#242428]">Push Day A</h4>
                <p className="text-[11px] text-gray-500 font-medium">
                  Chest, Shoulders, Triceps Focus • 5 exercises
                </p>
              </div>

              {/* Progress and Actions */}
              <div className="flex items-center space-x-6">
                <div className="w-28 space-y-1">
                  <div className="flex justify-between text-[9px] font-bold text-gray-400 uppercase font-mono">
                    <span>Progress</span>
                    <span>2/5 Done</span>
                  </div>
                  <div className="w-full h-1.5 bg-gray-150 rounded-full overflow-hidden">
                    <div className="h-full bg-[#FF6B35] rounded-full" style={{ width: '40%' }} />
                  </div>
                </div>

                <button 
                  onClick={() => navigate('/user/workouts')}
                  className="bg-[#FF6B35] hover:bg-[#E85C27] text-white border border-[#FF6B35] font-heading text-[10px] font-bold uppercase tracking-widest px-5 py-2.5 rounded-[12px] transition-colors cursor-pointer"
                >
                  Start Workout
                </button>
              </div>
            </div>
          </div>

          {/* WEEKLY ACTIVITY RECHARTS GRAPH */}
          <div className="bg-white border border-[#E5E5E5] rounded-[12px] p-6 text-left shadow-sm">
            <div className="flex justify-between items-center mb-6">
              <div className="space-y-0.5">
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-gray-400 font-mono">Performance Index</span>
                <h4 className="text-xl font-bold text-[#242428]">Weekly Activity</h4>
              </div>
              <div className="text-[9px] font-mono uppercase font-bold text-gray-500 border border-[#E5E5E5] rounded-[6px] px-2.5 py-1">
                Active minutes/day
              </div>
            </div>

            <div className="h-48 w-full text-xs font-mono">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={activityData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E5E5" />
                  <XAxis dataKey="day" axisLine={false} tickLine={false} stroke="#999999" />
                  <YAxis axisLine={false} tickLine={false} stroke="#999999" />
                  <RechartsTooltip 
                    contentStyle={{ backgroundColor: '#242428', borderColor: '#242428', borderRadius: '12px', color: 'white' }}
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

          {/* NEARBY GYMS SECTION */}
          <div className="space-y-3">
            <div className="flex justify-between items-center text-left">
              <h4 className="text-xl font-heading font-black tracking-widest text-[#242428] uppercase">Nearby Verified Gyms</h4>
              <button onClick={() => navigate('/user/gyms')} className="text-[9px] font-bold uppercase tracking-wider text-gray-500 hover:text-black cursor-pointer">
                View All
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
              {[
                { name: 'Alpha Power Fitness', loc: 'Okhla (1.2 km away)', img: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=400&q=80', rating: 4.9, open: true },
                { name: 'Ozone Gym Station', loc: 'Saket (3.5 km away)', img: 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&w=400&q=80', rating: 4.7, open: true }
              ].map((gym, idx) => (
                <div key={idx} onClick={() => navigate('/user/gym-details')} className="bg-white border border-[#E5E5E5] rounded-[12px] overflow-hidden flex shadow-sm hover:border-black transition-colors group cursor-pointer">
                  <div className="w-1/3 relative overflow-hidden">
                    <img src={gym.img} alt={gym.name} className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300" />
                  </div>
                  <div className="w-2/3 p-4 flex flex-col justify-between text-xs font-sans">
                    <div className="space-y-1">
                      <div className="font-bold text-[#242428] text-sm leading-tight">{gym.name}</div>
                      <div className="text-[10px] text-gray-400 flex items-center space-x-1">
                        <MapPin className="h-3 w-3" />
                        <span>{gym.loc}</span>
                      </div>
                    </div>

                    <div className="flex justify-between items-center pt-2">
                      <div className="flex items-center space-x-1 text-amber-500 font-bold">
                        <Star className="h-3.5 w-3.5 fill-current" />
                        <span>{gym.rating}</span>
                      </div>
                      <span className="text-[8.5px] font-extrabold font-mono uppercase bg-emerald-50 text-emerald-700 border border-emerald-200 px-1.5 py-0.5 rounded-[4px]">
                        Open Now
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* RIGHT COLUMN */}
        <div className="lg:col-span-4 space-y-8">
          
          {/* PROGRESS RING BLOCK */}
          <div 
            onClick={() => navigate('/user/progress')}
            className="bg-white border border-[#E5E5E5] rounded-[12px] p-6 text-center shadow-sm hover:border-black cursor-pointer transition-colors"
          >
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-gray-400 font-mono block mb-4">Goal Progress</span>
            
            <div className="relative h-32 w-32 mx-auto flex items-center justify-center">
              <svg className="w-full h-full transform -rotate-90">
                <circle cx="64" cy="64" r="54" strokeWidth="6" stroke="#E5E5E5" fill="transparent" />
                <circle cx="64" cy="64" r="54" strokeWidth="6" stroke="#FF6B35" fill="transparent" strokeDasharray="339.3" strokeDashoffset="101.8" className="transition-all duration-500 ease-out" />
              </svg>
              <div className="absolute flex flex-col items-center">
                <span className="text-3xl font-black text-[#242428]">70%</span>
                <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest font-mono">COMPLETED</span>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-gray-100 flex justify-around text-xs font-sans">
              <div className="text-center">
                <div className="font-bold text-[#242428]">4 of 6</div>
                <div className="text-[9.5px] text-gray-400 mt-0.5">Weekly Goal</div>
              </div>
              <div className="w-px bg-gray-150 h-8 self-center" />
              <div className="text-center">
                <div className="font-bold text-[#242428]">2,400 kcal</div>
                <div className="text-[9.5px] text-gray-400 mt-0.5">Burned this week</div>
              </div>
            </div>
          </div>

          {/* TRENDING TRAINERS */}
          <div className="bg-white border border-[#E5E5E5] rounded-[12px] p-5 text-left shadow-sm">
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-gray-400 font-mono block mb-3.5">Trending Coaches</span>
            
            <div className="space-y-3">
              {[
                { name: 'Coach Aryan', spec: 'Kettlebell & Hypertrophy', rating: 4.9, img: 'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?auto=format&fit=crop&w=120&h=120&q=80' },
                { name: 'Coach Ananya', spec: 'Mobility & Cardio Conditioning', rating: 4.8, img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&h=120&q=80' }
              ].map((tr, idx) => (
                <div key={idx} onClick={() => navigate('/user/trainers')} className="flex items-center justify-between p-2.5 rounded-[12px] hover:bg-gray-50 border border-transparent hover:border-gray-200 transition-all cursor-pointer">
                  <div className="flex items-center space-x-3">
                    <img src={tr.img} alt={tr.name} className="h-10 w-10 rounded-full object-cover border border-[#E5E5E5]" />
                    <div className="space-y-0.5 text-xs">
                      <div className="font-bold text-[#242428]">{tr.name}</div>
                      <div className="text-[10px] text-gray-400">{tr.spec}</div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-1 text-amber-500 font-bold text-xs shrink-0">
                    <Star className="h-3.5 w-3.5 fill-current" />
                    <span>{tr.rating}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* COMMUNITY BANNER SPLIT */}
          <div 
            onClick={() => navigate('/user/community')}
            className="bg-white border border-[#E5E5E5] hover:border-black rounded-[12px] p-5 text-left shadow-sm space-y-4 cursor-pointer transition-all duration-300 group"
          >
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-gray-400 font-mono block">Community Channels</span>
            
            <div className="space-y-3.5 text-xs font-sans">
              <div 
                onClick={(e) => { e.stopPropagation(); navigate('/user/challenges'); }}
                className="p-3 bg-gray-50 hover:bg-gray-100 border border-[#E5E5E5] hover:border-black rounded-[12px] space-y-1 transition-all duration-300 cursor-pointer"
              >
                <div className="flex justify-between items-center font-mono text-[8px] font-extrabold text-[#242428] uppercase tracking-wider">
                  <span>🔥 WEEKLY CHALLENGE</span>
                  <span className="text-red-600">2 DAYS LEFT</span>
                </div>
                <div className="font-bold text-[#242428]">10K Squat Community Challenge</div>
                <p className="text-[10px] text-gray-500">Do 150 squats to lock in the AI Partner badge.</p>
              </div>

              <div className="flex items-start space-x-3 text-[11px]">
                <div className="h-2 w-2 rounded-full bg-[#FF6B35] mt-1 shrink-0" />
                <p className="text-gray-600">
                  <strong className="text-[#242428]">Kabir</strong> locked in a 1.5 hour session at Alpha Gym Okhla.
                </p>
              </div>

              <div className="flex items-start space-x-3 text-[11px]">
                <div className="h-2 w-2 rounded-full bg-blue-500 mt-1 shrink-0" />
                <p className="text-gray-600">
                  Upcoming Event: <strong className="text-[#242428]">Delhi Fitness Meetup</strong> this Saturday 9 AM.
                </p>
              </div>
            </div>

            <div className="flex justify-between items-center text-[10px] font-heading font-bold uppercase tracking-widest text-[#242428] border-t border-gray-100 pt-3 mt-2">
              <span>Open Community Feed</span>
              <ChevronRight className="h-4 w-4 transform group-hover:translate-x-0.5 transition-transform" />
            </div>
          </div>

          {/* MOTIVATION QUOTE CARD */}
          <div className="bg-[#242428] text-white rounded-[12px] p-6 text-left shadow-sm relative overflow-hidden border border-[#E5E5E5]">
            <div className="space-y-3 relative z-10">
              <span className="text-[8.5px] font-extrabold uppercase tracking-widest text-gray-400 font-mono block">Daily Wisdom</span>
              <p className="font-heading text-xl uppercase tracking-wide leading-snug text-white">
                "The only bad workout is the one that didn't happen."
              </p>
              <div className="text-[9.5px] text-[#FF6B35] uppercase tracking-widest font-mono font-bold">&mdash; LiftLink Team</div>
            </div>
          </div>

          {/* BOTTOM METRICS SPLIT */}
          <div className="bg-white border border-[#E5E5E5] rounded-[12px] p-5 text-left shadow-sm space-y-4">
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-gray-400 font-mono block">Biometrics & Reminders</span>
            
            <div className="space-y-3.5 text-xs font-sans">
              
              {/* 1. Water Intake */}
              <div className="flex justify-between items-center">
                <div className="flex items-center space-x-3">
                  <div className="h-8.5 w-8.5 bg-blue-50 rounded-[8px] flex items-center justify-center text-blue-600">
                    <Droplet className="h-4.5 w-4.5" />
                  </div>
                  <div className="space-y-0.5">
                    <div className="font-bold text-[#242428]">Water Intake</div>
                    <div className="text-[10px] text-gray-400">{waterCups} of 8 cups</div>
                  </div>
                </div>
                <div className="flex items-center space-x-2 bg-gray-50 border border-[#E5E5E5] rounded-[6px] p-1">
                  <button 
                    onClick={() => {
                      setWaterCups(prev => Math.max(0, prev - 1));
                      showToast('Updated water intake!');
                    }}
                    className="p-1 hover:bg-gray-200 rounded text-gray-600 transition-colors cursor-pointer"
                  >
                    <Minus className="h-3 w-3" />
                  </button>
                  <button 
                    onClick={() => {
                      setWaterCups(prev => prev + 1);
                      showToast('Logged +1 cup of water!');
                    }}
                    className="p-1 hover:bg-gray-200 rounded text-gray-600 transition-colors cursor-pointer"
                  >
                    <Plus className="h-3 w-3" />
                  </button>
                </div>
              </div>

              {/* 2. Sleep Score */}
              <div className="flex justify-between items-center">
                <div className="flex items-center space-x-3">
                  <div className="h-8.5 w-8.5 bg-indigo-50 rounded-[8px] flex items-center justify-center text-indigo-600">
                    <Moon className="h-4.5 w-4.5" />
                  </div>
                  <div className="space-y-0.5">
                    <div className="font-bold text-[#242428]">Sleep Score</div>
                    <div className="text-[10px] text-gray-400">7h 45m • Optimal recovery</div>
                  </div>
                </div>
                <span className="font-mono font-bold text-xs bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded-[4px] border border-indigo-200">
                  88/100
                </span>
              </div>

              {/* 3. Upcoming Reminder */}
              <div className="flex items-center space-x-3 p-3 bg-gray-50 border border-[#E5E5E5] rounded-[12px]">
                <CheckCircle2 className="h-4 w-4 text-[#FF6B35]" />
                <p className="text-[10.5px] text-gray-700">
                  Upcoming session with trainer Aryan today at 6 PM.
                </p>
              </div>

            </div>
          </div>

        </div>

      </div>

    </div>
  );
};

export default UserDashboard;
