import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';
import {
  Search,
  Star,
  MapPin,
  Filter,
  ChevronRight,
  Dumbbell,
  Wifi,
  ShowerHead,
  Bike,
  Waves,
  ParkingCircle,
  Clock,
  Shield,
  SlidersHorizontal,
} from 'lucide-react';

const FACILITIES_ICONS = {
  'Free Weights': <Dumbbell className="h-3 w-3" />,
  'Cardio Zone': <Bike className="h-3 w-3" />,
  'Swimming Pool': <Waves className="h-3 w-3" />,
  'WiFi': <Wifi className="h-3 w-3" />,
  'Showers': <ShowerHead className="h-3 w-3" />,
  'Parking': <ParkingCircle className="h-3 w-3" />,
};

const GYMS = [
  {
    id: 1,
    name: 'IronForge Performance Club',
    location: 'Koregaon Park, Pune',
    rating: 4.9,
    reviews: 342,
    price: '₹1,800/mo',
    category: 'premium',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=800&q=80',
    facilities: ['Free Weights', 'Cardio Zone', 'Showers', 'Parking'],
    hours: 'Open 24/7',
    members: '1,200+',
    badge: 'Top Rated',
    badgeColor: 'bg-[#FC4C02] text-white',
    verified: true,
  },
  {
    id: 2,
    name: 'Zenith Fitness & Spa',
    location: 'Bandra West, Mumbai',
    rating: 4.8,
    reviews: 287,
    price: '₹2,500/mo',
    category: 'premium',
    image: 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&w=800&q=80',
    facilities: ['Free Weights', 'Swimming Pool', 'Cardio Zone', 'WiFi', 'Showers', 'Parking'],
    hours: '5 AM – 11 PM',
    members: '2,000+',
    badge: 'Verified',
    badgeColor: 'bg-[#111] text-white',
    verified: true,
  },
  {
    id: 3,
    name: 'GainStation Gym',
    location: 'Indiranagar, Bangalore',
    rating: 4.7,
    reviews: 194,
    price: '₹1,200/mo',
    category: 'standard',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=800&q=80',
    facilities: ['Free Weights', 'Cardio Zone', 'Showers'],
    hours: '5 AM – 10 PM',
    members: '800+',
    badge: null,
    badgeColor: '',
    verified: true,
  },
  {
    id: 4,
    name: 'Powerhouse Athletic Club',
    location: 'Connaught Place, Delhi',
    rating: 4.9,
    reviews: 401,
    price: '₹3,000/mo',
    category: 'premium',
    image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=800&q=80',
    facilities: ['Free Weights', 'Swimming Pool', 'Cardio Zone', 'WiFi', 'Showers', 'Parking'],
    hours: 'Open 24/7',
    members: '3,500+',
    badge: 'Best in City',
    badgeColor: 'bg-[#FC4C02] text-white',
    verified: true,
  },
  {
    id: 5,
    name: 'Lift Republic',
    location: 'T. Nagar, Chennai',
    rating: 4.6,
    reviews: 152,
    price: '₹900/mo',
    category: 'budget',
    image: 'https://images.unsplash.com/photo-1567598508481-65985588e295?auto=format&fit=crop&w=800&q=80',
    facilities: ['Free Weights', 'Cardio Zone'],
    hours: '6 AM – 10 PM',
    members: '500+',
    badge: null,
    badgeColor: '',
    verified: false,
  },
  {
    id: 6,
    name: 'Peak Performance Studio',
    location: 'Banjara Hills, Hyderabad',
    rating: 4.8,
    reviews: 218,
    price: '₹1,600/mo',
    category: 'standard',
    image: 'https://images.unsplash.com/photo-1558611848-73f7eb4001a1?auto=format&fit=crop&w=800&q=80',
    facilities: ['Free Weights', 'Cardio Zone', 'WiFi', 'Showers', 'Parking'],
    hours: '5:30 AM – 11 PM',
    members: '1,100+',
    badge: 'Verified',
    badgeColor: 'bg-[#111] text-white',
    verified: true,
  },
  {
    id: 7,
    name: 'The Barbell Club',
    location: 'Aundh, Pune',
    rating: 4.9,
    reviews: 178,
    price: '₹1,400/mo',
    category: 'standard',
    image: 'https://images.unsplash.com/photo-1531565637446-32307b194362?auto=format&fit=crop&w=800&q=80',
    facilities: ['Free Weights', 'Showers', 'Parking'],
    hours: '5 AM – 10 PM',
    members: '650+',
    badge: 'Powerlifting Hub',
    badgeColor: 'bg-[#111] text-white',
    verified: true,
  },
  {
    id: 8,
    name: 'Elixir Wellness & Fitness',
    location: 'MG Road, Kochi',
    rating: 4.7,
    reviews: 129,
    price: '₹1,100/mo',
    category: 'standard',
    image: 'https://images.unsplash.com/photo-1576678927484-cc907957088c?auto=format&fit=crop&w=800&q=80',
    facilities: ['Free Weights', 'Cardio Zone', 'Swimming Pool', 'Showers'],
    hours: '6 AM – 9 PM',
    members: '750+',
    badge: null,
    badgeColor: '',
    verified: false,
  },
];

