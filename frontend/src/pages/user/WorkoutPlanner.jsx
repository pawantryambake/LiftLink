import React, { useState } from 'react';
import { 
  Sparkles, 
  Plus, 
  Calendar, 
  Flame, 
  Clock, 
  Trophy, 
  Search, 
  Play, 
  PlusCircle,
  Lock
} from 'lucide-react';

import { useNavigate } from 'react-router-dom';

export const WorkoutPlanner = () => {
  const navigate = useNavigate();
  // Interactive exercise state to change progress bar dynamically
  const [completedExercises, setCompletedExercises] = useState(['Bench Press', 'Bicep Curl']);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('Chest');
  const [isGeneratingAI, setIsGeneratingAI] = useState(false);
  const [aiWorkoutName, setAiWorkoutName] = useState('Push Day Hypertrophy');

  // Exercises list for Today's Workout Card
  const todaysExercises = [
    { name: 'Bench Press', target: '4 Sets x 8 Reps' },
    { name: 'Incline Dumbbell Press', target: '3 Sets x 10 Reps' },
    { name: 'Shoulder Press', target: '3 Sets x 12 Reps' },
    { name: 'Lat Pulldown', target: '4 Sets x 10 Reps' },
    { name: 'Bicep Curl', target: '3 Sets x 15 Reps' }
  ];

  // Exercises library mock database
  const exerciseLibrary = {
    Chest: ['Incline DB Press', 'Flat Bench Press', 'Decline Press', 'Cable Crossover', 'Push-ups'],
    Back: ['Pull-ups', 'Barbell Row', 'T-Bar Row', 'Lat Pulldown', 'Deadlifts'],
    Legs: ['Back Squats', 'Leg Press', 'Romanian Deadlifts', 'Calf Raises', 'Leg Extensions'],
    Shoulders: ['Overhead Press', 'Lateral Raises', 'Rear Delt Flyes', 'Shrugs'],
    Arms: ['Tricep Pushdowns', 'Barbell Bicep Curl', 'Hammer Curls', 'Skull Crushers'],
    Core: ['Plank hold', 'Hanging Knee Raises', 'Ab Wheel Rollout', 'Russian Twists']
  };

  const handleToggleExercise = (name) => {
    setCompletedExercises(prev => 
      prev.includes(name) ? prev.filter(item => item !== name) : [...prev, name]
    );
  };

  const handleGenerateAIWorkout = () => {
    setIsGeneratingAI(true);
    setTimeout(() => {
      setIsGeneratingAI(false);
      setAiWorkoutName(prev => prev === 'Push Day Hypertrophy' ? 'Posterior Chain Activation' : 'Push Day Hypertrophy');
      alert("AI workout model updated successfully.");
    }, 750);
  };

  const filteredExercises = exerciseLibrary[activeTab].filter(ex => 
    ex.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#242428] font-sans selection:bg-[#FF6B35] selection:text-[#242428] pb-12">
      
      {/* HEADER SECTION */}
      <div className="mb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="text-left">
          <h2 className="text-5xl font-black tracking-tight uppercase font-heading text-[#242428] leading-none">
            Workout Planner
          </h2>
          <p className="text-xs text-gray-500 font-medium tracking-wide mt-1">
            Plan your workouts, stay consistent and achieve your fitness goals.
          </p>
        </div>

        {/* Top actions */}
        <div className="flex items-center space-x-2 text-[10px] font-heading font-bold uppercase tracking-widest w-full md:w-auto overflow-x-auto shrink-0 pb-1 md:pb-0">
          <button 
            onClick={() => alert("Loading workout creator modal...")}
            className="flex items-center space-x-1 border border-[#E5E5E5] hover:border-black text-[#242428] bg-white h-9 px-3.5 rounded-[6px] transition-colors shrink-0"
          >
            <Plus className="h-4 w-4" />
            <span>Create Workout</span>
          </button>
          
          <button 
            onClick={handleGenerateAIWorkout}
            disabled={isGeneratingAI}
            className="flex items-center space-x-1 bg-[#FF6B35] hover:bg-[#E85C27] text-white border border-[#FF6B35] hover:border-[#E85C27] h-9 px-3.5 rounded-[6px] transition-colors shrink-0 disabled:opacity-50"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#FF6B35]" />
            <span>{isGeneratingAI ? 'Generating...' : 'AI Workout'}</span>
          </button>

          <button 
            onClick={() => alert("Switching to monthly calendar grid view...")}
            className="flex items-center space-x-1 border border-[#E5E5E5] hover:border-black text-[#242428] bg-white h-9 px-3.5 rounded-[6px] transition-colors shrink-0"
          >
            <Calendar className="h-4 w-4" />
            <span>Calendar</span>
          </button>

          <button 
            onClick={() => navigate('/user/history')}
            className="flex items-center space-x-1 border border-[#E5E5E5] hover:border-black text-[#242428] bg-white h-9 px-3.5 rounded-[6px] transition-colors shrink-0"
          >
            <Clock className="h-4 w-4" />
            <span>History</span>
          </button>
        </div>
      </div>

      {/* WEEKLY CALENDAR ROW (Highlighting today) */}
      <div className="bg-white border border-[#E5E5E5] rounded-[20px] p-5 shadow-sm mb-8 text-left">
        <span className="text-[10px] font-extrabold uppercase tracking-widest text-gray-400 font-mono block mb-4">Weekly Training Schedule</span>
        <div className="grid grid-cols-7 gap-2.5 text-center font-mono">
          {[
            { day: 'MON', date: '03', label: 'Push Day A', active: true },
            { day: 'TUE', date: '04', label: 'Rest Day', active: false },
            { day: 'WED', date: '05', label: 'Pull Day A', active: false },
            { day: 'THU', date: '06', label: 'Rest Day', active: false },
            { day: 'FRI', date: '07', label: 'Legs A', active: false },
            { day: 'SAT', date: '08', label: 'Core Split', active: false },
            { day: 'SUN', date: '09', label: 'Cardio Split', active: false }
          ].map((item, idx) => (
            <div 
              key={idx} 
              className={`p-3.5 rounded-[12px] border flex flex-col justify-between h-24 transition-colors cursor-pointer group ${
                item.active 
                  ? 'bg-[#242428] border-[#242428] text-white shadow-sm' 
                  : 'bg-gray-50/50 border-[#E5E5E5] hover:border-black text-gray-500 hover:text-black'
              }`}
            >
              <span className="text-[8.5px] font-extrabold tracking-widest uppercase">{item.day}</span>
              <span className="text-xl font-black font-sans leading-none">{item.date}</span>
              <span className={`text-[7.5px] font-bold uppercase tracking-wider ${item.active ? 'text-[#FF6B35]' : 'text-gray-400 group-hover:text-black'}`}>
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* STATS OVERVIEW ROW */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8 text-left">
        {[
          { title: "Weekly Workouts", val: "3 of 5 Done", icon: <Calendar className="h-4.5 w-4.5 text-blue-500" /> },
          { title: "Calories Burned", val: "1,450 kcal", icon: <Flame className="h-4.5 w-4.5 text-red-500 animate-pulse" /> },
          { title: "Training Time", val: "180 Mins", icon: <Clock className="h-4.5 w-4.5 text-indigo-500" /> },
          { title: "Current Streak", val: "5 Days", icon: <Trophy className="h-4.5 w-4.5 text-amber-500" /> }
        ].map((stat, idx) => (
          <div key={idx} className="bg-white border border-[#E5E5E5] rounded-[16px] p-4.5 shadow-sm hover:border-[#242428] transition-colors">
            <div className="flex justify-between items-center mb-2">
              <span className="text-[8.5px] font-extrabold uppercase tracking-widest text-gray-400 font-mono">{stat.title}</span>
              {stat.icon}
            </div>
            <div className="text-xl font-bold tracking-tight text-[#242428]">{stat.val}</div>
          </div>
        ))}
      </div>

      {/* TWO-COLUMN LAYOUT */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* LEFT COLUMN: Today's card, Categories and Library (8/12 span) */}
        <div className="lg:col-span-8 space-y-8">
          
          {/* TODAY'S WORKOUT CARD */}
          <div className="bg-white border border-[#E5E5E5] rounded-[24px] p-6 shadow-sm text-left relative overflow-hidden">
            <div className="absolute -top-32 -left-32 w-72 h-72 border border-black/5 rounded-full pointer-events-none" />
            
            <div className="flex justify-between items-center mb-5 relative z-10">
              <div className="text-[10px] font-extrabold uppercase tracking-widest text-gray-400 font-mono">Today's Routine</div>
              <span className="bg-emerald-50 text-emerald-600 font-mono text-[8.5px] font-extrabold px-2 py-0.5 rounded uppercase">Active Schedule</span>
            </div>

            <div className="flex flex-col md:flex-row gap-6 justify-between items-start md:items-stretch relative z-10 mb-6">
              
              {/* Routine metadata block */}
              <div className="space-y-4 max-w-sm">
                <div>
                  <h3 className="text-3xl font-black uppercase font-heading text-[#242428] leading-none">Upper Body Strength</h3>
                  <div className="flex space-x-3 text-[10.5px] text-gray-500 font-medium mt-1.5">
                    <span>60 Minutes</span>
                    <span>&bull;</span>
                    <span className="text-amber-600 font-bold uppercase text-[9.5px]">Intermediate</span>
                  </div>
                </div>

                {/* Progress bar calculations */}
                <div className="space-y-1 pt-2">
                  <div className="flex justify-between text-[9px] font-bold text-gray-400 uppercase font-mono">
                    <span>PROGRESS</span>
                    <span>{completedExercises.length} of {todaysExercises.length} Done</span>
                  </div>
                  <div className="w-full h-1.5 bg-gray-150 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-[#242428] rounded-full transition-all duration-300" 
                      style={{ width: `${(completedExercises.length / todaysExercises.length) * 100}%` }}
                    />
                  </div>
                </div>

                <button 
                  onClick={() => alert("Launching live workout player tracker...")}
                  className="bg-[#FF6B35] hover:bg-[#E85C27] text-white border border-[#FF6B35] hover:border-[#E85C27] font-heading text-[10px] font-bold uppercase tracking-widest h-10.5 px-6 rounded-[6px] transition-colors flex items-center"
                >
                  <Play className="h-3.5 w-3.5 fill-current mr-1.5" />
                  <span>Start Workout</span>
                </button>
              </div>

              {/* Checklist split */}
              <div className="flex-grow border-l border-gray-150 pl-6 space-y-2.5 text-xs text-left">
                <span className="text-[8.5px] font-bold uppercase tracking-wider text-gray-400 font-mono block">Exercise Checklist</span>
                <div className="space-y-2">
                  {todaysExercises.map((ex, index) => {
                    const isDone = completedExercises.includes(ex.name);
                    return (
                      <label 
                        key={index}
                        className={`flex items-center justify-between p-2 border rounded-[8px] cursor-pointer hover:bg-gray-50 transition-colors ${
                          isDone ? 'border-emerald-200 bg-emerald-50/20' : 'border-gray-200 bg-white'
                        }`}
                      >
                        <div className="flex items-center space-x-2.5">
                          <input 
                            type="checkbox"
                            checked={isDone}
                            onChange={() => handleToggleExercise(ex.name)}
                            className="h-4.5 w-4.5 border border-[#E5E5E5] rounded-[4px] accent-emerald-600 cursor-pointer"
                          />
                          <span className={`font-bold ${isDone ? 'line-through text-gray-400' : 'text-[#242428]'}`}>
                            {ex.name}
                          </span>
                        </div>
                        <span className="text-[10px] text-gray-400 font-mono">{ex.target}</span>
                      </label>
                    );
                  })}
                </div>
              </div>

            </div>

          </div>

          {/* WORKOUT CATEGORIES GRID */}
          <div className="space-y-3.5 text-left">
            <h4 className="text-xl font-heading font-black tracking-widest text-[#242428] uppercase">Explore Categories</h4>
            
            <div className="grid grid-cols-2 md:grid-cols-6 gap-3 font-heading text-[10.5px]">
              {[
                { name: 'Strength', emoji: '💪' },
                { name: 'Cardio', emoji: '🏃' },
                { name: 'Yoga', emoji: '🧘' },
                { name: 'HIIT', emoji: '⚡' },
                { name: 'Full Body', emoji: '🏋️' },
                { name: 'Fat Loss', emoji: '🔥' }
              ].map((cat, idx) => (
                <button 
                  key={idx}
                  onClick={() => alert(`Showing ${cat.name} workout plans...`)}
                  className="bg-white border border-[#E5E5E5] hover:border-black text-[#242428] p-4 rounded-[12px] flex flex-col items-center justify-center space-y-2 transition-all hover:-translate-y-0.5 shadow-sm shrink-0 cursor-pointer"
                >
                  <span className="text-2xl">{cat.emoji}</span>
                  <span className="font-bold uppercase tracking-wider text-center">{cat.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* EXERCISE LIBRARY WITH SEARCH & CATEGORY TABS */}
          <div className="bg-white border border-[#E5E5E5] rounded-[20px] p-6 text-left shadow-sm space-y-5">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-0.5">
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-gray-400 font-mono">Reference Library</span>
                <h4 className="text-xl font-bold text-[#242428]">Exercise Library</h4>
              </div>

              {/* Search bar */}
              <div className="relative max-w-xs w-full">
                <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                <input 
                  type="text" 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search exercises..."
                  className="w-full border border-[#E5E5E5] rounded-[6px] h-9 text-xs pl-9 pr-3 bg-white outline-none focus:border-black"
                />
              </div>
            </div>

            {/* Category selection tabs */}
            <div className="flex overflow-x-auto space-x-1.5 pb-2 border-b border-gray-100 font-heading text-[10px] font-bold uppercase tracking-wider shrink-0">
              {Object.keys(exerciseLibrary).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-2 rounded-[6px] border transition-colors shrink-0 cursor-pointer ${
                    activeTab === tab 
                      ? 'border-[#242428] bg-[#242428] text-white' 
                      : 'border-transparent hover:bg-gray-100 text-gray-400 hover:text-black'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* List of exercises */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              {filteredExercises.map((ex, idx) => (
                <div key={idx} className="flex justify-between items-center p-3 bg-gray-50 border border-gray-150 rounded-[8px]">
                  <span className="font-bold text-[#242428]">{ex}</span>
                  <button 
                    onClick={() => alert(`Adding ${ex} to your custom routine split...`)}
                    className="text-gray-400 hover:text-black"
                  >
                    <PlusCircle className="h-4.5 w-4.5" />
                  </button>
                </div>
              ))}
              {filteredExercises.length === 0 && (
                <p className="text-gray-400 italic text-center col-span-2 py-4">No exercises matched your search query.</p>
              )}
            </div>
          </div>

        </div>

        {/* RIGHT COLUMN: AI recommendations, timelines, and quotes (4/12 span) */}
        <div className="lg:col-span-4 space-y-8 text-left">
          
          {/* AI RECOMMENDATION CARD */}
          <div className="bg-[#242428] text-white rounded-[24px] p-6 shadow-sm border border-white/5 relative overflow-hidden">
            <div className="absolute -bottom-20 -right-20 w-44 h-44 bg-white/5 rounded-full pointer-events-none" />
            
            <div className="space-y-4 relative z-10">
              <div className="flex items-center space-x-2 text-[#FF6B35] font-mono text-[9px] font-extrabold uppercase tracking-widest">
                <Sparkles className="h-3.5 w-3.5 animate-pulse" />
                <span>Coach recommendation</span>
              </div>

              <h4 className="text-2xl font-black uppercase font-heading tracking-tight leading-none">
                AI Recommended Workout
              </h4>

              <div className="p-3 bg-white/5 border border-white/10 rounded-[10px] space-y-2 text-xs">
                <div className="font-bold text-[#FF6B35] flex items-center justify-between">
                  <span className="uppercase text-[10px] tracking-wide">{aiWorkoutName}</span>
                  <span className="font-mono text-[9px]">45 MIN</span>
                </div>
                <p className="text-[11px] text-gray-300 leading-relaxed font-sans">
                  "Based on your recent activity and fitness goal. Focuses on explosive power triggers."
                </p>
              </div>

              <button 
                onClick={() => alert("Importing AI workout split...")}
                className="w-full bg-[#FF6B35] hover:bg-white text-[#242428] font-heading text-[10px] font-bold uppercase tracking-widest h-10 rounded-[6px] transition-colors flex items-center justify-center"
              >
                Use This Plan
              </button>
            </div>
          </div>

          {/* UPCOMING WORKOUTS TIMELINE */}
          <div className="bg-white border border-[#E5E5E5] rounded-[24px] p-5 shadow-sm space-y-4">
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-gray-400 font-mono block">Upcoming Splits</span>
            
            <div className="space-y-4 font-sans text-xs">
              {[
                { name: 'Pull Day B', datetime: 'Tomorrow &bull; 07:00 AM', status: 'Scheduled', iconColor: 'bg-[#242428]' },
                { name: 'Core and Cardio Conditioning', datetime: 'Friday &bull; 06:30 PM', status: 'Scheduled', iconColor: 'bg-indigo-500' },
                { name: 'Legs Day Hypertrophy', datetime: 'Saturday &bull; 10:00 AM', status: 'Locked', iconColor: 'bg-gray-300' }
              ].map((item, idx) => {
                const isLocked = item.status === 'Locked';
                return (
                  <div key={idx} className="flex items-start space-x-3 text-left">
                    <div className="mt-1 shrink-0 relative flex items-center justify-center">
                      <div className={`h-2.5 w-2.5 rounded-full ${item.iconColor}`} />
                      {idx !== 2 && <div className="absolute top-2.5 h-10 w-px bg-gray-150" />}
                    </div>
                    <div className="space-y-0.5 flex-grow">
                      <div className="flex items-center space-x-1.5">
                        <span className="font-bold text-[#242428]">{item.name}</span>
                        {isLocked && <Lock className="h-3 w-3 text-gray-400" />}
                      </div>
                      <div className="text-[10px] text-gray-400" dangerouslySetInnerHTML={{ __html: item.datetime }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* MOTIVATION QUOTE BLOCK */}
          <div className="bg-[#242428] text-white rounded-[24px] p-6 text-left shadow-sm relative overflow-hidden">
            <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-white/5 rounded-full pointer-events-none" />
            <div className="space-y-3.5 relative z-10">
              <span className="text-[8.5px] font-extrabold uppercase tracking-widest text-gray-500 font-mono block">Wisdom Split</span>
              <p className="font-heading text-xl uppercase tracking-wide leading-snug">
                "The pain you feel today will be the strength you feel tomorrow."
              </p>
              <div className="text-[9.5px] text-[#FF6B35] uppercase tracking-widest font-mono font-bold">&mdash; LiftLink Team</div>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};

export default WorkoutPlanner;
