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
  ChevronDown,
  ChevronUp,
  UserPlus, 
  Search, 
  Plus, 
  Minus,
  CheckCircle2,
  CheckCircle,
  ArrowRight,
  BarChart2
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
  const userName = user?.name || 'Lifter';

  // State for interactive water intake tracker and toast
  const [waterCups, setWaterCups] = useState(4);
  const [toastMessage, setToastMessage] = useState(null);

  // Progressive Disclosure states (Hick's Law)
  const [showChart, setShowChart] = useState(true);
  const [showAiDetails, setShowAiDetails] = useState(false);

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
    <div className="space-y-8 text-[#242428] font-sans selection:bg-[#FF6B35] selection:text-white pb-12">
      
      {/* Toast notification overlay */}
      {toastMessage && (
        <div className="fixed top-5 right-5 z-50 bg-[#242428] text-white px-4 py-3 rounded-[12px] shadow-lg border border-[#E5E5E5] flex items-center space-x-2 text-xs font-semibold animate-in fade-in slide-in-from-top-2">
          <CheckCircle className="h-4 w-4 text-[#FF6B35]" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* HEADER SECTION - H1 Tag and Softened Hierarchy */}
      <div className="mb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="flex items-center space-x-4 text-left">
          {user?.avatar ? (
            <img src={user.avatar} alt={userName} className="h-14 w-14 rounded-full object-cover border-2 border-[#FF6B35] shadow-sm shrink-0" />
          ) : (
            <div className="h-14 w-14 rounded-full bg-[#242428] text-white flex items-center justify-center font-sans font-bold text-xl border-2 border-[#FF6B35] shrink-0">
              {userName.substring(0, 2).toUpperCase()}
            </div>
          )}
          <div>
            <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-[#242428] leading-tight">
              Good morning, {userName} 👋
            </h1>
            <p className="text-sm text-gray-500 font-medium mt-1">
              Let's crush today's workout. Your matching stats are looking optimal.
            </p>
          </div>
        </div>

        {/* Quick calendar display */}
        <div className="flex items-center space-x-2.5 bg-white border border-[#E5E5E5] rounded-[12px] px-4 py-2 w-fit shadow-sm">
          <Calendar className="h-4 w-4 text-gray-500" />
          <span className="text-xs font-semibold text-[#242428]">
            {new Date().toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
          </span>
        </div>
      </div>

      {/* QUICK ACTIONS ROW - Standardized Buttons */}
      <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-3.5 mb-8 text-left">
        {[
          { label: 'Find Workout Partner', icon: <UserPlus className="h-4 w-4" />, path: '/user/partners', isPrimary: false },
          { label: 'Explore Gyms', icon: <Search className="h-4 w-4" />, path: '/user/gyms', isPrimary: false },
          { label: 'Find Trainers', icon: <Award className="h-4 w-4" />, path: '/user/trainers', isPrimary: false },
          { label: 'Start Workout', icon: <Flame className="h-4 w-4" />, path: '/user/workouts', isPrimary: true },
        ].map((act, index) => (
          <button
            key={index}
            onClick={() => navigate(act.path)}
            className={`flex items-center justify-between p-4 rounded-[12px] border transition-all duration-200 text-sm font-semibold group text-left cursor-pointer shadow-sm ${
              act.isPrimary 
                ? 'bg-[#FF6B35] border-[#FF6B35] text-white hover:bg-[#E85C27] hover:shadow' 
                : 'bg-white border-[#E5E5E5] text-[#242428] hover:border-gray-300 hover:bg-gray-50'
            }`}
          >
            <div className="flex items-center space-x-3">
              <span className={act.isPrimary ? 'text-white' : 'text-[#FF6B35]'}>
                {act.icon}
              </span>
              <span>{act.label}</span>
            </div>
            <ChevronRight className="h-4 w-4 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all ml-2" />
          </button>
        ))}
      </div>

      {/* TOP GRID: GOAL PROGRESS & SUMMARY STATS (Horizontal Baseline Alignment) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        
        {/* STATS CARDS CONTAINER */}
        <div className="lg:col-span-8">
          <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-3.5 h-full">
            {[
              { title: "Today's Goal", val: "500 kcal", sub: "Daily target", icon: <Target className="h-4 w-4 text-[#FF6B35]" /> },
              { title: "Calories Burned", val: "320 kcal", sub: "64% achieved", icon: <Flame className="h-4 w-4 text-red-500" /> },
              { title: "Workout Streak", val: "5 Days", sub: "Personal Best: 12", icon: <Trophy className="h-4 w-4 text-amber-500" /> },
              { title: "Active Minutes", val: "45 Min", sub: "Target 60 min", icon: <Clock className="h-4 w-4 text-indigo-500" /> }
            ].map((stat, idx) => (
              <div key={idx} className="bg-white border border-[#E5E5E5] rounded-[12px] p-4.5 shadow-sm hover:border-gray-300 transition-colors flex flex-col justify-between h-full">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">{stat.title}</span>
                  {stat.icon}
                </div>
                <div>
                  <div className="text-2xl font-bold tracking-tight text-[#242428]">{stat.val}</div>
                  <div className="text-xs text-gray-500 mt-1">{stat.sub}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* GOAL PROGRESS CARD (Stretches to match baseline of stats cards) */}
        <div className="lg:col-span-4">
          <div 
            onClick={() => navigate('/user/progress')}
            className="bg-white border border-[#E5E5E5] rounded-[12px] p-5 text-center shadow-sm hover:border-gray-300 cursor-pointer transition-colors h-full flex flex-col justify-between"
          >
            <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider block">Goal Progress</span>
            
            <div className="relative h-28 w-28 mx-auto my-2 flex items-center justify-center">
              <svg className="w-full h-full transform -rotate-90">
                <circle cx="56" cy="56" r="46" strokeWidth="6" stroke="#E5E5E5" fill="transparent" />
                <circle cx="56" cy="56" r="46" strokeWidth="6" stroke="#FF6B35" fill="transparent" strokeDasharray="289" strokeDashoffset="86.7" className="transition-all duration-500 ease-out" />
              </svg>
              <div className="absolute flex flex-col items-center">
                <span className="text-2xl font-bold text-[#242428]">70%</span>
                <span className="text-xs font-medium text-gray-500 mt-0.5">Completed</span>
              </div>
            </div>

            <div className="pt-3 border-t border-gray-100 flex justify-around text-xs">
              <div className="text-center">
                <div className="font-semibold text-[#242428]">4 of 6</div>
                <div className="text-xs text-gray-500 mt-0.5">Weekly Goal</div>
              </div>
              <div className="w-px bg-gray-200 h-7 self-center" />
              <div className="text-center">
                <div className="font-semibold text-[#242428]">2,400 kcal</div>
                <div className="text-xs text-gray-500 mt-0.5">Burned this week</div>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* MAIN TWO-COLUMN DASHBOARD GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* LEFT COLUMN */}
        <div className="lg:col-span-8 space-y-8">
          
          {/* AI MATCH CARD (Soften contrast, add progressive disclosure) */}
          <div className="bg-[#242428] text-white rounded-[12px] p-6 shadow-sm border border-[#E5E5E5] text-left space-y-4">
            
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="space-y-3 max-w-md">
                <div className="flex items-center space-x-2 text-[#FF6B35] text-xs font-semibold">
                  <Sparkles className="h-4 w-4 animate-pulse text-[#FF6B35]" />
                  <span>AI Recommendation Match</span>
                </div>
                
                <h3 className="text-xl md:text-2xl font-bold text-white tracking-tight">
                  Your AI Match is Ready<span className="text-[#FF6B35]">.</span>
                </h3>

                {/* Profile Detail */}
                <div className="flex items-center space-x-4 pt-1 font-sans">
                  <img 
                    src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&h=120&q=80" 
                    alt="Partner Avatar" 
                    className="h-12 w-12 rounded-full object-cover border border-white/10" 
                  />
                  <div className="space-y-1 text-xs">
                    <div className="font-semibold flex items-center space-x-2 text-white text-sm">
                      <span>Neha Sharma, 24</span>
                      <span className="bg-[#FF6B35] text-white text-xs font-semibold px-2 py-0.5 rounded-[6px]">
                        98% Match
                      </span>
                    </div>
                    <div className="text-gray-300 text-xs flex items-center space-x-1">
                      <MapPin className="h-3.5 w-3.5 text-gray-400" />
                      <span>Okhla Phase 3 (1.2 km away)</span>
                    </div>
                    <div className="text-[#FF6B35] text-xs font-semibold">
                      Goal: Hypertrophy & Powerlifting
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-2 shrink-0">
                <button 
                  onClick={() => navigate('/user/partners')}
                  className="bg-[#FF6B35] hover:bg-[#E85C27] text-white font-semibold text-sm px-5 py-2.5 rounded-[12px] transition-colors flex items-center justify-center cursor-pointer border border-[#FF6B35] shadow-sm"
                >
                  <span>View Match</span>
                  <ChevronRight className="h-4 w-4 ml-1" />
                </button>

                {/* Progressive disclosure toggle for secondary insights */}
                <button 
                  onClick={() => setShowAiDetails(!showAiDetails)}
                  className="text-xs text-gray-400 hover:text-white flex items-center justify-center gap-1 cursor-pointer pt-1 transition-colors"
                >
                  <span>{showAiDetails ? 'Hide Compatibility Breakdown' : 'View Compatibility Breakdown'}</span>
                  {showAiDetails ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />}
                </button>
              </div>
            </div>

            {/* Progressive Disclosure Section for Secondary AI Details */}
            {showAiDetails && (
              <div className="pt-4 border-t border-gray-800 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-gray-300 animate-in fade-in">
                <div className="bg-white/5 p-3 rounded-[8px]">
                  <span className="text-gray-400 block text-xs mb-1">Workout Schedule</span>
                  <span className="font-semibold text-white">Mon, Wed, Fri (Morning)</span>
                </div>
                <div className="bg-white/5 p-3 rounded-[8px]">
                  <span className="text-gray-400 block text-xs mb-1">Shared Focus</span>
                  <span className="font-semibold text-white">Compound Lifts</span>
                </div>
                <div className="bg-white/5 p-3 rounded-[8px]">
                  <span className="text-gray-400 block text-xs mb-1">Experience Level</span>
                  <span className="font-semibold text-white">Intermediate (2+ yrs)</span>
                </div>
              </div>
            )}

          </div>

          {/* TODAY'S WORKOUT SECTION */}
          <div className="bg-white border border-[#E5E5E5] rounded-[12px] p-6 text-left shadow-sm">
            <div className="flex justify-between items-center mb-4">
              <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Current Routine</span>
              <span className="text-xs font-medium text-gray-600 flex items-center space-x-1">
                <Clock className="h-3.5 w-3.5 text-gray-400" />
                <span>60 min duration</span>
              </span>
            </div>

            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-1">
                <h4 className="text-xl font-bold text-[#242428]">Push Day A</h4>
                <p className="text-sm text-gray-600 font-normal">
                  Chest, Shoulders, Triceps Focus • 5 exercises
                </p>
              </div>

              {/* Progress and Shared Primary Orange Button */}
              <div className="flex items-center space-x-6">
                <div className="w-32 space-y-1.5">
                  <div className="flex justify-between text-xs font-medium text-gray-500">
                    <span>Progress</span>
                    <span>2/5 Done</span>
                  </div>
                  <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full bg-[#FF6B35] rounded-full" style={{ width: '40%' }} />
                  </div>
                </div>

                <button 
                  onClick={() => navigate('/user/workouts')}
                  className="bg-[#FF6B35] hover:bg-[#E85C27] text-white border border-[#FF6B35] font-semibold text-sm px-5 py-2.5 rounded-[12px] transition-all shadow-sm flex items-center gap-1.5 cursor-pointer"
                >
                  <Flame className="h-4 w-4" />
                  <span>Start Workout</span>
                </button>
              </div>
            </div>
          </div>

          {/* WEEKLY ACTIVITY GRAPH - Progressive Disclosure for Secondary Insights */}
          <div className="bg-white border border-[#E5E5E5] rounded-[12px] p-6 text-left shadow-sm space-y-4">
            <div className="flex justify-between items-center">
              <div className="space-y-0.5">
                <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Performance Index</span>
                <h4 className="text-lg md:text-xl font-bold text-[#242428]">Weekly Activity</h4>
              </div>
              
              {/* Progressive Disclosure Toggle Button (Hick's Law) */}
              <button 
                onClick={() => setShowChart(!showChart)} 
                className="text-xs font-semibold text-gray-600 hover:text-[#242428] bg-gray-50 hover:bg-gray-100 border border-[#E5E5E5] rounded-[8px] px-3 py-1.5 flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <BarChart2 className="h-3.5 w-3.5 text-[#FF6B35]" />
                <span>{showChart ? 'Hide Analytics' : 'Show Analytics'}</span>
                {showChart ? <ChevronUp className="h-3.5 w-3.5 text-gray-400" /> : <ChevronDown className="h-3.5 w-3.5 text-gray-400" />}
              </button>
            </div>

            {/* Quick Summary Pill when chart is visible or collapsed */}
            <div className="flex items-center justify-between text-xs text-gray-500 bg-gray-50 p-3 rounded-[8px] border border-gray-100">
              <span className="font-medium text-gray-700">Total Active Time: <strong className="text-[#242428]">345 mins</strong></span>
              <span className="font-medium text-gray-700">Peak Performance: <strong className="text-[#242428]">Thursday (90 mins)</strong></span>
            </div>

            {/* Collapsible Recharts Line Chart */}
            {showChart && (
              <div className="h-48 w-full text-xs font-sans pt-2 animate-in fade-in">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={activityData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E5E5" />
                    <XAxis dataKey="day" axisLine={false} tickLine={false} stroke="#666666" />
                    <YAxis axisLine={false} tickLine={false} stroke="#666666" />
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
            )}
          </div>

          {/* NEARBY GYMS SECTION */}
          <div className="space-y-4">
            <div className="flex justify-between items-center text-left">
              <h4 className="text-lg font-bold text-[#242428]">Nearby Verified Gyms</h4>
              
              {/* Fix Requirement 2: View All Gyms button with text-sm, sentence case, and visual arrow affordance */}
              <button 
                onClick={() => navigate('/user/gyms')} 
                className="text-sm font-semibold text-[#FF6B35] hover:text-[#E85C27] hover:underline flex items-center gap-1 cursor-pointer transition-colors group"
              >
                <span>View All Gyms</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
              {[
                { name: 'Alpha Power Fitness', loc: 'Okhla (1.2 km away)', img: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=400&q=80', rating: 4.9, open: true },
                { name: 'Ozone Gym Station', loc: 'Saket (3.5 km away)', img: 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&w=400&q=80', rating: 4.7, open: true }
              ].map((gym, idx) => (
                <div 
                  key={idx} 
                  onClick={() => navigate('/user/gym-details')} 
                  className="bg-white border border-[#E5E5E5] rounded-[12px] overflow-hidden flex shadow-sm hover:border-gray-300 transition-colors group cursor-pointer"
                >
                  <div className="w-1/3 relative overflow-hidden">
                    <img src={gym.img} alt={gym.name} className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300" />
                  </div>
                  <div className="w-2/3 p-4 flex flex-col justify-between text-xs font-sans">
                    <div className="space-y-1">
                      <div className="font-semibold text-[#242428] text-sm leading-tight">{gym.name}</div>
                      <div className="text-xs text-gray-500 flex items-center space-x-1">
                        <MapPin className="h-3.5 w-3.5 text-gray-400" />
                        <span>{gym.loc}</span>
                      </div>
                    </div>

                    <div className="flex justify-between items-center pt-3">
                      <div className="flex items-center space-x-1 text-amber-500 font-semibold text-xs">
                        <Star className="h-3.5 w-3.5 fill-current" />
                        <span>{gym.rating}</span>
                      </div>
                      <span className="text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200 px-2 py-0.5 rounded-[6px]">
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
          
          {/* TRENDING TRAINERS */}
          <div className="bg-white border border-[#E5E5E5] rounded-[12px] p-5 text-left shadow-sm">
            <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider block mb-3.5">Trending Coaches</span>
            
            <div className="space-y-3">
              {[
                { name: 'Coach Aryan', spec: 'Kettlebell & Hypertrophy', rating: 4.9, img: 'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?auto=format&fit=crop&w=120&h=120&q=80' },
                { name: 'Coach Ananya', spec: 'Mobility & Cardio Conditioning', rating: 4.8, img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&h=120&q=80' }
              ].map((tr, idx) => (
                <div key={idx} onClick={() => navigate('/user/trainers')} className="flex items-center justify-between p-2.5 rounded-[12px] hover:bg-gray-50 border border-transparent hover:border-gray-200 transition-all cursor-pointer">
                  <div className="flex items-center space-x-3">
                    <img src={tr.img} alt={tr.name} className="h-10 w-10 rounded-full object-cover border border-[#E5E5E5]" />
                    <div className="space-y-0.5 text-xs">
                      <div className="font-semibold text-[#242428] text-sm">{tr.name}</div>
                      <div className="text-xs text-gray-500">{tr.spec}</div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-1 text-amber-500 font-semibold text-xs shrink-0">
                    <Star className="h-3.5 w-3.5 fill-current" />
                    <span>{tr.rating}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* COMMUNITY BANNER */}
          <div 
            onClick={() => navigate('/user/community')}
            className="bg-white border border-[#E5E5E5] hover:border-gray-300 rounded-[12px] p-5 text-left shadow-sm space-y-4 cursor-pointer transition-all duration-300 group"
          >
            <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider block">Community Channels</span>
            
            <div className="space-y-3.5 text-xs font-sans">
              <div 
                onClick={(e) => { e.stopPropagation(); navigate('/user/challenges'); }}
                className="p-3.5 bg-gray-50 hover:bg-gray-100 border border-[#E5E5E5] hover:border-gray-300 rounded-[12px] space-y-1.5 transition-all duration-200 cursor-pointer"
              >
                <div className="flex justify-between items-center text-xs font-semibold text-[#FF6B35]">
                  <span className="flex items-center gap-1">
                    <Flame className="h-3.5 w-3.5" /> Weekly Challenge
                  </span>
                  <span className="text-red-600 font-medium">2 Days Left</span>
                </div>
                <div className="font-semibold text-sm text-[#242428]">10K Squat Community Challenge</div>
                <p className="text-xs text-gray-600">Do 150 squats to lock in the AI Partner badge.</p>
              </div>

              <div className="flex items-start space-x-3 text-xs">
                <div className="h-2 w-2 rounded-full bg-[#FF6B35] mt-1.5 shrink-0" />
                <p className="text-gray-600">
                  <strong className="text-[#242428] font-semibold">Kabir</strong> locked in a 1.5 hour session at Alpha Gym Okhla.
                </p>
              </div>

              <div className="flex items-start space-x-3 text-xs">
                <div className="h-2 w-2 rounded-full bg-blue-500 mt-1.5 shrink-0" />
                <p className="text-gray-600">
                  Upcoming Event: <strong className="text-[#242428] font-semibold">Delhi Fitness Meetup</strong> this Saturday 9 AM.
                </p>
              </div>
            </div>

            <div className="flex justify-between items-center text-sm font-semibold text-[#242428] border-t border-gray-100 pt-3 mt-2">
              <span>Open Community Feed</span>
              <ChevronRight className="h-4 w-4 transform group-hover:translate-x-0.5 transition-transform" />
            </div>
          </div>

          {/* MOTIVATION QUOTE CARD - Requirement 1: Sentence case daily quote */}
          <div className="bg-[#242428] text-white rounded-[12px] p-6 text-left shadow-sm relative overflow-hidden border border-[#E5E5E5]">
            <div className="space-y-3 relative z-10">
              <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider block">Daily Wisdom</span>
              <p className="text-base md:text-lg font-medium leading-relaxed text-white">
                "The only bad workout is the one that didn't happen."
              </p>
              <div className="text-xs text-[#FF6B35] font-semibold">— LiftLink Team</div>
            </div>
          </div>

          {/* BIOMETRICS & REMINDERS */}
          <div className="bg-white border border-[#E5E5E5] rounded-[12px] p-5 text-left shadow-sm space-y-4">
            <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider block">Biometrics & Reminders</span>
            
            <div className="space-y-3.5 text-xs font-sans">
              
              {/* Water Intake */}
              <div className="flex justify-between items-center">
                <div className="flex items-center space-x-3">
                  <div className="h-9 w-9 bg-blue-50 rounded-[8px] flex items-center justify-center text-blue-600 shrink-0">
                    <Droplet className="h-4.5 w-4.5" />
                  </div>
                  <div className="space-y-0.5">
                    <div className="font-semibold text-sm text-[#242428]">Water Intake</div>
                    <div className="text-xs text-gray-500">{waterCups} of 8 cups</div>
                  </div>
                </div>
                <div className="flex items-center space-x-1.5 bg-gray-50 border border-[#E5E5E5] rounded-[8px] p-1">
                  <button 
                    onClick={() => {
                      setWaterCups(prev => Math.max(0, prev - 1));
                      showToast('Updated water intake!');
                    }}
                    className="p-1 hover:bg-gray-200 rounded text-gray-600 transition-colors cursor-pointer"
                    aria-label="Decrease water intake"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <button 
                    onClick={() => {
                      setWaterCups(prev => prev + 1);
                      showToast('Logged +1 cup of water!');
                    }}
                    className="p-1 hover:bg-gray-200 rounded text-gray-600 transition-colors cursor-pointer"
                    aria-label="Increase water intake"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              {/* Sleep Score */}
              <div className="flex justify-between items-center">
                <div className="flex items-center space-x-3">
                  <div className="h-9 w-9 bg-indigo-50 rounded-[8px] flex items-center justify-center text-indigo-600 shrink-0">
                    <Moon className="h-4.5 w-4.5" />
                  </div>
                  <div className="space-y-0.5">
                    <div className="font-semibold text-sm text-[#242428]">Sleep Score</div>
                    <div className="text-xs text-gray-500">7h 45m • Optimal recovery</div>
                  </div>
                </div>
                <span className="font-semibold text-xs bg-indigo-50 text-indigo-700 px-2.5 py-1 rounded-[6px] border border-indigo-200">
                  88/100
                </span>
              </div>

              {/* Upcoming Reminder */}
              <div className="flex items-center space-x-3 p-3 bg-gray-50 border border-[#E5E5E5] rounded-[12px]">
                <CheckCircle2 className="h-4 w-4 text-[#FF6B35] shrink-0" />
                <p className="text-xs text-gray-700 font-medium">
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
