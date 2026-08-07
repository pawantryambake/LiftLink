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
  Users
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const GymDetails = () => {
  const navigate = useNavigate();

  // Carousel slider state
  const [activeSlide, setActiveSlide] = useState(0);
  const [isSaved, setIsSaved] = useState(false);
  const [activePlanTab, setActivePlanTab] = useState('quarterly');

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

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#242428] font-sans selection:bg-[#FF6B35] selection:text-[#242428] pb-16">
      
      {/* HEADER SECTION: NAVIGATION BACK LINK */}
      <div className="mb-6 text-left flex justify-between items-center">
        <button 
          onClick={() => navigate('/user/gyms')}
          className="flex items-center space-x-2 text-xs font-bold uppercase tracking-widest text-gray-500 hover:text-black transition-colors font-heading"
        >
          <ChevronLeft className="h-4.5 w-4.5" />
          <span>Back to Gyms list</span>
        </button>

        <div className="flex space-x-2 text-[10px] font-heading font-bold uppercase tracking-wider">
          <button 
            onClick={() => { setIsSaved(!isSaved); alert(isSaved ? "Gym removed from saved list." : "Gym saved successfully."); }}
            className={`border border-[#E5E5E5] hover:border-black rounded-[6px] h-9 px-3.5 flex items-center space-x-1.5 transition-colors cursor-pointer ${
              isSaved ? 'bg-red-50 text-red-600 border-red-200' : 'bg-white text-gray-500'
            }`}
          >
            <Heart className={`h-4 w-4 ${isSaved ? 'fill-current' : ''}`} />
            <span>{isSaved ? 'Saved' : 'Save Gym'}</span>
          </button>

          <button 
            onClick={() => alert("Gym link copied to clipboard.")}
            className="border border-[#E5E5E5] hover:border-black rounded-[6px] h-9 px-3.5 flex items-center space-x-1.5 bg-white text-gray-500 transition-colors cursor-pointer"
          >
            <Share2 className="h-4 w-4" />
            <span>Share</span>
          </button>
        </div>
      </div>

      {/* 1. HERO IMAGE CAROUSEL SECTION */}
      <div className="bg-white border border-[#E5E5E5] rounded-[24px] overflow-hidden shadow-sm mb-8 text-left relative">
        <div className="h-96 relative overflow-hidden bg-gray-150">
          
          {/* Slider images */}
          {carouselImages.map((img, idx) => (
            <div 
              key={idx}
              className={`absolute inset-0 transition-opacity duration-500 ${
                activeSlide === idx ? 'opacity-100 z-10' : 'opacity-0 z-0'
              }`}
            >
              <img src={img.url} alt={img.caption} className="h-full w-full object-cover" />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-6 text-white pointer-events-none">
                <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#FF6B35]">IMAGE GALLERY</span>
                <h3 className="text-xl font-bold font-sans mt-0.5">{img.caption}</h3>
              </div>
            </div>
          ))}

          {/* Slider Controls */}
          <button 
            onClick={handlePrevSlide}
            className="absolute left-4 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-white/80 hover:bg-white text-black flex items-center justify-center shadow z-25 hover:scale-105 transition-all cursor-pointer"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          
          <button 
            onClick={handleNextSlide}
            className="absolute right-4 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-white/80 hover:bg-white text-black flex items-center justify-center shadow z-25 hover:scale-105 transition-all cursor-pointer"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          {/* Dots Indicator */}
          <div className="absolute bottom-4 left-4 flex space-x-1.5 z-25">
            {carouselImages.map((_, idx) => (
              <button 
                key={idx}
                onClick={() => setActiveSlide(idx)}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  activeSlide === idx ? 'w-6 bg-[#FF6B35]' : 'w-2 bg-white/50'
                }`}
              />
            ))}
          </div>

          <span className="absolute top-4 left-4 bg-[#FF6B35] text-[#242428] border border-black/5 font-mono text-[8.5px] font-extrabold px-3.5 py-1.5 rounded-full flex items-center space-x-1 shadow z-20">
            <ShieldCheck className="h-4 w-4 text-[#242428]" />
            <span>VERIFIED GYM PARTNER</span>
          </span>
        </div>

        {/* Hero Card content overlay */}
        <div className="p-6 border-t border-gray-150">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-1.5">
              <h2 className="text-3xl font-black uppercase font-heading text-[#242428] leading-none">
                Alpha Power Fitness
              </h2>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-gray-500 font-medium">
                <span className="flex items-center text-amber-500 font-bold space-x-1">
                  <Star className="h-4 w-4 fill-current" />
                  <span>4.9 (142 reviews)</span>
                </span>
                <span>&bull;</span>
                <span>Okhla Phase 3 (1.2 km away)</span>
                <span>&bull;</span>
                <span className="bg-emerald-50 text-emerald-600 font-mono text-[8.5px] font-bold px-2 py-0.5 rounded">OPEN NOW</span>
              </div>
            </div>

            {/* Price tag & Main CTA */}
            <div className="flex items-center space-x-4 shrink-0">
              <div className="text-right">
                <span className="text-[8.5px] font-extrabold text-gray-400 uppercase font-mono block">Starting Plan</span>
                <div className="text-2xl font-black text-[#242428]">₹2,499<span className="text-xs font-normal text-gray-400">/mo</span></div>
              </div>

              <div className="flex space-x-2 text-[10px] font-heading font-bold uppercase tracking-widest">
                <button 
                  onClick={() => alert("Free trial booked successfully! Coupon slot logged.")}
                  className="border border-[#E5E5E5] hover:border-black text-[#242428] bg-white h-11 px-5 rounded-[6px] transition-colors"
                >
                  Book Free Trial
                </button>
                <button 
                  onClick={() => alert("Success: Welcome to Alpha Gym!")}
                  className="bg-[#FF6B35] hover:bg-[#E85C27] text-white border border-[#FF6B35] hover:border-[#E85C27] h-11 px-6 rounded-[6px] transition-colors"
                >
                  Join Gym
                </button>
              </div>
            </div>

          </div>
        </div>

      </div>

      {/* 2. TWO-COLUMN DETAILS CONTENT */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* LEFT COLUMN: About, facilities, membership plans, trainers, reviews, location (8/12 span) */}
        <div className="lg:col-span-8 space-y-8 text-left">
          
          {/* ABOUT CONTAINER */}
          <div className="bg-white border border-[#E5E5E5] rounded-[20px] p-6 shadow-sm space-y-4">
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-gray-400 font-mono block">Overview</span>
            
            <div className="space-y-3.5 text-xs text-gray-600 font-sans leading-relaxed">
              <p>
                Alpha Power Fitness stands as Delhi's premier strength training facility, dedicated strictly to body building, powerlifting splits, and general cardiovascular conditioning. Our mission is to engineer a focused, zero-distraction layout environment designed to help you stay consistent and lock in peak performance goals.
              </p>
              
              <div className="grid grid-cols-3 gap-4 border-t border-gray-100 pt-4 text-left">
                <div>
                  <div className="text-[8.5px] font-bold uppercase text-gray-400 tracking-wider font-mono">Speciality</div>
                  <div className="font-bold text-[#242428] mt-0.5 uppercase tracking-wide">Strength & CrossFit</div>
                </div>
                <div>
                  <div className="text-[8.5px] font-bold uppercase text-gray-400 tracking-wider font-mono">Equipment Brand</div>
                  <div className="font-bold text-[#242428] mt-0.5 uppercase tracking-wide">Hammer Strength / Eleiko</div>
                </div>
                <div>
                  <div className="text-[8.5px] font-bold uppercase text-gray-400 tracking-wider font-mono">Member Limit</div>
                  <div className="font-bold text-[#242428] mt-0.5 uppercase tracking-wide">Capped hourly splits</div>
                </div>
              </div>
            </div>
          </div>

          {/* FACILITIES MODERN GRID */}
          <div className="bg-white border border-[#E5E5E5] rounded-[20px] p-6 shadow-sm space-y-4">
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-gray-400 font-mono block">Premium Facilities</span>
            
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs font-sans text-[#242428]">
              {facilities.map((fac, idx) => (
                <div key={idx} className="flex items-center space-x-2.5 p-3.5 border border-gray-100 rounded-[12px] bg-gray-50/50">
                  <span className="text-xl select-none">{fac.icon}</span>
                  <span className="font-bold">{fac.name}</span>
                </div>
              ))}
            </div>
          </div>

          {/* MEMBERSHIP PLANS (Pricing Cards switcher) */}
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
              <h4 className="text-xl font-heading font-black tracking-widest text-[#242428] uppercase">Membership Pricing Plans</h4>
              
              {/* Selector Tabs */}
              <div className="flex border border-[#E5E5E5] rounded-[6px] overflow-hidden bg-white h-9 text-[10px] font-heading font-bold uppercase tracking-wider shrink-0">
                {[
                  { id: 'monthly', label: 'Monthly' },
                  { id: 'quarterly', label: 'Quarterly' },
                  { id: 'halfYearly', label: '6 Months' },
                  { id: 'annual', label: 'Annual' }
                ].map((t) => (
                  <button
                    key={t.id}
                    onClick={() => setActivePlanTab(t.id)}
                    className={`px-4 h-full border-r last:border-r-0 border-gray-200 transition-colors cursor-pointer ${
                      activePlanTab === t.id ? 'bg-[#242428] text-white' : 'hover:bg-gray-50 text-gray-500'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Dynamic Plan Content */}
            <div className="bg-white border border-[#E5E5E5] rounded-[24px] p-6 shadow-sm text-left relative overflow-hidden">
              <div className="absolute -top-32 -left-32 w-72 h-72 border border-black/5 rounded-full pointer-events-none" />
              
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-stretch gap-6 relative z-10">
                <div className="space-y-4 max-w-sm flex-grow">
                  <div>
                    <span className="text-[9px] font-extrabold uppercase tracking-widest text-[#FF6B35] bg-[#242428] px-2.5 py-1 rounded-full font-mono inline-block mb-2">
                      {pricingPlans[activePlanTab].label}
                    </span>
                    <div className="text-4xl font-black text-[#242428] leading-none">
                      {pricingPlans[activePlanTab].price}
                      <span className="text-xs font-normal text-gray-400"> / {pricingPlans[activePlanTab].period}</span>
                    </div>
                  </div>

                  <p className="text-xs text-gray-500 font-medium">Get immediate access to premium barbell platforms, customized log features, and locker privileges.</p>

                  <button 
                    onClick={() => alert(`Initiating payment gateway for ${pricingPlans[activePlanTab].label}...`)}
                    className="bg-[#FF6B35] hover:bg-[#E85C27] text-white border border-[#FF6B35] hover:border-[#E85C27] font-heading text-[10px] font-bold uppercase tracking-widest h-10.5 px-6 rounded-[6px] transition-colors"
                  >
                    Join Plan Now
                  </button>
                </div>

                <div className="flex-grow border-l border-gray-150 pl-6 space-y-2.5 text-xs text-left">
                  <span className="text-[8.5px] font-bold uppercase tracking-wider text-gray-400 font-mono block">Plan Benefits</span>
                  <ul className="space-y-2 text-gray-600 font-sans">
                    {pricingPlans[activePlanTab].benefits.map((benefit, i) => (
                      <li key={i} className="flex items-center space-x-2">
                        <Check className="h-4 w-4 text-emerald-500 shrink-0" />
                        <span className="font-bold">{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* CERTIFIED TRAINERS ROW */}
          <div className="space-y-3.5">
            <h4 className="text-xl font-heading font-black tracking-widest text-[#242428] uppercase">Gym Trainers Spotlight</h4>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
              {trainers.map((tr, idx) => (
                <div key={idx} className="bg-white border border-[#E5E5E5] rounded-[16px] p-4 flex items-center justify-between gap-4 hover:border-black transition-colors">
                  <div className="flex items-center space-x-3.5">
                    <img src={tr.img} alt={tr.name} className="h-14 w-14 rounded-full object-cover border border-gray-200" />
                    <div className="space-y-0.5 text-xs">
                      <div className="font-bold text-[#242428] text-sm">{tr.name}</div>
                      <div className="text-gray-400">{tr.spec}</div>
                      <div className="text-[9.5px] text-gray-400 font-mono font-bold">{tr.exp}</div>
                    </div>
                  </div>

                  <div className="text-right space-y-2">
                    <div className="flex items-center space-x-0.5 text-amber-500 font-bold text-xs justify-end">
                      <Star className="h-3.5 w-3.5 fill-current" />
                      <span>{tr.rating}</span>
                    </div>

                    <button 
                      onClick={() => navigate('/user/trainers')}
                      className="border border-[#E5E5E5] hover:border-black text-[#242428] font-heading text-[9.5px] font-bold uppercase tracking-wider px-3 h-8.5 rounded-[4px] bg-white transition-colors cursor-pointer"
                    >
                      View Profile
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* REVIEWS & RATING BREAKDOWN */}
          <div className="bg-white border border-[#E5E5E5] rounded-[20px] p-6 shadow-sm space-y-5">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div className="space-y-0.5">
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-gray-400 font-mono block">Community Reviews</span>
                <h4 className="text-xl font-bold text-[#242428]">Average Rating: 4.9 Star</h4>
              </div>

              {/* Rating score breakdown bars */}
              <div className="space-y-1.5 w-full sm:w-48 text-[9px] font-mono text-gray-400 font-bold">
                {[
                  { star: 5, fill: 'w-[92%]' },
                  { star: 4, fill: 'w-[6%]' },
                  { star: 3, fill: 'w-[2%]' }
                ].map((row, idx) => (
                  <div key={idx} className="flex items-center space-x-2">
                    <span>{row.star}★</span>
                    <div className="flex-grow h-1.5 bg-gray-100 rounded-full overflow-hidden">
                      <div className={`h-full bg-amber-400 rounded-full ${row.fill}`} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Reviews list */}
            <div className="space-y-4 border-t border-gray-100 pt-5">
              {reviews.map((rev, idx) => (
                <div key={idx} className="border-b border-gray-100 last:border-b-0 pb-4 last:pb-0 space-y-2.5">
                  <div className="flex justify-between items-center text-xs">
                    <div className="font-bold text-[#242428]">{rev.author}</div>
                    <span className="text-gray-400 font-mono text-[9px]">{rev.date}</span>
                  </div>

                  <p className="text-xs text-gray-500 font-medium italic">"{rev.comment}"</p>
                  
                  {/* Owner reply */}
                  {rev.reply && (
                    <div className="p-3 bg-gray-50 border-l-2 border-[#242428] rounded-r-[8px] text-[11px] text-gray-600 space-y-0.5">
                      <span className="font-bold text-[#242428] uppercase tracking-wide text-[8.5px] block font-mono">Response from owner</span>
                      <p>"{rev.reply}"</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* GEOLOCATION MAP PREVIEW MAP */}
          <div className="bg-white border border-[#E5E5E5] rounded-[20px] p-6 shadow-sm space-y-4">
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-gray-400 font-mono block">Geographical Location</span>
            
            <div className="h-56 bg-gray-100 border border-gray-150 rounded-[12px] relative overflow-hidden select-none flex items-center justify-center">
              {/* Map grid lines */}
              <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:16px_16px]" />
              <MapPin className="h-10 w-10 text-red-500 drop-shadow animate-bounce" />
              
              <div className="absolute bottom-4 right-4 bg-[#242428] text-white px-3 py-1.5 rounded text-[9.5px] font-mono border border-white/10 uppercase tracking-widest font-bold">
                Map View
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-sans text-gray-600 leading-relaxed text-left">
              <div>
                <span className="text-[8.5px] font-bold text-gray-400 uppercase font-mono block mb-0.5">Gym Station Address</span>
                <strong className="text-[#242428]">Plot 12, Phase 3, Okhla Industrial Area, Delhi</strong>
              </div>
              <div>
                <span className="text-[8.5px] font-bold text-gray-400 uppercase font-mono block mb-0.5">Parking availability</span>
                <strong className="text-[#242428]">Free basement valet parking</strong>
              </div>
              <div>
                <span className="text-[8.5px] font-bold text-gray-400 uppercase font-mono block mb-0.5">Nearby Landmarks</span>
                <strong className="text-[#242428]">Next to Crowne Plaza Hotel complex</strong>
              </div>
            </div>
          </div>

        </div>

        {/* RIGHT COLUMN: AI recommendations, timing, similar gyms (4/12 span) */}
        <div className="lg:col-span-4 space-y-8 text-left">
          
          {/* AI INSIGHT HIGHLIGHT */}
          <div className="bg-[#242428] text-white rounded-[24px] p-6 shadow-sm border border-white/5 relative overflow-hidden">
            <div className="absolute -bottom-20 -right-20 w-44 h-44 bg-white/5 rounded-full pointer-events-none" />
            
            <div className="space-y-4 relative z-10 font-sans">
              <div className="flex items-center space-x-2 text-[#FF6B35] font-mono text-[9px] font-extrabold uppercase tracking-widest">
                <Sparkles className="h-3.5 w-3.5 animate-pulse" />
                <span>Coach Compatibility Analysis</span>
              </div>

              <h4 className="text-2xl font-black uppercase font-heading tracking-tight leading-none">
                AI Coach Insight
              </h4>

              <div className="p-3.5 bg-white/5 border border-white/10 rounded-[10px] space-y-2 text-xs">
                <div className="font-bold text-[#FF6B35] flex items-center space-x-1 uppercase text-[9.5px]">
                  <Users className="h-3.5 w-3.5" />
                  <span>95% Matching Score</span>
                </div>
                <p className="text-[11px] text-gray-300 leading-relaxed">
                  "This gym matches 95% of your workout preferences (cardio splits, free weights, high rating scores) and is located only 1.2 km away."
                </p>
              </div>

              <button 
                onClick={() => alert("Matching trainer matches configured.")}
                className="w-full bg-[#FF6B35] hover:bg-white text-[#242428] font-heading text-[10px] font-bold uppercase tracking-widest h-10 rounded-[6px] transition-colors"
              >
                Match Partners Here
              </button>
            </div>
          </div>

          {/* OPERATING HOURS TIMER */}
          <div className="bg-white border border-[#E5E5E5] rounded-[24px] p-5 shadow-sm space-y-4">
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-gray-400 font-mono block">Operating Hours Schedule</span>
            
            <div className="space-y-2.5 text-xs text-gray-600 font-mono">
              {[
                { day: 'Monday - Friday', time: '05:00 AM - 11:00 PM', active: true },
                { day: 'Saturday', time: '06:00 AM - 10:00 PM', active: false },
                { day: 'Sunday', time: '07:00 AM - 04:00 PM', active: false }
              ].map((item, idx) => (
                <div key={idx} className={`flex justify-between items-center py-2 border-b border-gray-50 last:border-b-0 ${
                  item.active ? 'text-[#242428] font-bold' : ''
                }`}>
                  <span className="font-sans">{item.day}</span>
                  <span>{item.time}</span>
                </div>
              ))}
            </div>
          </div>

          {/* SIMILAR GYMS NEARBY */}
          <div className="bg-white border border-[#E5E5E5] rounded-[24px] p-5 shadow-sm space-y-3.5">
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-gray-400 font-mono block">Similar Gyms Nearby</span>
            
            <div className="space-y-3">
              {[
                { name: 'Ozone Gym Station', dist: '3.5 km', price: '₹3,200', img: 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&w=150&q=80' },
                { name: 'Iron Temple CrossFit', dist: '4.1 km', price: '₹1,999', img: 'https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?auto=format&fit=crop&w=150&q=80' }
              ].map((g, idx) => (
                <div key={idx} className="flex items-center space-x-3 p-1 rounded-[10px] hover:bg-gray-50 transition-colors cursor-pointer">
                  <img src={g.img} alt={g.name} className="h-10 w-10 rounded-[8px] object-cover border border-gray-200" />
                  <div className="space-y-0.5 text-xs text-left">
                    <div className="font-bold text-[#242428]">{g.name}</div>
                    <div className="text-[9.5px] text-gray-400">{g.dist} away &bull; {g.price}/mo</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

      {/* 3. BOTTOM BANNER CTA BANNER */}
      <div className="mt-12 bg-white border border-[#E5E5E5] rounded-[24px] p-8 text-left shadow-sm relative overflow-hidden">
        <div className="absolute -top-32 -left-32 w-72 h-72 border border-black/5 rounded-full pointer-events-none" />
        
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 relative z-10">
          <div className="space-y-1 font-sans">
            <span className="text-[8.5px] font-extrabold uppercase tracking-widest text-[#242428] font-mono block">Transformation Split</span>
            <p className="font-heading text-3xl uppercase tracking-wide leading-none text-[#242428]">
              Ready to begin your transformation?
            </p>
            <p className="text-[10px] text-gray-400">Lock in your slots at Alpha Gym today. Free trial session ends soon.</p>
          </div>

          <div className="flex space-x-3 text-[10px] font-heading font-bold uppercase tracking-widest w-full md:w-auto">
            <button 
              onClick={() => alert("Free trial session coupons activated.")}
              className="w-1/2 md:w-36 border border-[#E5E5E5] hover:border-black text-[#242428] h-11 rounded-[6px] transition-colors bg-white cursor-pointer"
            >
              Book Trial
            </button>
            <button 
              onClick={() => alert("Success: Payment gateway loaded.")}
              className="w-1/2 md:w-44 bg-[#FF6B35] hover:bg-[#E85C27] text-white border border-[#FF6B35] hover:border-[#E85C27] h-11 rounded-[6px] transition-colors cursor-pointer"
            >
              Join Plan Now
            </button>
          </div>
        </div>
      </div>

    </div>
  );
};

export default GymDetails;
