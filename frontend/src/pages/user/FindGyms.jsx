import React, { useState, useEffect } from 'react';
import api from '../../services/api';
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
  RefreshCw,
  X,
  ExternalLink,
  Calendar,
  UserCheck,
  Ticket,
  Copy,
  CheckCircle,
  QrCode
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

  // Dynamic recommendations state
  const [activeRecommendationIndex, setActiveRecommendationIndex] = useState(0);

  // Modals state
  const [isMapModalOpen, setIsMapModalOpen] = useState(false);
  const [activeMapGym, setActiveMapGym] = useState(null);

  const [isPromoModalOpen, setIsPromoModalOpen] = useState(false);
  const [promoCopied, setPromoCopied] = useState(false);

  const [isBookModalOpen, setIsBookModalOpen] = useState(false);
  const [bookingGym, setBookingGym] = useState(null);
  const [bookingDate, setBookingDate] = useState(new Date().toISOString().split('T')[0]);
  const [bookingTime, setBookingTime] = useState('07:00 AM - 08:30 AM');
  const [bookingGuests, setBookingGuests] = useState('1 Guest');
  const [bookingConfirmed, setBookingConfirmed] = useState(null);

  // Toast notification state
  const [toastMessage, setToastMessage] = useState(null);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  // Location & Gyms database state
  const [userCoords, setUserCoords] = useState({ lat: 18.5204, lng: 73.8567 });
  const [isUsingPuneFallback, setIsUsingPuneFallback] = useState(false);
  const [locationLoading, setLocationLoading] = useState(true);

  const [gymsList, setGymsList] = useState([
    {
      id: 1,
      name: 'Alpha Power Fitness Pune',
      type: 'Premium Strength Center',
      distance: '1.2 km',
      distanceKm: 1.2,
      rating: 4.9,
      reviewsCount: 142,
      price: '₹2,499/mo',
      address: 'FC Road, Shivaji Nagar, Pune',
      img: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=600&q=80',
      open: true,
      openTime: '24 Hours',
      features: ['ac', 'parking', 'crossfit', 'strength', 'trainer'],
      featured: true,
      lat: 18.5204,
      lng: 73.8567
    }
  ]);

  useEffect(() => {
    async function fetchNearbyGyms(lat, lng, isFallback = false) {
      try {
        const endpoint = `/gyms/nearby?lat=${lat}&lng=${lng}`;
        const res = await api.get(endpoint);
        if (res && res.success && Array.isArray(res.data) && res.data.length > 0) {
          const fetchedGyms = res.data.map((g, idx) => ({
            id: g._id,
            name: g.name,
            type: g.gymType || g.type || 'Fitness Center',
            distance: `${g.distanceKm !== undefined ? g.distanceKm : (g.distance || '1.5')} km`,
            distanceKm: g.distanceKm || 1.5,
            rating: g.rating || 4.8,
            reviewsCount: g.totalReviews || 120,
            price: g.price || '₹2,500/mo',
            address: `${g.address || ''}, ${g.city || 'Pune'}`.replace(/^,\s*/, ''),
            img: (g.images && g.images[0]) || g.img || 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=600&q=80',
            open: true,
            openTime: g.openTime || '24 Hours',
            features: g.amenities && g.amenities.length > 0 ? g.amenities : ['ac', 'parking', 'strength', 'trainer'],
            featured: idx === 0,
            lat: g.latitude || 18.5204,
            lng: g.longitude || 73.8567,
          }));
          setGymsList(fetchedGyms);
        }
      } catch (err) {
        console.error('Error loading location-aware gyms:', err);
      } finally {
        setLocationLoading(false);
      }
    }

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const lat = position.coords.latitude;
          const lng = position.coords.longitude;
          setUserCoords({ lat, lng });
          setIsUsingPuneFallback(false);
          fetchNearbyGyms(lat, lng, false);
        },
        (error) => {
          console.warn('Geolocation denied/unavailable. Using Pune fallback:', error.message);
          const puneLat = 18.5204;
          const puneLng = 73.8567;
          setUserCoords({ lat: puneLat, lng: puneLng });
          setIsUsingPuneFallback(true);
          fetchNearbyGyms(puneLat, puneLng, true);
        },
        { timeout: 8000 }
      );
    } else {
      const puneLat = 18.5204;
      const puneLng = 73.8567;
      setUserCoords({ lat: puneLat, lng: puneLng });
      setIsUsingPuneFallback(true);
      fetchNearbyGyms(puneLat, puneLng, true);
    }
  }, []);

  const fallbackGyms = [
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
      featured: false,
      lat: 28.5322,
      lng: 77.2410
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
      featured: false,
      lat: 28.5290,
      lng: 77.2710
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
      featured: false,
      lat: 28.5201,
      lng: 77.2280
    }
  ];

  // Dynamic recommendations dataset
  const recommendationsList = [
    {
      gymId: 1,
      name: 'Alpha Power Fitness',
      matchScore: '98%',
      reason: 'Matches your strength & powerlifting goal parameters and preferred evening schedule.',
      tag: 'Strength & Powerlifting',
      distance: '1.2 km'
    },
    {
      gymId: 2,
      name: 'Ozone Gym Station',
      matchScore: '94%',
      reason: 'Top match for cardio recovery days and swimming pool amenities.',
      tag: 'Cardio & Recovery',
      distance: '3.5 km'
    },
    {
      gymId: 4,
      name: 'Iron Temple CrossFit',
      matchScore: '91%',
      reason: 'High rating for functional fitness and high-intensity group splits.',
      tag: 'CrossFit & Conditioning',
      distance: '4.1 km'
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

  const handleOpenMap = (gym = null) => {
    setActiveMapGym(gym || gymsList[0]);
    setIsMapModalOpen(true);
  };

  const handleOpenGoogleMaps = (address) => {
    const query = encodeURIComponent(address);
    window.open(`https://www.google.com/maps/search/?api=1&query=${query}`, '_blank');
  };

  const handleStartBooking = (gym) => {
    setBookingGym(gym);
    setBookingConfirmed(null);
    setIsBookModalOpen(true);
  };

  const handleConfirmBooking = (e) => {
    e.preventDefault();
    const refCode = 'LL-PASS-' + Math.floor(100000 + Math.random() * 900000);
    setBookingConfirmed({
      refCode,
      gymName: bookingGym.name,
      address: bookingGym.address,
      date: bookingDate,
      time: bookingTime,
      guests: bookingGuests
    });
    showToast(`Pass booked successfully for ${bookingGym.name}!`);
  };

  const handleCopyPromo = () => {
    navigator.clipboard.writeText('LIFTLINK7');
    setPromoCopied(true);
    showToast('Promo code LIFTLINK7 copied to clipboard!');
    setTimeout(() => setPromoCopied(false), 3000);
  };

  const currentRec = recommendationsList[activeRecommendationIndex];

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
            Find Gyms
          </h2>
          <p className="text-xs text-gray-500 font-medium tracking-wide mt-1">
            Discover verified gyms, book day passes, and get AI recommendations.
          </p>
        </div>

        {/* Action controls */}
        <div className="flex items-center space-x-2 text-[10px] font-heading font-bold uppercase tracking-widest w-full md:w-auto shrink-0 pb-1 md:pb-0 overflow-x-auto">
          <button 
            onClick={() => handleOpenMap()}
            className="flex items-center space-x-1.5 border border-[#E5E5E5] hover:border-black text-[#242428] bg-white h-9 px-3.5 rounded-[12px] transition-colors shrink-0 shadow-sm cursor-pointer"
          >
            <Map className="h-4 w-4" />
            <span>Open Interactive Map</span>
          </button>
          
          <button 
            onClick={() => setIsEmptyState(!isEmptyState)}
            className="flex items-center space-x-1.5 border border-dashed border-[#E5E5E5] hover:border-black text-gray-500 hover:text-black bg-white h-9 px-3.5 rounded-[12px] transition-colors shrink-0 cursor-pointer"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            <span>Toggle Empty View</span>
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
              placeholder="Search by Gym Name, Area, City, Pincode..."
              className="w-full border border-[#E5E5E5] rounded-[12px] h-10 pl-10 pr-3 text-xs bg-white outline-none focus:border-black font-semibold"
            />
          </div>

          {/* Quick distance filter dropdown */}
          <div className="flex items-center space-x-3 text-xs shrink-0 font-sans">
            <div className="flex items-center space-x-1">
              <Filter className="h-4 w-4 text-gray-400" />
              <span className="text-[9px] font-bold uppercase tracking-wider text-gray-500 font-mono">Max Radius:</span>
            </div>
            
            <select
              value={maxDistance}
              onChange={(e) => setMaxDistance(e.target.value)}
              className="border border-[#E5E5E5] rounded-[12px] bg-white text-xs h-10 px-3.5 outline-none focus:border-black font-semibold cursor-pointer"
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
            className={`flex items-center space-x-2 border rounded-[12px] h-10 px-4 text-xs font-semibold transition-colors cursor-pointer shrink-0 ${
              openNowOnly ? 'bg-[#FF6B35] border-[#FF6B35] text-white' : 'border-[#E5E5E5] bg-white text-gray-600 hover:border-black'
            }`}
          >
            <Clock className="h-4 w-4" />
            <span>Open Now Only</span>
          </button>

        </div>

        {/* Location status notice banner */}
        {isUsingPuneFallback && (
          <div className="bg-amber-50 border border-amber-200 text-amber-900 rounded-[12px] p-3 mb-4 flex items-center justify-between text-xs font-semibold">
            <div className="flex items-center space-x-2">
              <MapPin className="h-4 w-4 text-[#FF6B35] shrink-0" />
              <span>Using Pune as fallback location. Allow browser location access for exact distance calculations.</span>
            </div>
            <span className="bg-amber-200 text-amber-900 px-2 py-0.5 rounded-[4px] text-[10px] font-mono font-bold uppercase shrink-0">Pune Fallback</span>
          </div>
        )}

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
              className={`px-3.5 py-1.5 rounded-[6px] border transition-colors cursor-pointer ${
                selectedGoalFilter === tag.id
                  ? 'border-[#FF6B35] bg-[#FF6B35] text-white'
                  : 'border-[#E5E5E5] bg-white text-gray-600 hover:border-black'
              }`}
            >
              {tag.label}
            </button>
          ))}
        </div>
      </div>

      {isEmptyState || filteredGyms.length === 0 ? (
        /* EMPTY STATE SCREEN */
        <div className="bg-white border border-[#E5E5E5] rounded-[12px] p-12 text-center shadow-sm max-w-lg mx-auto space-y-6">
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
            className="bg-[#FF6B35] hover:bg-[#E85C27] text-white border border-[#FF6B35] font-heading text-[10px] font-bold uppercase tracking-widest px-6 py-3 rounded-[12px] transition-colors cursor-pointer"
          >
            Expand Search Radius
          </button>
        </div>
      ) : (
        /* DISCOVER PANELS VIEW */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT COLUMN */}
          <div className="lg:col-span-8 space-y-8 text-left">
            
            {/* INTERACTIVE MAP PREVIEW CARD */}
            <div className="bg-[#242428] text-white rounded-[12px] overflow-hidden shadow-sm relative h-64 border border-[#E5E5E5] select-none">
              
              {/* Fake vector grid pattern */}
              <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1.5px,transparent_1.5px)] [background-size:24px_24px]" />
              
              {/* User Position Pin */}
              <div className="absolute top-1/2 left-1/4 transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                <div className="h-4 w-4 bg-[#FF6B35] rounded-full border-2 border-[#242428] animate-ping absolute" />
                <div className="h-4 w-4 bg-[#FF6B35] rounded-full border-2 border-[#242428] relative z-10 shadow-md" />
                <span className="text-[7.5px] bg-[#242428] text-[#FF6B35] font-mono font-bold px-1.5 py-0.5 rounded-[6px] mt-1 border border-white/10 uppercase tracking-wider shrink-0 shadow">Your Location</span>
              </div>

              {/* Gym Location Pins */}
              {gymsList.slice(0, 3).map((gym, idx) => (
                <button 
                  key={gym.id}
                  onClick={() => handleOpenMap(gym)}
                  style={{ top: `${30 + idx * 22}%`, left: `${40 + idx * 20}%` }}
                  className="absolute flex flex-col items-center group cursor-pointer"
                >
                  <MapPin className="h-6 w-6 text-[#FF6B35] fill-[#242428] drop-shadow-md group-hover:scale-125 transition-transform" />
                  <span className="text-[7.5px] bg-[#242428] text-white font-mono font-bold px-1.5 py-0.5 rounded-[6px] border border-white/10 uppercase tracking-wider mt-0.5 shadow group-hover:border-[#FF6B35]">
                    {gym.name}
                  </span>
                </button>
              ))}

              {/* Map Footer Overlay buttons */}
              <div className="absolute bottom-4 inset-x-4 flex justify-between items-center z-20">
                <div className="flex items-center space-x-2 text-[10px] font-mono bg-[#242428]/90 border border-white/10 rounded-[6px] px-3.5 py-2">
                  <Navigation className="h-3.5 w-3.5 text-[#FF6B35] animate-pulse" />
                  <span>Okhla Phase 3, New Delhi</span>
                </div>

                <button 
                  onClick={() => handleOpenMap()}
                  className="bg-[#FF6B35] hover:bg-[#E85C27] text-white font-heading text-[10px] font-bold uppercase tracking-widest px-4 py-2.5 rounded-[12px] transition-colors shadow flex items-center space-x-1.5 cursor-pointer"
                >
                  <Map className="h-3.5 w-3.5" />
                  <span>Expand Interactive Map</span>
                </button>
              </div>
            </div>

            {/* SPECIAL OFFERS BANNER (SEASONAL PROMOTION) */}
            <div className="bg-[#242428] text-white rounded-[12px] p-6 text-left shadow-sm relative overflow-hidden border border-[#E5E5E5]">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 relative z-10">
                <div className="space-y-1 font-sans">
                  <div className="flex items-center space-x-2">
                    <span className="text-[8.5px] font-extrabold uppercase tracking-widest text-[#FF6B35] font-mono bg-[#FF6B35]/10 px-2 py-0.5 rounded-[6px] border border-[#FF6B35]/30">
                      Seasonal Promotion
                    </span>
                    <span className="text-[8.5px] text-gray-400 font-mono">Valid through Aug 31</span>
                  </div>
                  <p className="font-heading text-3xl uppercase tracking-wide leading-none text-white pt-1">
                    Join today & get 7 Days Free Pass.
                  </p>
                  <p className="text-[10px] text-gray-300">Applicable on day passes & VIP memberships at all verified partner locations.</p>
                </div>
                <button 
                  onClick={() => setIsPromoModalOpen(true)}
                  className="bg-[#FF6B35] hover:bg-[#E85C27] text-white font-heading text-[10px] font-bold uppercase tracking-widest h-10 px-5.5 rounded-[12px] transition-colors shrink-0 cursor-pointer flex items-center space-x-1.5"
                >
                  <Ticket className="h-4 w-4" />
                  <span>Claim Promo Pass</span>
                </button>
              </div>
            </div>

            {/* FEATURED GYM */}
            {filteredGyms.length > 0 && filteredGyms[0].featured && (
              <div className="space-y-3.5">
                <h4 className="text-xl font-heading font-black tracking-widest text-[#242428] uppercase">Premium Recommendation</h4>
                
                <div className="bg-white border border-[#E5E5E5] rounded-[12px] overflow-hidden shadow-sm hover:border-black transition-colors relative group">
                  
                  <div className="h-64 relative overflow-hidden border-b border-gray-150">
                    <img 
                      src={filteredGyms[0].img} 
                      alt={filteredGyms[0].name} 
                      className="h-full w-full object-cover group-hover:scale-102 transition-transform duration-300"
                    />
                    
                    <span className="absolute top-4 left-4 bg-[#242428] text-[#FF6B35] border border-white/10 font-mono text-[8.5px] font-extrabold px-3 py-1 rounded-[6px] flex items-center space-x-1 shadow-sm">
                      <ShieldCheck className="h-3.5 w-3.5 text-[#FF6B35]" />
                      <span>VERIFIED PARTNER</span>
                    </span>

                    <span className="absolute bottom-4 right-4 bg-emerald-50 text-emerald-700 font-mono text-[8.5px] font-extrabold px-2.5 py-1 rounded-[6px] shadow-sm border border-emerald-200">
                      Open: {filteredGyms[0].openTime}
                    </span>
                  </div>

                  <div className="p-6 space-y-4">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="text-2xl font-bold tracking-tight text-[#242428]">{filteredGyms[0].name}</h3>
                        <p className="text-[10px] text-gray-500 font-semibold uppercase tracking-wider mt-0.5">{filteredGyms[0].type} &bull; {filteredGyms[0].distance} away</p>
                      </div>

                      <div className="flex items-center space-x-1.5 text-amber-500 font-black text-xs bg-gray-50 border border-[#E5E5E5] rounded-[6px] px-2.5 py-1">
                        <Star className="h-4 w-4 fill-current" />
                        <span>{filteredGyms[0].rating} ({filteredGyms[0].reviewsCount} Reviews)</span>
                      </div>
                    </div>

                    <p className="text-xs text-gray-600 font-medium leading-relaxed font-sans">{filteredGyms[0].address}</p>

                    <div className="flex flex-wrap gap-2 text-[9px] font-heading font-bold uppercase tracking-wider border-t border-b border-gray-100 py-3.5">
                      {filteredGyms[0].features.map((f, idx) => (
                        <span key={idx} className="bg-gray-50 border border-[#E5E5E5] text-gray-600 px-3 py-1.5 rounded-[6px] flex items-center space-x-1 select-none">
                          <Check className="h-3 w-3 text-emerald-600" />
                          <span>{f}</span>
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center justify-between pt-1">
                      <div>
                        <span className="text-[8.5px] font-extrabold text-gray-400 uppercase font-mono block">Monthly Membership</span>
                        <div className="text-xl font-bold text-[#242428]">{filteredGyms[0].price} <span className="text-xs font-normal text-gray-400">/ month</span></div>
                      </div>

                      <div className="flex space-x-2 text-[10px] font-heading font-bold uppercase tracking-widest">
                        <button 
                          onClick={() => handleStartBooking(filteredGyms[0])}
                          className="border border-[#E5E5E5] hover:border-black bg-white text-[#242428] h-10 px-4 rounded-[12px] transition-colors cursor-pointer"
                        >
                          Book Visit Pass
                        </button>
                        <button 
                          onClick={() => handleOpenGoogleMaps(filteredGyms[0].address)}
                          className="border border-[#E5E5E5] hover:border-black text-[#242428] h-10 px-4 rounded-[12px] transition-colors cursor-pointer flex items-center space-x-1"
                        >
                          <Navigation className="h-3.5 w-3.5 text-gray-600" />
                          <span>Directions</span>
                        </button>
                        <button 
                          onClick={() => navigate('/user/gym-details')}
                          className="bg-[#FF6B35] hover:bg-[#E85C27] text-white border border-[#FF6B35] h-10 px-5.5 rounded-[12px] transition-colors flex items-center justify-center cursor-pointer"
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
                  <div key={gym.id} className="bg-white border border-[#E5E5E5] rounded-[12px] overflow-hidden shadow-sm hover:border-black transition-colors flex flex-col group">
                    
                    <div className="h-44 relative overflow-hidden border-b border-gray-150 shrink-0">
                      <img src={gym.img} alt={gym.name} className="h-full w-full object-cover group-hover:scale-102 transition-transform duration-300" />
                      
                      <span className="absolute top-3 left-3 bg-[#242428] text-[#FF6B35] border border-white/10 font-mono text-[7.5px] font-extrabold px-2 py-0.5 rounded-[6px] flex items-center space-x-1 shadow-sm">
                        <ShieldCheck className="h-3 w-3 text-[#FF6B35]" />
                        <span>VERIFIED</span>
                      </span>

                      <span className={`absolute bottom-3 right-3 font-mono text-[7.5px] font-extrabold px-2 py-0.5 rounded-[6px] shadow-sm ${
                        gym.open ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-red-50 text-red-700 border border-red-200'
                      }`}>
                        {gym.open ? 'OPEN NOW' : 'CLOSED'}
                      </span>
                    </div>

                    <div className="p-4 flex-grow flex flex-col justify-between space-y-4">
                      
                      <div className="space-y-1">
                        <div className="flex justify-between items-start gap-1">
                          <h5 className="font-bold text-[#242428] text-base leading-tight">{gym.name}</h5>
                          <div className="flex items-center space-x-0.5 text-amber-500 font-bold shrink-0 text-[11px]">
                            <Star className="h-3 w-3 fill-current" />
                            <span>{gym.rating}</span>
                          </div>
                        </div>
                        <p className="text-[10px] text-gray-500 font-semibold uppercase tracking-wider">{gym.type} &bull; {gym.distance} away</p>
                      </div>

                      <div className="text-[10.5px] text-gray-500 font-medium font-sans leading-relaxed line-clamp-2">{gym.address}</div>

                      <div className="flex flex-wrap gap-1.5 text-[7.5px] font-heading font-bold uppercase tracking-wider">
                        {gym.features.slice(0, 3).map((f, i) => (
                          <span key={i} className="bg-gray-50 border border-[#E5E5E5] text-gray-500 px-2 py-1 rounded-[6px]">
                            {f}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center justify-between border-t border-gray-100 pt-3.5">
                        <div>
                          <div className="text-sm font-bold text-[#242428]">{gym.price} <span className="text-[10px] font-normal text-gray-400">/ mo</span></div>
                        </div>

                        <div className="flex space-x-1.5 text-[9px] font-heading font-bold uppercase tracking-wider">
                          <button 
                            onClick={() => handleStartBooking(gym)}
                            className="border border-[#E5E5E5] hover:border-black text-[#242428] h-8 px-3 rounded-[12px] transition-colors cursor-pointer"
                          >
                            Book Visit
                          </button>
                          <button 
                            onClick={() => navigate('/user/gym-details')}
                            className="bg-[#FF6B35] hover:bg-[#E85C27] text-white border border-[#FF6B35] h-8 px-3 rounded-[12px] transition-colors cursor-pointer"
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

          {/* RIGHT COLUMN */}
          <div className="lg:col-span-4 space-y-8 text-left">
            
            {/* DYNAMIC AI RECOMMENDATION CARD */}
            <div className="bg-[#242428] text-white rounded-[12px] p-6 shadow-sm border border-[#E5E5E5] relative overflow-hidden">
              <div className="space-y-4 relative z-10 font-sans">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2 text-[#FF6B35] font-mono text-[9px] font-extrabold uppercase tracking-widest">
                    <Sparkles className="h-3.5 w-3.5 animate-pulse text-[#FF6B35]" />
                    <span>Personalized Recommendation</span>
                  </div>
                  <span className="bg-[#FF6B35] text-white font-mono text-[9px] font-bold px-2 py-0.5 rounded-[6px]">
                    {currentRec.matchScore} Match
                  </span>
                </div>

                <h4 className="text-2xl font-black uppercase font-heading tracking-tight leading-none text-white">
                  Recommended For You
                </h4>

                <div className="flex space-x-1 border-b border-white/10 pb-2">
                  {recommendationsList.map((rec, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveRecommendationIndex(idx)}
                      className={`text-[8.5px] font-mono font-bold uppercase px-2.5 py-1 rounded-[6px] transition-colors cursor-pointer ${
                        activeRecommendationIndex === idx
                          ? 'bg-[#FF6B35] text-white'
                          : 'bg-white/5 text-gray-400 hover:text-white'
                      }`}
                    >
                      Option #{idx + 1}
                    </button>
                  ))}
                </div>

                <div className="p-3.5 bg-white/5 border border-white/10 rounded-[12px] space-y-2 text-xs">
                  <div className="font-bold text-[#FF6B35] flex items-center justify-between">
                    <span className="uppercase tracking-wide text-[11px]">{currentRec.name}</span>
                    <span className="font-mono text-[9px] text-gray-300">{currentRec.distance}</span>
                  </div>
                  <p className="text-[11px] text-gray-300 leading-relaxed font-sans">
                    "{currentRec.reason}"
                  </p>
                </div>

                <div className="flex space-x-2">
                  <button 
                    onClick={() => {
                      const matchedGym = gymsList.find(g => g.id === currentRec.gymId) || gymsList[0];
                      handleStartBooking(matchedGym);
                    }}
                    className="flex-grow bg-[#FF6B35] hover:bg-[#E85C27] text-white font-heading text-[10px] font-bold uppercase tracking-widest h-10 rounded-[12px] transition-colors cursor-pointer"
                  >
                    Book Pass Now
                  </button>
                  <button
                    onClick={() => navigate('/user/gym-details')}
                    className="border border-white/20 hover:border-white text-white font-heading text-[10px] font-bold uppercase tracking-widest h-10 px-3 rounded-[12px] transition-colors cursor-pointer"
                  >
                    Details
                  </button>
                </div>
              </div>
            </div>

            {/* POPULAR NEAR YOU LIST */}
            <div className="bg-white border border-[#E5E5E5] rounded-[12px] p-5 shadow-sm space-y-3.5">
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-gray-400 font-mono block">Top Rated Nearby</span>
              
              <div className="space-y-3">
                {gymsList.slice(0, 3).map((gym, idx) => (
                  <div key={idx} onClick={() => handleStartBooking(gym)} className="flex items-center justify-between p-2 rounded-[12px] hover:bg-gray-50 border border-transparent hover:border-gray-200 transition-all cursor-pointer">
                    <div className="flex items-center space-x-3">
                      <img src={gym.img} alt={gym.name} className="h-9 w-9 rounded-[6px] object-cover border border-[#E5E5E5]" />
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

            {/* RECENTLY VIEWED SLOTS */}
            <div className="bg-white border border-[#E5E5E5] rounded-[12px] p-5 shadow-sm space-y-3.5">
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-gray-400 font-mono block">Recently Viewed</span>
              
              <div className="space-y-3">
                {recentlyViewed.map((view, idx) => (
                  <div key={idx} onClick={() => navigate('/user/gym-details')} className="flex items-center space-x-3 p-1.5 rounded-[12px] hover:bg-gray-50 transition-colors cursor-pointer">
                    <img src={view.img} alt={view.name} className="h-10 w-10 rounded-[6px] object-cover border border-[#E5E5E5]" />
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

      {/* 1. INTERACTIVE MAP MODAL */}
      {isMapModalOpen && activeMapGym && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-xs" onClick={() => setIsMapModalOpen(false)} />
          
          <div className="bg-white border border-[#E5E5E5] rounded-[12px] max-w-2xl w-full p-6 relative z-10 shadow-lg text-left space-y-5 animate-in fade-in zoom-in-95 duration-200">
            <div className="flex justify-between items-center border-b border-gray-150 pb-4">
              <div>
                <span className="text-[9px] font-mono font-bold uppercase tracking-widest text-gray-400 block">Interactive Map & Directions</span>
                <h3 className="text-2xl font-black font-heading uppercase text-[#242428] leading-none">{activeMapGym.name}</h3>
              </div>
              <button 
                onClick={() => setIsMapModalOpen(false)}
                className="p-1.5 rounded-[6px] border border-[#E5E5E5] hover:border-black text-gray-500 hover:text-black transition-colors cursor-pointer"
              >
                <X className="h-4.5 w-4.5" />
              </button>
            </div>

            <div className="h-56 bg-[#242428] rounded-[12px] relative overflow-hidden flex items-center justify-center border border-[#E5E5E5]">
              <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1.5px,transparent_1.5px)] [background-size:20px_20px]" />
              
              <div className="z-10 text-center space-y-2 p-4">
                <div className="h-10 w-10 bg-[#FF6B35] rounded-full flex items-center justify-center mx-auto shadow-md">
                  <MapPin className="h-6 w-6 text-white fill-current" />
                </div>
                <div className="text-white font-bold text-sm">{activeMapGym.name}</div>
                <div className="text-xs text-gray-300 font-mono">{activeMapGym.address}</div>
                <div className="text-[10px] text-[#FF6B35] font-mono">Coordinates: {activeMapGym.lat}, {activeMapGym.lng}</div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
              <div className="text-xs text-gray-500 font-medium">
                Distance: <strong className="text-[#242428]">{activeMapGym.distance}</strong> &bull; Timing: <strong className="text-[#242428]">{activeMapGym.openTime}</strong>
              </div>

              <div className="flex space-x-2 w-full sm:w-auto text-[10px] font-heading font-bold uppercase tracking-widest">
                <button
                  onClick={() => handleOpenGoogleMaps(activeMapGym.address)}
                  className="flex-1 sm:flex-none border border-[#E5E5E5] hover:border-black bg-white text-[#242428] px-4 py-2.5 rounded-[12px] transition-colors flex items-center justify-center space-x-1.5 cursor-pointer"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  <span>Open in Google Maps</span>
                </button>
                
                <button
                  onClick={() => {
                    setIsMapModalOpen(false);
                    handleStartBooking(activeMapGym);
                  }}
                  className="flex-1 sm:flex-none bg-[#FF6B35] hover:bg-[#E85C27] text-white px-5 py-2.5 rounded-[12px] transition-colors cursor-pointer"
                >
                  Book Visit
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 2. SEASONAL PROMOTION CLAIM MODAL */}
      {isPromoModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-xs" onClick={() => setIsPromoModalOpen(false)} />
          
          <div className="bg-white border border-[#E5E5E5] rounded-[12px] max-w-md w-full p-6 relative z-10 shadow-lg text-left space-y-5 animate-in fade-in zoom-in-95 duration-200">
            <div className="flex justify-between items-center border-b border-gray-150 pb-4">
              <div>
                <span className="text-[9px] font-mono font-bold uppercase tracking-widest text-[#FF6B35] block">Active Promotion Offer</span>
                <h3 className="text-2xl font-black font-heading uppercase text-[#242428] leading-none">Seasonal 7-Day Pass</h3>
              </div>
              <button 
                onClick={() => setIsPromoModalOpen(false)}
                className="p-1.5 rounded-[6px] border border-[#E5E5E5] hover:border-black text-gray-500 hover:text-black transition-colors cursor-pointer"
              >
                <X className="h-4.5 w-4.5" />
              </button>
            </div>

            <div className="space-y-3 text-xs text-gray-600 font-sans leading-relaxed">
              <p>
                Get full floor access to any verified LiftLink partner location for 7 consecutive days with zero hidden fees.
              </p>
              <div className="bg-gray-50 border border-[#E5E5E5] rounded-[12px] p-3.5 flex items-center justify-between">
                <div>
                  <span className="text-[8px] font-mono uppercase text-gray-400 font-bold block">Coupon Promo Code</span>
                  <span className="font-mono text-lg font-black text-[#FF6B35] tracking-widest">LIFTLINK7</span>
                </div>
                <button
                  onClick={handleCopyPromo}
                  className="bg-[#FF6B35] hover:bg-[#E85C27] text-white font-heading text-[10px] uppercase font-bold px-3 py-2 rounded-[6px] flex items-center space-x-1 cursor-pointer"
                >
                  <Copy className="h-3.5 w-3.5" />
                  <span>{promoCopied ? 'Copied!' : 'Copy Code'}</span>
                </button>
              </div>
            </div>

            <div className="pt-2 border-t border-gray-150 flex space-x-2">
              <button
                onClick={() => {
                  setIsPromoModalOpen(false);
                  handleStartBooking(gymsList[0]);
                }}
                className="w-full bg-[#FF6B35] hover:bg-[#E85C27] text-white font-heading text-[10px] uppercase font-bold tracking-widest h-10 rounded-[12px] transition-colors cursor-pointer"
              >
                Claim & Apply Code
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 3. BOOK VISIT MODAL & PASS CONFIRMATION */}
      {isBookModalOpen && bookingGym && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-xs" onClick={() => setIsBookModalOpen(false)} />
          
          <div className="bg-white border border-[#E5E5E5] rounded-[12px] max-w-lg w-full p-6 relative z-10 shadow-lg text-left space-y-5 animate-in fade-in zoom-in-95 duration-200">
            
            <div className="flex justify-between items-center border-b border-gray-150 pb-4">
              <div>
                <span className="text-[9px] font-mono font-bold uppercase tracking-widest text-gray-400 block">Gym Pass Booking</span>
                <h3 className="text-2xl font-black font-heading uppercase text-[#242428] leading-none">{bookingGym.name}</h3>
              </div>
              <button 
                onClick={() => setIsBookModalOpen(false)}
                className="p-1.5 rounded-[6px] border border-[#E5E5E5] hover:border-black text-gray-500 hover:text-black transition-colors cursor-pointer"
              >
                <X className="h-4.5 w-4.5" />
              </button>
            </div>

            {!bookingConfirmed ? (
              <form onSubmit={handleConfirmBooking} className="space-y-4 text-xs font-sans">
                <div className="space-y-1">
                  <label className="text-[9px] font-mono font-bold uppercase tracking-wider text-gray-500 block">Visit Date</label>
                  <input 
                    type="date" 
                    value={bookingDate}
                    onChange={(e) => setBookingDate(e.target.value)}
                    className="w-full border border-[#E5E5E5] rounded-[12px] h-10 px-3 bg-white outline-none focus:border-black font-semibold"
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-[9px] font-mono font-bold uppercase tracking-wider text-gray-500 block">Preferred Time Slot</label>
                    <select
                      value={bookingTime}
                      onChange={(e) => setBookingTime(e.target.value)}
                      className="w-full border border-[#E5E5E5] rounded-[12px] h-10 px-3 bg-white outline-none focus:border-black font-semibold cursor-pointer"
                    >
                      <option value="06:00 AM - 07:30 AM">06:00 AM - 07:30 AM</option>
                      <option value="07:00 AM - 08:30 AM">07:00 AM - 08:30 AM</option>
                      <option value="05:00 PM - 06:30 PM">05:00 PM - 06:30 PM</option>
                      <option value="07:00 PM - 08:30 PM">07:00 PM - 08:30 PM</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[9px] font-mono font-bold uppercase tracking-wider text-gray-500 block">Pass Quantity</label>
                    <select
                      value={bookingGuests}
                      onChange={(e) => setBookingGuests(e.target.value)}
                      className="w-full border border-[#E5E5E5] rounded-[12px] h-10 px-3 bg-white outline-none focus:border-black font-semibold cursor-pointer"
                    >
                      <option value="1 Guest">1 Single Pass</option>
                      <option value="2 Guests">2 Passes (Partner)</option>
                      <option value="3 Guests">3 Group Passes</option>
                    </select>
                  </div>
                </div>

                <div className="bg-gray-50 border border-[#E5E5E5] rounded-[12px] p-3 space-y-1">
                  <div className="flex justify-between text-[11px] font-bold text-[#242428]">
                    <span>Day Pass Price:</span>
                    <span>₹299 / Visit</span>
                  </div>
                  <div className="flex justify-between text-[10px] text-[#FF6B35] font-semibold">
                    <span>Promo Applied:</span>
                    <span>FREE (100% OFF)</span>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#FF6B35] hover:bg-[#E85C27] text-white font-heading text-[11px] uppercase font-bold tracking-widest h-11 rounded-[12px] transition-colors cursor-pointer"
                >
                  Confirm Visit Pass
                </button>
              </form>
            ) : (
              <div className="space-y-4 text-center font-sans">
                <div className="bg-emerald-50 border border-emerald-200 text-emerald-700 p-4 rounded-[12px] space-y-1">
                  <CheckCircle className="h-8 w-8 mx-auto text-emerald-600 mb-1" />
                  <div className="font-bold text-sm">Pass Booked Successfully!</div>
                  <div className="text-xs">Show this pass QR at front desk reception.</div>
                </div>

                <div className="bg-[#242428] text-white p-5 rounded-[12px] space-y-3 border border-[#E5E5E5]">
                  <div className="flex justify-center">
                    <div className="bg-white p-3 rounded-[12px]">
                      <QrCode className="h-24 w-24 text-[#242428]" />
                    </div>
                  </div>
                  <div className="space-y-0.5">
                    <span className="text-[8px] font-mono text-gray-400 uppercase tracking-widest block">Reference Code</span>
                    <span className="font-mono text-lg font-black text-[#FF6B35]">{bookingConfirmed.refCode}</span>
                  </div>
                  <div className="text-xs text-gray-300 pt-2 border-t border-white/10 space-y-1">
                    <div>{bookingConfirmed.gymName}</div>
                    <div className="text-[10px] text-gray-400">{bookingConfirmed.date} @ {bookingConfirmed.time}</div>
                  </div>
                </div>

                <button
                  onClick={() => setIsBookModalOpen(false)}
                  className="w-full border border-[#E5E5E5] hover:border-black text-[#242428] font-heading text-[10px] uppercase font-bold tracking-widest h-10 rounded-[12px] transition-colors cursor-pointer"
                >
                  Done & Close Pass
                </button>
              </div>
            )}

          </div>
        </div>
      )}

    </div>
  );
};

export default FindGyms;
