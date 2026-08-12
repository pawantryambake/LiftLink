import React, { useState } from 'react';
import { 
  Sparkles, 
  MapPin, 
  Check, 
  Share2, 
  Edit3, 
  Download, 
  ShieldCheck,
  CheckCircle
} from 'lucide-react';

export const UserProfile = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [bioText, setBioText] = useState('Intermediate weight lifter focused on powerbuilding splits and calorie consistency goals. Training towards a 180kg deadlift target.');
  const [weightText, setWeightText] = useState('78 kg');
  const [toastMessage, setToastMessage] = useState(null);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  // User details
  const profileDetails = {
    name: 'Pawan Kumar',
    username: '@pawan_lifts',
    goal: 'Muscle Gain & Strength',
    level: 'Intermediate Splitter',
    streak: '12 Days Streak',
    workouts: 28,
    hours: '32 hrs',
    calories: '14.5k kcal',
    challengesWon: 3,
    partnersCount: 4,
    age: 26,
    gender: 'Male',
    height: '178 cm',
    targetWeight: '82 kg',
    city: 'New Delhi, NCR',
    gym: 'Alpha Power Fitness',
    time: '06:30 PM',
    style: 'Powerbuilding / Heavy splits',
    exercises: ['Barbell Squat', 'Incline Bench Press', 'Deadlift'],
    trainer: 'Coach Aryan Kumar'
  };

  // Timeline activities
  const recentActivities = [
    { type: 'workout', label: 'Push Day A Completed', desc: 'Active for 55 mins at Alpha Power Gym.', time: '1h ago' },
    { type: 'challenge', label: 'Joined 10K Squat Event', desc: 'Team target with Aryan Kumar.', time: 'Yesterday' },
    { type: 'achievement', label: 'Unlocked 30-Day Streak Badge', desc: 'Achieved consistent splits logger.', time: '3 days ago' },
    { type: 'partner', label: 'Added Workout Partner', desc: 'Connected profile with Rohan Mehta.', time: '4 days ago' }
  ];

  // Gallery logs
  const gallery = [
    'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=200&q=80',
    'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=200&q=80',
    'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&w=200&q=80'
  ];

  // Achievements Badges
  const badges = [
    { title: '🥇 Gold Champion', desc: 'Finished 30-day challenge' },
    { title: '🔥 30-Day Streak', desc: 'Logged consistent workouts' },
    { title: '💪 Muscle Builder', desc: 'Cumulative lift volume logs' },
    { title: '🏆 Community Hero', desc: 'Matched with 5 gym buddies' }
  ];

  const handleEditToggle = () => {
    setIsEditing(!isEditing);
    if (isEditing) {
      showToast("Profile modifications saved successfully!");
    }
  };

  const handleDownloadReport = () => {
    const reportText = `LIFTLINK USER PROFILE REPORT\n============================\nName: ${profileDetails.name}\nHandle: ${profileDetails.username}\nGoal: ${profileDetails.goal}\nWorkouts Logged: ${profileDetails.workouts}\nStreak: ${profileDetails.streak}\nGym: ${profileDetails.gym}\nBio: ${bioText}`;
    const blob = new Blob([reportText], { type: 'text/plain;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", "liftlink_profile_report.txt");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast("Downloaded liftlink_profile_report.txt!");
  };

  const handleShareProgress = () => {
    navigator.clipboard.writeText(window.location.href);
    showToast("Profile share link copied to clipboard!");
  };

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
            My Profile
          </h2>
          <p className="text-xs text-gray-500 font-medium tracking-wide mt-1">
            Your complete fitness identity and progress logs.
          </p>
        </div>

        {/* Action controls */}
        <div className="flex items-center space-x-2 text-[10px] font-heading font-bold uppercase tracking-widest w-full md:w-auto shrink-0 pb-1 md:pb-0 overflow-x-auto">
          <button 
            onClick={handleDownloadReport}
            className="flex items-center space-x-1.5 border border-[#E5E5E5] hover:border-black text-[#242428] bg-white h-9 px-3.5 rounded-[12px] transition-colors shrink-0 cursor-pointer"
          >
            <Download className="h-4 w-4 text-[#FF6B35]" />
            <span>Download Report</span>
          </button>
          
          <button 
            onClick={handleShareProgress}
            className="flex items-center space-x-1.5 border border-[#E5E5E5] hover:border-black text-[#242428] bg-white h-9 px-3.5 rounded-[12px] transition-colors shrink-0 cursor-pointer"
          >
            <Share2 className="h-4 w-4" />
            <span>Share Progress</span>
          </button>
        </div>
      </div>

      {/* 1. PROFILE HEADER CARD */}
      <div className="bg-white border border-[#E5E5E5] rounded-[12px] overflow-hidden shadow-sm p-6 mb-8 text-left relative">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 relative z-10 font-sans">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4.5 text-center sm:text-left">
            <div className="h-20 w-20 rounded-full bg-gray-150 border-2 border-[#FF6B35] overflow-hidden shrink-0 shadow-sm relative">
              <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&h=200&q=80" alt={profileDetails.name} className="h-full w-full object-cover" />
            </div>

            <div className="space-y-1.5">
              <div className="flex flex-col sm:flex-row sm:items-center gap-2">
                <h3 className="text-2xl font-bold tracking-tight text-[#242428] flex items-center justify-center sm:justify-start space-x-1.5">
                  <span>{profileDetails.name}</span>
                  <ShieldCheck className="h-5 w-5 text-emerald-600" />
                </h3>

                <span className="bg-[#FF6B35] text-white font-mono text-[8px] font-extrabold px-2.5 py-0.5 rounded-[4px] uppercase tracking-wider">
                  {profileDetails.level}
                </span>
              </div>

              <div className="text-xs text-gray-400 font-bold font-mono">{profileDetails.username} &bull; {profileDetails.goal}</div>
              
              <div className="flex items-center space-x-1.5 text-xs text-gray-500 font-medium justify-center sm:justify-start">
                <MapPin className="h-4 w-4 text-gray-400" />
                <span>{profileDetails.city} &bull; {profileDetails.gym}</span>
              </div>
            </div>
          </div>

          <div className="flex items-center space-x-3 w-full md:w-auto text-[10px] font-heading font-bold uppercase tracking-widest shrink-0">
            <button 
              onClick={handleEditToggle}
              className={`w-full md:w-36 border rounded-[12px] h-10 px-4.5 flex items-center justify-center space-x-1.5 transition-colors cursor-pointer ${
                isEditing ? 'border-emerald-500 bg-emerald-50 text-emerald-700' : 'border-[#FF6B35] bg-[#FF6B35] text-white hover:bg-[#E85C27]'
              }`}
            >
              <Edit3 className="h-4 w-4" />
              <span>{isEditing ? 'Save Changes' : 'Edit Profile'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* 2. PROFILE QUICK STATS */}
      <div className="grid grid-cols-2 md:grid-cols-6 gap-4 mb-8 text-left">
        {[
          { label: 'Workouts Logged', value: profileDetails.workouts, suffix: ' sessions' },
          { label: 'Workout Streak', value: 12, suffix: ' days' },
          { label: 'Calories Burned', value: profileDetails.calories, suffix: '' },
          { label: 'Active Hours', value: profileDetails.hours, suffix: '' },
          { label: 'Challenges Won', value: profileDetails.challengesWon, suffix: ' wins' },
          { label: 'Active Partners', value: profileDetails.partnersCount, suffix: ' buddies' }
        ].map((stat, idx) => (
          <div key={idx} className="bg-white border border-[#E5E5E5] rounded-[12px] p-4 shadow-sm">
            <span className="text-[8px] font-extrabold uppercase tracking-wider text-gray-400 font-mono block leading-none mb-2">{stat.label}</span>
            <div className="text-xl font-bold text-[#242428] leading-none">{stat.value}</div>
            <span className="text-[9px] text-gray-400 font-medium font-sans mt-0.5 inline-block">{stat.suffix}</span>
          </div>
        ))}
      </div>

      {/* 3. TWO-COLUMN STATS / DETAILS GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start font-sans">
        
        {/* LEFT COLUMN */}
        <div className="lg:col-span-8 space-y-8 text-left">
          
          {/* ABOUT ME & BIO SECTION */}
          <div className="bg-white border border-[#E5E5E5] rounded-[12px] p-6 shadow-sm space-y-4">
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-gray-400 font-mono block">Personal Profile Details</span>
            
            <div className="space-y-4 text-xs font-sans">
              {isEditing ? (
                <div className="space-y-3">
                  <span className="text-[8.5px] font-bold text-gray-400 uppercase font-mono block">Bio Description</span>
                  <textarea 
                    value={bioText}
                    onChange={(e) => setBioText(e.target.value)}
                    className="w-full border border-[#E5E5E5] rounded-[12px] p-3 text-xs bg-white focus:border-black outline-none h-20 resize-none font-semibold"
                  />
                </div>
              ) : (
                <p className="text-gray-600 leading-relaxed font-medium">"{bioText}"</p>
              )}

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 border-t border-gray-100 pt-4 text-left">
                <div>
                  <div className="text-[8.5px] font-bold uppercase text-gray-400 tracking-wider font-mono">Age / Gender</div>
                  <div className="font-bold text-[#242428] mt-0.5 uppercase tracking-wide">
                    {profileDetails.age} &bull; {profileDetails.gender}
                  </div>
                </div>
                
                <div>
                  <div className="text-[8.5px] font-bold uppercase text-gray-400 tracking-wider font-mono">Height</div>
                  <div className="font-bold text-[#242428] mt-0.5 uppercase tracking-wide">{profileDetails.height}</div>
                </div>

                <div>
                  <div className="text-[8.5px] font-bold uppercase text-gray-400 tracking-wider font-mono">Weight / Target</div>
                  {isEditing ? (
                    <input 
                      type="text" 
                      value={weightText}
                      onChange={(e) => setWeightText(e.target.value)}
                      className="border border-[#E5E5E5] rounded-[6px] h-7 px-1.5 text-xs focus:border-black outline-none font-bold mt-0.5 w-16"
                    />
                  ) : (
                    <div className="font-bold text-[#242428] mt-0.5 uppercase tracking-wide">
                      {weightText} <span className="text-[10px] text-gray-400 font-normal">/ {profileDetails.targetWeight}</span>
                    </div>
                  )}
                </div>

                <div>
                  <div className="text-[8.5px] font-bold uppercase text-gray-400 tracking-wider font-mono">Workout Timing</div>
                  <div className="font-bold text-[#242428] mt-0.5 uppercase tracking-wide">{profileDetails.time}</div>
                </div>
              </div>
            </div>
          </div>

          {/* PROGRESS CIRCULAR RINGS */}
          <div className="bg-white border border-[#E5E5E5] rounded-[12px] p-6 shadow-sm space-y-5 font-sans">
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-gray-400 font-mono block">Progress Summary Targets</span>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
              
              {/* Ring 1 */}
              <div className="flex flex-col items-center space-y-2">
                <div className="relative h-20 w-20 flex items-center justify-center">
                  <svg className="absolute transform -rotate-90 h-full w-full" viewBox="0 0 36 36">
                    <path className="text-gray-100" strokeWidth="3" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                    <path className="text-[#FF6B35]" strokeWidth="3" strokeDasharray="80, 100" strokeLinecap="round" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                  </svg>
                  <span className="text-xs font-mono font-black text-[#242428]">80%</span>
                </div>
                <div className="space-y-0.5 text-xs">
                  <div className="font-bold text-[#242428]">Weight Goal Progress</div>
                  <p className="text-[10px] text-gray-400">Targeting 82kg muscle split</p>
                </div>
              </div>

              {/* Ring 2 */}
              <div className="flex flex-col items-center space-y-2">
                <div className="relative h-20 w-20 flex items-center justify-center">
                  <svg className="absolute transform -rotate-90 h-full w-full" viewBox="0 0 36 36">
                    <path className="text-gray-100" strokeWidth="3" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                    <path className="text-[#FF6B35]" strokeWidth="3" strokeDasharray="92, 100" strokeLinecap="round" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                  </svg>
                  <span className="text-xs font-mono font-black text-[#242428]">92%</span>
                </div>
                <div className="space-y-0.5 text-xs">
                  <div className="font-bold text-[#242428]">Workout Target Logs</div>
                  <p className="text-[10px] text-gray-400">28/30 splits achieved</p>
                </div>
              </div>

              {/* Ring 3 */}
              <div className="flex flex-col items-center space-y-2">
                <div className="relative h-20 w-20 flex items-center justify-center">
                  <svg className="absolute transform -rotate-90 h-full w-full" viewBox="0 0 36 36">
                    <path className="text-gray-100" strokeWidth="3" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                    <path className="text-indigo-600" strokeWidth="3" strokeDasharray="60, 100" strokeLinecap="round" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                  </svg>
                  <span className="text-xs font-mono font-black text-[#242428]">60%</span>
                </div>
                <div className="space-y-0.5 text-xs">
                  <div className="font-bold text-[#242428]">Challenge Completions</div>
                  <p className="text-[10px] text-gray-400">3/5 challenges unlocked</p>
                </div>
              </div>

            </div>
          </div>

          {/* FITNESS INFORMATION */}
          <div className="bg-white border border-[#E5E5E5] rounded-[12px] p-6 shadow-sm space-y-4 font-sans">
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-gray-400 font-mono block">Fitness Information</span>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-gray-600 leading-relaxed text-left">
              <div>
                <span className="text-[8.5px] font-bold text-gray-400 uppercase font-mono block mb-0.5">Workout style</span>
                <strong className="text-[#242428]">{profileDetails.style}</strong>
              </div>
              <div>
                <span className="text-[8.5px] font-bold text-gray-400 uppercase font-mono block mb-0.5">Preferred Trainer</span>
                <strong className="text-[#242428]">{profileDetails.trainer}</strong>
              </div>
              <div className="sm:col-span-2 border-t border-gray-100 pt-3">
                <span className="text-[8.5px] font-bold text-gray-400 uppercase font-mono block mb-1">Favorite Exercises</span>
                <div className="flex flex-wrap gap-1.5 text-[8.5px] font-heading font-bold uppercase tracking-wider">
                  {profileDetails.exercises.map((ex, i) => (
                    <span key={i} className="bg-gray-50 border border-[#E5E5E5] text-[#242428] px-2.5 py-1 rounded-[4px]">
                      {ex}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* PHOTO GALLERY */}
          <div className="bg-white border border-[#E5E5E5] rounded-[12px] p-6 shadow-sm space-y-4">
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-gray-400 font-mono block">Workout & Progress Photo Gallery</span>
            
            <div className="grid grid-cols-3 gap-3.5 select-none">
              {gallery.map((img, idx) => (
                <div key={idx} className="h-32 rounded-[12px] overflow-hidden border border-[#E5E5E5] cursor-pointer group shrink-0">
                  <img src={img} alt="Progress log" className="h-full w-full object-cover group-hover:scale-102 transition-transform duration-300" />
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* RIGHT COLUMN */}
        <div className="lg:col-span-4 space-y-8 text-left font-sans">
          
          {/* AI FITNESS INSIGHTS */}
          <div className="bg-[#242428] text-white rounded-[12px] p-6 shadow-sm border border-[#E5E5E5] relative overflow-hidden">
            <div className="space-y-4 relative z-10 font-sans">
              <div className="flex items-center space-x-2 text-[#FF6B35] font-mono text-[9px] font-extrabold uppercase tracking-widest">
                <Sparkles className="h-3.5 w-3.5 animate-pulse text-[#FF6B35]" />
                <span>Coach Performance Insights</span>
              </div>

              <h4 className="text-2xl font-black uppercase font-heading tracking-tight leading-none text-white">
                AI Fitness Insights
              </h4>

              <div className="space-y-2.5 text-xs text-gray-300">
                <div className="flex items-start space-x-2.5">
                  <Check className="h-4.5 w-4.5 text-[#FF6B35] shrink-0" />
                  <p>"Your consistency has improved by 18% compared to last month."</p>
                </div>
                <div className="flex items-start space-x-2.5 border-t border-white/5 pt-2.5">
                  <Check className="h-4.5 w-4.5 text-[#FF6B35] shrink-0" />
                  <p>"You are strongest on evening workout slots (6:30 PM power splits)."</p>
                </div>
                <div className="flex items-start space-x-2.5 border-t border-white/5 pt-2.5">
                  <Check className="h-4.5 w-4.5 text-[#FF6B35] shrink-0" />
                  <p>"Keep training 4 times a week to reach your 82kg target weight goal."</p>
                </div>
              </div>
            </div>
          </div>

          {/* ACHIEVEMENTS BADGES GRID */}
          <div className="bg-white border border-[#E5E5E5] rounded-[12px] p-5 shadow-sm space-y-4">
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-gray-400 font-mono block">Unlocked Badges</span>
            
            <div className="grid grid-cols-2 gap-3 text-left">
              {badges.map((badge, idx) => (
                <div key={idx} className="p-3 border border-[#E5E5E5] rounded-[12px] bg-gray-50/50 flex flex-col justify-between h-20 hover:border-black transition-colors">
                  <span className="text-xl select-none leading-none">🏆</span>
                  <div>
                    <div className="font-bold text-[#242428] text-[10.5px] leading-tight mt-1">{badge.title}</div>
                    <p className="text-[8px] text-gray-400 leading-none mt-0.5">{badge.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* RECENT ACTIVITY TIMELINE */}
          <div className="bg-white border border-[#E5E5E5] rounded-[12px] p-5 shadow-sm space-y-4">
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-gray-400 font-mono block">Recent Activity Log</span>
            
            <div className="relative border-l border-gray-150 ml-3.5 pl-5.5 space-y-4.5 text-xs text-left">
              {recentActivities.map((act, idx) => (
                <div key={idx} className="relative">
                  <span className="absolute -left-7 top-1 h-3.5 w-3.5 bg-white border-2 border-[#FF6B35] rounded-full flex items-center justify-center">
                    <span className="h-1.5 w-1.5 bg-[#FF6B35] rounded-full" />
                  </span>
                  
                  <div className="space-y-0.5">
                    <div className="font-bold text-[#242428]">{act.label}</div>
                    <p className="text-gray-500 font-sans leading-relaxed">{act.desc}</p>
                    <span className="text-[8.5px] font-mono text-gray-400 font-bold block">{act.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};

export default UserProfile;
