import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  MapPin, 
  Target, 
  Clock, 
  ShieldCheck, 
  MessageSquare, 
  ChevronLeft, 
  Calendar, 
  Trophy, 
  Star, 
  ShieldAlert, 
  Globe, 
  Dumbbell,
  Briefcase,
  Activity,
  Heart,
  CheckCircle,
  X
} from 'lucide-react';

export const PartnerProfile = () => {
  const navigate = useNavigate();
  const [toastMessage, setToastMessage] = useState(null);
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  // Testimonials/Reviews data
  const testimonials = [
    { name: 'Kunal Sen', rating: 5, comment: 'Great partner, pushed me to hit my PR. Very disciplined with timings.', date: '2 weeks ago' },
    { name: 'Pooja Roy', rating: 5, comment: 'Highly cooperative. We matched for morning runs and it has kept me consistent.', date: '1 month ago' }
  ];

  return (
    <div className="min-h-screen bg-[#F9F9F9] text-[#242428] font-sans selection:bg-[#FF6B35] selection:text-white pb-24">
      
      {/* Toast notification overlay */}
      {toastMessage && (
        <div className="fixed top-5 right-5 z-50 bg-[#242428] text-white px-4 py-3 rounded-[12px] shadow-lg border border-[#E5E5E5] flex items-center space-x-2 text-xs font-semibold animate-in fade-in slide-in-from-top-2">
          <CheckCircle className="h-4 w-4 text-[#FF6B35]" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* HEADER ACTION: BACK BUTTON */}
      <div className="mb-6 text-left">
        <button 
          onClick={() => navigate('/user/partners')}
          className="flex items-center space-x-2 text-xs font-bold uppercase tracking-widest text-gray-500 hover:text-black transition-colors font-heading cursor-pointer"
        >
          <ChevronLeft className="h-4.5 w-4.5" />
          <span>Back to Matches</span>
        </button>
      </div>

      {/* 1. PROFILE COVER & HEADER CARD */}
      <div className="bg-white border border-[#E5E5E5] rounded-[12px] overflow-hidden shadow-sm mb-8 text-left">
        
        {/* Cover Photo */}
        <div className="h-36 bg-[#242428] relative">
          <div className="absolute inset-0 bg-gradient-to-r from-black/20 to-transparent pointer-events-none" />
        </div>

        {/* Profile Info Details */}
        <div className="p-6 relative pt-0 font-sans">
          <div className="flex flex-col md:flex-row md:items-end justify-between -mt-16 md:-mt-12 gap-4">
            
            {/* Left: Avatar Frame and Info */}
            <div className="flex flex-col sm:flex-row items-start sm:items-end space-y-4 sm:space-y-0 sm:space-x-4">
              <div className="relative h-28 w-28 rounded-full border-4 border-white overflow-hidden shadow-md shrink-0 bg-gray-150">
                <img 
                  src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=300&q=80" 
                  alt="Partner Profile Pic" 
                  className="h-full w-full object-cover" 
                />
              </div>

              <div className="space-y-1.5 pb-2">
                <div className="flex items-center space-x-2 flex-wrap gap-y-1">
                  <h3 className="text-3xl font-black uppercase font-heading text-[#242428] leading-none">Aryan Kumar, 25</h3>
                  
                  {/* Verified Badge */}
                  <span className="bg-[#242428] text-[#FF6B35] border border-white/10 font-mono text-[8px] font-extrabold px-2 py-0.5 rounded-[4px] flex items-center space-x-1 shrink-0">
                    <ShieldCheck className="h-3 w-3 text-[#FF6B35]" />
                    <span>VERIFIED</span>
                  </span>
                  
                  {/* Online Badge */}
                  <span className="bg-emerald-50 text-emerald-700 font-mono text-[8px] font-extrabold px-2 py-0.5 rounded-[4px] border border-emerald-200 flex items-center space-x-1 shrink-0">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-600 animate-pulse" />
                    <span>ONLINE</span>
                  </span>
                </div>

                <div className="text-xs text-gray-500 font-medium flex items-center space-x-2">
                  <MapPin className="h-4 w-4 text-gray-400" />
                  <span>Delhi, IN (1.2 km away) &bull; Gold's Gym Okhla</span>
                </div>
              </div>
            </div>

            {/* Right: Compatibility Score & Top Actions */}
            <div className="flex items-center space-x-5 shrink-0 self-start md:self-end pb-2">
              <div className="relative h-16 w-16 flex items-center justify-center">
                <svg className="w-full h-full transform -rotate-90">
                  <circle cx="32" cy="32" r="27" strokeWidth="4.5" stroke="#E5E5E5" fill="transparent" />
                  <circle cx="32" cy="32" r="27" strokeWidth="4.5" stroke="#FF6B35" fill="transparent" strokeDasharray="169.6" strokeDashoffset="6.8" />
                </svg>
                <div className="absolute flex flex-col items-center">
                  <span className="text-sm font-black text-[#242428]">96%</span>
                  <span className="text-[6.5px] font-bold text-gray-400 font-mono">MATCH</span>
                </div>
              </div>

              <div className="flex flex-col gap-2 font-heading text-[10px] font-bold uppercase tracking-wider w-28">
                <button 
                  onClick={() => showToast("Matching connection request sent to Aryan!")}
                  className="w-full bg-[#FF6B35] hover:bg-[#E85C27] text-white border border-[#FF6B35] h-8.5 rounded-[12px] transition-colors cursor-pointer"
                >
                  Connect
                </button>
                <button 
                  onClick={() => navigate('/user/chat')}
                  className="w-full border border-[#E5E5E5] hover:border-black text-[#242428] bg-white h-8.5 rounded-[12px] transition-colors flex items-center justify-center space-x-1 cursor-pointer"
                >
                  <MessageSquare className="h-3.5 w-3.5 text-[#FF6B35]" />
                  <span>Message</span>
                </button>
              </div>
            </div>

          </div>
        </div>

      </div>

      {/* 2. TWO-COLUMN SPLIT GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* LEFT COLUMN */}
        <div className="lg:col-span-8 space-y-8 text-left">
          
          {/* ABOUT SECTION */}
          <div className="bg-white border border-[#E5E5E5] rounded-[12px] p-6 shadow-sm space-y-4 font-sans">
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-gray-400 font-mono block">Biography & Context</span>
            
            <div className="space-y-3.5 text-xs text-gray-700 leading-relaxed">
              <p>
                "Active lifter looking for a partner to push through heavy push/pull splits. I visit Gold's Gym Okhla 4 times a week. Discipline is key, let's keep each other accountable and hit those PR goals."
              </p>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 border-t border-gray-100 pt-4">
                <div>
                  <div className="text-[9px] font-bold uppercase text-gray-400 tracking-wider font-mono">Primary Goal</div>
                  <div className="font-bold text-[#242428] mt-0.5 uppercase tracking-wide text-[10.5px]">Muscle Gain</div>
                </div>
                <div>
                  <div className="text-[9px] font-bold uppercase text-gray-400 tracking-wider font-mono">Experience</div>
                  <div className="font-bold text-[#242428] mt-0.5 uppercase tracking-wide text-[10.5px]">Intermediate</div>
                </div>
                <div>
                  <div className="text-[9px] font-bold uppercase text-gray-400 tracking-wider font-mono">Languages</div>
                  <div className="font-bold text-[#242428] mt-0.5 uppercase tracking-wide text-[10.5px]">English, Hindi</div>
                </div>
                <div>
                  <div className="text-[9px] font-bold uppercase text-gray-400 tracking-wider font-mono">Profession</div>
                  <div className="font-bold text-[#242428] mt-0.5 uppercase tracking-wide text-[10.5px] flex items-center space-x-1">
                    <Briefcase className="h-3.5 w-3.5 text-gray-400" />
                    <span>UX Designer</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* FITNESS DETAILS SECTION */}
          <div className="bg-white border border-[#E5E5E5] rounded-[12px] p-6 shadow-sm space-y-4 font-sans">
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-gray-400 font-mono block">Fitness Parameters</span>
            
            <div className="grid grid-cols-2 md:grid-cols-3 gap-5 text-xs">
              <div>
                <div className="text-[9px] text-gray-400 font-bold uppercase tracking-wider font-mono">Height</div>
                <div className="font-bold text-[#242428] mt-0.5">178 cm</div>
              </div>
              <div>
                <div className="text-[9px] text-gray-400 font-bold uppercase tracking-wider font-mono">Weight</div>
                <div className="font-bold text-[#242428] mt-0.5">76 kg</div>
              </div>
              <div>
                <div className="text-[9px] text-gray-400 font-bold uppercase tracking-wider font-mono">Workout Frequency</div>
                <div className="font-bold text-[#242428] mt-0.5">4-5 Days/week</div>
              </div>
              <div>
                <div className="text-[9px] text-gray-400 font-bold uppercase tracking-wider font-mono">Workout Time</div>
                <div className="font-bold text-[#242428] mt-0.5">Evening (6:30 PM)</div>
              </div>
              <div>
                <div className="text-[9px] text-gray-400 font-bold uppercase tracking-wider font-mono">Gym Preference</div>
                <div className="font-bold text-[#242428] mt-0.5">Gold's Gym branch</div>
              </div>
              <div>
                <div className="text-[9px] text-gray-400 font-bold uppercase tracking-wider font-mono">Favorite Exercises</div>
                <div className="font-bold text-[#242428] mt-0.5">Deadlifts, Incline DB Press</div>
              </div>
            </div>
          </div>

          {/* MATCH HIGHLIGHTS SECTION */}
          <div className="space-y-3.5">
            <h4 className="text-xl font-heading font-black tracking-widest text-[#242428] uppercase">Match Highlights</h4>
            
            <div className="grid grid-cols-2 md:grid-cols-5 gap-3.5 text-left font-sans text-xs">
              {[
                { title: 'Same Gym', val: 'Gold\'s Gym', icon: <Dumbbell className="h-4 w-4 text-emerald-600" /> },
                { title: 'Same Goal', val: 'Muscle Gain', icon: <Target className="h-4.5 w-4.5 text-[#FF6B35]" /> },
                { title: 'Same Time', val: 'Evening Schedule', icon: <Clock className="h-4.5 w-4.5 text-indigo-600" /> },
                { title: 'Nearby Location', val: '1.2 km away', icon: <MapPin className="h-4.5 w-4.5 text-red-500" /> },
                { title: 'Same Level', val: 'Intermediate', icon: <Activity className="h-4.5 w-4.5 text-amber-500" /> }
              ].map((h, idx) => (
                <div key={idx} className="bg-white border border-[#E5E5E5] rounded-[12px] p-4 shadow-sm flex flex-col justify-between h-28">
                  {h.icon}
                  <div>
                    <div className="text-[8px] font-extrabold uppercase tracking-widest text-gray-400 font-mono">{h.title}</div>
                    <div className="font-bold text-[#242428] mt-0.5 text-[11px] leading-tight">{h.val}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* AVAILABILITY CALENDAR */}
          <div className="bg-white border border-[#E5E5E5] rounded-[12px] p-6 shadow-sm space-y-4">
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-gray-400 font-mono block">Weekly Availability</span>
            
            <div className="overflow-x-auto">
              <table className="w-full text-center border-collapse text-[10.5px] font-mono">
                <thead>
                  <tr className="border-b border-gray-150 text-gray-400 uppercase tracking-widest text-[8.5px]">
                    <th className="py-2.5 text-left">TIME SLOT</th>
                    <th>MON</th>
                    <th>TUE</th>
                    <th>WED</th>
                    <th>THU</th>
                    <th>FRI</th>
                    <th>SAT</th>
                    <th>SUN</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 text-[#242428]">
                  {[
                    { label: 'Morning (6 AM - 10 AM)', slots: [false, false, false, false, false, true, true] },
                    { label: 'Afternoon (12 PM - 3 PM)', slots: [false, false, false, false, false, false, false] },
                    { label: 'Evening (5 PM - 9 PM)', slots: [true, true, false, true, true, false, false] },
                    { label: 'Night (9 PM - 11 PM)', slots: [false, false, false, false, false, false, false] }
                  ].map((row, idx) => (
                    <tr key={idx}>
                      <td className="py-3 text-left font-sans text-xs font-bold text-gray-500">{row.label}</td>
                      {row.slots.map((avail, sIdx) => (
                        <td key={sIdx} className="py-3">
                          <div className={`h-5 w-5 rounded-[4px] mx-auto flex items-center justify-center font-bold ${
                            avail ? 'bg-[#FF6B35]/20 text-[#FF6B35] border border-[#FF6B35]' : 'bg-gray-50 border border-gray-150 text-transparent'
                          }`}>
                            {avail ? '✓' : '-'}
                          </div>
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* MUTUAL INTERESTS */}
          <div className="bg-white border border-[#E5E5E5] rounded-[12px] p-6 shadow-sm space-y-3.5 font-sans">
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-gray-400 font-mono block">Mutual Interests</span>
            
            <div className="flex flex-wrap gap-2 text-[9px] font-heading font-bold uppercase tracking-wider">
              {[
                { name: 'Strength Training', active: true },
                { name: 'Cardio', active: false },
                { name: 'HIIT', active: true },
                { name: 'Running', active: false },
                { name: 'Yoga', active: false },
                { name: 'Cycling', active: false },
                { name: 'Powerlifting', active: true }
              ].map((tag, idx) => (
                <span 
                  key={idx} 
                  className={`px-3.5 py-1.5 rounded-[6px] border ${
                    tag.active 
                      ? 'border-[#FF6B35] bg-[#FF6B35] text-white' 
                      : 'border-[#E5E5E5] bg-white text-gray-400'
                  }`}
                >
                  {tag.name}
                </span>
              ))}
            </div>
          </div>

          {/* TESTIMONIAL REVIEWS */}
          <div className="bg-white border border-[#E5E5E5] rounded-[12px] p-6 shadow-sm space-y-4 font-sans">
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-gray-400 font-mono block">Partner Endorsements</span>
            
            <div className="space-y-4">
              {testimonials.map((test, idx) => (
                <div key={idx} className="border-b border-gray-100 last:border-b-0 pb-4 last:pb-0 space-y-2">
                  <div className="flex justify-between items-center text-xs">
                    <div className="font-bold text-[#242428]">{test.name}</div>
                    <div className="flex items-center space-x-1 text-amber-500">
                      {[...Array(test.rating)].map((_, i) => (
                        <Star key={i} className="h-3.5 w-3.5 fill-current" />
                      ))}
                    </div>
                  </div>
                  <p className="text-xs text-gray-500 font-medium leading-relaxed italic">
                    "{test.comment}"
                  </p>
                  <div className="text-[9px] font-mono text-gray-400">{test.date}</div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* RIGHT COLUMN */}
        <div className="lg:col-span-4 space-y-8 text-left font-sans">
          
          {/* ACHIEVEMENTS BLOCK */}
          <div className="bg-white border border-[#E5E5E5] rounded-[12px] p-5 shadow-sm space-y-4">
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-gray-400 font-mono block">Achievements</span>
            
            <div className="grid grid-cols-2 gap-3.5 text-center font-sans text-xs">
              <div className="border border-[#E5E5E5] bg-gray-50/50 p-4 rounded-[12px] space-y-1">
                <Trophy className="h-5 w-5 mx-auto text-amber-500" />
                <div className="font-black text-[#242428] text-lg">12 Days</div>
                <div className="text-[9px] text-gray-400 uppercase tracking-widest font-mono">Streak</div>
              </div>

              <div className="border border-[#E5E5E5] bg-gray-50/50 p-4 rounded-[12px] space-y-1">
                <Dumbbell className="h-5 w-5 mx-auto text-[#242428]" />
                <div className="font-black text-[#242428] text-lg">84 Sessions</div>
                <div className="text-[9px] text-gray-400 uppercase tracking-widest font-mono">Workouts</div>
              </div>

              <div className="border border-[#E5E5E5] bg-gray-50/50 p-4 rounded-[12px] space-y-1">
                <Activity className="h-5 w-5 mx-auto text-blue-500" />
                <div className="font-black text-[#242428] text-lg">8 Done</div>
                <div className="text-[9px] text-gray-400 uppercase tracking-widest font-mono">Challenges</div>
              </div>

              <div className="border border-[#E5E5E5] bg-gray-50/50 p-4 rounded-[12px] space-y-1">
                <Star className="h-5 w-5 mx-auto text-amber-500 fill-current" />
                <div className="font-black text-[#242428] text-lg">4.9 Star</div>
                <div className="text-[9px] text-gray-400 uppercase tracking-widest font-mono">Rating</div>
              </div>
            </div>
          </div>

          {/* PHOTO GALLERY */}
          <div className="bg-white border border-[#E5E5E5] rounded-[12px] p-5 shadow-sm space-y-3.5">
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-gray-400 font-mono block">Photo Gallery</span>
            
            <div className="grid grid-cols-2 gap-2">
              <img src="https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=200&q=80" alt="Workout 1" className="h-24 w-full object-cover rounded-[12px]" />
              <img src="https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?auto=format&fit=crop&w=200&q=80" alt="Workout 2" className="h-24 w-full object-cover rounded-[12px]" />
              <img src="https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&w=200&q=80" alt="Workout 3" className="h-24 w-full object-cover rounded-[12px]" />
              <img src="https://images.unsplash.com/photo-1518310383802-640c2de311b2?auto=format&fit=crop&w=200&q=80" alt="Workout 4" className="h-24 w-full object-cover rounded-[12px]" />
            </div>
          </div>

          {/* SAFETY CONTAINER */}
          <div className="bg-white border border-[#E5E5E5] rounded-[12px] p-5 shadow-sm space-y-4">
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-gray-400 font-mono block">Verification & Safety</span>
            
            <div className="space-y-3 text-xs text-gray-500">
              <div className="flex items-center justify-between text-[#242428] font-bold text-[10.5px]">
                <div className="flex items-center space-x-2">
                  <ShieldCheck className="h-4.5 w-4.5 text-emerald-600" />
                  <span>Identity Verified</span>
                </div>
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
              </div>

              <div className="flex items-center justify-between text-[#242428] font-bold text-[10.5px]">
                <div className="flex items-center space-x-2">
                  <ShieldCheck className="h-4.5 w-4.5 text-emerald-600" />
                  <span>Phone Verified</span>
                </div>
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
              </div>

              <div className="border-t border-gray-100 pt-3 space-y-2 text-[9.5px] font-heading font-bold uppercase tracking-wider">
                <button 
                  onClick={() => setIsReportModalOpen(true)}
                  className="w-full flex items-center justify-center space-x-1.5 border border-red-200 hover:bg-red-50 text-red-600 h-8.5 rounded-[12px] transition-colors cursor-pointer"
                >
                  <ShieldAlert className="h-3.5 w-3.5" />
                  <span>Report Aryan</span>
                </button>
                <button 
                  onClick={() => showToast("Aryan has been blocked.")}
                  className="w-full border border-gray-200 hover:bg-gray-50 text-gray-500 h-8.5 rounded-[12px] transition-colors cursor-pointer"
                >
                  Block Aryan
                </button>
              </div>
            </div>
          </div>

        </div>

      </div>

      {/* 3. BOTTOM FLOATING BAR ACTIONS */}
      <div className="fixed bottom-0 inset-x-0 bg-white border-t border-[#E5E5E5] p-4 z-40 lg:pl-64 flex justify-between items-center max-w-7xl mx-auto shadow-md">
        <button 
          onClick={() => navigate('/user/partners')}
          className="text-xs font-bold uppercase tracking-widest text-gray-500 hover:text-black font-heading hidden sm:inline cursor-pointer"
        >
          &larr; Back to Matches
        </button>

        <div className="flex space-x-3 text-[10px] font-heading font-bold uppercase tracking-widest w-full sm:w-auto">
          <button 
            onClick={() => navigate('/user/chat')}
            className="w-1/2 sm:w-32 border border-[#E5E5E5] hover:border-black text-[#242428] h-10.5 rounded-[12px] transition-colors bg-white flex items-center justify-center space-x-1.5 cursor-pointer"
          >
            <MessageSquare className="h-3.5 w-3.5 text-[#FF6B35]" />
            <span>Message</span>
          </button>
          
          <button 
            onClick={() => showToast("Workout request sent to Aryan!")}
            className="w-1/2 sm:w-48 bg-[#FF6B35] hover:bg-[#E85C27] text-white border border-[#FF6B35] h-10.5 rounded-[12px] transition-colors flex items-center justify-center space-x-1.5 cursor-pointer"
          >
            <Target className="h-3.5 w-3.5" />
            <span>Send Workout Request</span>
          </button>
        </div>
      </div>

      {/* REPORT USER MODAL */}
      {isReportModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-xs" onClick={() => setIsReportModalOpen(false)} />
          
          <div className="bg-white border border-[#E5E5E5] rounded-[12px] max-w-md w-full p-6 relative z-10 shadow-lg text-left space-y-4 animate-in fade-in zoom-in-95 duration-200 font-sans">
            <div className="flex justify-between items-center border-b border-gray-150 pb-3">
              <div>
                <span className="text-[9px] font-mono font-bold uppercase tracking-widest text-red-600 block">Trust & Safety Report</span>
                <h3 className="text-xl font-black font-heading uppercase text-[#242428] leading-none">Report Account Violation</h3>
              </div>
              <button 
                onClick={() => setIsReportModalOpen(false)}
                className="p-1.5 rounded-[6px] border border-[#E5E5E5] hover:border-black text-gray-500 hover:text-black transition-colors cursor-pointer"
              >
                <X className="h-4.5 w-4.5" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <label className="text-[9px] font-mono font-bold uppercase tracking-wider text-gray-500 block">Violation Reason</label>
              <select className="w-full border border-[#E5E5E5] rounded-[12px] h-10 px-3 bg-white outline-none focus:border-black font-semibold cursor-pointer">
                <option>Inappropriate Behavior / Harassment</option>
                <option>Fake Profile / Impersonation</option>
                <option>Spam or Unsolicited Commercial Messages</option>
              </select>
            </div>

            <button
              onClick={() => {
                setIsReportModalOpen(false);
                showToast("Report submitted to LiftLink Trust & Safety team.");
              }}
              className="w-full bg-[#FF6B35] hover:bg-[#E85C27] text-white font-heading text-[10px] uppercase font-bold tracking-widest h-10 rounded-[12px] transition-colors cursor-pointer"
            >
              Submit Safety Report
            </button>
          </div>
        </div>
      )}

    </div>
  );
};

export default PartnerProfile;
