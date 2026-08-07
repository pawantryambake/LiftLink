import React, { useState } from 'react';
import { 
  Sparkles, 
  Plus, 
  Trophy, 
  Target, 
  Download, 
  Camera, 
  ArrowUpRight, 
  ArrowDownRight, 
  TrendingUp, 
  X, 
  Maximize2 
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  Tooltip as RechartsTooltip, 
  CartesianGrid,
  BarChart,
  Bar
} from 'recharts';

export const ProgressTracker = () => {
  // Slider state for Before/After comparison
  const [sliderPosition, setSliderPosition] = useState(50);
  // Expandable lightbox photo state
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  // Mock data for Recharts 6-month Weight progress
  const weightTrendData = [
    { month: 'Feb', weight: 82.5 },
    { month: 'Mar', weight: 81.2 },
    { month: 'Apr', weight: 80.0 },
    { month: 'May', weight: 78.5 },
    { month: 'Jun', weight: 77.1 },
    { month: 'Jul', weight: 76.0 }
  ];

  // Mock data for Recharts Calories & Activity Bar Chart
  const activityData = [
    { day: 'Mon', calories: 420, minutes: 55 },
    { day: 'Tue', calories: 0, minutes: 0 },
    { day: 'Wed', calories: 510, minutes: 45 },
    { day: 'Thu', calories: 0, minutes: 0 },
    { day: 'Fri', calories: 480, minutes: 50 },
    { day: 'Sat', calories: 350, minutes: 40 },
    { day: 'Sun', calories: 280, minutes: 60 }
  ];

  // Gallery Photos
  const progressPhotos = [
    { id: 1, month: 'June 2026', img: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=400&q=80' },
    { id: 2, month: 'May 2026', img: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=400&q=80' },
    { id: 3, month: 'April 2026', img: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=400&q=80' },
    { id: 4, month: 'March 2026', img: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=400&q=80' }
  ];

  const handleSliderChange = (e) => {
    setSliderPosition(e.target.value);
  };

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#242428] font-sans selection:bg-[#FF6B35] selection:text-[#242428] pb-12">
      
      {/* HEADER SECTION */}
      <div className="mb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="text-left">
          <h2 className="text-5xl font-black tracking-tight uppercase font-heading text-[#242428] leading-none">
            Progress Tracker
          </h2>
          <p className="text-xs text-gray-500 font-medium tracking-wide mt-1">
            Track your transformation and celebrate every milestone.
          </p>
        </div>

        {/* Top actions */}
        <div className="flex items-center space-x-2 text-[10px] font-heading font-bold uppercase tracking-widest w-full md:w-auto overflow-x-auto shrink-0 pb-1 md:pb-0">
          <button 
            onClick={() => alert("Loading body measurements entry modal...")}
            className="flex items-center space-x-1 border border-[#E5E5E5] hover:border-black text-[#242428] bg-white h-9 px-3.5 rounded-[6px] transition-colors shrink-0"
          >
            <Plus className="h-4 w-4" />
            <span>Update Measurements</span>
          </button>
          
          <button 
            onClick={() => alert("Launching progress camera/upload interface...")}
            className="flex items-center space-x-1 border border-[#E5E5E5] hover:border-black text-[#242428] bg-white h-9 px-3.5 rounded-[6px] transition-colors shrink-0"
          >
            <Camera className="h-4 w-4 text-gray-400" />
            <span>Upload Photo</span>
          </button>

          <button 
            onClick={() => alert("Exporting progress log (progress_report.pdf)...")}
            className="flex items-center space-x-1.5 border border-[#E5E5E5] hover:border-black text-[#242428] bg-white h-9 px-3.5 rounded-[6px] transition-colors shrink-0"
          >
            <Download className="h-4 w-4" />
            <span>Export Progress</span>
          </button>
        </div>
      </div>

      {/* SUMMARY OVERVIEW ROW */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8 text-left">
        {[
          { title: "Current Weight", val: "76.0 kg", sub: "Goal: 74.0 kg", trend: -1.1, unit: 'kg' },
          { title: "Weight Lost", val: "6.5 kg", sub: "Since Feb 2026", trend: -6.5, unit: 'kg' },
          { title: "BMI Index", val: "23.9 BMI", sub: "Normal Range", trend: -1.8, unit: 'BMI' },
          { title: "Body Fat %", val: "14.2 %", sub: "Goal: 12.0 %", trend: -2.3, unit: '%' },
          { title: "Workout Streak", val: "5 Days", sub: "Best: 12 days", trend: 5, unit: 'Days' }
        ].map((stat, idx) => (
          <div key={idx} className="bg-white border border-[#E5E5E5] rounded-[16px] p-4.5 shadow-sm hover:border-[#242428] transition-colors">
            <span className="text-[8.5px] font-extrabold uppercase tracking-widest text-gray-400 font-mono block mb-2">{stat.title}</span>
            <div className="text-xl font-bold tracking-tight text-[#242428]">{stat.val}</div>
            
            <div className="flex items-center space-x-1 text-[9.5px] font-mono mt-1 font-bold">
              {stat.trend < 0 ? (
                <span className="text-emerald-600 flex items-center">
                  <ArrowDownRight className="h-3 w-3 mr-0.5" />
                  {Math.abs(stat.trend)} {stat.unit}
                </span>
              ) : (
                <span className="text-indigo-600 flex items-center">
                  <ArrowUpRight className="h-3 w-3 mr-0.5" />
                  +{stat.trend} {stat.unit}
                </span>
              )}
              <span className="text-gray-400 font-normal">({stat.sub})</span>
            </div>
          </div>
        ))}
      </div>

      {/* TWO-COLUMN GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* LEFT COLUMN: Before/After slider, measurements chart, line chart, bar charts (8/12 span) */}
        <div className="lg:col-span-8 space-y-8">
          
          {/* BODY TRANSFORMATION & MEASUREMENT COMPARE SLIDER */}
          <div className="bg-white border border-[#E5E5E5] rounded-[24px] p-6 shadow-sm text-left">
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-gray-400 font-mono block mb-4">Body Transformation Comparison</span>
            
            <div className="flex flex-col md:flex-row gap-6 items-stretch">
              {/* Slider image comparison */}
              <div className="w-full md:w-1/2 shrink-0 relative overflow-hidden rounded-[16px] border border-gray-200 aspect-[4/5] select-none">
                {/* Before Image */}
                <img 
                  src="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=400&q=80" 
                  alt="Before" 
                  className="absolute inset-0 w-full h-full object-cover" 
                />
                
                {/* After Image (Clips dynamically based on slider position) */}
                <div 
                  className="absolute inset-y-0 left-0 right-0 overflow-hidden" 
                  style={{ width: `${sliderPosition}%` }}
                >
                  <img 
                    src="https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=400&q=80" 
                    alt="After" 
                    className="absolute top-0 left-0 w-[400px] max-w-none h-full object-cover" 
                    style={{ width: '400px' }}
                  />
                </div>

                {/* Vertical Divider line */}
                <div 
                  className="absolute inset-y-0 w-1 bg-white shadow-md pointer-events-none z-10" 
                  style={{ left: `${sliderPosition}%` }}
                />

                {/* Before/After tags */}
                <span className="absolute bottom-3 left-3 bg-black/60 backdrop-blur-sm text-white px-2 py-0.5 rounded text-[8.5px] font-mono font-bold z-20">BEFORE</span>
                <span className="absolute bottom-3 right-3 bg-[#FF6B35] text-[#242428] px-2 py-0.5 rounded text-[8.5px] font-mono font-bold z-20">AFTER</span>

                {/* Range Slider Overlay */}
                <input 
                  type="range" 
                  min="0" 
                  max="100" 
                  value={sliderPosition} 
                  onChange={handleSliderChange} 
                  className="absolute inset-0 opacity-0 cursor-ew-resize z-30" 
                />
              </div>

              {/* Measurements stats comparison split */}
              <div className="flex-grow flex flex-col justify-between space-y-4">
                <div className="space-y-3.5">
                  <h4 className="text-xl font-heading font-black tracking-widest text-[#242428] uppercase">Body Measurements</h4>
                  
                  <div className="grid grid-cols-2 gap-3.5 text-xs">
                    {[
                      { part: 'Chest', val: '102 cm', change: '+1.5 cm', up: true },
                      { part: 'Waist', val: '78 cm', change: '-3.2 cm', up: false },
                      { part: 'Arms', val: '38 cm', change: '+0.8 cm', up: true },
                      { part: 'Legs', val: '58 cm', change: '+1.2 cm', up: true },
                      { part: 'Shoulders', val: '118 cm', change: '+2.0 cm', up: true }
                    ].map((m, idx) => (
                      <div key={idx} className="flex justify-between items-center p-3 bg-gray-50 border border-gray-150 rounded-[8px]">
                        <span className="font-bold text-gray-500">{m.part}</span>
                        <div className="text-right">
                          <div className="font-bold text-[#242428]">{m.val}</div>
                          <span className={`text-[9px] font-mono font-extrabold ${m.up ? 'text-indigo-600' : 'text-emerald-600'}`}>
                            {m.change}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-gray-50 border border-gray-150 p-3 rounded-[10px] flex items-start space-x-2 text-xs text-gray-500 leading-relaxed">
                  <span className="text-lg">💡</span>
                  <p>
                    Slide the overlay handler to visually compare progress. Best compared using consistent postures and morning timings.
                  </p>
                </div>
              </div>
            </div>

          </div>

          {/* WEIGHT TREND PROGRESS CHART */}
          <div className="bg-white border border-[#E5E5E5] rounded-[20px] p-6 text-left shadow-sm">
            <div className="flex justify-between items-center mb-6">
              <div className="space-y-0.5">
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-gray-400 font-mono">Transformation Curve</span>
                <h4 className="text-xl font-bold text-[#242428]">Weight Progress Trend</h4>
              </div>
              <span className="text-[9px] font-mono uppercase font-bold text-gray-400 border border-[#E5E5E5] rounded-[6px] px-2.5 py-1">
                6 Months Period
              </span>
            </div>

            <div className="h-48 w-full text-xs font-mono">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={weightTrendData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E5E5" />
                  <XAxis dataKey="month" axisLine={false} tickLine={false} stroke="#999999" />
                  <YAxis axisLine={false} tickLine={false} stroke="#999999" domain={[70, 90]} />
                  <RechartsTooltip 
                    contentStyle={{ backgroundColor: '#242428', borderColor: '#242428', borderRadius: '8px', color: 'white' }}
                    labelStyle={{ color: '#2563EB', fontWeight: 'bold' }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="weight" 
                    stroke="#242428" 
                    strokeWidth={2.5} 
                    dot={{ r: 4, strokeWidth: 1.5, fill: '#2563EB', stroke: '#242428' }} 
                    activeDot={{ r: 6 }} 
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* CALORIES BURNED & ACTIVE TIME BAR CHART */}
          <div className="bg-white border border-[#E5E5E5] rounded-[20px] p-6 text-left shadow-sm">
            <div className="flex justify-between items-center mb-6">
              <div className="space-y-0.5">
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-gray-400 font-mono">Caloric Burn Rate</span>
                <h4 className="text-xl font-bold text-[#242428]">Activity & Burn Index</h4>
              </div>
              <span className="text-[9px] font-mono uppercase font-bold text-gray-400 border border-[#E5E5E5] rounded-[6px] px-2.5 py-1">
                Daily Breakdown
              </span>
            </div>

            <div className="h-48 w-full text-xs font-mono">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={activityData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E5E5" />
                  <XAxis dataKey="day" axisLine={false} tickLine={false} stroke="#999999" />
                  <YAxis axisLine={false} tickLine={false} stroke="#999999" />
                  <RechartsTooltip 
                    contentStyle={{ backgroundColor: '#242428', borderColor: '#242428', borderRadius: '8px', color: 'white' }}
                    labelStyle={{ color: '#2563EB', fontWeight: 'bold' }}
                  />
                  <Bar dataKey="calories" fill="#242428" radius={[4, 4, 0, 0]} maxBarSize={25} />
                  <Bar dataKey="minutes" fill="#2563EB" radius={[4, 4, 0, 0]} maxBarSize={25} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

        </div>

        {/* RIGHT COLUMN: Goal targets, milestones timeline, photos gallery (4/12 span) */}
        <div className="lg:col-span-4 space-y-8 text-left">
          
          {/* AI COACH INSIGHTS RECOMMENDATIONS */}
          <div className="bg-[#242428] text-white rounded-[24px] p-6 shadow-sm border border-white/5 relative overflow-hidden">
            <div className="absolute -bottom-20 -right-20 w-44 h-44 bg-white/5 rounded-full pointer-events-none" />
            
            <div className="space-y-4 relative z-10 font-sans">
              <div className="flex items-center space-x-2 text-[#2563EB] font-mono text-[9px] font-extrabold uppercase tracking-widest">
                <Sparkles className="h-3.5 w-3.5 animate-pulse" />
                <span>Coach Analysis</span>
              </div>

              <h4 className="text-2xl font-black uppercase font-heading tracking-tight leading-none">
                AI Progress Trends
              </h4>

              <div className="space-y-3.5 text-xs leading-relaxed text-gray-300">
                {[
                  "You've lost 3.8 kg in the last 8 weeks.",
                  "Your weekly training consistency has increased by 22%.",
                  "Keep your current pace to reach your target weight in 6 weeks."
                ].map((ins, index) => (
                  <div key={index} className="flex items-start space-x-2.5 border-b border-white/5 pb-2.5 last:border-b-0 last:pb-0">
                    <TrendingUp className="h-4.5 w-4.5 text-[#2563EB] shrink-0 mt-0.5" />
                    <p>{ins}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* TARGET GOALS CIRCULAR PROGRESS RINGS */}
          <div className="bg-white border border-[#E5E5E5] rounded-[24px] p-5 shadow-sm space-y-4">
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-gray-400 font-mono block">Goal Progress</span>
            
            <div className="grid grid-cols-2 gap-4 text-center font-sans text-xs">
              {[
                { title: 'Target Weight', score: '82%', detail: '76kg / 74kg', offset: 31.4 },
                { title: 'Muscle Gain', score: '65%', detail: '+2.4kg of 4kg', offset: 60.2 },
                { title: 'Workouts Done', score: '78%', detail: '24 of 30', offset: 38.6 },
                { title: 'Water Intake', score: '90%', detail: '2.7L of 3.0L', offset: 17.6 }
              ].map((g, idx) => (
                <div key={idx} className="border border-gray-100 bg-gray-50/50 p-4 rounded-[16px] flex flex-col items-center justify-between h-32">
                  <span className="text-[9.5px] font-extrabold uppercase text-gray-400 tracking-wider font-mono leading-none mb-1">{g.title}</span>
                  
                  <div className="relative h-14 w-14 flex items-center justify-center">
                    <svg className="w-full h-full transform -rotate-90">
                      <circle cx="28" cy="28" r="24" strokeWidth="3.5" stroke="#E5E5E5" fill="transparent" />
                      <circle cx="28" cy="28" r="24" strokeWidth="3.5" stroke="#242428" fill="transparent" strokeDasharray="150.7" strokeDashoffset={g.offset} />
                    </svg>
                    <div className="absolute flex flex-col items-center">
                      <span className="text-xs font-black text-[#242428]">{g.score}</span>
                    </div>
                  </div>

                  <span className="text-[9px] text-gray-400 font-bold mt-1 block">{g.detail}</span>
                </div>
              ))}
            </div>
          </div>

          {/* BEAUTIFUL BADGES GRID */}
          <div className="bg-white border border-[#E5E5E5] rounded-[24px] p-5 shadow-sm space-y-4">
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-gray-400 font-mono block">Milestone Achievements</span>
            
            <div className="grid grid-cols-2 gap-3 text-center font-sans text-xs">
              {[
                { badge: '🔥 7-Day Streak', desc: 'Consistency' },
                { badge: '🏆 100 Workouts', desc: 'Loyalty Split' },
                { badge: '⚡ Early Bird', desc: 'Morning Lifter' },
                { badge: '💪 Muscle Builder', desc: 'Target Goal' }
              ].map((item, idx) => (
                <div key={idx} className="border border-gray-100 bg-gray-50/50 p-3.5 rounded-[12px] space-y-1">
                  <div className="font-bold text-[#242428]">{item.badge}</div>
                  <div className="text-[9px] text-gray-400 uppercase tracking-widest font-mono">{item.desc}</div>
                </div>
              ))}
            </div>
          </div>

          {/* HISTORICAL MILESTONES TIMELINE */}
          <div className="bg-white border border-[#E5E5E5] rounded-[24px] p-5 shadow-sm space-y-4">
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-gray-400 font-mono block">Historical Milestones</span>
            
            <div className="space-y-4 font-sans text-xs text-left">
              {[
                { name: 'Target Lost 5kg', date: 'June 20, 2026', icon: '🎯' },
                { name: 'Completed 100 Workouts', date: 'May 14, 2026', icon: '🏆' },
                { name: '30-Day Training Streak', date: 'April 02, 2026', icon: '🔥' },
                { name: 'Finished First Marathon', date: 'Mar 11, 2026', icon: '🏃' }
              ].map((item, idx) => (
                <div key={idx} className="flex items-start space-x-3">
                  <div className="mt-1 shrink-0 relative flex items-center justify-center text-base">
                    <span>{item.icon}</span>
                    {idx !== 3 && <div className="absolute top-5.5 h-10 w-px bg-gray-150" />}
                  </div>
                  <div className="space-y-0.5 flex-grow">
                    <span className="font-bold text-[#242428] block">{item.name}</span>
                    <span className="text-[9.5px] text-gray-400 font-mono">{item.date}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* PHOTO GRID GALLERY GALLERY */}
          <div className="bg-white border border-[#E5E5E5] rounded-[24px] p-5 shadow-sm space-y-3.5">
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-gray-400 font-mono block">Progress Photo History</span>
            
            <div className="grid grid-cols-2 gap-2.5">
              {progressPhotos.map((photo) => (
                <div 
                  key={photo.id} 
                  onClick={() => setSelectedPhoto(photo)}
                  className="relative group overflow-hidden rounded-[12px] aspect-square border border-gray-150 cursor-pointer shadow-xs"
                >
                  <img 
                    src={photo.img} 
                    alt={photo.month} 
                    className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300" 
                  />
                  <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <Maximize2 className="h-5 w-5 text-white" />
                  </div>
                  <div className="absolute bottom-2 left-2 bg-black/60 text-white px-2 py-0.5 rounded text-[8px] font-mono">
                    {photo.month}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* MOTIVATIONAL PREMIUM BANNER */}
          <div className="bg-[#242428] text-white rounded-[24px] p-6 text-left shadow-sm relative overflow-hidden">
            <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-white/5 rounded-full pointer-events-none" />
            
            <div className="space-y-3.5 relative z-10 font-sans">
              <span className="text-[8.5px] font-extrabold uppercase tracking-widest text-gray-500 font-mono block">Motivational Split</span>
              <p className="font-heading text-xl uppercase tracking-wide leading-snug">
                "Small progress every day adds up to big results."
              </p>
              <div className="text-[9.5px] text-[#FF6B35] uppercase tracking-widest font-mono font-bold">&mdash; LiftLink Team</div>
            </div>
          </div>

        </div>

      </div>

      {/* 4. EXPANDED LIGHTBOX DIALOG LIGHTBOX */}
      {selectedPhoto && (
        <div className="fixed inset-0 z-50 overflow-hidden text-center flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/80 backdrop-blur-sm transition-opacity" onClick={() => setSelectedPhoto(null)} />
          
          <div className="relative bg-white border border-gray-200 rounded-[20px] overflow-hidden max-w-sm w-full z-50 shadow-2xl p-4 animate-in zoom-in-95 duration-200">
            <div className="flex justify-between items-center mb-3">
              <span className="text-[10px] font-bold font-mono text-gray-400">{selectedPhoto.month}</span>
              <button 
                onClick={() => setSelectedPhoto(null)}
                className="border border-gray-200 hover:border-black p-1 rounded-[6px] text-gray-500 hover:text-black transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            
            <img 
              src={selectedPhoto.img} 
              alt={selectedPhoto.month} 
              className="w-full h-80 object-cover rounded-[12px] border border-gray-150" 
            />
          </div>
        </div>
      )}

    </div>
  );
};

export default ProgressTracker;
