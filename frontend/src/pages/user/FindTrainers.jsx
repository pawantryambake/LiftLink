import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import { 
  Sparkles, 
  MapPin, 
  Star, 
  Search, 
  ChevronRight, 
  Award, 
  ShieldCheck, 
  Clock, 
  Check, 
  RefreshCw,
  Briefcase,
  Globe,
  CheckCircle,
  X,
  Calendar,
  UserCheck
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const FindTrainers = () => {
  const navigate = useNavigate();

  // State variables for search & filter triggers
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSpecFilter, setSelectedSpecFilter] = useState('all');
  const [selectedExpFilter, setSelectedExpFilter] = useState('all');
  const [selectedGender, setSelectedGender] = useState('any');
  const [onlineCoachingOnly, setOnlineCoachingOnly] = useState(false);
  const [isEmptyState, setIsEmptyState] = useState(false);

  // Booking Modal & Toast State
  const [isBookModalOpen, setIsBookModalOpen] = useState(false);
  const [bookingTrainer, setBookingTrainer] = useState(null);
  const [toastMessage, setToastMessage] = useState(null);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  // Trainers database state
  const [trainersList, setTrainersList] = useState([
    {
      id: 1,
      name: 'Aryan Kumar',
      experience: '6 Years',
      rating: 4.9,
      sessionsCompleted: 450,
      price: '₹800',
      gym: "Gold's Gym, Okhla",
      specialization: 'muscle',
      languages: 'English, Hindi',
      online: true,
      skills: ['Powerlifting', 'Hypertrophy', 'Kettlebell'],
      img: 'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?auto=format&fit=crop&w=300&h=300&q=80',
      featured: true
    }
  ]);

  useEffect(() => {
    async function loadTrainers() {
      try {
        const res = await api.get('/trainers');
        if (res && res.success && Array.isArray(res.data) && res.data.length > 0) {
          const apiTrainers = res.data.map((t, idx) => ({
            id: t._id,
            name: t.name || t.user?.name || 'Coach',
            experience: `${t.experienceYears || 5} Years`,
            rating: t.rating || 4.9,
            sessionsCompleted: t.totalSessions || 150,
            price: `₹${t.hourlyRate || 800}`,
            gym: t.gym?.name || 'Partner Gym',
            specialization: 'muscle',
            languages: 'English, Hindi',
            online: true,
            skills: t.specializations || ['Strength', 'Nutrition'],
            img: t.user?.avatar || 'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?auto=format&fit=crop&w=300&h=300&q=80',
            featured: idx === 0
          }));
          setTrainersList(apiTrainers);
        }
      } catch (err) {
        console.error('Failed to load trainers from API:', err);
      }
    }
    loadTrainers();
  }, []);

  const fallbackTrainers = [
    {
      id: 2,
      name: 'Ananya Sen',
      experience: '5 Years',
      rating: 4.8,
      sessionsCompleted: 320,
      price: '₹750',
      gym: 'Ozone Gym, Saket',
      specialization: 'yoga',
      languages: 'English, Bengali',
      online: true,
      skills: ['Ashtanga Yoga', 'Pilates', 'Flexibility'],
      img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=300&h=300&q=80',
      featured: false
    },
    {
      id: 3,
      name: 'Rohan Malhotra',
      experience: '8 Years',
      rating: 4.9,
      sessionsCompleted: 680,
      price: '₹1,000',
      gym: 'Alpha Power Fitness',
      specialization: 'crossfit',
      languages: 'English, Punjabi',
      online: false,
      skills: ['Olympic Lifting', 'Calisthenics', 'Mobility'],
      img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&h=300&q=80',
      featured: false
    },
    {
      id: 4,
      name: 'Neha Sharma',
      experience: '3 Years',
      rating: 4.7,
      sessionsCompleted: 180,
      price: '₹600',
      gym: 'Home Training Delhi',
      specialization: 'weightloss',
      languages: 'Hindi',
      online: true,
      skills: ['HIIT Splits', 'Keto Coaching', 'Cardio Intervals'],
      img: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&h=300&q=80',
      featured: false
    }
  ];

  // Recently viewed trainers
  const recentlyViewed = [
    { name: 'Ananya Sen', spec: 'Yoga & Pilates', img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&h=120&q=80' },
    { name: 'Rohan Malhotra', spec: 'CrossFit Coach', img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&h=120&q=80' }
  ];

  // Filter calculations
  const filteredTrainers = trainersList.filter(tr => {
    const matchesSearch = tr.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          tr.gym.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSpec = selectedSpecFilter === 'all' || tr.specialization === selectedSpecFilter;
    const matchesOnline = !onlineCoachingOnly || tr.online;
    return matchesSearch && matchesSpec && matchesOnline;
  });

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedSpecFilter('all');
    setSelectedExpFilter('all');
    setSelectedGender('any');
    setOnlineCoachingOnly(false);
    setIsEmptyState(false);
  };

  const handleStartBooking = (trainer, e) => {
    e.stopPropagation();
    setBookingTrainer(trainer);
    setIsBookModalOpen(true);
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
          <h2 className="text-5xl font-black tracking-tight uppercase font-heading text-[#242428] leading-none">
            Find Trainers
          </h2>
          <p className="text-xs text-gray-500 font-medium tracking-wide mt-1">
            Connect with verified personal trainers & certified coaches.
          </p>
        </div>

        {/* Action controls */}
        <div className="flex items-center space-x-2 text-[10px] font-heading font-bold uppercase tracking-widest w-full md:w-auto shrink-0 pb-1 md:pb-0 overflow-x-auto">
          <button 
            onClick={() => setIsEmptyState(!isEmptyState)}
            className="flex items-center space-x-1.5 border border-dashed border-[#E5E5E5] hover:border-black text-gray-500 hover:text-black bg-white h-9 px-3.5 rounded-[12px] transition-colors shrink-0 cursor-pointer"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            <span>Toggle Empty State</span>
          </button>
        </div>
      </div>

      {/* TOP SEARCH & FILTER BAR */}
      <div className="bg-white border border-[#E5E5E5] rounded-[12px] p-5 shadow-sm space-y-4 mb-8 text-left">
        <div className="flex flex-col lg:flex-row gap-4">
          
          {/* Main search bar */}
          <div className="relative flex-grow">
            <Search className="absolute left-3 top-2.5 h-4.5 w-4.5 text-gray-400" />
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by Trainer Name, Gym, Specialization..."
              className="w-full border border-[#E5E5E5] rounded-[12px] h-10 pl-10 pr-3 text-xs bg-white outline-none focus:border-black font-semibold"
            />
          </div>

          {/* Online coaching switch toggle */}
          <button
            onClick={() => setOnlineCoachingOnly(!onlineCoachingOnly)}
            className={`flex items-center space-x-2 border rounded-[12px] h-10 px-4 text-xs font-semibold transition-colors cursor-pointer shrink-0 ${
              onlineCoachingOnly ? 'bg-[#FF6B35] border-[#FF6B35] text-white' : 'border-[#E5E5E5] bg-white text-gray-600 hover:border-black'
            }`}
          >
            <Globe className="h-4 w-4" />
            <span>Online Coaching Only</span>
          </button>

        </div>

        {/* Specialization Filter List */}
        <div className="flex flex-wrap gap-2 text-[9px] font-heading font-bold uppercase tracking-wider border-t border-gray-100 pt-4 shrink-0">
          {[
            { id: 'all', label: 'All Specializations' },
            { id: 'muscle', label: 'Hypertrophy & Strength' },
            { id: 'yoga', label: 'Yoga & Pilates' },
            { id: 'crossfit', label: 'CrossFit & Conditioning' },
            { id: 'weightloss', label: 'Weight Loss & Fat Burn' }
          ].map((tag) => (
            <button
              key={tag.id}
              onClick={() => setSelectedSpecFilter(tag.id)}
              className={`px-3.5 py-1.5 rounded-[6px] border transition-colors cursor-pointer ${
                selectedSpecFilter === tag.id
                  ? 'border-[#FF6B35] bg-[#FF6B35] text-white'
                  : 'border-[#E5E5E5] bg-white text-gray-600 hover:border-black'
              }`}
            >
              {tag.label}
            </button>
          ))}
        </div>
      </div>

      {isEmptyState || filteredTrainers.length === 0 ? (
        /* EMPTY STATE SCREEN */
        <div className="bg-white border border-[#E5E5E5] rounded-[12px] p-12 text-center shadow-sm max-w-lg mx-auto space-y-6">
          <div className="h-20 w-20 rounded-full bg-gray-50 border-2 border-dashed border-[#E5E5E5] flex items-center justify-center mx-auto text-3xl">
            🤝
          </div>
          <div className="space-y-1.5 text-center">
            <h3 className="text-2xl font-bold tracking-tight text-[#242428]">No Trainers Found</h3>
            <p className="text-xs text-gray-500 max-w-xs mx-auto leading-relaxed">
              We couldn't locate any verified coaches matching your filter criteria.
            </p>
          </div>
          <button 
            onClick={handleResetFilters}
            className="bg-[#FF6B35] hover:bg-[#E85C27] text-white border border-[#FF6B35] font-heading text-[10px] font-bold uppercase tracking-widest px-6 py-3 rounded-[12px] transition-colors cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        /* DISCOVER PANELS VIEW */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT COLUMN */}
          <div className="lg:col-span-8 space-y-8 text-left">
            
            {/* FEATURED TRAINER CARD */}
            {filteredTrainers.length > 0 && filteredTrainers[0].featured && (
              <div className="space-y-3.5">
                <h4 className="text-xl font-heading font-black tracking-widest text-[#242428] uppercase">Featured Coach</h4>
                
                <div className="bg-white border border-[#E5E5E5] rounded-[12px] overflow-hidden shadow-sm hover:border-black transition-colors relative group">
                  <div className="flex flex-col md:flex-row">
                    
                    <div className="w-full md:w-2/5 h-64 md:h-auto relative overflow-hidden border-b md:border-b-0 md:border-r border-gray-150 shrink-0">
                      <img 
                        src={filteredTrainers[0].img} 
                        alt={filteredTrainers[0].name} 
                        className="h-full w-full object-cover group-hover:scale-102 transition-transform duration-300"
                      />
                      
                      <span className="absolute top-4 left-4 bg-[#242428] text-[#FF6B35] border border-white/10 font-mono text-[8.5px] font-extrabold px-3 py-1 rounded-[6px] flex items-center space-x-1 shadow-sm">
                        <ShieldCheck className="h-3.5 w-3.5 text-[#FF6B35]" />
                        <span>TOP RATED PT</span>
                      </span>
                    </div>

                    <div className="p-6 w-full md:w-3/5 space-y-4 flex flex-col justify-between">
                      <div className="space-y-2">
                        <div className="flex justify-between items-start">
                          <div>
                            <h3 className="text-2xl font-bold tracking-tight text-[#242428]">{filteredTrainers[0].name}</h3>
                            <p className="text-[10px] text-gray-500 font-semibold uppercase tracking-wider mt-0.5">
                              {filteredTrainers[0].experience} Exp &bull; {filteredTrainers[0].gym}
                            </p>
                          </div>

                          <div className="flex items-center space-x-1.5 text-amber-500 font-black text-xs bg-gray-50 border border-[#E5E5E5] rounded-[6px] px-2.5 py-1">
                            <Star className="h-4 w-4 fill-current" />
                            <span>{filteredTrainers[0].rating} ({filteredTrainers[0].sessionsCompleted}+ sessions)</span>
                          </div>
                        </div>

                        <p className="text-xs text-gray-600 font-medium leading-relaxed font-sans">
                          Specialized in hypertrophy splits, strength periodization, and competitive body building prep.
                        </p>
                      </div>

                      <div className="flex flex-wrap gap-1.5 text-[8.5px] font-heading font-bold uppercase tracking-wider border-t border-b border-gray-100 py-3">
                        {filteredTrainers[0].skills.map((s, idx) => (
                          <span key={idx} className="bg-gray-50 border border-[#E5E5E5] text-gray-600 px-3 py-1 rounded-[6px] flex items-center space-x-1">
                            <Check className="h-3 w-3 text-emerald-600" />
                            <span>{s}</span>
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center justify-between pt-1">
                        <div>
                          <span className="text-[8.5px] font-extrabold text-gray-400 uppercase font-mono block">Pricing Rate</span>
                          <div className="text-xl font-bold text-[#242428]">{filteredTrainers[0].price} <span className="text-xs font-normal text-gray-400">/ session</span></div>
                        </div>

                        <div className="flex space-x-2 text-[10px] font-heading font-bold uppercase tracking-widest">
                          <button 
                            onClick={() => navigate('/user/partner-profile')}
                            className="border border-[#E5E5E5] hover:border-black text-[#242428] h-10 px-4 rounded-[12px] transition-colors bg-white cursor-pointer"
                          >
                            View Profile
                          </button>
                          
                          <button 
                            onClick={(e) => handleStartBooking(filteredTrainers[0], e)}
                            className="bg-[#FF6B35] hover:bg-[#E85C27] text-white border border-[#FF6B35] h-10 px-5.5 rounded-[12px] transition-colors cursor-pointer"
                          >
                            Book Session
                          </button>
                        </div>
                      </div>

                    </div>

                  </div>
                </div>
              </div>
            )}

            {/* TRAINERS GRID CARD LIST */}
            <div className="space-y-4">
              <h4 className="text-xl font-heading font-black tracking-widest text-[#242428] uppercase">Verified Gym Coaches</h4>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredTrainers.map((tr) => (
                  <div key={tr.id} onClick={() => navigate('/user/partner-profile')} className="bg-white border border-[#E5E5E5] rounded-[12px] overflow-hidden shadow-sm hover:border-black transition-colors flex flex-col group cursor-pointer">
                    
                    <div className="h-48 relative overflow-hidden border-b border-gray-150 shrink-0">
                      <img src={tr.img} alt={tr.name} className="h-full w-full object-cover group-hover:scale-102 transition-transform duration-300" />
                      
                      <span className="absolute top-3 left-3 bg-[#242428] text-[#FF6B35] border border-white/10 font-mono text-[7.5px] font-extrabold px-2 py-0.5 rounded-[6px] flex items-center space-x-1 shadow-sm">
                        <ShieldCheck className="h-3 w-3 text-[#FF6B35]" />
                        <span>VERIFIED</span>
                      </span>

                      {tr.online && (
                        <span className="absolute bottom-3 right-3 bg-emerald-50 text-emerald-700 font-mono text-[7.5px] font-extrabold px-2 py-0.5 rounded-[6px] shadow-sm border border-emerald-200">
                          ONLINE PT
                        </span>
                      )}
                    </div>

                    <div className="p-4 flex-grow flex flex-col justify-between space-y-4 text-left">
                      
                      <div className="space-y-1">
                        <div className="flex justify-between items-start gap-1">
                          <h5 className="font-bold text-[#242428] text-base leading-tight">{tr.name}</h5>
                          <div className="flex items-center space-x-0.5 text-amber-500 font-bold shrink-0 text-[11px]">
                            <Star className="h-3 w-3 fill-current" />
                            <span>{tr.rating}</span>
                          </div>
                        </div>
                        <p className="text-[10px] text-gray-500 font-semibold uppercase tracking-wider">
                          {tr.experience} Experience &bull; {tr.gym}
                        </p>
                      </div>

                      <div className="flex flex-wrap gap-1.5 text-[7.5px] font-heading font-bold uppercase tracking-wider">
                        {tr.skills.map((s, i) => (
                          <span key={i} className="bg-gray-50 border border-[#E5E5E5] text-gray-500 px-2 py-1 rounded-[6px]">
                            {s}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center justify-between border-t border-gray-100 pt-3.5">
                        <div>
                          <div className="text-sm font-bold text-[#242428]">{tr.price} <span className="text-[10px] font-normal text-gray-400">/ session</span></div>
                        </div>

                        <div className="flex space-x-1.5 text-[9px] font-heading font-bold uppercase tracking-wider">
                          <button 
                            onClick={() => navigate('/user/partner-profile')}
                            className="border border-[#E5E5E5] hover:border-black text-[#242428] h-8 px-3 rounded-[12px] transition-colors cursor-pointer"
                          >
                            Profile
                          </button>
                          <button 
                            onClick={(e) => handleStartBooking(tr, e)}
                            className="bg-[#FF6B35] hover:bg-[#E85C27] text-white border border-[#FF6B35] h-8 px-3 rounded-[12px] transition-colors cursor-pointer"
                          >
                            Book Now
                          </button>
                        </div>
                      </div>

                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* RIGHT COLUMN */}
          <div className="lg:col-span-4 space-y-8 text-left">
            
            {/* AI RECOMMENDATION COACH CARD */}
            <div className="bg-[#242428] text-white rounded-[12px] p-6 shadow-sm border border-[#E5E5E5] relative overflow-hidden">
              <div className="space-y-4 relative z-10 font-sans">
                <div className="flex items-center space-x-2 text-[#FF6B35] font-mono text-[9px] font-extrabold uppercase tracking-widest">
                  <Sparkles className="h-3.5 w-3.5 animate-pulse text-[#FF6B35]" />
                  <span>Coach Compatibility Match</span>
                </div>

                <h4 className="text-2xl font-black uppercase font-heading tracking-tight leading-none text-white">
                  Recommended Trainer
                </h4>

                <div className="p-3.5 bg-white/5 border border-white/10 rounded-[12px] space-y-2 text-xs">
                  <div className="font-bold text-[#FF6B35] flex items-center justify-between">
                    <span className="uppercase tracking-wide text-[10px]">Aryan Kumar</span>
                    <span className="font-mono text-[9px] text-gray-300">Gold's Gym Okhla</span>
                  </div>
                  <p className="text-[11px] text-gray-300 leading-relaxed">
                    "This trainer matches your active workout goal (muscle building splits), preferred timing slot (evening 6:30 PM), and intermediate experience tier."
                  </p>
                </div>

                <button 
                  onClick={() => navigate('/user/partner-profile')}
                  className="w-full bg-[#FF6B35] hover:bg-[#E85C27] text-white font-heading text-[10px] font-bold uppercase tracking-widest h-10 rounded-[12px] transition-colors cursor-pointer"
                >
                  View Recommendation
                </button>
              </div>
            </div>

            {/* RECENTLY VIEWED SCROLL PANEL */}
            <div className="bg-white border border-[#E5E5E5] rounded-[12px] p-5 shadow-sm space-y-3.5">
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-gray-400 font-mono block">Recently Viewed Coaches</span>
              
              <div className="space-y-3">
                {recentlyViewed.map((view, idx) => (
                  <div key={idx} onClick={() => navigate('/user/partner-profile')} className="flex items-center space-x-3 p-1.5 rounded-[12px] hover:bg-gray-50 transition-colors cursor-pointer">
                    <img src={view.img} alt={view.name} className="h-10 w-10 rounded-[6px] object-cover border border-[#E5E5E5]" />
                    <div className="space-y-0.5 text-xs text-left">
                      <div className="font-bold text-[#242428]">{view.name}</div>
                      <div className="text-[9.5px] text-gray-400">{view.spec}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* CLIENT SUCCESS STORY BANNER */}
            <div className="bg-[#242428] text-white rounded-[12px] p-6 text-left shadow-sm relative overflow-hidden border border-[#E5E5E5]">
              <div className="space-y-3.5 relative z-10 font-sans">
                <span className="text-[8.5px] font-extrabold uppercase tracking-widest text-[#FF6B35] font-mono block">Transformation Success</span>
                <h4 className="font-heading text-xl uppercase tracking-wide leading-snug text-white">
                  "Lost 12kg of fat and added significant muscle under Coach Aryan's 12-week powerbuilding guidance."
                </h4>
                <div className="text-[9.5px] text-gray-400 uppercase tracking-widest font-mono font-bold">&mdash; Vikram, Okhla Member</div>
              </div>
            </div>

          </div>

        </div>
      )}

      {/* TRAINER BOOKING SESSION MODAL */}
      {isBookModalOpen && bookingTrainer && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-xs" onClick={() => setIsBookModalOpen(false)} />
          
          <div className="bg-white border border-[#E5E5E5] rounded-[12px] max-w-md w-full p-6 relative z-10 shadow-lg text-left space-y-5 animate-in fade-in zoom-in-95 duration-200 font-sans">
            <div className="flex justify-between items-center border-b border-gray-150 pb-4">
              <div>
                <span className="text-[9px] font-mono font-bold uppercase tracking-widest text-gray-400 block">Personal Training Session</span>
                <h3 className="text-2xl font-black font-heading uppercase text-[#242428] leading-none">Coach {bookingTrainer.name}</h3>
              </div>
              <button 
                onClick={() => setIsBookModalOpen(false)}
                className="p-1.5 rounded-[6px] border border-[#E5E5E5] hover:border-black text-gray-500 hover:text-black transition-colors cursor-pointer"
              >
                <X className="h-4.5 w-4.5" />
              </button>
            </div>

            <div className="bg-gray-50 border border-[#E5E5E5] rounded-[12px] p-3.5 flex items-center space-x-3">
              <img src={bookingTrainer.img} alt={bookingTrainer.name} className="h-12 w-12 rounded-full object-cover border border-[#E5E5E5]" />
              <div className="text-xs">
                <div className="font-bold text-[#242428]">{bookingTrainer.name}</div>
                <div className="text-[10px] text-gray-500">{bookingTrainer.experience} Exp &bull; {bookingTrainer.gym}</div>
                <div className="text-emerald-700 font-bold font-mono text-[10.5px] mt-0.5">{bookingTrainer.price} per session</div>
              </div>
            </div>

            <div className="space-y-3 text-xs">
              <div className="space-y-1">
                <label className="text-[9px] font-mono font-bold uppercase tracking-wider text-gray-500 block">Session Date</label>
                <input 
                  type="date" 
                  defaultValue={new Date().toISOString().split('T')[0]}
                  className="w-full border border-[#E5E5E5] rounded-[12px] h-10 px-3 bg-white outline-none focus:border-black font-semibold"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[9px] font-mono font-bold uppercase tracking-wider text-gray-500 block">Time Slot</label>
                <select className="w-full border border-[#E5E5E5] rounded-[12px] h-10 px-3 bg-white outline-none focus:border-black font-semibold cursor-pointer">
                  <option>07:00 AM - 08:00 AM (Morning Peak)</option>
                  <option>06:00 PM - 07:00 PM (Evening Peak)</option>
                  <option>07:30 PM - 08:30 PM (Night Split)</option>
                </select>
              </div>
            </div>

            <button
              onClick={() => {
                setIsBookModalOpen(false);
                showToast(`Session request submitted to Coach ${bookingTrainer.name}!`);
              }}
              className="w-full bg-[#FF6B35] hover:bg-[#E85C27] text-white font-heading text-[11px] uppercase font-bold tracking-widest h-11 rounded-[12px] transition-colors cursor-pointer"
            >
              Confirm Session Booking ({bookingTrainer.price})
            </button>
          </div>
        </div>
      )}

    </div>
  );
};

export default FindTrainers;
