import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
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
import partnerService from '../../services/partnerService';
import chatService from '../../services/chatService';

export const PartnerProfile = () => {
  const navigate = useNavigate();
  const { id: partnerId } = useParams();
  const [toastMessage, setToastMessage] = useState(null);
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);
  const [partner, setPartner] = useState(null);
  const [loading, setLoading] = useState(true);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  useEffect(() => {
    const fetchProfile = async () => {
      if (!partnerId) {
        setLoading(false);
        return;
      }
      try {
        setLoading(true);
        const res = await partnerService.getPartnerProfile(partnerId);
        if (res.success && res.data) {
          setPartner(res.data);
        }
      } catch (err) {
        console.error('Failed to load partner profile:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [partnerId]);

  const handleConnect = async () => {
    if (!partner?._id) {
      showToast("Matching connection request sent!");
      return;
    }
    try {
      const res = await partnerService.sendMatchRequest(partner._id);
      if (res.success) {
        showToast(`Matching request sent to ${partner.name}!`);
        setPartner(prev => ({ ...prev, requestStatus: 'pending' }));
      }
    } catch (err) {
      showToast('Error sending connection request.');
    }
  };

  const handleStartChat = async () => {
    if (!partner?._id) {
      navigate('/user/chat');
      return;
    }
    try {
      const res = await chatService.startConversation(partner._id);
      if (res.success) {
        navigate('/user/chat');
      }
    } catch (err) {
      navigate('/user/chat');
    }
  };

  const profileData = partner || {
    name: 'Aryan Kumar',
    age: 25,
    location: { city: 'Delhi', state: 'IN' },
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=300&q=80',
    matchScore: 96,
    fitnessLevel: 'Intermediate',
    fitnessGoals: ['Muscle Gain', 'Strength'],
    preferredWorkoutTypes: ['Push/Pull/Legs', 'Powerlifting'],
    bio: "Active lifter looking for a partner to push through heavy push/pull splits. I visit Gold's Gym Okhla 4 times a week. Discipline is key, let's keep each other accountable and hit those PR goals.",
    requestStatus: 'none'
  };

  // Testimonials/Reviews data
  const testimonials = [
    { name: 'Kunal Sen', rating: 5, comment: 'Great partner, pushed me to hit my PR. Very disciplined with timings.', date: '2 weeks ago' },
    { name: 'Pooja Roy', rating: 5, comment: 'Highly cooperative. We matched for morning runs and it has kept me consistent.', date: '1 month ago' }
  ];

  if (loading) {
    return <div className="p-12 text-center text-xs text-gray-400">Loading partner profile...</div>;
  }

  return (
    <div className="space-y-8 text-[#242428] font-sans selection:bg-[#FF6B35] selection:text-white pb-24">
      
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
                  src={profileData.avatar || 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=300&q=80'} 
                  alt="Partner Profile Pic" 
                  className="h-full w-full object-cover" 
                />
              </div>

              <div className="space-y-1.5 pb-2">
                <div className="flex items-center space-x-2 flex-wrap gap-y-1">
                  <h3 className="text-3xl font-black uppercase font-heading text-[#242428] leading-none">
                    {profileData.name}, {profileData.age || 25}
                  </h3>
                  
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
                  <span>
                    {typeof profileData.location === 'object' ? profileData.location.city || 'Delhi, IN' : profileData.location || 'Delhi, IN'} &bull; Gold's Gym
                  </span>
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
                  <span className="text-sm font-black text-[#242428]">{profileData.matchScore || 96}%</span>
                  <span className="text-[6.5px] font-bold text-gray-400 font-mono">MATCH</span>
                </div>
              </div>

              <div className="flex flex-col gap-2 font-heading text-[10px] font-bold uppercase tracking-wider w-28">
                <button 
                  onClick={handleConnect}
                  disabled={profileData.requestStatus === 'accepted' || profileData.requestStatus === 'pending'}
                  className={`w-full h-8.5 rounded-[12px] font-bold uppercase transition-colors cursor-pointer ${
                    profileData.requestStatus === 'accepted'
                      ? 'bg-emerald-50 text-emerald-700 border border-emerald-300'
                      : profileData.requestStatus === 'pending'
                      ? 'bg-amber-50 text-amber-700 border border-amber-300'
                      : profileData.requestStatus === 'rejected'
                      ? 'bg-rose-50 text-rose-700 border border-rose-200'
                      : 'bg-[#FF6B35] hover:bg-[#E85C27] text-white border border-[#FF6B35]'
                  }`}
                >
                  {profileData.requestStatus === 'accepted'
                    ? 'CONNECTED'
                    : profileData.requestStatus === 'pending'
                    ? 'PENDING'
                    : profileData.requestStatus === 'rejected'
                    ? 'RE-CONNECT'
                    : 'CONNECT'}
                </button>
                <button 
                  onClick={handleStartChat}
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
              <p>"{profileData.bio || 'Active fitness enthusiast.'}"</p>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 border-t border-gray-100 pt-4">
                <div>
                  <div className="text-[9px] font-bold uppercase text-gray-400 tracking-wider font-mono">Primary Goal</div>
                  <div className="font-bold text-[#242428] mt-0.5 uppercase tracking-wide text-[10.5px]">
                    {Array.isArray(profileData.fitnessGoals) ? profileData.fitnessGoals[0] : 'Muscle Gain'}
                  </div>
                </div>
                <div>
                  <div className="text-[9px] font-bold uppercase text-gray-400 tracking-wider font-mono">Experience</div>
                  <div className="font-bold text-[#242428] mt-0.5 uppercase tracking-wide text-[10.5px]">
                    {profileData.fitnessLevel || 'Intermediate'}
                  </div>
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
            </div>
          </div>

          {/* REVIEWS & RECOMMENDATIONS */}
          <div className="bg-white border border-[#E5E5E5] rounded-[12px] p-6 shadow-sm space-y-4 font-sans">
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-gray-400 font-mono block">Partner Endorsements</span>
            <div className="space-y-3">
              {testimonials.map((t, idx) => (
                <div key={idx} className="bg-gray-50 border border-gray-100 p-3 rounded-[8px] space-y-1">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-bold text-[#242428]">{t.name}</span>
                    <span className="text-[10px] text-amber-500">★★★★★</span>
                  </div>
                  <p className="text-xs text-gray-600 leading-tight">{t.comment}</p>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* RIGHT COLUMN */}
        <div className="lg:col-span-4 space-y-8 text-left">
          <div className="bg-white border border-[#E5E5E5] rounded-[12px] p-6 shadow-sm space-y-4 font-sans">
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-gray-400 font-mono block">Mutual Gyms & Network</span>
            <div className="space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-gray-500">Gym Center:</span>
                <span className="font-bold text-[#242428]">Gold's Gym</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Shared Connections:</span>
                <span className="font-bold text-[#242428]">4 Mutual Partners</span>
              </div>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};

export default PartnerProfile;
