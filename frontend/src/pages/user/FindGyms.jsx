import React, { useState } from 'react';
import { 
  Sparkles, 
  MapPin, 
  Star, 
  Search, 
  ChevronRight, 
  Map, 
  ShieldCheck, 
  Clock, 
  Navigation, 
  Filter, 
  Check, 
  RefreshCw 
} from 'lucide-react';

import { useNavigate } from 'react-router-dom';

export const FindGyms = () => {
  const navigate = useNavigate();
  // State variables for search & filter triggers
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGoalFilter, setSelectedGoalFilter] = useState('all');
  const [openNowOnly, setOpenNowOnly] = useState(false);
  const [maxDistance, setMaxDistance] = useState('10');
  const [isEmptyState, setIsEmptyState] = useState(false);

  // Mock gyms database
  const gymsList = [
    {
      id: 1,
      name: 'Alpha Power Fitness',
      type: 'Premium Strength Center',
      distance: '1.2 km',
      rating: 4.9,
      reviewsCount: 142,
      price: '₹2,499',
      address: 'Plot 12, Phase 3, Okhla Industrial Area, New Delhi',
      img: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=600&q=80',
      open: true,
      openTime: '24 Hours',
      features: ['ac', 'parking', 'crossfit', 'strength', 'trainer'],
      featured: true
    },
    {
      id: 2,
      name: 'Ozone Gym Station',
      type: 'Gold Standard Health Club',
      distance: '3.5 km',
      rating: 4.7,
      reviewsCount: 98,
      price: '₹3,200',
      address: 'M-Block Market, Greater Kailash 2, New Delhi',
      img: 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&w=600&q=80',
      open: true,
      openTime: '06:00 AM - 10:00 PM',
      features: ['ac', 'parking', 'cardio', 'yoga', 'swimming-pool'],
      featured: false
    },
    {
      id: 3,
      name: 'Gold\'s Gym Okhla',
      type: 'Premium Bodybuilding Gym',
      distance: '2.0 km',
      rating: 4.8,
      reviewsCount: 310,
      price: '₹2,800',
      address: 'Crown Plaza Complex, Okhla Phase 1, New Delhi',
      img: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=600&q=80',
      open: false,
      openTime: '05:30 AM - 11:00 PM',
      features: ['ac', 'strength', 'parking', 'trainer'],
      featured: false
    },
    {
      id: 4,
      name: 'Iron Temple CrossFit',
      type: 'CrossFit Box & Functional Gym',
      distance: '4.1 km',
      rating: 4.6,
      reviewsCount: 64,
      price: '₹1,999',
      address: 'Sector 7, Pushp Vihar, New Delhi',
      img: 'https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?auto=format&fit=crop&w=600&q=80',
      open: true,
      openTime: '06:00 AM - 09:30 PM',
      features: ['crossfit', 'cardio', 'parking', 'trainer'],
      featured: false
    }
  ];

  // Recently viewed mock list
  const recentlyViewed = [
    { name: 'Ozone Gym Station', price: '₹3,200/mo', img: 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&w=150&q=80' },
    { name: 'Gold\'s Gym Okhla', price: '₹2,800/mo', img: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=150&q=80' }
  ];

  // Filter calculations
  const filteredGyms = gymsList.filter(gym => {
    const matchesSearch = gym.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          gym.address.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesGoal = selectedGoalFilter === 'all' || gym.features.includes(selectedGoalFilter);
    const matchesOpen = !openNowOnly || gym.open;
    const matchesDistance = parseFloat(gym.distance) <= parseFloat(maxDistance);
    return matchesSearch && matchesGoal && matchesOpen && matchesDistance;
  });

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedGoalFilter('all');
    setOpenNowOnly(false);
    setMaxDistance('10');
    setIsEmptyState(false);
  };

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#242428] font-sans selection:bg-[#FF6B35] selection:text-[#242428] pb-12">
      
      {/* HEADER SECTION */}
      <div className="mb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="text-left">
          <h2 className="text-5xl font-black tracking-tight uppercase font-heading text-[#242428] leading-none">
            Find Gyms
          </h2>
          <p className="text-xs text-gray-500 font-medium tracking-wide mt-1">
            Discover the perfect gym near you.
          </p>
        </div>

        {/* Action controls */}
        <div className="flex items-center space-x-2 text-[10px] font-heading font-bold uppercase tracking-widest w-full md:w-auto shrink-0 pb-1 md:pb-0 overflow-x-auto">
          <button 
            onClick={() => alert("Launching map search area configurations...")}
            className="flex items-center space-x-1.5 border border-[#E5E5E5] hover:border-black text-[#242428] bg-white h-9 px-3.5 rounded-[6px] transition-colors shrink-0"
          >
            <Map className="h-4 w-4" />
            <span>Open Full Map</span>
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

      {/* TOP SEARCH & FILTER BAR */}
      <div className="bg-white border border-[#E5E5E5] rounded-[20px] p-5 shadow-sm space-y-4 mb-8 text-left">
        <div className="flex flex-col lg:flex-row gap-4">
          
          {/* Main search bar */}
          <div className="relative flex-grow">
            <Search className="absolute left-3 top-2.5 h-4.5 w-4.5 text-gray-400" />
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by Gym Name, Area, City, Pincode..."
              className="w-full border border-[#E5E5E5] rounded-[6px] h-10 pl-10 pr-3 text-xs bg-white outline-none focus:border-black font-semibold"
            />
          </div>

          {/* Quick distance filter dropdown */}
          <div className="flex items-center space-x-3 text-xs shrink-0 font-sans">
            <div className="flex items-center space-x-1">
              <Filter className="h-4 w-4 text-gray-400" />
              <span className="text-[9px] font-bold uppercase tracking-wider text-gray-400 font-mono">Max Distance:</span>
            </div>
            
            <select
              value={maxDistance}
              onChange={(e) => setMaxDistance(e.target.value)}
              className="border border-[#E5E5E5] rounded-[6px] bg-white text-xs h-10 px-3.5 outline-none focus:border-black font-semibold cursor-pointer"
            >
              <option value="2">Within 2 km</option>
              <option value="5">Within 5 km</option>
              <option value="10">Within 10 km</option>
              <option value="25">Within 25 km</option>
            </select>
          </div>

          {/* Open now switch toggle */}
          <button
            onClick={() => setOpenNowOnly(!openNowOnly)}
            className={`flex items-center space-x-2 border rounded-[6px] h-10 px-4 text-xs font-semibold transition-colors cursor-pointer shrink-0 ${
              openNowOnly ? 'bg-[#242428] border-[#242428] text-white' : 'border-[#E5E5E5] bg-white text-gray-500 hover:border-black'
            }`}
          >
            <Clock className="h-4 w-4" />
            <span>Open Now Only</span>
          </button>

        </div>

        {/* Feature Amenities Tab List */}
        <div className="flex flex-wrap gap-2 text-[9px] font-heading font-bold uppercase tracking-wider border-t border-gray-100 pt-4 shrink-0">
          {[
            { id: 'all', label: 'All features' },
            { id: 'strength', label: 'Strength/Weight Area' },
            { id: 'crossfit', label: 'CrossFit Area' },
            { id: 'cardio', label: 'Cardio Machines' },
            { id: 'yoga', label: 'Yoga Studio' },
            { id: 'swimming-pool', label: 'Swimming Pool' },
            { id: 'trainer', label: 'Personal Trainers' }
          ].map((tag) => (
            <button
              key={tag.id}
              onClick={() => setSelectedGoalFilter(tag.id)}
              className={`px-3.5 py-2 rounded-full border transition-colors cursor-pointer ${
                selectedGoalFilter === tag.id
                  ? 'border-[#242428] bg-[#242428] text-white'
                  : 'border-[#E5E5E5] bg-white text-gray-500 hover:border-black'
              }`}
            >
              {tag.label}
            </button>
          ))}
        </div>
      </div>

      {isEmptyState || filteredGyms.length === 0 ? (
        /* EMPTY STATE SCREEN */
        <div className="bg-white border border-[#E5E5E5] rounded-[24px] p-12 text-center shadow-sm max-w-lg mx-auto space-y-6">
          <div className="h-20 w-20 rounded-full bg-gray-50 border-2 border-dashed border-[#E5E5E5] flex items-center justify-center mx-auto text-3xl">
            🏢
          </div>
          <div className="space-y-1.5 text-center">
            <h3 className="text-2xl font-bold tracking-tight text-[#242428]">No Gyms Found in Area</h3>
            <p className="text-xs text-gray-500 max-w-xs mx-auto leading-relaxed">
              We couldn't locate any verified gyms matching your filter metrics in this radius.
            </p>
          </div>
          <button 
            onClick={handleResetFilters}
            className="bg-[#FF6B35] hover:bg-[#E85C27] text-white border border-[#FF6B35] hover:border-[#E85C27] font-heading text-[10px] font-bold uppercase tracking-widest px-6 py-3 rounded-[6px] transition-colors cursor-pointer"
          >
            Expand Search Radius
          </button>
        </div>
      ) : (
        /* DISCOVER PANELS VIEW */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT COLUMN: Map placeholder, Featured banner, Gym grids list (8/12 span) */}
          <div className="lg:col-span-8 space-y-8 text-left">
            
            {/* MAP PLACEHOLDER SECTION (Airbnb + Google Maps style vector placeholder) */}
            <div className="bg-[#242428] text-white rounded-[24px] overflow-hidden shadow-sm relative h-60 border border-white/5 select-none">
              
              {/* Fake vector grid pattern */}
              <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1.5px,transparent_1.5px)] [background-size:24px_24px]" />
              
              {/* User Position Pin */}
              <div className="absolute top-1/2 left-1/3 transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                <div className="h-4 w-4 bg-[#FF6B35] rounded-full border-2 border-white animate-ping absolute" />
                <div className="h-4 w-4 bg-[#FF6B35] rounded-full border-2 border-white relative z-10 shadow-md" />
                <span className="text-[7.5px] bg-[#242428] text-white font-mono font-bold px-1.5 py-0.5 rounded-full mt-1 border border-white/10 uppercase tracking-wider shrink-0 shadow">Your Location</span>
              </div>

              {/* Gym Location Pins */}
              <div className="absolute top-1/3 left-2/3 flex flex-col items-center">
                <MapPin className="h-6 w-6 text-[#FF6B35] fill-[#242428] drop-shadow-md" />
                <span className="text-[7.5px] bg-[#242428] text-white font-mono font-bold px-1.5 py-0.5 rounded-full border border-white/10 uppercase tracking-wider mt-0.5 shadow">Alpha Power</span>
              </div>

              <div className="absolute top-2/3 left-1/2 flex flex-col items-center">
                <MapPin className="h-6 w-6 text-[#FF6B35] fill-[#242428] drop-shadow-md" />
                <span className="text-[7.5px] bg-[#242428] text-white font-mono font-bold px-1.5 py-0.5 rounded-full border border-white/10 uppercase tracking-wider mt-0.5 shadow">Golds Gym</span>
              </div>

              {/* Map Footer Overlay buttons */}
              <div className="absolute bottom-4 inset-x-4 flex justify-between items-center z-20">
                <div className="flex items-center space-x-2 text-[10px] font-mono bg-[#242428]/80 backdrop-blur-sm border border-white/10 rounded-[6px] px-3.5 py-2">
                  <Navigation className="h-3.5 w-3.5 text-[#FF6B35] animate-pulse" />
                  <span>Okhla Phase 3, New Delhi</span>
                </div>

                <button 
                  onClick={() => alert("Launching full map route search module...")}
                  className="bg-[#FF6B35] hover:bg-white text-[#242428] font-heading text-[10px] font-bold uppercase tracking-widest px-4 py-2.5 rounded-[6px] transition-colors shadow flex items-center space-x-1"
                >
                  <Map className="h-3.5 w-3.5" />
                  <span>Expand Map</span>
                </button>
              </div>
            </div>

            {/* SPECIAL OFFERS BANNER */}
            <div className="bg-[#242428] text-white rounded-[24px] p-6 text-left shadow-sm relative overflow-hidden">
              <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-white/5 rounded-full pointer-events-none" />
              
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 relative z-10">
                <div className="space-y-1 font-sans">
                  <span className="text-[8.5px] font-extrabold uppercase tracking-widest text-[#FF6B35] font-mono block">Seasonal Promotion</span>
                  <p className="font-heading text-3xl uppercase tracking-wide leading-none">
                    Join today and get your first week free.
                  </p>
                  <p className="text-[10px] text-gray-400">Applicable on premium and VIP memberships at all verified partner locations.</p>
                </div>
                <button 
                  onClick={() => alert("Free pass coupon code (LIFTLINK7) activated.")}
                  className="bg-[#FF6B35] hover:bg-white text-[#242428] font-heading text-[10px] font-bold uppercase tracking-widest h-10 px-5.5 rounded-[6px] transition-colors shrink-0"
                >
                  Claim Free Week
                </button>
              </div>
            </div>

            {/* FEATURED GYM (Large Premium Card) */}
            {filteredGyms.length > 0 && filteredGyms[0].featured && (
              <div className="space-y-3.5">
                <h4 className="text-xl font-heading font-black tracking-widest text-[#242428] uppercase">Premium Recommendation</h4>
                
                <div className="bg-white border border-[#E5E5E5] rounded-[24px] overflow-hidden shadow-sm hover:border-black transition-colors relative group">
                  
                  {/* Large Image Frame */}
                  <div className="h-64 relative overflow-hidden border-b border-gray-150">
                    <img 
                      src={filteredGyms[0].img} 
                      alt={filteredGyms[0].name} 
                      className="h-full w-full object-cover group-hover:scale-102 transition-transform duration-300"
                    />
                    
                    <span className="absolute top-4 left-4 bg-[#FF6B35] text-[#242428] border border-black/5 font-mono text-[8.5px] font-extrabold px-3 py-1 rounded-full flex items-center space-x-1 shadow-sm">
                      <ShieldCheck className="h-3.5 w-3.5 text-[#242428]" />
                      <span>VERIFIED PARTNER</span>
                    </span>

                    <span className="absolute bottom-4 right-4 bg-emerald-50 text-emerald-600 font-mono text-[8px] font-extrabold px-2.5 py-1 rounded-full shadow-sm">
                      Open: {filteredGyms[0].openTime}
                    </span>
                  </div>

                  {/* Card Details split */}
                  <div className="p-6 space-y-4">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="text-2xl font-bold tracking-tight text-[#242428]">{filteredGyms[0].name}</h3>
                        <p className="text-[10px] text-gray-400 font-semibold uppercase tracking-wider mt-0.5">{filteredGyms[0].type} &bull; {filteredGyms[0].distance} away</p>
                      </div>

                      <div className="flex items-center space-x-1.5 text-amber-500 font-black text-xs bg-gray-50 border border-gray-150 rounded-[8px] px-2.5 py-1">
                        <Star className="h-4 w-4 fill-current" />
                        <span>{filteredGyms[0].rating} ({filteredGyms[0].reviewsCount} Reviews)</span>
                      </div>
                    </div>

                    <p className="text-xs text-gray-500 font-medium leading-relaxed font-sans">{filteredGyms[0].address}</p>

                    {/* Features checklist icons */}
                    <div className="flex flex-wrap gap-2 text-[9px] font-heading font-bold uppercase tracking-wider border-t border-b border-gray-100 py-3.5">
                      {filteredGyms[0].features.map((f, idx) => (
                        <span key={idx} className="bg-gray-50 border border-gray-200 text-gray-400 px-3 py-1.5 rounded-full flex items-center space-x-1 select-none">
                          <Check className="h-3 w-3 text-emerald-500" />
                          <span>{f}</span>
                        </span>
                      ))}
                    </div>

                    {/* Footer Prices & Actions */}
                    <div className="flex items-center justify-between pt-1">
                      <div>
                        <span className="text-[8.5px] font-extrabold text-gray-400 uppercase font-mono block">Monthly Membership</span>
                        <div className="text-xl font-bold text-[#242428]">{filteredGyms[0].price} <span className="text-xs font-normal text-gray-400">/ month</span></div>
                      </div>

                      <div className="flex space-x-2 text-[10px] font-heading font-bold uppercase tracking-widest">
                        <button 
                          onClick={() => alert("Launching directions helper on Google Maps...")}
                          className="border border-[#E5E5E5] hover:border-black text-[#242428] h-10 px-4 rounded-[6px] transition-colors"
                        >
                          Directions
                        </button>
                        <button 
                          onClick={() => navigate('/user/gym-details')}
                          className="bg-[#FF6B35] hover:bg-[#E85C27] text-white border border-[#FF6B35] hover:border-[#E85C27] h-10 px-5.5 rounded-[6px] transition-colors flex items-center justify-center cursor-pointer"
                        >
                          <span>View Details</span>
                          <ChevronRight className="h-4 w-4 ml-0.5" />
                        </button>
                      </div>
                    </div>

                  </div>
                </div>
              </div>
            )}

            {/* GYMS GRID CARD LIST */}
            <div className="space-y-4">
              <h4 className="text-xl font-heading font-black tracking-widest text-[#242428] uppercase">Gym Locations List</h4>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredGyms.map((gym) => (
                  <div key={gym.id} onClick={() => navigate('/user/gym-details')} className="bg-white border border-[#E5E5E5] rounded-[20px] overflow-hidden shadow-sm hover:border-black transition-colors flex flex-col group cursor-pointer">
                    
                    {/* Image Frame */}
                    <div className="h-44 relative overflow-hidden border-b border-gray-150 shrink-0">
                      <img src={gym.img} alt={gym.name} className="h-full w-full object-cover group-hover:scale-102 transition-transform duration-300" />
                      
                      <span className="absolute top-3 left-3 bg-[#FF6B35] text-[#242428] border border-black/5 font-mono text-[7.5px] font-extrabold px-2 py-0.5 rounded-full flex items-center space-x-1 shadow-sm">
                        <ShieldCheck className="h-3 w-3 text-[#242428]" />
                        <span>VERIFIED</span>
                      </span>

                      <span className={`absolute bottom-3 right-3 font-mono text-[7.5px] font-extrabold px-2 py-0.5 rounded-full shadow-sm ${
                        gym.open ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-600'
                      }`}>
                        {gym.open ? 'OPEN NOW' : 'CLOSED'}
                      </span>
                    </div>

                    {/* Details block */}
                    <div className="p-4 flex-grow flex flex-col justify-between space-y-4">
                      
                      <div className="space-y-1">
                        <div className="flex justify-between items-start gap-1">
                          <h5 className="font-bold text-[#242428] text-base leading-tight">{gym.name}</h5>
                          <div className="flex items-center space-x-0.5 text-amber-500 font-bold shrink-0 text-[11px]">
                            <Star className="h-3 w-3 fill-current" />
                            <span>{gym.rating}</span>
                          </div>
                        </div>
                        <p className="text-[10px] text-gray-400 font-semibold uppercase tracking-wider">{gym.type} &bull; {gym.distance} away</p>
                      </div>

                      <div className="text-[10.5px] text-gray-500 font-medium font-sans leading-relaxed line-clamp-2">{gym.address}</div>

                      {/* Small tags list */}
                      <div className="flex flex-wrap gap-1.5 text-[7.5px] font-heading font-bold uppercase tracking-wider">
                        {gym.features.slice(0, 3).map((f, i) => (
                          <span key={i} className="bg-gray-50 border border-gray-150 text-gray-400 px-2 py-1 rounded">
                            {f}
                          </span>
                        ))}
                      </div>

                      {/* Card Footer Actions */}
                      <div className="flex items-center justify-between border-t border-gray-100 pt-3.5">
                        <div>
                          <div className="text-sm font-bold text-[#242428]">{gym.price} <span className="text-[10px] font-normal text-gray-400">/ mo</span></div>
                        </div>

                        <div className="flex space-x-1.5 text-[9px] font-heading font-bold uppercase tracking-wider">
                          <button 
                            onClick={() => alert(`Visit booked successfully for ${gym.name}!`)}
                            className="border border-[#E5E5E5] hover:border-black text-[#242428] h-8 px-3 rounded-[4px] transition-colors"
                          >
                            Book Visit
                          </button>
                          <button 
                            onClick={() => navigate('/user/gym-details')}
                            className="bg-[#FF6B35] hover:bg-[#E85C27] text-white border border-[#FF6B35] hover:border-[#E85C27] h-8 px-3 rounded-[4px] transition-colors cursor-pointer"
                          >
                            View Gym
                          </button>
                        </div>
                      </div>

                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* RIGHT COLUMN: AI recommendations, Horizontal scroll highlights, Viewed panels (4/12 span) */}
          <div className="lg:col-span-4 space-y-8 text-left">
            
            {/* AI RECOMMENDATION CARD */}
            <div className="bg-[#242428] text-white rounded-[24px] p-6 shadow-sm border border-white/5 relative overflow-hidden">
              <div className="absolute -bottom-20 -right-20 w-44 h-44 bg-white/5 rounded-full pointer-events-none" />
              
              <div className="space-y-4 relative z-10 font-sans">
                <div className="flex items-center space-x-2 text-[#FF6B35] font-mono text-[9px] font-extrabold uppercase tracking-widest">
                  <Sparkles className="h-3.5 w-3.5 animate-pulse" />
                  <span>Personalized Recommendation</span>
                </div>

                <h4 className="text-2xl font-black uppercase font-heading tracking-tight leading-none">
                  Recommended For You
                </h4>

                <div className="p-3.5 bg-white/5 border border-white/10 rounded-[10px] space-y-2 text-xs">
                  <div className="font-bold text-[#FF6B35] flex items-center justify-between">
                    <span className="uppercase tracking-wide text-[10px]">Alpha Power Fitness</span>
                    <span className="font-mono text-[9px]">1.2 KM</span>
                  </div>
                  <p className="text-[11px] text-gray-300 leading-relaxed">
                    "This gym matches your workout goals (hypertrophy & powerlifting), preferred timings (6:30 PM) and budget parameters."
                  </p>
                </div>

                <button 
                  onClick={() => alert("Loading recommendation details...")}
                  className="w-full bg-[#FF6B35] hover:bg-white text-[#242428] font-heading text-[10px] font-bold uppercase tracking-widest h-10 rounded-[6px] transition-colors"
                >
                  View Recommendation
                </button>
              </div>
            </div>

            {/* POPULAR NEAR YOU LIST */}
            <div className="bg-white border border-[#E5E5E5] rounded-[24px] p-5 shadow-sm space-y-3.5">
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-gray-400 font-mono block">Top Rated Nearby</span>
              
              <div className="space-y-3">
                {gymsList.slice(0, 3).map((gym, idx) => (
                  <div key={idx} className="flex items-center justify-between p-2 rounded-[12px] hover:bg-gray-50 border border-transparent hover:border-gray-200 transition-all cursor-pointer">
                    <div className="flex items-center space-x-3">
                      <img src={gym.img} alt={gym.name} className="h-9 w-9 rounded-[8px] object-cover border border-gray-200" />
                      <div className="space-y-0.5 text-xs">
                        <div className="font-bold text-[#242428]">{gym.name}</div>
                        <div className="text-[9.5px] text-gray-400">{gym.distance} &bull; {gym.price}/mo</div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-0.5 text-amber-500 font-bold text-xs shrink-0">
                      <Star className="h-3.5 w-3.5 fill-current" />
                      <span>{gym.rating}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* RECENTLY VIEWED SLITS */}
            <div className="bg-white border border-[#E5E5E5] rounded-[24px] p-5 shadow-sm space-y-3.5">
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-gray-400 font-mono block">Recently Viewed</span>
              
              <div className="space-y-3">
                {recentlyViewed.map((view, idx) => (
                  <div key={idx} className="flex items-center space-x-3 p-1 rounded-[10px] hover:bg-gray-50 transition-colors cursor-pointer">
                    <img src={view.img} alt={view.name} className="h-10 w-10 rounded-[8px] object-cover border border-gray-200" />
                    <div className="space-y-0.5 text-xs">
                      <div className="font-bold text-[#242428]">{view.name}</div>
                      <div className="text-[9.5px] text-gray-400">{view.price}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>
      )}

    </div>
  );
};

export default FindGyms;
