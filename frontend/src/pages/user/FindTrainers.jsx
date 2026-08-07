import React, { useState } from 'react';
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
  Globe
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

  // Mock trainers database
  const trainersList = [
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
    },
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
                          tr.skills.some(s => s.toLowerCase().includes(searchQuery.toLowerCase())) ||
                          tr.gym.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSpec = selectedSpecFilter === 'all' || tr.specialization === selectedSpecFilter;
    const matchesExp = selectedExpFilter === 'all' || 
                       (selectedExpFilter === '0-2' && parseInt(tr.experience) <= 2) ||
                       (selectedExpFilter === '3-5' && parseInt(tr.experience) >= 3 && parseInt(tr.experience) <= 5) ||
                       (selectedExpFilter === '5+' && parseInt(tr.experience) >= 5);
    const matchesOnline = !onlineCoachingOnly || tr.online;
    return matchesSearch && matchesSpec && matchesExp && matchesOnline;
  });

  const handleClearFilters = () => {
    setSearchQuery('');
    setSelectedSpecFilter('all');
    setSelectedExpFilter('all');
    setSelectedGender('any');
    setOnlineCoachingOnly(false);
    setIsEmptyState(false);
  };

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#242428] font-sans selection:bg-[#FF6B35] selection:text-[#242428] pb-12">
      
      {/* HEADER SECTION */}
      <div className="mb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="text-left">
          <h2 className="text-5xl font-black tracking-tight uppercase font-heading text-[#242428] leading-none">
            Find Trainers
          </h2>
          <p className="text-xs text-gray-500 font-medium tracking-wide mt-1">
            Connect with certified trainers who match your fitness goals.
          </p>
        </div>

        {/* Action triggers */}
        <div className="flex items-center space-x-2 text-[10px] font-heading font-bold uppercase tracking-widest w-full md:w-auto shrink-0 pb-1 md:pb-0 overflow-x-auto">
          <button 
            onClick={handleClearFilters}
            className="flex items-center space-x-1.5 border border-[#E5E5E5] hover:border-black text-[#242428] bg-white h-9 px-3.5 rounded-[6px] transition-colors shrink-0 cursor-pointer"
          >
            <span>Reset Filters</span>
          </button>
          
          <button 
            onClick={() => setIsEmptyState(!isEmptyState)}
            className="flex items-center space-x-1.5 border border-dashed border-[#E5E5E5] hover:border-black text-gray-400 hover:text-black bg-white h-9 px-3.5 rounded-[6px] transition-colors shrink-0"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            <span>Toggle Empty State</span>
          </button>
        </div>
      </div>

      {/* TOP SEARCH & FILTERS BOX */}
      <div className="bg-white border border-[#E5E5E5] rounded-[20px] p-5 shadow-sm space-y-4 mb-8 text-left">
        <div className="flex flex-col lg:flex-row gap-4">
          
          {/* Trainer name & skills search */}
          <div className="relative flex-grow">
            <Search className="absolute left-3 top-2.5 h-4.5 w-4.5 text-gray-400" />
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by Trainer Name, Skills (Hypertrophy, Yoga, Olympic)..."
              className="w-full border border-[#E5E5E5] rounded-[6px] h-10 pl-10 pr-3 text-xs bg-white outline-none focus:border-black font-semibold"
            />
          </div>

          {/* Experience Filter dropdown */}
          <div className="flex items-center space-x-3 text-xs shrink-0 font-sans">
            <div className="flex items-center space-x-1">
              <Briefcase className="h-4 w-4 text-gray-400" />
              <span className="text-[9px] font-bold uppercase tracking-wider text-gray-400 font-mono">Experience:</span>
            </div>
            
            <select
              value={selectedExpFilter}
              onChange={(e) => setSelectedExpFilter(e.target.value)}
              className="border border-[#E5E5E5] rounded-[6px] bg-white text-xs h-10 px-3.5 outline-none focus:border-black font-semibold cursor-pointer"
            >
              <option value="all">Any Experience</option>
              <option value="0-2">0–2 Years</option>
              <option value="3-5">3–5 Years</option>
              <option value="5+">5+ Years</option>
            </select>
          </div>

          {/* Online coaching check switch */}
          <button
            onClick={() => setOnlineCoachingOnly(!onlineCoachingOnly)}
            className={`flex items-center space-x-2 border rounded-[6px] h-10 px-4 text-xs font-semibold transition-colors cursor-pointer shrink-0 ${
              onlineCoachingOnly ? 'bg-[#242428] border-[#242428] text-white' : 'border-[#E5E5E5] bg-white text-gray-500 hover:border-black'
            }`}
          >
            <Clock className="h-4 w-4" />
            <span>Online Coaching Only</span>
          </button>

        </div>

        {/* Specializations Quick selectors */}
        <div className="flex flex-wrap gap-2 text-[9px] font-heading font-bold uppercase tracking-wider border-t border-gray-100 pt-4 shrink-0">
          {[
            { id: 'all', label: 'All Specializations' },
            { id: 'muscle', label: 'Muscle Building' },
            { id: 'weightloss', label: 'Weight Loss' },
            { id: 'crossfit', label: 'CrossFit splits' },
            { id: 'yoga', label: 'Yoga & Pilates' }
          ].map((tag) => (
            <button
              key={tag.id}
              onClick={() => setSelectedSpecFilter(tag.id)}
              className={`px-3.5 py-2 rounded-full border transition-colors cursor-pointer ${
                selectedSpecFilter === tag.id
                  ? 'border-[#242428] bg-[#242428] text-white'
                  : 'border-[#E5E5E5] bg-white text-gray-500 hover:border-black'
              }`}
            >
              {tag.label}
            </button>
          ))}
        </div>
      </div>

      {isEmptyState || filteredTrainers.length === 0 ? (
        /* EMPTY STATE SCREEN */
        <div className="bg-white border border-[#E5E5E5] rounded-[24px] p-12 text-center shadow-sm max-w-lg mx-auto space-y-6">
          <div className="h-20 w-20 rounded-full bg-gray-50 border-2 border-dashed border-[#E5E5E5] flex items-center justify-center mx-auto text-3xl">
            🤝
          </div>
          <div className="space-y-1.5 text-center">
            <h3 className="text-2xl font-bold tracking-tight text-[#242428]">No Trainers Found</h3>
            <p className="text-xs text-gray-500 max-w-xs mx-auto leading-relaxed">
              We couldn't locate any certified fitness coaches matching your criteria filters.
            </p>
          </div>
          <button 
            onClick={handleClearFilters}
            className="bg-[#FF6B35] hover:bg-[#E85C27] text-white border border-[#FF6B35] hover:border-[#E85C27] font-heading text-[10px] font-bold uppercase tracking-widest px-6 py-3 rounded-[6px] transition-colors cursor-pointer"
          >
            Clear Filters
          </button>
        </div>
      ) : (
        /* DISCOVER PANELS GRID */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT COLUMN: Featured banner, grids gallery list (8/12 span) */}
          <div className="lg:col-span-8 space-y-8 text-left">
            
            {/* FEATURED TRAINER (Large Premium Card) */}
            {filteredTrainers.length > 0 && filteredTrainers[0].featured && (
              <div className="space-y-3.5">
                <h4 className="text-xl font-heading font-black tracking-widest text-[#242428] uppercase">Featured Coach</h4>
                
                <div className="bg-white border border-[#E5E5E5] rounded-[24px] overflow-hidden shadow-sm hover:border-black transition-colors relative group">
                  
                  {/* Card split */}
                  <div className="flex flex-col md:flex-row items-stretch">
                    
                    {/* Image block */}
                    <div className="w-full md:w-[280px] relative overflow-hidden border-r border-gray-150 aspect-square md:aspect-auto">
                      <img 
                        src={filteredTrainers[0].img} 
                        alt={filteredTrainers[0].name} 
                        className="h-full w-full object-cover group-hover:scale-102 transition-transform duration-300"
                      />
                      <span className="absolute top-4 left-4 bg-[#FF6B35] text-[#242428] border border-black/5 font-mono text-[8.5px] font-extrabold px-3 py-1 rounded-full flex items-center space-x-1 shadow-sm">
                        <ShieldCheck className="h-3.5 w-3.5 text-[#242428]" />
                        <span>VERIFIED COACH</span>
                      </span>
                    </div>

                    {/* Details block */}
                    <div className="p-6 flex-grow flex flex-col justify-between space-y-4">
                      
                      <div className="space-y-1.5">
                        <div className="flex justify-between items-start">
                          <div>
                            <h3 className="text-2xl font-bold tracking-tight text-[#242428]">{filteredTrainers[0].name}</h3>
                            <p className="text-[10px] text-gray-400 font-semibold uppercase tracking-wider mt-0.5">
                              {filteredTrainers[0].experience} Experience &bull; {filteredTrainers[0].gym}
                            </p>
                          </div>

                          <div className="flex items-center space-x-1 text-amber-500 font-black text-xs bg-gray-50 border border-gray-150 rounded-[8px] px-2.5 py-1">
                            <Star className="h-4 w-4 fill-current" />
                            <span>{filteredTrainers[0].rating}</span>
                          </div>
                        </div>

                        <div className="flex items-center space-x-3 text-xs text-gray-500 font-sans">
                          <span className="flex items-center space-x-1">
                            <Globe className="h-3.5 w-3.5 text-gray-400" />
                            <span>Speaks: {filteredTrainers[0].languages}</span>
                          </span>
                        </div>
                      </div>

                      {/* Skills checklist tags */}
                      <div className="flex flex-wrap gap-1.5 text-[8.5px] font-heading font-bold uppercase tracking-wider border-t border-b border-gray-100 py-3">
                        {filteredTrainers[0].skills.map((s, idx) => (
                          <span key={idx} className="bg-gray-50 border border-gray-200 text-gray-400 px-3 py-1 rounded-full flex items-center space-x-1">
                            <Check className="h-3 w-3 text-emerald-500" />
                            <span>{s}</span>
                          </span>
                        ))}
                      </div>

                      {/* Footer Actions */}
                      <div className="flex items-center justify-between pt-1">
                        <div>
                          <span className="text-[8.5px] font-extrabold text-gray-400 uppercase font-mono block">Pricing Rate</span>
                          <div className="text-xl font-bold text-[#242428]">{filteredTrainers[0].price} <span className="text-xs font-normal text-gray-400">/ session</span></div>
                        </div>

                        <div className="flex space-x-2 text-[10px] font-heading font-bold uppercase tracking-widest">
                          <button 
                            onClick={() => navigate('/user/partner-profile')}
                            className="border border-[#E5E5E5] hover:border-black text-[#242428] h-10 px-4 rounded-[6px] transition-colors bg-white cursor-pointer"
                          >
                            View Profile
                          </button>
                          
                          <button 
                            onClick={() => alert("Trainer session booking slot success!")}
                            className="bg-[#FF6B35] hover:bg-[#E85C27] text-white border border-[#FF6B35] hover:border-[#E85C27] h-10 px-5.5 rounded-[6px] transition-colors cursor-pointer"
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
                  <div key={tr.id} onClick={() => navigate('/user/partner-profile')} className="bg-white border border-[#E5E5E5] rounded-[20px] overflow-hidden shadow-sm hover:border-black transition-colors flex flex-col group cursor-pointer">
                    
                    {/* Photo frame */}
                    <div className="h-48 relative overflow-hidden border-b border-gray-150 shrink-0">
                      <img src={tr.img} alt={tr.name} className="h-full w-full object-cover group-hover:scale-102 transition-transform duration-300" />
                      
                      <span className="absolute top-3 left-3 bg-[#FF6B35] text-[#242428] border border-black/5 font-mono text-[7.5px] font-extrabold px-2 py-0.5 rounded-full flex items-center space-x-1 shadow-sm">
                        <ShieldCheck className="h-3 w-3 text-[#242428]" />
                        <span>VERIFIED</span>
                      </span>

                      {tr.online && (
                        <span className="absolute bottom-3 right-3 bg-emerald-50 text-emerald-600 font-mono text-[7.5px] font-extrabold px-2 py-0.5 rounded-full shadow-sm">
                          ONLINE PT
                        </span>
                      )}
                    </div>

                    {/* Content Details */}
                    <div className="p-4 flex-grow flex flex-col justify-between space-y-4 text-left">
                      
                      <div className="space-y-1">
                        <div className="flex justify-between items-start gap-1">
                          <h5 className="font-bold text-[#242428] text-base leading-tight">{tr.name}</h5>
                          <div className="flex items-center space-x-0.5 text-amber-500 font-bold shrink-0 text-[11px]">
                            <Star className="h-3 w-3 fill-current" />
                            <span>{tr.rating}</span>
                          </div>
                        </div>
                        <p className="text-[10px] text-gray-400 font-semibold uppercase tracking-wider">
                          {tr.experience} Experience &bull; {tr.gym}
                        </p>
                      </div>

                      {/* Small tags list */}
                      <div className="flex flex-wrap gap-1.5 text-[7.5px] font-heading font-bold uppercase tracking-wider">
                        {tr.skills.map((s, i) => (
                          <span key={i} className="bg-gray-50 border border-gray-150 text-gray-400 px-2 py-1 rounded">
                            {s}
                          </span>
                        ))}
                      </div>

                      {/* Footer prices */}
                      <div className="flex items-center justify-between border-t border-gray-100 pt-3.5">
                        <div>
                          <div className="text-sm font-bold text-[#242428]">{tr.price} <span className="text-[10px] font-normal text-gray-400">/ session</span></div>
                        </div>

                        <div className="flex space-x-1.5 text-[9px] font-heading font-bold uppercase tracking-wider">
                          <button 
                            onClick={() => navigate('/user/partner-profile')}
                            className="border border-[#E5E5E5] hover:border-black text-[#242428] h-8 px-3 rounded-[4px] transition-colors"
                          >
                            Profile
                          </button>
                          <button 
                            onClick={() => alert(`Booking request sent to Coach ${tr.name}!`)}
                            className="bg-[#FF6B35] hover:bg-[#E85C27] text-white border border-[#FF6B35] hover:border-[#E85C27] h-8 px-3 rounded-[4px] transition-colors"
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

          {/* RIGHT COLUMN: AI recommendation card, Recently viewed test sheets (4/12 span) */}
          <div className="lg:col-span-4 space-y-8 text-left">
            
            {/* AI RECOMMENDATION COACH CARD */}
            <div className="bg-[#242428] text-white rounded-[24px] p-6 shadow-sm border border-white/5 relative overflow-hidden">
              <div className="absolute -bottom-20 -right-20 w-44 h-44 bg-white/5 rounded-full pointer-events-none" />
              
              <div className="space-y-4 relative z-10 font-sans">
                <div className="flex items-center space-x-2 text-[#FF6B35] font-mono text-[9px] font-extrabold uppercase tracking-widest">
                  <Sparkles className="h-3.5 w-3.5 animate-pulse" />
                  <span>Coach Compatibility Match</span>
                </div>

                <h4 className="text-2xl font-black uppercase font-heading tracking-tight leading-none">
                  Recommended Trainer
                </h4>

                <div className="p-3.5 bg-white/5 border border-white/10 rounded-[10px] space-y-2 text-xs">
                  <div className="font-bold text-[#FF6B35] flex items-center justify-between">
                    <span className="uppercase tracking-wide text-[10px]">Aryan Kumar</span>
                    <span className="font-mono text-[9px]">Gold's Gym Okhla</span>
                  </div>
                  <p className="text-[11px] text-gray-300 leading-relaxed">
                    "This trainer matches your active workout goal (muscle building splits), preferred timing slot (evening 6:30 PM), and intermediate experience tier."
                  </p>
                </div>

                <button 
                  onClick={() => navigate('/user/partner-profile')}
                  className="w-full bg-[#FF6B35] hover:bg-white text-[#242428] font-heading text-[10px] font-bold uppercase tracking-widest h-10 rounded-[6px] transition-colors"
                >
                  View Recommendation
                </button>
              </div>
            </div>

            {/* RECENTLY VIEWED SCROLL PANEL */}
            <div className="bg-white border border-[#E5E5E5] rounded-[24px] p-5 shadow-sm space-y-3.5">
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-gray-400 font-mono block">Recently Viewed Coaches</span>
              
              <div className="space-y-3">
                {recentlyViewed.map((view, idx) => (
                  <div key={idx} className="flex items-center space-x-3 p-1 rounded-[10px] hover:bg-gray-50 transition-colors cursor-pointer">
                    <img src={view.img} alt={view.name} className="h-10 w-10 rounded-[8px] object-cover border border-gray-200" />
                    <div className="space-y-0.5 text-xs text-left">
                      <div className="font-bold text-[#242428]">{view.name}</div>
                      <div className="text-[9.5px] text-gray-400">{view.spec}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* CLIENT SUCCESS STORY BANNER */}
            <div className="bg-[#242428] text-white rounded-[24px] p-6 text-left shadow-sm relative overflow-hidden">
              <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-white/5 rounded-full pointer-events-none" />
              
              <div className="space-y-3.5 relative z-10 font-sans">
                <span className="text-[8.5px] font-extrabold uppercase tracking-widest text-[#FF6B35] font-mono block">Transformation Success</span>
                <h4 className="font-heading text-xl uppercase tracking-wide leading-snug">
                  "Lost 12kg of fat and added significant muscle under Coach Aryan's 12-week powerbuilding guidance."
                </h4>
                <div className="text-[9.5px] text-gray-400 uppercase tracking-widest font-mono font-bold">&mdash; Vikram, Okhla Member</div>
              </div>
            </div>

          </div>

        </div>
      )}

    </div>
  );
};

export default FindTrainers;