const PRICE_FILTERS = [
  { id: 'all', label: 'All Prices' },
  { id: 'budget', label: 'Under ₹1,000' },
  { id: 'standard', label: '₹1,000 – ₹2,000' },
  { id: 'premium', label: '₹2,000+' },
];

const RATING_FILTERS = [
  { id: 'all', label: 'All Ratings' },
  { id: '4.9', label: '4.9 & above' },
  { id: '4.7', label: '4.7 & above' },
  { id: '4.5', label: '4.5 & above' },
];

function StarRating({ rating }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((s) => (
        <Star
          key={s}
          className={`h-3 w-3 ${s <= Math.floor(rating) ? 'text-[#FC4C02] fill-[#FC4C02]' : 'text-gray-200 fill-gray-200'}`}
        />
      ))}
    </div>
  );
}

function GymCard({ gym }) {
  return (
    <div className="bg-white border border-[#DADADA] rounded-[12px] overflow-hidden shadow-sm hover:shadow-md hover:border-[#FC4C02]/40 transition-all duration-200 flex flex-col">
      {/* Image */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={gym.image}
          alt={gym.name}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
        {/* Badges */}
        <div className="absolute top-3 left-3 flex gap-2">
          {gym.badge && (
            <span className={`text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-[6px] ${gym.badgeColor}`}>
              {gym.badge}
            </span>
          )}
          {gym.verified && (
            <span className="inline-flex items-center gap-1 text-[9px] font-bold uppercase tracking-wider bg-white text-[#111] px-2 py-0.5 rounded-[6px]">
              <Shield className="h-2.5 w-2.5" /> Verified
            </span>
          )}
        </div>
        {/* Price overlay */}
        <div className="absolute bottom-3 right-3 bg-white/95 text-[#111] text-[11px] font-bold px-2.5 py-1 rounded-[6px]">
          From {gym.price}
        </div>
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col gap-3 flex-1">
        <div>
          <h3 className="font-heading text-lg text-[#111] uppercase tracking-wide leading-tight">{gym.name}</h3>
          <div className="flex items-center gap-1.5 mt-1">
            <MapPin className="h-3 w-3 text-gray-400 shrink-0" />
            <span className="text-[11px] text-gray-500">{gym.location}</span>
          </div>
        </div>

        {/* Rating + Hours */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <StarRating rating={gym.rating} />
            <span className="text-[11px] font-bold text-[#111]">{gym.rating}</span>
            <span className="text-[11px] text-gray-400">({gym.reviews})</span>
          </div>
          <div className="flex items-center gap-1 text-[10px] text-gray-500">
            <Clock className="h-3 w-3" />
            <span>{gym.hours}</span>
          </div>
        </div>

        {/* Facilities */}
        <div className="flex flex-wrap gap-1.5">
          {gym.facilities.map((f) => (
            <span key={f} className="inline-flex items-center gap-1 text-[10px] font-medium text-gray-600 bg-[#F4F4F4] border border-[#E8E8E8] px-2 py-0.5 rounded-[6px]">
              {FACILITIES_ICONS[f]} {f}
            </span>
          ))}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-3 border-t border-[#F0F0F0] mt-auto">
          <span className="text-[11px] text-gray-400 font-medium">{gym.members} Members</span>
          <button className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-white bg-[#111] hover:bg-[#FC4C02] px-4 py-2 rounded-[8px] transition-colors duration-200">
            View Details <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}

export default function GymsPage() {
  const [gymsData, setGymsData] = useState(GYMS);
  const [search, setSearch] = useState('');
  const [priceFilter, setPriceFilter] = useState('all');
  const [ratingFilter, setRatingFilter] = useState('all');
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    async function loadGyms() {
      try {
        const res = await api.get('/gyms');
        if (res && res.success && Array.isArray(res.data) && res.data.length > 0) {
          const apiGyms = res.data.map((g) => ({
            id: g._id,
            name: g.name,
            location: `${g.address || ''}, ${g.city || ''}`.replace(/^,\s*/, ''),
            rating: g.rating || 4.8,
            reviews: g.totalReviews || 120,
            price: g.price || '₹2,000/mo',
            category: 'standard',
            image: g.img || 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=800&q=80',
            facilities: g.amenities && g.amenities.length > 0 ? g.amenities : ['Free Weights', 'Cardio Zone', 'Showers', 'Parking'],
            hours: g.openTime || 'Open 24/7',
            members: `${g.totalMembers || 150}+`,
            badge: g.isVerified ? 'Verified' : 'Active Gym',
            badgeColor: 'bg-[#111] text-white',
            verified: g.isVerified || true,
          }));
          setGymsData(apiGyms);
        }
      } catch (err) {
        console.error('Failed to load gyms from backend API:', err);
      }
    }
    loadGyms();
  }, []);

  const filtered = gymsData.filter((g) => {
    const q = search.toLowerCase();
    const matchesSearch =
      !q ||
      g.name.toLowerCase().includes(q) ||
      g.location.toLowerCase().includes(q) ||
      (g.facilities && g.facilities.some((f) => f.toLowerCase().includes(q)));

    const matchesPrice = priceFilter === 'all' || g.category === priceFilter;
    const minRating = ratingFilter === 'all' ? 0 : parseFloat(ratingFilter);
    const matchesRating = g.rating >= minRating;

    return matchesSearch && matchesPrice && matchesRating;
  });

  return (
    <div className="bg-[#F9F9F9] min-h-screen text-[#111] font-sans">

      {/* ── HERO ── */}
      <section className="bg-white border-b border-[#DADADA] py-12 md:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center">
          <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-[#FC4C02] bg-[#FC4C02]/8 border border-[#FC4C02]/25 px-3 py-1 rounded-[6px] mb-5">
            <Shield className="h-3 w-3" /> Verified Gym Network
          </span>
          <h1
            className="text-4xl sm:text-5xl md:text-7xl font-black uppercase tracking-tight leading-[0.95] text-[#111] mb-5"
            style={{ fontFamily: "'Bebas Neue', sans-serif" }}
          >
            Discover Gyms<br />
            <span className="text-[#FC4C02]">Near You</span>
          </h1>
          <p className="text-sm md:text-base font-light text-gray-500 leading-relaxed max-w-xl mx-auto mb-8">
            Browse our curated network of audited, verified gyms. Find the right facility by price, location, rating, and amenities.
          </p>

          {/* Search + Filter toggle */}
          <div className="flex gap-2 max-w-lg mx-auto">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search by gym name, location, facility…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-11 pr-4 py-3 text-sm bg-white border border-[#DADADA] rounded-[12px] outline-none focus:border-[#FC4C02] focus:ring-1 focus:ring-[#FC4C02]/30 transition-all placeholder:text-gray-400"
              />
            </div>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider px-4 py-3 rounded-[12px] border transition-all ${showFilters ? 'bg-[#FC4C02] border-[#FC4C02] text-white' : 'bg-white border-[#DADADA] text-gray-600 hover:border-[#FC4C02]/50'}`}
            >
              <SlidersHorizontal className="h-4 w-4" />
              <span className="hidden sm:inline">Filters</span>
            </button>
          </div>
        </div>
      </section>

      {/* ── FILTER PANEL ── */}
      {showFilters && (
        <div className="bg-white border-b border-[#DADADA]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 flex flex-wrap gap-6">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-2">Price Range</p>
              <div className="flex flex-wrap gap-2">
                {PRICE_FILTERS.map((f) => (
                  <button
                    key={f.id}
                    onClick={() => setPriceFilter(f.id)}
                    className={`text-[11px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-[8px] border transition-all ${priceFilter === f.id ? 'bg-[#FC4C02] border-[#FC4C02] text-white' : 'bg-white border-[#DADADA] text-gray-600 hover:border-[#FC4C02]/50'}`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-2">Minimum Rating</p>
              <div className="flex flex-wrap gap-2">
                {RATING_FILTERS.map((f) => (
                  <button
                    key={f.id}
                    onClick={() => setRatingFilter(f.id)}
                    className={`text-[11px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-[8px] border transition-all ${ratingFilter === f.id ? 'bg-[#FC4C02] border-[#FC4C02] text-white' : 'bg-white border-[#DADADA] text-gray-600 hover:border-[#FC4C02]/50'}`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── STATS BAR ── */}
      <div className="bg-white border-b border-[#DADADA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between flex-wrap gap-3">
          <div className="flex items-center gap-4 sm:gap-8 flex-wrap text-[11px] font-bold uppercase tracking-wider text-gray-500">
            <span><strong className="text-[#FC4C02] text-base font-black font-sans mr-1">450+</strong> Partner Gyms</span>
            <span><strong className="text-[#111] text-base font-black font-sans mr-1">28</strong> Cities</span>
            <span><strong className="text-[#111] text-base font-black font-sans mr-1">100%</strong> Verified</span>
          </div>
          <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-gray-400">
            <Filter className="h-3.5 w-3.5" />
            <span>{filtered.length} gyms found</span>
          </div>
        </div>
      </div>

      {/* ── GRID ── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filtered.map((gym) => (
              <GymCard key={gym.id} gym={gym} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 text-gray-400">
            <Dumbbell className="h-12 w-12 mx-auto mb-4 opacity-30" />
            <p className="font-bold text-sm uppercase tracking-wider">No gyms found</p>
            <p className="text-xs mt-1">Try adjusting your search or filters.</p>
          </div>
        )}
      </div>

      {/* ── CTA ── */}
      <section className="bg-[#111] py-16 md:py-20 mt-6">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2
            className="text-4xl md:text-6xl font-black uppercase tracking-tight text-white mb-4"
            style={{ fontFamily: "'Bebas Neue', sans-serif" }}
          >
            Own a <span className="text-[#FC4C02]">Gym?</span>
          </h2>
          <p className="text-sm text-gray-400 leading-relaxed mb-8 max-w-md mx-auto">
            List your gym on LiftLink's verified network. Reach thousands of active athletes in your city and grow your membership base.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/login"
              className="inline-flex items-center gap-2 bg-[#FC4C02] hover:bg-[#e04300] text-white text-[11px] font-bold uppercase tracking-wider px-8 py-3 rounded-[8px] transition-colors"
            >
              List Your Gym <ChevronRight className="h-4 w-4" />
            </Link>
            <Link
              to="/about"
              className="inline-flex items-center gap-2 bg-transparent border border-white/20 hover:border-white/50 text-white text-[11px] font-bold uppercase tracking-wider px-8 py-3 rounded-[8px] transition-colors"
            >
              Learn More
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}