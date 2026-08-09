import React, { useState } from 'react';
import { 
  Sparkles, 
  MapPin, 
  Star, 
  ChevronRight, 
  ChevronLeft, 
  Map, 
  ShieldCheck, 
  Clock, 
  Navigation, 
  Heart, 
  Check, 
  Share2, 
  Info, 
  Users,
  CheckCircle,
  X,
  CreditCard,
  Ticket,
  Copy
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const GymDetails = () => {
  const navigate = useNavigate();

  // Carousel slider state
  const [activeSlide, setActiveSlide] = useState(0);
  const [isSaved, setIsSaved] = useState(false);
  const [activePlanTab, setActivePlanTab] = useState('quarterly');

  // Modals & Toast State
  const [isJoinModalOpen, setIsJoinModalOpen] = useState(false);
  const [isTrialModalOpen, setIsTrialModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  // Carousel images
  const carouselImages = [
    { url: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&q=80', caption: 'Strength & Conditioning Area' },
    { url: 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&w=1200&q=80', caption: 'Cardio & Conditioning Zone' },
    { url: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=1200&q=80', caption: 'Powerlifting Platforms' },
    { url: 'https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?auto=format&fit=crop&w=1200&q=80', caption: 'Locker Rooms & Steam Bath' }
  ];

  // Facilities list
  const facilities = [
    { name: 'Air Conditioning', icon: '❄️' },
    { name: 'Locker Room', icon: '🔑' },
    { name: 'Ample Parking', icon: '🚗' },
    { name: 'Cardio Zone', icon: '🏃' },
    { name: 'Strength Zone', icon: '🏋️' },
    { name: 'CrossFit Area', icon: '💪' },
    { name: 'Yoga Studio', icon: '🧘' },
    { name: 'Steam Bath', icon: '💨' },
    { name: 'Personal Trainers', icon: '🤝' },
    { name: 'Fitness Cafe', icon: '☕' },
    { name: 'High-speed Wi-Fi', icon: '📶' },
    { name: 'Shower Cabins', icon: '🚿' }
  ];

  // Pricing plans
  const pricingPlans = {
    monthly: { price: '₹2,499', period: 'Month', label: 'Starter Split', benefits: ['Full Gym Floor Access', 'Locker Room access', '1 Free Trainer Consultation', 'Wi-Fi access'] },
    quarterly: { price: '₹6,499', period: '3 Months', label: 'Consistency Pack', benefits: ['Full Gym Floor Access', 'Locker Room & Shower access', '3 Free Personal Trainer Sessions', 'Fitness Cafe discounts (10%)', 'Guest pass x 2'] },
    halfYearly: { price: '₹11,499', period: '6 Months', label: 'Transformation Pack', benefits: ['Full Access to all zones', 'Steam Bath privileges', '6 Free Personal Trainer Sessions', 'Nutrition consultation', 'Fitness Cafe discounts (15%)', 'Guest pass x 5'] },
    annual: { price: '₹18,999', period: '12 Months', label: 'Ultimate Athlete', benefits: ['All-inclusive unlimited access', 'Dedicated Locker reservation', 'Unlimited Steam access', '12 PT sessions included', 'Customized nutrition & training splits', 'Guest pass x 10', 'Free merchandise kit'] }
  };

  // Mock trainers
  const trainers = [
    { name: 'Coach Aryan Kumar', spec: 'Kettlebell & Hypertrophy', exp: '6 years exp', rating: 4.9, img: 'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?auto=format&fit=crop&w=150&h=150&q=80' },
    { name: 'Coach Ananya Sen', spec: 'Yoga & Pilates Specialist', exp: '5 years exp', rating: 4.8, img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80' }
  ];

  // Mock Reviews
  const reviews = [
    { author: 'Vikram Kapoor', rating: 5, comment: 'Spacious powerlifting section with top-tier barbell platforms. Highly recommended.', date: '3 days ago', reply: 'Thanks Vikram! Glad you enjoy our strength platforms.' },
    { author: 'Pooja Roy', rating: 4, comment: 'Very clean showers and locker facility. Cafe options are highly nutritious.', date: '1 week ago', reply: 'Appreciate it Pooja! We clean all lockers every hour.' }
  ];

  const handleNextSlide = () => {
    setActiveSlide((prev) => (prev + 1) % carouselImages.length);
  };

  const handlePrevSlide = () => {
    setActiveSlide((prev) => (prev - 1 + carouselImages.length) % carouselImages.length);
  };

  const handleToggleSave = () => {
    setIsSaved(!isSaved);
    showToast(isSaved ? "Alpha Power Fitness removed from saved list." : "Alpha Power Fitness saved to your favorites!");
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    showToast("Gym page link copied to clipboard!");
  };

  return (
    <div className="min-h-screen bg-[#F9F9F9] text-[#242428] font-sans selection:bg-[#FF6B35] selection:text-white pb-16">
      
      {/* Toast notification overlay */}
      {toastMessage && (
        <div className="fixed top-5 right-5 z-50 bg-[#242428] text-white px-4 py-3 rounded-[12px] shadow-lg border border-[#E5E5E5] flex items-center space-x-2 text-xs font-semibold animate-in fade-in slide-in-from-top-2">
          <CheckCircle className="h-4 w-4 text-[#FF6B35]" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* HEADER SECTION: NAVIGATION BACK LINK */}
      <div className="mb-6 text-left flex justify-between items-center">
        <button 
          onClick={() => navigate('/user/gyms')}
          className="flex items-center space-x-2 text-xs font-bold uppercase tracking-widest text-gray-500 hover:text-black transition-colors font-heading cursor-pointer"
        >
          <ChevronLeft className="h-4 w-4" />
          <span>Back to All Gyms</span>
        </button>

        <div className="flex items-center space-x-2 text-[10px] font-heading font-bold uppercase tracking-widest">
          <button 
            onClick={handleToggleSave}
            className={`border rounded-[12px] h-9 px-3.5 flex items-center space-x-1.5 transition-colors cursor-pointer ${
              isSaved ? 'border-red-500 text-red-600 bg-red-50' : 'border-[#E5E5E5] hover:border-black text-[#242428] bg-white'
            }`}
          >
            <Heart className={`h-4 w-4 ${isSaved ? 'fill-current' : ''}`} />
            <span>{isSaved ? 'Saved' : 'Save Gym'}</span>
          </button>
          
          <button 
            onClick={handleShare}
            className="border border-[#E5E5E5] hover:border-black text-[#242428] bg-white h-9 px-3.5 rounded-[12px] transition-colors cursor-pointer flex items-center space-x-1.5"
          >
            <Share2 className="h-4 w-4" />
            <span>Share</span>
          </button>
        </div>
      </div>

      {/* IMAGE CAROUSEL & HEADER TITLE */}
      <div className="bg-white border border-[#E5E5E5] rounded-[12px] overflow-hidden shadow-sm mb-8 text-left">
        
        {/* Carousel Viewport */}
        <div className="h-80 md:h-96 relative bg-[#242428] overflow-hidden select-none group">
          <img 
            src={carouselImages[activeSlide].url} 
            alt={carouselImages[activeSlide].caption} 
            className="h-full w-full object-cover transition-all duration-500"
          />

          <div className="absolute bottom-4 left-4 bg-[#242428]/80 text-white border border-white/10 font-mono text-[9px] font-bold px-3 py-1.5 rounded-[6px] backdrop-blur-xs">
            {carouselImages[activeSlide].caption} ({activeSlide + 1}/{carouselImages.length})
          </div>

          <button 
            onClick={handlePrevSlide}
            className="absolute left-4 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-white/80 hover:bg-white text-[#242428] flex items-center justify-center transition-colors shadow cursor-pointer"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <button 
            onClick={handleNextSlide}
            className="absolute right-4 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-white/80 hover:bg-white text-[#242428] flex items-center justify-center transition-colors shadow cursor-pointer"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        {/* Title Details Banner */}
        <div className="p-6 space-y-4 font-sans">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div className="space-y-1.5">
              <div className="flex items-center space-x-2">
                <span className="bg-[#242428] text-[#FF6B35] font-mono text-[8px] font-extrabold px-2.5 py-0.5 rounded-[4px] uppercase tracking-wider">
                  VERIFIED GYM PARTNER
                </span>
                <span className="text-xs text-emerald-600 font-bold font-mono">Open Now &bull; 24 Hours</span>
              </div>
              <h1 className="text-4xl font-black tracking-tight text-[#242428] font-heading uppercase">Alpha Power Fitness</h1>
              <p className="text-xs text-gray-500 font-medium flex items-center space-x-1">
                <MapPin className="h-3.5 w-3.5 text-gray-400" />
                <span>Plot 12, Phase 3, Okhla Industrial Area, New Delhi (1.2 km away)</span>
              </p>
            </div>

            <div className="flex items-center space-x-3 w-full md:w-auto text-[10px] font-heading font-bold uppercase tracking-widest shrink-0">
              <button 
                onClick={() => setIsTrialModalOpen(true)}
                className="border border-[#E5E5E5] hover:border-black text-[#242428] bg-white h-10 px-4 rounded-[12px] transition-colors cursor-pointer"
              >
                Book Free Trial
              </button>
              
              <button 
                onClick={() => setIsJoinModalOpen(true)}
                className="bg-[#FF6B35] hover:bg-[#E85C27] text-white border border-[#FF6B35] h-10 px-5.5 rounded-[12px] transition-colors cursor-pointer"
              >
                Join Gym Now
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* TWO-COLUMN DETAILS GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 text-left items-start font-sans">
        
        {/* LEFT COLUMN: Overview, Facilities, Membership Plans, Reviews (8/12 span) */}
        <div className="lg:col-span-8 space-y-8">
          
          {/* ABOUT & OVERVIEW */}
          <div className="bg-white border border-[#E5E5E5] rounded-[12px] p-6 shadow-sm space-y-3">
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-gray-400 font-mono block">Center Overview</span>
            <p className="text-xs text-gray-600 leading-relaxed font-medium">
              Alpha Power Fitness is a premier 8,000 sq.ft strength and conditioning facility in Okhla. Equipped with Eleiko competition powerlifting bars, rogue platforms, a dedicated CrossFit box, and recovery steam units.
            </p>
          </div>

          {/* AMENITIES & FACILITIES GRID */}
          <div className="bg-white border border-[#E5E5E5] rounded-[12px] p-6 shadow-sm space-y-4">
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-gray-400 font-mono block">Gym Facilities & Amenities</span>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {facilities.map((fac, idx) => (
                <div key={idx} className="p-2.5 border border-[#E5E5E5] rounded-[12px] bg-gray-50/50 flex items-center space-x-2 text-xs text-[#242428] font-bold">
                  <span className="text-lg select-none">{fac.icon}</span>
                  <span>{fac.name}</span>
                </div>
              ))}
            </div>
          </div>

          {/* MEMBERSHIP PLANS PRICING TABLE */}
          <div className="bg-white border border-[#E5E5E5] rounded-[12px] p-6 shadow-sm space-y-5">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-gray-400 font-mono block">Membership Plans & Day Passes</span>
              
              <div className="flex space-x-1 border border-[#E5E5E5] rounded-[12px] p-0.5 bg-gray-50 text-[9px] font-heading font-bold uppercase tracking-wider">
                {['monthly', 'quarterly', 'halfYearly', 'annual'].map((pKey) => (
                  <button
                    key={pKey}
                    onClick={() => setActivePlanTab(pKey)}
                    className={`px-3 py-1 rounded-[6px] transition-colors cursor-pointer ${
                      activePlanTab === pKey ? 'bg-[#FF6B35] text-white' : 'text-gray-500 hover:text-black'
                    }`}
                  >
                    {pKey}
                  </button>
                ))}
              </div>
            </div>

            {/* Active Plan Detail Box */}
            <div className="border border-[#E5E5E5] rounded-[12px] p-5 bg-gray-50/50 space-y-4">
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-[8.5px] font-extrabold font-mono text-[#FF6B35] uppercase bg-[#FF6B35]/10 px-2 py-0.5 rounded-[4px]">
                    {pricingPlans[activePlanTab].label}
                  </span>
                  <div className="text-3xl font-bold text-[#242428] mt-1">
                    {pricingPlans[activePlanTab].price} <span className="text-xs font-normal text-gray-400">/ {pricingPlans[activePlanTab].period}</span>
                  </div>
                </div>

                <button 
                  onClick={() => setIsJoinModalOpen(true)}
                  className="bg-[#FF6B35] hover:bg-[#E85C27] text-white font-heading text-[10px] font-bold uppercase tracking-widest h-10 px-5 rounded-[12px] transition-colors cursor-pointer"
                >
                  Select Plan
                </button>
              </div>

              <div className="space-y-2 border-t border-gray-200/60 pt-3 text-xs text-gray-600">
                <span className="text-[9px] font-mono font-bold uppercase text-gray-400 block">Plan Benefits Included</span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {pricingPlans[activePlanTab].benefits.map((b, i) => (
                    <div key={i} className="flex items-center space-x-2">
                      <Check className="h-4 w-4 text-emerald-600 shrink-0" />
                      <span>{b}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* REVIEWS SECTION */}
          <div className="bg-white border border-[#E5E5E5] rounded-[12px] p-6 shadow-sm space-y-4">
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-gray-400 font-mono block">Member Feedback & Ratings</span>
            
            <div className="space-y-4">
              {reviews.map((rev, idx) => (
                <div key={idx} className="p-4 border border-[#E5E5E5] rounded-[12px] space-y-2 text-xs bg-gray-50/50">
                  <div className="flex justify-between items-center">
                    <div className="font-bold text-[#242428]">{rev.author}</div>
                    <div className="flex items-center space-x-0.5 text-amber-500 font-bold">
                      <Star className="h-3.5 w-3.5 fill-current" />
                      <span>{rev.rating}.0</span>
                    </div>
                  </div>
                  <p className="text-gray-600 font-medium">{rev.comment}</p>
                  
                  {rev.reply && (
                    <div className="bg-white border border-[#E5E5E5] p-2.5 rounded-[6px] text-[11px] text-gray-500 space-y-0.5 mt-2">
                      <strong className="text-[#242428] block">Gym Owner Response:</strong>
                      <p>"{rev.reply}"</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* RIGHT COLUMN: Location Map, Hours, Certified Trainers (4/12 span) */}
        <div className="lg:col-span-4 space-y-8">
          
          {/* LOCATION & HOURS BOX */}
          <div className="bg-white border border-[#E5E5E5] rounded-[12px] p-5 shadow-sm space-y-4">
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-gray-400 font-mono block">Hours & Map Location</span>
            
            <div className="space-y-3 text-xs">
              <div className="flex items-center space-x-2">
                <Clock className="h-4 w-4 text-[#FF6B35]" />
                <div>
                  <div className="font-bold text-[#242428]">Operating Hours</div>
                  <div className="text-[10px] text-gray-400">Open 24 Hours (7 Days a week)</div>
                </div>
              </div>

              <div className="h-36 bg-[#242428] rounded-[12px] relative overflow-hidden flex items-center justify-center border border-[#E5E5E5] text-white">
                <MapPin className="h-8 w-8 text-[#FF6B35] animate-bounce" />
                <button 
                  onClick={() => {
                    const query = encodeURIComponent("Plot 12, Phase 3, Okhla Industrial Area, New Delhi");
                    window.open(`https://www.google.com/maps/search/?api=1&query=${query}`, '_blank');
                  }}
                  className="absolute bottom-2 right-2 bg-white text-[#242428] font-heading text-[8.5px] uppercase font-bold px-2.5 py-1.5 rounded-[6px] shadow cursor-pointer"
                >
                  Directions
                </button>
              </div>
            </div>
          </div>

          {/* CERTIFIED TRAINERS AT LOCATION */}
          <div className="bg-white border border-[#E5E5E5] rounded-[12px] p-5 shadow-sm space-y-4">
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-gray-400 font-mono block">Certified Personal Trainers</span>
            
            <div className="space-y-3 text-xs">
              {trainers.map((tr, idx) => (
                <div key={idx} className="flex items-center justify-between p-2.5 border border-[#E5E5E5] rounded-[12px] hover:border-black transition-colors">
                  <div className="flex items-center space-x-3">
                    <img src={tr.img} alt={tr.name} className="h-10 w-10 rounded-full object-cover border border-[#E5E5E5]" />
                    <div className="space-y-0.5">
                      <div className="font-bold text-[#242428]">{tr.name}</div>
                      <div className="text-[9.5px] text-gray-400">{tr.spec}</div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-0.5 text-amber-500 font-bold text-xs shrink-0">
                    <Star className="h-3.5 w-3.5 fill-current" />
                    <span>{tr.rating}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

      {/* 1. JOIN MEMBERSHIP PLAN MODAL */}
      {isJoinModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 font-sans">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-xs" onClick={() => setIsJoinModalOpen(false)} />
          
          <div className="bg-white border border-[#E5E5E5] rounded-[12px] max-w-md w-full p-6 relative z-10 shadow-lg text-left space-y-4 animate-in fade-in zoom-in-95 duration-200">
            <div className="flex justify-between items-center border-b border-gray-150 pb-3">
              <div>
                <span className="text-[9px] font-mono font-bold uppercase tracking-widest text-[#FF6B35] block">Membership Checkout</span>
                <h3 className="text-xl font-black font-heading uppercase text-[#242428] leading-none">Join Alpha Power Fitness</h3>
              </div>
              <button 
                onClick={() => setIsJoinModalOpen(false)}
                className="p-1.5 rounded-[6px] border border-[#E5E5E5] hover:border-black text-gray-500 hover:text-black transition-colors cursor-pointer"
              >
                <X className="h-4.5 w-4.5" />
              </button>
            </div>

            <div className="bg-gray-50 border border-[#E5E5E5] p-3.5 rounded-[12px] space-y-1 text-xs">
              <div className="font-bold text-[#242428]">Selected Plan: {pricingPlans[activePlanTab].label}</div>
              <div className="text-lg font-black text-[#FF6B35]">{pricingPlans[activePlanTab].price} <span className="text-xs font-normal text-gray-400">/ {pricingPlans[activePlanTab].period}</span></div>
            </div>

            <button
              onClick={() => {
                setIsJoinModalOpen(false);
                showToast("Membership plan activated successfully! Invoice sent to email.");
              }}
              className="w-full bg-[#FF6B35] hover:bg-[#E85C27] text-white font-heading text-[10px] uppercase font-bold tracking-widest h-10 rounded-[12px] transition-colors cursor-pointer"
            >
              Confirm Membership Payment
            </button>
          </div>
        </div>
      )}

      {/* 2. FREE TRIAL PASS MODAL */}
      {isTrialModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 font-sans">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-xs" onClick={() => setIsTrialModalOpen(false)} />
          
          <div className="bg-white border border-[#E5E5E5] rounded-[12px] max-w-md w-full p-6 relative z-10 shadow-lg text-left space-y-4 animate-in fade-in zoom-in-95 duration-200">
            <div className="flex justify-between items-center border-b border-gray-150 pb-3">
              <div>
                <span className="text-[9px] font-mono font-bold uppercase tracking-widest text-emerald-600 block">Complimentary Trial Pass</span>
                <h3 className="text-xl font-black font-heading uppercase text-[#242428] leading-none">Book 1-Day Trial Pass</h3>
              </div>
              <button 
                onClick={() => setIsTrialModalOpen(false)}
                className="p-1.5 rounded-[6px] border border-[#E5E5E5] hover:border-black text-gray-500 hover:text-black transition-colors cursor-pointer"
              >
                <X className="h-4.5 w-4.5" />
              </button>
            </div>

            <p className="text-xs text-gray-600 leading-relaxed font-medium">
              Enjoy 1 day of full gym floor access at Alpha Power Fitness with zero commitment. Show your digital trial pass at front desk.
            </p>

            <button
              onClick={() => {
                setIsTrialModalOpen(false);
                showToast("Trial Pass booked for tomorrow! QR Pass sent to your LiftLink wallet.");
              }}
              className="w-full bg-[#FF6B35] hover:bg-[#E85C27] text-white font-heading text-[10px] uppercase font-bold tracking-widest h-10 rounded-[12px] transition-colors cursor-pointer"
            >
              Confirm 1-Day Trial Pass
            </button>
          </div>
        </div>
      )}

    </div>
  );
};

export default GymDetails;
