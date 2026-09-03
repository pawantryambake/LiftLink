import React, { useState, useEffect, useRef } from 'react';
import { 
  Sparkles, 
  Plus, 
  Calendar, 
  Flame, 
  Clock, 
  Trophy, 
  Search, 
  Play,
  Pause,
  X,
  CheckCircle,
  Check,
  Dumbbell,
  Timer,
  ChevronRight,
  RotateCcw,
  RefreshCw
} from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';

export const WorkoutPlanner = () => {
  const navigate = useNavigate();
  const location = useLocation();

  // Interactive state
  const [completedExercises, setCompletedExercises] = useState(['Bench Press', 'Bicep Curl']);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('Chest');
  const [isGeneratingAI, setIsGeneratingAI] = useState(false);
  const [aiWorkoutName, setAiWorkoutName] = useState('Push Day Hypertrophy');
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState('All');

  // Modals state
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isCalendarModalOpen, setIsCalendarModalOpen] = useState(false);
  const [isLiveTrackerOpen, setIsLiveTrackerOpen] = useState(false);
  const [isManualLoggerOpen, setIsManualLoggerOpen] = useState(false);

  // Manual Log Form State
  const [logWorkoutName, setLogWorkoutName] = useState('Heavy Bench & Chest Split');
  const [logCategory, setLogCategory] = useState('Strength');
  const [logSets, setLogSets] = useState('4');
  const [logReps, setLogReps] = useState('10');
  const [logWeight, setLogWeight] = useState('65');
  const [logDuration, setLogDuration] = useState('45 Mins');
  const [logNotes, setLogNotes] = useState('');

  useEffect(() => {
    if (location.state?.openTracker) {
      setIsLiveTrackerOpen(true);
    } else if (location.state?.openLogger) {
      setIsManualLoggerOpen(true);
    }
  }, [location.state]);

  // New Workout Form state
  const [newRoutineName, setNewRoutineName] = useState('');
  const [newRoutineCat, setNewRoutineCat] = useState('Strength');
  const [newRoutineDuration, setNewRoutineDuration] = useState('45 Mins');

  // Live tracker state — real running timer
  const [trackerTime, setTrackerTime] = useState(0);
  const [trackerActive, setTrackerActive] = useState(false);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (trackerActive) {
      intervalRef.current = setInterval(() => setTrackerTime(t => t + 1), 1000);
    } else {
      clearInterval(intervalRef.current);
    }
    return () => clearInterval(intervalRef.current);
  }, [trackerActive]);

  const formatTime = (secs) => {
    const h = String(Math.floor(secs / 3600)).padStart(2, '0');
    const m = String(Math.floor((secs % 3600) / 60)).padStart(2, '0');
    const s = String(secs % 60).padStart(2, '0');
    return `${h}:${m}:${s}`;
  };

  // Toast notification
  const [toastMessage, setToastMessage] = useState(null);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  // Category routine splits database
  const categorySplits = {
    All: [
      { name: 'Upper Body Strength', duration: '60 Mins', diff: 'Intermediate', exCount: 5, cat: 'Strength' },
      { name: 'Interval HIIT Blast', duration: '35 Mins', diff: 'Advanced', exCount: 4, cat: 'HIIT' },
      { name: 'Ashtanga Flow Yoga', duration: '45 Mins', diff: 'Beginner', exCount: 6, cat: 'Yoga' }
    ],
    Strength: [
      { name: 'Upper Body Strength', duration: '60 Mins', diff: 'Intermediate', exCount: 5, cat: 'Strength' },
      { name: 'Leg Day Hypertrophy', duration: '50 Mins', diff: 'Advanced', exCount: 6, cat: 'Strength' },
      { name: 'Push Day Heavy', duration: '55 Mins', diff: 'Intermediate', exCount: 4, cat: 'Strength' }
    ],
    Cardio: [
      { name: 'Endurance Treadmill Split', duration: '40 Mins', diff: 'Intermediate', exCount: 3, cat: 'Cardio' },
      { name: 'Rowing & Cycling Circuit', duration: '45 Mins', diff: 'Advanced', exCount: 4, cat: 'Cardio' }
    ],
    Yoga: [
      { name: 'Ashtanga Flow Yoga', duration: '45 Mins', diff: 'Beginner', exCount: 6, cat: 'Yoga' },
      { name: 'Power Vinyasa Restoration', duration: '50 Mins', diff: 'Intermediate', exCount: 5, cat: 'Yoga' }
    ],
    HIIT: [
      { name: 'Interval HIIT Blast', duration: '35 Mins', diff: 'Advanced', exCount: 4, cat: 'HIIT' },
      { name: 'Tabata Burner Split', duration: '25 Mins', diff: 'Intermediate', exCount: 5, cat: 'HIIT' }
    ],
    'Full Body': [
      { name: 'Full Body Conditioning', duration: '60 Mins', diff: 'Intermediate', exCount: 7, cat: 'Full Body' },
      { name: 'Athletic Performance Split', duration: '55 Mins', diff: 'Advanced', exCount: 6, cat: 'Full Body' }
    ],
    'Fat Loss': [
      { name: 'Metabolic Conditioning', duration: '40 Mins', diff: 'Advanced', exCount: 5, cat: 'Fat Loss' },
      { name: 'Calorie Shred Circuit', duration: '45 Mins', diff: 'Intermediate', exCount: 6, cat: 'Fat Loss' }
    ]
  };

  // Exercises list for Today's Workout Card
  const [todaysExercises, setTodaysExercises] = useState([
    { name: 'Bench Press', target: '4 Sets x 8 Reps' },
    { name: 'Incline Dumbbell Press', target: '3 Sets x 10 Reps' },
    { name: 'Shoulder Press', target: '3 Sets x 12 Reps' },
    { name: 'Lat Pulldown', target: '4 Sets x 10 Reps' },
    { name: 'Bicep Curl', target: '3 Sets x 15 Reps' }
  ]);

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
      showToast("AI workout model updated successfully!");
    }, 750);
  };

  const handleAddExerciseToRoutine = (exName) => {
    if (!todaysExercises.some(item => item.name === exName)) {
      setTodaysExercises(prev => [...prev, { name: exName, target: '3 Sets x 10 Reps' }]);
      showToast(`Added ${exName} to today's active workout checklist!`);
    } else {
      showToast(`${exName} is already in today's routine.`);
    }
  };

  const handleManualLogSubmit = (e) => {
    e.preventDefault();
    if (!logWorkoutName.trim()) return;
    const newEx = {
      name: logWorkoutName,
      target: `${logSets} Sets x ${logReps} Reps @ ${logWeight}kg`
    };
    setTodaysExercises(prev => [newEx, ...prev]);
    setIsManualLoggerOpen(false);
    showToast(`Logged workout entry "${logWorkoutName}" successfully!`);
  };

  const handleCreateRoutineSubmit = (e) => {
    e.preventDefault();
    if (!newRoutineName.trim()) return;
    setIsCreateModalOpen(false);
    setNewRoutineName('');
    showToast(`Custom routine "${newRoutineName}" created & active!`);
  };

  const filteredExercises = exerciseLibrary[activeTab].filter(ex => 
    ex.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="text-[#242428] font-sans selection:bg-[#FF6B35] selection:text-white pb-12">
      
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
          <h1 className="text-5xl font-black tracking-tight uppercase font-heading text-[#242428] leading-none">
            Workout Logger & Planner
          </h1>
          <p className="text-xs text-gray-500 font-medium tracking-wide mt-1">
            Log active workout sets, track live sessions, and manage training splits.
          </p>
        </div>

        {/* Action Controls */}
        <div className="flex items-center space-x-2 text-xs font-heading font-bold uppercase tracking-wider w-full md:w-auto shrink-0 pb-1 md:pb-0 overflow-x-auto">
          <button 
            onClick={() => setIsManualLoggerOpen(true)}
            className="flex items-center space-x-1.5 bg-[#FF6B35] hover:bg-[#E85C27] text-white border border-[#FF6B35] h-10 px-4 rounded-[12px] transition-colors shrink-0 shadow-sm cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            <span>+ Log Workout Entry</span>
          </button>

          <button 
            onClick={() => setIsLiveTrackerOpen(true)}
            className="flex items-center space-x-1.5 border border-[#E5E5E5] hover:border-black text-[#242428] bg-white h-10 px-4 rounded-[12px] transition-colors shrink-0 shadow-sm cursor-pointer"
          >
            <Timer className="h-4 w-4 text-[#FF6B35]" />
            <span>Live Session Tracker</span>
          </button>

          <button 
            onClick={() => setIsCreateModalOpen(true)}
            className="flex items-center space-x-1.5 border border-[#E5E5E5] hover:border-black text-[#242428] bg-white h-10 px-4 rounded-[12px] transition-colors shrink-0 shadow-sm cursor-pointer"
          >
            <Dumbbell className="h-4 w-4 text-gray-400" />
            <span>Custom Routine</span>
          </button>
          
          <button 
            onClick={() => setIsCalendarModalOpen(true)}
            className="flex items-center space-x-1.5 border border-[#E5E5E5] hover:border-black text-[#242428] bg-white h-10 px-4 rounded-[12px] transition-colors shrink-0 shadow-sm cursor-pointer"
          >
            <Calendar className="h-4 w-4 text-gray-400" />
            <span>View Calendar</span>
          </button>
        </div>
      </div>

      {/* TOP AI & TODAY'S ACTIVE WORKOUT CARD (TWO-COLUMN BANNER) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-8 text-left items-stretch">
        
        {/* TODAY'S ACTIVE WORKOUT CARD (8/12 span) */}
        <div className="lg:col-span-8 bg-white border border-[#E5E5E5] rounded-[12px] p-6 shadow-sm flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-gray-100 pb-4">
              <div>
                <div className="flex items-center space-x-2 text-[#FF6B35] font-mono text-xs font-bold uppercase tracking-wider">
                  <Flame className="h-3.5 w-3.5 animate-pulse text-[#FF6B35]" />
                  <span>TODAY'S SCHEDULED SPLIT</span>
                </div>
                <h3 className="text-3xl font-black uppercase font-heading text-[#242428] leading-none mt-1">
                  {aiWorkoutName}
                </h3>
              </div>

              <div className="flex items-center space-x-3 shrink-0">
                <div className="flex items-center space-x-1.5 text-xs font-mono text-gray-400">
                  <Clock className="h-4 w-4" />
                  <span>Est. 45 mins</span>
                </div>
                <button 
                  onClick={() => setIsLiveTrackerOpen(true)}
                  className="bg-[#FF6B35] hover:bg-[#E85C27] text-white border border-[#FF6B35] font-heading text-xs font-bold uppercase tracking-wider h-10 px-5 rounded-[12px] transition-colors flex items-center space-x-1.5 cursor-pointer shadow-sm"
                >
                  <Play className="h-3.5 w-3.5 fill-current" />
                  <span>START WORKOUT SESSION</span>
                </button>
              </div>
            </div>

            {/* Checklist of exercises */}
            <div className="space-y-2 pt-2">
              {todaysExercises.map((ex, idx) => {
                const isDone = completedExercises.includes(ex.name);
                return (
                  <div 
                    key={idx} 
                    onClick={() => handleToggleExercise(ex.name)}
                    className={`flex items-center justify-between p-3 rounded-[12px] border transition-colors cursor-pointer ${
                      isDone 
                        ? 'bg-emerald-50 text-emerald-800 border-emerald-200' 
                        : 'bg-gray-50 border-[#E5E5E5] hover:border-black text-[#242428]'
                    }`}
                  >
                    <div className="flex items-center space-x-3 text-xs">
                      <div className={`h-5 w-5 rounded-[4px] border flex items-center justify-center transition-colors ${
                        isDone ? 'bg-emerald-600 border-emerald-600 text-white' : 'border-gray-300 bg-white'
                      }`}>
                        {isDone && <Check className="h-3.5 w-3.5" />}
                      </div>
                      <span className={`font-bold ${isDone ? 'line-through text-emerald-700' : ''}`}>{ex.name}</span>
                    </div>

                    <span className="text-xs font-mono text-gray-400 font-bold">{ex.target}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="pt-2 flex justify-between items-center border-t border-gray-100">
            <span className="text-xs font-mono text-gray-500 font-bold">
              PROGRESS: {completedExercises.length} / {todaysExercises.length} EXERCISES COMPLETED
            </span>
          </div>
        </div>

        {/* AI WORKOUT RECOMMENDATION BOX (4/12 span) */}
        <div className="lg:col-span-4 bg-[#242428] text-white rounded-[12px] p-6 shadow-sm border border-[#E5E5E5] flex flex-col justify-between relative overflow-hidden">
          <div className="space-y-4 relative z-10 font-sans">
            <div className="flex items-center space-x-2 text-[#FF6B35] font-mono text-xs font-bold uppercase tracking-wider">
              <Sparkles className="h-3.5 w-3.5 animate-pulse text-[#FF6B35]" />
              <span>AI Intelligent Planner</span>
            </div>

            <h3 className="text-2xl font-black uppercase font-heading tracking-tight leading-none text-white">
              AI Smart Routine Generator
            </h3>

            <p className="text-xs text-gray-300 leading-relaxed">
              "Based on your recent push-pull splits and 7-day streak consistency, we recommend a heavy hypertrophy day."
            </p>

            <div className="p-3 bg-white/5 border border-white/10 rounded-[12px] text-xs font-mono text-gray-300 space-y-1">
              <div>Target: <strong>Hypertrophy</strong></div>
              <div>Duration: <strong>45 Mins</strong></div>
              <div>Rest Interval: <strong>90 Secs</strong></div>
            </div>

            <button 
              onClick={handleGenerateAIWorkout}
              disabled={isGeneratingAI}
              className="w-full bg-[#FF6B35] hover:bg-[#E85C27] text-white font-heading text-xs font-bold uppercase tracking-wider h-10 rounded-[12px] transition-colors mt-4 flex items-center justify-center space-x-1.5 cursor-pointer disabled:opacity-50"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${isGeneratingAI ? 'animate-spin' : ''}`} />
              <span>{isGeneratingAI ? 'Generating Split...' : 'Generate New Routine'}</span>
            </button>
          </div>
        </div>

      </div>

      {/* EXPLORE CATEGORIES ROUTINE SPLITS SECTION */}
      <div className="space-y-4 mb-8 text-left">
        <div className="flex justify-between items-center">
          <h4 className="text-xl font-heading font-black tracking-widest text-[#242428] uppercase">Explore Routine Categories</h4>
          <span className="text-[10px] font-mono text-gray-400 font-bold uppercase">Filter Active Splits</span>
        </div>

        {/* Category Buttons Bar */}
        <div className="flex space-x-2 overflow-x-auto pb-2 text-[9px] font-heading font-bold uppercase tracking-wider shrink-0">
          {['All', 'Strength', 'Cardio', 'Yoga', 'HIIT', 'Full Body', 'Fat Loss'].map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategoryFilter(cat)}
              className={`px-4 py-2 rounded-[6px] border transition-colors cursor-pointer shrink-0 ${
                selectedCategoryFilter === cat
                  ? 'border-[#FF6B35] bg-[#FF6B35] text-white'
                  : 'border-[#E5E5E5] bg-white text-gray-600 hover:border-black'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Dynamic Category Routine Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {(categorySplits[selectedCategoryFilter] || categorySplits.All).map((split, idx) => (
            <div key={idx} className="bg-white border border-[#E5E5E5] rounded-[12px] p-5 shadow-sm hover:border-black transition-colors flex flex-col justify-between space-y-4 group">
              <div className="space-y-2">
                <div className="flex justify-between items-start">
                  <span className="text-[8px] font-mono font-extrabold uppercase bg-gray-100 text-gray-700 px-2 py-0.5 rounded-[4px]">
                    {split.cat}
                  </span>
                  <span className="text-[9px] font-mono font-bold text-gray-400">{split.duration}</span>
                </div>
                <h5 className="font-bold text-[#242428] text-base leading-tight">{split.name}</h5>
                <p className="text-[10px] text-gray-500 font-sans">{split.exCount} exercises &bull; {split.diff} level</p>
              </div>

              <button 
                onClick={() => {
                  setAiWorkoutName(split.name);
                  showToast(`Selected "${split.name}" split for today's active schedule!`);
                }}
                className="w-full border border-[#E5E5E5] hover:border-black text-[#242428] font-heading text-[9.5px] font-bold uppercase tracking-wider h-9 rounded-[12px] transition-colors cursor-pointer"
              >
                Use Routine Split
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* EXERCISE LIBRARY & CUSTOM BUILDER SECTION */}
      <div className="bg-white border border-[#E5E5E5] rounded-[12px] p-6 shadow-sm text-left space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-gray-150 pb-4">
          <div>
            <h4 className="text-xl font-heading font-black tracking-widest text-[#242428] uppercase">Exercise Database Library</h4>
            <p className="text-[10px] text-gray-400 font-semibold font-mono mt-0.5">Browse movements and append to active splits.</p>
          </div>

          <div className="relative w-full md:w-64">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search movements..."
              className="w-full border border-[#E5E5E5] rounded-[12px] h-9 pl-9 pr-3 text-xs bg-white outline-none focus:border-black font-semibold"
            />
          </div>
        </div>

        {/* Muscle group tabs */}
        <div className="flex space-x-2 overflow-x-auto pb-2 text-[9px] font-heading font-bold uppercase tracking-wider">
          {Object.keys(exerciseLibrary).map(group => (
            <button
              key={group}
              onClick={() => setActiveTab(group)}
              className={`px-3.5 py-1.5 rounded-[6px] border transition-colors cursor-pointer shrink-0 ${
                activeTab === group 
                  ? 'border-[#FF6B35] bg-[#FF6B35] text-white' 
                  : 'border-[#E5E5E5] bg-white text-gray-600 hover:border-black'
              }`}
            >
              {group}
            </button>
          ))}
        </div>

        {/* Exercises grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
          {filteredExercises.map((ex, idx) => (
            <div key={idx} className="flex items-center justify-between p-3 border border-[#E5E5E5] rounded-[12px] hover:border-black transition-colors font-sans text-xs bg-gray-50/50">
              <div className="space-y-0.5">
                <span className="font-bold text-[#242428]">{ex}</span>
                <span className="text-[9px] text-gray-400 font-mono block">{activeTab} Group</span>
              </div>

              <button 
                onClick={() => handleAddExerciseToRoutine(ex)}
                className="p-1.5 rounded-[6px] border border-[#E5E5E5] hover:border-black text-[#242428] bg-white transition-colors cursor-pointer"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* 1. CREATE WORKOUT ROUTINE MODAL */}
      {isCreateModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-xs" onClick={() => setIsCreateModalOpen(false)} />
          
          <div className="bg-white border border-[#E5E5E5] rounded-[12px] max-w-md w-full p-6 relative z-10 shadow-lg text-left space-y-4 animate-in fade-in zoom-in-95 duration-200 font-sans">
            <div className="flex justify-between items-center border-b border-gray-150 pb-3">
              <div>
                <span className="text-[9px] font-mono font-bold uppercase tracking-widest text-gray-400 block">Custom Routine Builder</span>
                <h3 className="text-xl font-black font-heading uppercase text-[#242428] leading-none">Create Workout Routine</h3>
              </div>
              <button 
                onClick={() => setIsCreateModalOpen(false)}
                className="p-1.5 rounded-[6px] border border-[#E5E5E5] hover:border-black text-gray-500 hover:text-black transition-colors cursor-pointer"
              >
                <X className="h-4.5 w-4.5" />
              </button>
            </div>

            <form onSubmit={handleCreateRoutineSubmit} className="space-y-3.5 text-xs">
              <div className="space-y-1">
                <label className="text-[9px] font-mono font-bold uppercase tracking-wider text-gray-500 block">Routine Name</label>
                <input 
                  type="text"
                  value={newRoutineName}
                  onChange={(e) => setNewRoutineName(e.target.value)}
                  placeholder="e.g., Pull Day Heavy Deadlifts"
                  className="w-full border border-[#E5E5E5] rounded-[12px] h-10 px-3 bg-white outline-none focus:border-black font-semibold"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[9px] font-mono font-bold uppercase tracking-wider text-gray-500 block">Category</label>
                  <select
                    value={newRoutineCat}
                    onChange={(e) => setNewRoutineCat(e.target.value)}
                    className="w-full border border-[#E5E5E5] rounded-[12px] h-10 px-3 bg-white outline-none focus:border-black font-semibold cursor-pointer"
                  >
                    <option value="Strength">Strength</option>
                    <option value="Cardio">Cardio</option>
                    <option value="HIIT">HIIT</option>
                    <option value="Yoga">Yoga</option>
                    <option value="Full Body">Full Body</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[9px] font-mono font-bold uppercase tracking-wider text-gray-500 block">Est. Duration</label>
                  <select
                    value={newRoutineDuration}
                    onChange={(e) => setNewRoutineDuration(e.target.value)}
                    className="w-full border border-[#E5E5E5] rounded-[12px] h-10 px-3 bg-white outline-none focus:border-black font-semibold cursor-pointer"
                  >
                    <option value="30 Mins">30 Mins</option>
                    <option value="45 Mins">45 Mins</option>
                    <option value="60 Mins">60 Mins</option>
                    <option value="90 Mins">90 Mins</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-[#FF6B35] hover:bg-[#E85C27] text-white font-heading text-[10px] uppercase font-bold tracking-widest h-10 rounded-[12px] transition-colors cursor-pointer"
              >
                Save & Set Active Routine
              </button>
            </form>
          </div>
        </div>
      )}

      {/* 2. LIVE SESSION TRACKER MODAL */}
      {isLiveTrackerOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-xs" onClick={() => { setIsLiveTrackerOpen(false); setTrackerActive(false); }} />
          
          <div className="bg-[#242428] text-white border border-[#E5E5E5] rounded-[12px] max-w-md w-full p-6 relative z-10 shadow-lg text-left space-y-5 animate-in fade-in zoom-in-95 duration-200 font-sans">
            <div className="flex justify-between items-center border-b border-white/10 pb-3">
              <div>
                <span className="text-[9px] font-mono font-bold uppercase tracking-widest text-[#FF6B35] block">Active Session Tracker</span>
                <h3 className="text-xl font-black font-heading uppercase text-white leading-none">{aiWorkoutName}</h3>
              </div>
              <button 
                onClick={() => { setIsLiveTrackerOpen(false); setTrackerActive(false); }}
                className="p-1.5 rounded-[6px] border border-white/20 hover:border-white text-gray-300 hover:text-white transition-colors cursor-pointer"
              >
                <X className="h-4.5 w-4.5" />
              </button>
            </div>

            <div className="bg-white/5 border border-white/10 p-4 rounded-[12px] text-center space-y-3">
              <div className="text-[9px] font-mono font-bold text-gray-400 uppercase tracking-widest">Elapsed Time</div>
              <div className="text-5xl font-mono font-black text-[#FF6B35] tabular-nums">
                {formatTime(trackerTime)}
              </div>
              <div className="text-[10px] text-emerald-400 font-mono font-bold">
                Active Burn: ~{Math.round(trackerTime * 0.15)} Kcal
              </div>
              {/* Timer controls */}
              <div className="flex items-center justify-center gap-3 pt-1">
                <button
                  onClick={() => setTrackerActive(!trackerActive)}
                  className={`flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider px-4 py-2 rounded-[8px] transition-colors cursor-pointer ${trackerActive ? 'bg-amber-500 hover:bg-amber-600 text-white' : 'bg-[#FF6B35] hover:bg-[#E85C27] text-white'}`}
                >
                  {trackerActive ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5 fill-current" />}
                  {trackerActive ? 'Pause' : 'Start'}
                </button>
                <button
                  onClick={() => { setTrackerTime(0); setTrackerActive(false); }}
                  className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider px-4 py-2 rounded-[8px] bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Reset
                </button>
              </div>
            </div>

            <div className="space-y-2 text-xs">
              <span className="text-[9px] font-mono font-bold uppercase tracking-widest text-gray-400 block">Exercise Checklist</span>
              {todaysExercises.slice(0, 3).map((ex, idx) => (
                <div key={idx} className="flex justify-between items-center p-2.5 bg-white/5 border border-white/10 rounded-[12px]">
                  <span>{ex.name}</span>
                  <span className="text-[9px] font-mono text-[#FF6B35]">{ex.target}</span>
                </div>
              ))}
            </div>

            <button
              onClick={() => {
                setIsLiveTrackerOpen(false);
                setTrackerActive(false);
                setTrackerTime(0);
                showToast("Workout session completed & saved to logs!");
              }}
              className="w-full bg-[#FF6B35] hover:bg-[#E85C27] text-white font-heading text-[10px] uppercase font-bold tracking-widest h-10 rounded-[12px] transition-colors cursor-pointer"
            >
              Finish & Save Session
            </button>
          </div>
        </div>
      )}

      {/* 3. MONTHLY CALENDAR VIEW MODAL */}
      {isCalendarModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-xs" onClick={() => setIsCalendarModalOpen(false)} />
          
          <div className="bg-white border border-[#E5E5E5] rounded-[12px] max-w-lg w-full p-6 relative z-10 shadow-lg text-left space-y-4 animate-in fade-in zoom-in-95 duration-200 font-sans">
            <div className="flex justify-between items-center border-b border-gray-150 pb-3">
              <div>
                <span className="text-[9px] font-mono font-bold uppercase tracking-widest text-gray-400 block">Workout Schedule</span>
                <h3 className="text-xl font-black font-heading uppercase text-[#242428] leading-none">August 2026 Calendar</h3>
              </div>
              <button 
                onClick={() => setIsCalendarModalOpen(false)}
                className="p-1.5 rounded-[6px] border border-[#E5E5E5] hover:border-black text-gray-500 hover:text-black transition-colors cursor-pointer"
              >
                <X className="h-4.5 w-4.5" />
              </button>
            </div>

            <div className="grid grid-cols-7 gap-1 text-center font-mono text-xs">
              {['S','M','T','W','T','F','S'].map((d, i) => (
                <div key={i} className="font-bold text-gray-400 py-1 text-[9px]">{d}</div>
              ))}
              {[...Array(31)].map((_, i) => {
                const dayNum = i + 1;
                const isCompleted = [2, 4, 5, 7, 8, 9].includes(dayNum);
                return (
                  <div 
                    key={i} 
                    className={`h-9 flex flex-col items-center justify-center rounded-[6px] border text-[11px] font-bold ${
                      isCompleted ? 'bg-[#FF6B35] border-[#FF6B35] text-white' : 'bg-gray-50 border-gray-150 text-gray-600'
                    }`}
                  >
                    <span>{dayNum}</span>
                  </div>
                );
              })}
            </div>

            <button
              onClick={() => setIsCalendarModalOpen(false)}
              className="w-full border border-[#E5E5E5] hover:border-black text-[#242428] font-heading text-[10px] uppercase font-bold tracking-widest h-10 rounded-[12px] transition-colors cursor-pointer"
            >
              Close Calendar View
            </button>
          </div>
        </div>
      )}

      {/* 4. MANUAL WORKOUT LOGGER ENTRY MODAL */}
      {isManualLoggerOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-xs" onClick={() => setIsManualLoggerOpen(false)} />
          
          <div className="bg-white border border-[#E5E5E5] rounded-[12px] max-w-md w-full p-6 relative z-10 shadow-lg text-left space-y-4 animate-in fade-in zoom-in-95 duration-200 font-sans">
            <div className="flex justify-between items-center border-b border-gray-150 pb-3">
              <div>
                <span className="text-[9px] font-mono font-bold uppercase tracking-widest text-[#FF6B35] block">Quick Entry</span>
                <h3 className="text-xl font-black font-heading uppercase text-[#242428] leading-none">Log Workout Session</h3>
              </div>
              <button 
                onClick={() => setIsManualLoggerOpen(false)}
                className="p-1.5 rounded-[6px] border border-[#E5E5E5] hover:border-black text-gray-500 hover:text-black transition-colors cursor-pointer"
              >
                <X className="h-4.5 w-4.5" />
              </button>
            </div>

            <form onSubmit={handleManualLogSubmit} className="space-y-3.5 text-xs">
              <div className="space-y-1">
                <label className="text-[9px] font-mono font-bold uppercase tracking-wider text-gray-500 block">Workout / Exercise Name</label>
                <input 
                  type="text"
                  required
                  value={logWorkoutName}
                  onChange={(e) => setLogWorkoutName(e.target.value)}
                  placeholder="e.g., Incline Dumbbell Bench Press"
                  className="w-full border border-[#E5E5E5] rounded-[6px] h-9 px-3 bg-white outline-none focus:border-black font-semibold"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[9px] font-mono font-bold uppercase tracking-wider text-gray-500 block">Category</label>
                  <select 
                    value={logCategory}
                    onChange={(e) => setLogCategory(e.target.value)}
                    className="w-full border border-[#E5E5E5] rounded-[6px] h-9 px-3 bg-white outline-none focus:border-black font-semibold"
                  >
                    <option value="Strength">Strength</option>
                    <option value="Cardio">Cardio</option>
                    <option value="HIIT">HIIT</option>
                    <option value="Yoga">Yoga</option>
                    <option value="Full Body">Full Body</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[9px] font-mono font-bold uppercase tracking-wider text-gray-500 block">Duration</label>
                  <input 
                    type="text"
                    value={logDuration}
                    onChange={(e) => setLogDuration(e.target.value)}
                    placeholder="e.g., 45 Mins"
                    className="w-full border border-[#E5E5E5] rounded-[6px] h-9 px-3 bg-white outline-none focus:border-black font-semibold"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div className="space-y-1">
                  <label className="text-[9px] font-mono font-bold uppercase tracking-wider text-gray-500 block">Sets</label>
                  <input 
                    type="number"
                    value={logSets}
                    onChange={(e) => setLogSets(e.target.value)}
                    className="w-full border border-[#E5E5E5] rounded-[6px] h-9 px-3 bg-white outline-none focus:border-black font-semibold"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[9px] font-mono font-bold uppercase tracking-wider text-gray-500 block">Reps / Set</label>
                  <input 
                    type="number"
                    value={logReps}
                    onChange={(e) => setLogReps(e.target.value)}
                    className="w-full border border-[#E5E5E5] rounded-[6px] h-9 px-3 bg-white outline-none focus:border-black font-semibold"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[9px] font-mono font-bold uppercase tracking-wider text-gray-500 block">Weight (kg)</label>
                  <input 
                    type="text"
                    value={logWeight}
                    onChange={(e) => setLogWeight(e.target.value)}
                    className="w-full border border-[#E5E5E5] rounded-[6px] h-9 px-3 bg-white outline-none focus:border-black font-semibold"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[9px] font-mono font-bold uppercase tracking-wider text-gray-500 block">Session Notes (Optional)</label>
                <textarea 
                  value={logNotes}
                  onChange={(e) => setLogNotes(e.target.value)}
                  placeholder="e.g., Felt strong, good form on last set..."
                  className="w-full border border-[#E5E5E5] rounded-[6px] p-2.5 bg-white outline-none focus:border-black font-semibold h-16 resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#FF6B35] hover:bg-[#E85C27] text-white font-heading text-[10px] uppercase font-bold tracking-widest h-10 rounded-[12px] transition-colors cursor-pointer"
              >
                Log Session Entry
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

export default WorkoutPlanner;
