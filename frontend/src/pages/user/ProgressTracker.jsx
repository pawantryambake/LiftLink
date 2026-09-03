import React, { useState, useEffect, useRef } from 'react';
import userService from '../../services/userService';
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
  Maximize2,
  CheckCircle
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
  const [toastMessage, setToastMessage] = useState(null);
  const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);

  // Dynamic progress photos state & upload state
  const [progressPhotos, setProgressPhotos] = useState([]);
  const [isLoadingPhotos, setIsLoadingPhotos] = useState(true);
  const [selectedFile, setSelectedFile] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef(null);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const fetchProgressPhotos = async () => {
    setIsLoadingPhotos(true);
    try {
      const res = await userService.getProgressPhotos();
      if (res && res.success && Array.isArray(res.data)) {
        setProgressPhotos(res.data.map(p => ({
          id: p._id,
          month: p.month,
          img: p.img,
        })));
      }
    } catch (err) {
      console.error('Failed to fetch progress photos:', err);
    } finally {
      setIsLoadingPhotos(false);
    }
  };

  useEffect(() => {
    fetchProgressPhotos();
  }, []);

  const handleUploadSubmit = async () => {
    if (!selectedFile) {
      showToast('Please select a photo to upload.');
      return;
    }

    setIsUploading(true);
    try {
      const res = await userService.uploadProgressPhoto(selectedFile);
      if (res && res.success && res.data) {
        showToast('Progress photo uploaded & saved to history!');
        setIsUploadModalOpen(false);
        setSelectedFile(null);
        fetchProgressPhotos();
      } else {
        showToast(res.message || 'Failed to upload photo.');
      }
    } catch (err) {
      console.error('Photo upload error:', err);
      showToast('Failed to upload photo.');
    } finally {
      setIsUploading(false);
    }
  };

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

  const handleExportCSV = () => {
    const csvContent = "Month,Weight_kg,Calories_Burned\nFeb,82.5,420\nMar,81.2,510\nApr,80.0,480\nMay,78.5,350\nJun,77.1,500\nJul,76.0,450";
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", "liftlink_progress_report.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast("Downloaded liftlink_progress_report.csv!");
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
            Progress Tracker
          </h2>
          <p className="text-xs text-gray-500 font-medium tracking-wide mt-1">
            Track your transformation and celebrate every milestone.
          </p>
        </div>

        {/* Top actions */}
        <div className="flex items-center space-x-2 text-[10px] font-heading font-bold uppercase tracking-widest w-full md:w-auto overflow-x-auto shrink-0 pb-1 md:pb-0">
          <button 
            onClick={() => setIsUpdateModalOpen(true)}
            className="flex items-center space-x-1 border border-[#E5E5E5] hover:border-black text-[#242428] bg-white h-9 px-3.5 rounded-[12px] transition-colors shrink-0 cursor-pointer"
          >
            <Plus className="h-4 w-4 text-[#FF6B35]" />
            <span>Update Measurements</span>
          </button>
          
          <button 
            onClick={() => setIsUploadModalOpen(true)}
            className="flex items-center space-x-1 border border-[#E5E5E5] hover:border-black text-[#242428] bg-white h-9 px-3.5 rounded-[12px] transition-colors shrink-0 cursor-pointer"
          >
            <Camera className="h-4 w-4 text-gray-400" />
            <span>Upload Photo</span>
          </button>

          <button 
            onClick={handleExportCSV}
            className="flex items-center space-x-1.5 border border-[#FF6B35] bg-[#FF6B35] hover:bg-[#E85C27] text-white h-9 px-3.5 rounded-[12px] transition-colors shrink-0 cursor-pointer"
          >
            <Download className="h-4 w-4" />
            <span>Export Progress</span>
          </button>
        </div>
      </div>

      {/* SUMMARY OVERVIEW ROW */}
      <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5 mb-8 text-left">
        {[
          { title: "Current Weight", val: "76.0 kg", sub: "Goal: 74.0 kg", trend: -1.1, unit: 'kg' },
          { title: "Weight Lost", val: "6.5 kg", sub: "Since Feb 2026", trend: -6.5, unit: 'kg' },
          { title: "BMI Index", val: "23.9 BMI", sub: "Normal Range", trend: -1.8, unit: 'BMI' },
          { title: "Body Fat %", val: "14.2 %", sub: "Goal: 12.0 %", trend: -2.3, unit: '%' },
          { title: "Workout Streak", val: "5 Days", sub: "Best: 12 days", trend: 5, unit: 'Days' }
        ].map((stat, idx) => (
          <div key={idx} className="bg-white border border-[#E5E5E5] rounded-[12px] p-4.5 shadow-sm hover:border-[#242428] transition-colors">
            <span className="text-[8.5px] font-extrabold uppercase tracking-widest text-gray-400 font-mono block mb-2">{stat.title}</span>
            <div className="text-xl font-bold tracking-tight text-[#242428]">{stat.val}</div>
            
            <div className="flex items-center space-x-1 text-[9.5px] font-mono mt-1 font-bold">
              {stat.trend < 0 ? (
                <span className="text-emerald-700 flex items-center">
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
        
        {/* LEFT COLUMN */}
        <div className="lg:col-span-8 space-y-8">
          
          {/* BODY TRANSFORMATION & MEASUREMENT COMPARE SLIDER */}
          <div className="bg-white border border-[#E5E5E5] rounded-[12px] p-6 shadow-sm text-left">
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-gray-400 font-mono block mb-4">Body Transformation Comparison</span>
            
            <div className="flex flex-col md:flex-row gap-6 items-stretch">
              {/* Slider image comparison */}
              <div className="w-full md:w-1/2 shrink-0 relative overflow-hidden rounded-[12px] border border-[#E5E5E5] aspect-[4/5] select-none">
                {/* Before Image */}
                <img 
                  src="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=400&q=80" 
                  alt="Before" 
                  className="absolute inset-0 w-full h-full object-cover" 
                />
                
                {/* After Image */}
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
                <span className="absolute bottom-3 left-3 bg-[#242428]/80 text-white px-2 py-0.5 rounded-[4px] text-[8.5px] font-mono font-bold z-20">BEFORE</span>
                <span className="absolute bottom-3 right-3 bg-[#FF6B35] text-white px-2 py-0.5 rounded-[4px] text-[8.5px] font-mono font-bold z-20">AFTER</span>

                {/* Range Slider Overlay */}
                <input 
                  type="range" 
                  min="0" 
                  max="100" 
                  value={sliderPosition} 
                  onChange={(e) => setSliderPosition(e.target.value)} 
                  className="absolute inset-0 opacity-0 cursor-ew-resize z-30" 
                />
              </div>

              {/* Measurements stats comparison split */}
              <div className="flex-grow flex flex-col justify-between space-y-4 font-sans">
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
                      <div key={idx} className="flex justify-between items-center p-3 bg-gray-50 border border-[#E5E5E5] rounded-[12px]">
                        <span className="font-bold text-gray-500">{m.part}</span>
                        <div className="text-right">
                          <div className="font-bold text-[#242428]">{m.val}</div>
                          <span className={`text-[9px] font-mono font-extrabold ${m.up ? 'text-indigo-600' : 'text-emerald-700'}`}>
                            {m.change}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-gray-50 border border-[#E5E5E5] p-3 rounded-[12px] flex items-start space-x-2 text-xs text-gray-600 leading-relaxed">
                  <span className="text-lg">💡</span>
                  <p>
                    Slide the overlay handler to visually compare progress. Best compared using consistent postures and morning timings.
                  </p>
                </div>
              </div>
            </div>

          </div>

          {/* WEIGHT TREND PROGRESS CHART */}
          <div className="bg-white border border-[#E5E5E5] rounded-[12px] p-6 text-left shadow-sm font-sans">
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
                    labelStyle={{ color: '#FF6B35', fontWeight: 'bold' }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="weight" 
                    stroke="#FF6B35" 
                    strokeWidth={2.5} 
                    dot={{ r: 4, strokeWidth: 1.5, fill: '#FF6B35', stroke: '#FF6B35' }} 
                    activeDot={{ r: 6 }} 
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* CALORIES BURNED & ACTIVE TIME BAR CHART */}
          <div className="bg-white border border-[#E5E5E5] rounded-[12px] p-6 text-left shadow-sm font-sans">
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
                    labelStyle={{ color: '#FF6B35', fontWeight: 'bold' }}
                  />
                  <Bar dataKey="calories" fill="#FF6B35" radius={[4, 4, 0, 0]} maxBarSize={25} />
                  <Bar dataKey="minutes" fill="#6366F1" radius={[4, 4, 0, 0]} maxBarSize={25} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

        </div>

        {/* RIGHT COLUMN */}
        <div className="lg:col-span-4 space-y-8 text-left font-sans">
          
          {/* AI COACH INSIGHTS RECOMMENDATIONS */}
          <div className="bg-[#242428] text-white rounded-[12px] p-6 shadow-sm border border-[#E5E5E5] relative overflow-hidden">
            <div className="space-y-4 relative z-10 font-sans">
              <div className="flex items-center space-x-2 text-[#FF6B35] font-mono text-[9px] font-extrabold uppercase tracking-widest">
                <Sparkles className="h-3.5 w-3.5 animate-pulse text-[#FF6B35]" />
                <span>Coach Analysis</span>
              </div>

              <h4 className="text-2xl font-black uppercase font-heading tracking-tight leading-none text-white">
                AI Progress Trends
              </h4>

              <div className="space-y-3.5 text-xs leading-relaxed text-gray-300">
                {[
                  "You've lost 3.8 kg in the last 8 weeks.",
                  "Your weekly training consistency has increased by 22%.",
                  "Keep your current pace to reach your target weight in 6 weeks."
                ].map((ins, index) => (
                  <div key={index} className="flex items-start space-x-2.5 border-b border-white/5 pb-2.5 last:border-b-0 last:pb-0">
                    <TrendingUp className="h-4.5 w-4.5 text-[#FF6B35] shrink-0 mt-0.5" />
                    <p>{ins}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* TARGET GOALS CIRCULAR PROGRESS RINGS */}
          <div className="bg-white border border-[#E5E5E5] rounded-[12px] p-5 shadow-sm space-y-4">
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-gray-400 font-mono block">Goal Progress</span>
            
            <div className="grid grid-cols-2 gap-4 text-center font-sans text-xs">
              {[
                { title: 'Target Weight', score: '82%', detail: '76kg / 74kg', offset: 31.4 },
                { title: 'Muscle Gain', score: '65%', detail: '+2.4kg of 4kg', offset: 60.2 },
                { title: 'Workouts Done', score: '78%', detail: '24 of 30', offset: 38.6 },
                { title: 'Water Intake', score: '90%', detail: '2.7L of 3.0L', offset: 17.6 }
              ].map((g, idx) => (
                <div key={idx} className="border border-[#E5E5E5] bg-gray-50/50 p-4 rounded-[12px] flex flex-col items-center justify-between h-32">
                  <span className="text-[9.5px] font-extrabold uppercase text-gray-400 tracking-wider font-mono leading-none mb-1">{g.title}</span>
                  
                  <div className="relative h-14 w-14 flex items-center justify-center">
                    <svg className="w-full h-full transform -rotate-90">
                      <circle cx="28" cy="28" r="24" strokeWidth="3.5" stroke="#E5E5E5" fill="transparent" />
                      <circle cx="28" cy="28" r="24" strokeWidth="3.5" stroke="#FF6B35" fill="transparent" strokeDasharray="150.7" strokeDashoffset={g.offset} />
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
          <div className="bg-white border border-[#E5E5E5] rounded-[12px] p-5 shadow-sm space-y-4">
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-gray-400 font-mono block">Milestone Achievements</span>
            
            <div className="grid grid-cols-2 gap-3 text-center font-sans text-xs">
              {[
                { badge: '🔥 7-Day Streak', desc: 'Consistency' },
                { badge: '🏆 100 Workouts', desc: 'Loyalty Split' },
                { badge: '⚡ Early Bird', desc: 'Morning Lifter' },
                { badge: '💪 Muscle Builder', desc: 'Target Goal' }
              ].map((item, idx) => (
                <div key={idx} className="border border-[#E5E5E5] bg-gray-50/50 p-3.5 rounded-[12px] space-y-1">
                  <div className="font-bold text-[#242428]">{item.badge}</div>
                  <div className="text-[9px] text-gray-400 uppercase tracking-widest font-mono">{item.desc}</div>
                </div>
              ))}
            </div>
          </div>

          {/* HISTORICAL MILESTONES TIMELINE */}
          <div className="bg-white border border-[#E5E5E5] rounded-[12px] p-5 shadow-sm space-y-4">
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
                    {idx !== 3 && <div className="absolute top-5.5 h-10 w-px bg-gray-200" />}
                  </div>
                  <div className="space-y-0.5 flex-grow">
                    <span className="font-bold text-[#242428] block">{item.name}</span>
                    <span className="text-[9.5px] text-gray-400 font-mono">{item.date}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* PHOTO HISTORY */}
          <div className="bg-white border border-[#E5E5E5] rounded-[12px] p-5 shadow-sm space-y-3.5">
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-gray-400 font-mono block">Progress Photo History</span>
            
            {isLoadingPhotos ? (
              <div className="text-center py-6 text-xs text-gray-400 font-mono">Loading progress photos...</div>
            ) : progressPhotos.length === 0 ? (
              <div className="text-center py-6 text-xs text-gray-400 font-mono">No progress photos uploaded yet.</div>
            ) : (
              <div className="grid grid-cols-2 gap-2.5">
                {progressPhotos.map((photo) => (
                  <div 
                    key={photo.id || photo.img} 
                    onClick={() => setSelectedPhoto(photo)}
                    className="relative group overflow-hidden rounded-[12px] aspect-square border border-[#E5E5E5] cursor-pointer shadow-xs"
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
            )}
          </div>

        </div>

      </div>

      {/* LIGHTBOX DIALOG */}
      {selectedPhoto && (
        <div className="fixed inset-0 z-50 overflow-hidden text-center flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/80 backdrop-blur-xs transition-opacity" onClick={() => setSelectedPhoto(null)} />
          
          <div className="relative bg-white border border-[#E5E5E5] rounded-[12px] overflow-hidden max-w-sm w-full z-50 shadow-2xl p-4 animate-in zoom-in-95 duration-200">
            <div className="flex justify-between items-center mb-3">
              <span className="text-[10px] font-bold font-mono text-gray-400">{selectedPhoto.month}</span>
              <button 
                onClick={() => setSelectedPhoto(null)}
                className="border border-[#E5E5E5] hover:border-black p-1 rounded-[6px] text-gray-500 hover:text-black transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            
            <img 
              src={selectedPhoto.img} 
              alt={selectedPhoto.month} 
              className="w-full h-80 object-cover rounded-[12px] border border-[#E5E5E5]" 
            />
          </div>
        </div>
      )}

      {/* UPDATE MEASUREMENTS MODAL */}
      {isUpdateModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-xs" onClick={() => setIsUpdateModalOpen(false)} />
          
          <div className="bg-white border border-[#E5E5E5] rounded-[12px] max-w-md w-full p-6 relative z-10 shadow-lg text-left space-y-4 animate-in fade-in zoom-in-95 duration-200 font-sans">
            <div className="flex justify-between items-center border-b border-gray-150 pb-3">
              <div>
                <span className="text-[9px] font-mono font-bold uppercase tracking-widest text-gray-400 block">Biometric Tracking</span>
                <h3 className="text-xl font-black font-heading uppercase text-[#242428] leading-none">Update Measurements</h3>
              </div>
              <button 
                onClick={() => setIsUpdateModalOpen(false)}
                className="p-1.5 rounded-[6px] border border-[#E5E5E5] hover:border-black text-gray-500 hover:text-black transition-colors cursor-pointer"
              >
                <X className="h-4.5 w-4.5" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div>
                <label className="text-[9px] font-mono font-bold uppercase tracking-wider text-gray-500 block mb-1">Weight (kg)</label>
                <input type="number" defaultValue="76.0" className="w-full border border-[#E5E5E5] rounded-[12px] h-9 px-3 bg-white outline-none focus:border-black font-semibold" />
              </div>
              <div>
                <label className="text-[9px] font-mono font-bold uppercase tracking-wider text-gray-500 block mb-1">Body Fat (%)</label>
                <input type="number" defaultValue="14.2" className="w-full border border-[#E5E5E5] rounded-[12px] h-9 px-3 bg-white outline-none focus:border-black font-semibold" />
              </div>
              <div>
                <label className="text-[9px] font-mono font-bold uppercase tracking-wider text-gray-500 block mb-1">Chest (cm)</label>
                <input type="number" defaultValue="102" className="w-full border border-[#E5E5E5] rounded-[12px] h-9 px-3 bg-white outline-none focus:border-black font-semibold" />
              </div>
              <div>
                <label className="text-[9px] font-mono font-bold uppercase tracking-wider text-gray-500 block mb-1">Waist (cm)</label>
                <input type="number" defaultValue="78" className="w-full border border-[#E5E5E5] rounded-[12px] h-9 px-3 bg-white outline-none focus:border-black font-semibold" />
              </div>
            </div>

            <button
              onClick={() => {
                setIsUpdateModalOpen(false);
                showToast("Body measurements updated successfully!");
              }}
              className="w-full bg-[#FF6B35] hover:bg-[#E85C27] text-white font-heading text-[10px] uppercase font-bold tracking-widest h-10 rounded-[12px] transition-colors cursor-pointer"
            >
              Save Measurements
            </button>
          </div>
        </div>
      )}

      {/* UPLOAD PHOTO MODAL */}
      {isUploadModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-xs" onClick={() => setIsUploadModalOpen(false)} />
          
          <div className="bg-white border border-[#E5E5E5] rounded-[12px] max-w-md w-full p-6 relative z-10 shadow-lg text-left space-y-4 animate-in fade-in zoom-in-95 duration-200 font-sans">
            <div className="flex justify-between items-center border-b border-gray-150 pb-3">
              <div>
                <span className="text-[9px] font-mono font-bold uppercase tracking-widest text-gray-400 block">Progress Gallery</span>
                <h3 className="text-xl font-black font-heading uppercase text-[#242428] leading-none">Upload Progress Photo</h3>
              </div>
              <button 
                onClick={() => {
                  setIsUploadModalOpen(false);
                  setSelectedFile(null);
                }}
                className="p-1.5 rounded-[6px] border border-[#E5E5E5] hover:border-black text-gray-500 hover:text-black transition-colors cursor-pointer"
              >
                <X className="h-4.5 w-4.5" />
              </button>
            </div>

            <input 
              type="file" 
              ref={fileInputRef}
              accept="image/*"
              onChange={(e) => {
                if (e.target.files && e.target.files[0]) {
                  setSelectedFile(e.target.files[0]);
                }
              }}
              className="hidden"
            />

            <div 
              onClick={() => fileInputRef.current?.click()}
              className="border-2 border-dashed border-[#E5E5E5] rounded-[12px] p-8 text-center space-y-2 cursor-pointer hover:border-black transition-colors"
            >
              <Camera className="h-8 w-8 mx-auto text-gray-400" />
              <div className="text-xs font-bold text-[#242428]">
                {selectedFile ? selectedFile.name : 'Click or drag photo here to upload'}
              </div>
              <div className="text-[10px] text-gray-400">Supports JPG, PNG (Max 10MB)</div>
            </div>

            <button
              disabled={isUploading}
              onClick={handleUploadSubmit}
              className="w-full bg-[#FF6B35] hover:bg-[#E85C27] text-white font-heading text-[10px] uppercase font-bold tracking-widest h-10 rounded-[12px] transition-colors cursor-pointer disabled:opacity-50"
            >
              {isUploading ? 'Uploading...' : 'Upload Photo'}
            </button>
          </div>
        </div>
      )}

    </div>
  );
};

export default ProgressTracker;
