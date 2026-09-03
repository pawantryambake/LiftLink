import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';
import {
  Search,
  Star,
  MapPin,
  Award,
  Filter,
  ChevronRight,
  Dumbbell,
  Users,
  Flame,
  Heart,
  Zap,
  Activity,
} from 'lucide-react';

const CATEGORIES = [
  { id: 'all', label: 'All Trainers', icon: <Users className="h-4 w-4" /> },
  { id: 'strength', label: 'Strength Training', icon: <Dumbbell className="h-4 w-4" /> },
  { id: 'weight-loss', label: 'Weight Loss', icon: <Flame className="h-4 w-4" /> },
  { id: 'muscle', label: 'Muscle Building', icon: <Zap className="h-4 w-4" /> },
  { id: 'yoga', label: 'Yoga & Mobility', icon: <Heart className="h-4 w-4" /> },
  { id: 'cardio', label: 'Cardio & HIIT', icon: <Activity className="h-4 w-4" /> },
];

const TRAINERS = [
  {
    id: 1,
    name: 'Arjun Kapoor',
    specialization: 'Strength & Powerlifting',
    category: 'strength',
    experience: '8 Years',
    rating: 4.9,
    reviews: 214,
    location: 'Pune, Maharashtra',
    price: '₹1,800/session',
    description: 'Elite powerlifting coach with competitive experience across national meets. Specialises in squat, bench and deadlift programming for all levels.',
    tags: ['Powerlifting', 'Strength', 'Programming'],
    avatar: 'AK',
    avatarBg: 'from-[#FC4C02] to-[#FF7A40]',
    verified: true,
  },
  {
    id: 2,
    name: 'Priya Sharma',
    specialization: 'Weight Loss & Nutrition',
    category: 'weight-loss',
    experience: '6 Years',
    rating: 4.8,
    reviews: 187,
    location: 'Mumbai, Maharashtra',
    price: '₹1,500/session',
    description: 'Certified nutritionist and personal trainer helping clients achieve sustainable fat loss through science-backed training and diet protocols.',
    tags: ['Fat Loss', 'Nutrition', 'HIIT'],
    avatar: 'PS',
    avatarBg: 'from-[#8B5CF6] to-[#A78BFA]',
    verified: true,
  },
  {
    id: 3,
    name: 'Rahul Mehta',
    specialization: 'Hypertrophy & Bodybuilding',
    category: 'muscle',
    experience: '10 Years',
    rating: 4.9,
    reviews: 302,
    location: 'Bangalore, Karnataka',
    price: '₹2,200/session',
    description: 'Former NPC competitor turned coach. Expert in evidence-based hypertrophy training with a focus on progressive overload and periodisation.',
    tags: ['Bodybuilding', 'Hypertrophy', 'Aesthetics'],
    avatar: 'RM',
    avatarBg: 'from-[#0EA5E9] to-[#38BDF8]',
    verified: true,
  },
  {
    id: 4,
    name: 'Ananya Iyer',
    specialization: 'Yoga & Mobility',
    category: 'yoga',
    experience: '7 Years',
    rating: 4.7,
    reviews: 143,
    location: 'Chennai, Tamil Nadu',
    price: '₹1,200/session',
    description: 'RYT-500 certified yoga instructor with deep expertise in mobility work, pranayama, and recovery protocols for strength athletes.',
    tags: ['Yoga', 'Flexibility', 'Recovery'],
    avatar: 'AI',
    avatarBg: 'from-[#10B981] to-[#34D399]',
    verified: true,
  },
  {
    id: 5,
    name: 'Vikram Singh',
    specialization: 'Cardio & Athletic Conditioning',
    category: 'cardio',
    experience: '5 Years',
    rating: 4.8,
    reviews: 96,
    location: 'Delhi, NCR',
    price: '₹1,400/session',
    description: 'Former track athlete specialising in HIIT, metabolic conditioning and sports performance. Ideal for athletes looking to improve endurance.',
    tags: ['HIIT', 'Conditioning', 'Sports Performance'],
    avatar: 'VS',
    avatarBg: 'from-[#F59E0B] to-[#FCD34D]',
    verified: false,
  },
  {
    id: 6,
    name: 'Deepa Nair',
    specialization: 'Personal Training & Fat Loss',
    category: 'weight-loss',
    experience: '4 Years',
    rating: 4.6,
    reviews: 78,
    location: 'Hyderabad, Telangana',
    price: '₹1,100/session',
    description: 'ACE-certified personal trainer focused on beginner-friendly fat loss programmes with a strong emphasis on sustainable lifestyle changes.',
    tags: ['Fat Loss', 'Beginners', 'Lifestyle'],
    avatar: 'DN',
    avatarBg: 'from-[#EC4899] to-[#F472B6]',
    verified: false,
  },
  {
    id: 7,
    name: 'Siddharth Rao',
    specialization: 'Olympic Weightlifting',
    category: 'strength',
    experience: '9 Years',
    rating: 4.9,
    reviews: 168,
    location: 'Pune, Maharashtra',
    price: '₹2,500/session',
    description: 'National-level weightlifter and certified coach. Focuses on the snatch and clean & jerk technique with elite programming methodologies.',
    tags: ['Olympic Lifting', 'Technique', 'Strength'],
    avatar: 'SR',
    avatarBg: 'from-[#FC4C02] to-[#FF7A40]',
    verified: true,
  },
  {
    id: 8,
    name: 'Kavya Pillai',
    specialization: 'Muscle Building & Wellness',
    category: 'muscle',
    experience: '5 Years',
    rating: 4.7,
    reviews: 112,
    location: 'Kochi, Kerala',
    price: '₹1,300/session',
    description: 'Combining modern exercise science with mindful training. Helps clients build lean muscle while improving overall wellbeing and joint health.',
    tags: ['Muscle', 'Wellness', 'Science-Based'],
    avatar: 'KP',
    avatarBg: 'from-[#6366F1] to-[#818CF8]',
    verified: true,
  },
];

function StarRating({ rating }) {
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((s) => (
        <Star
          key={s}
          className={`h-3 w-3 ${s <= Math.floor(rating) ? 'text-[#FC4C02] fill-[#FC4C02]' : 'text-gray-300 fill-gray-200'}`}
        />
      ))}
    </div>
  );
}

function TrainerCard({ trainer }) {
  return (
    <div className="bg-white border border-[#DADADA] rounded-[12px] p-6 shadow-sm hover:shadow-md hover:border-[#FC4C02]/40 transition-all duration-200 flex flex-col gap-4">
      {/* Top row: avatar + meta */}
      <div className="flex items-start gap-4">
        <div className={`w-14 h-14 rounded-[12px] bg-gradient-to-br ${trainer.avatarBg} flex items-center justify-center text-white font-bold font-heading text-lg shrink-0`}>
          {trainer.avatar}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="font-heading text-lg text-[#111] uppercase tracking-wide">{trainer.name}</h3>
            {trainer.verified && (
              <span className="inline-flex items-center gap-1 text-[9px] font-bold uppercase tracking-wider text-[#FC4C02] bg-[#FC4C02]/8 border border-[#FC4C02]/25 px-2 py-0.5 rounded-[6px]">
                <Award className="h-2.5 w-2.5" />Verified
              </span>
            )}
          </div>
          <p className="text-xs font-semibold text-gray-500 mt-0.5">{trainer.specialization}</p>
          <div className="flex items-center gap-3 mt-1.5 flex-wrap">
            <div className="flex items-center gap-1.5">
              <StarRating rating={trainer.rating} />
              <span className="text-[11px] font-bold text-[#111]">{trainer.rating}</span>
              <span className="text-[11px] text-gray-400">({trainer.reviews})</span>
            </div>
          </div>
        </div>
      </div>

      {/* Info grid */}
      <div className="grid grid-cols-2 gap-2 text-[11px]">
        <div className="flex items-center gap-1.5 text-gray-500">
          <MapPin className="h-3 w-3 shrink-0 text-gray-400" />
          <span className="truncate">{trainer.location}</span>
        </div>
        <div className="flex items-center gap-1.5 text-gray-500">
          <Dumbbell className="h-3 w-3 shrink-0 text-gray-400" />
          <span>{trainer.experience} Experience</span>
        </div>
      </div>

      {/* Description */}
      <p className="text-[12px] text-gray-500 leading-relaxed line-clamp-3">{trainer.description}</p>

      {/* Tags */}
      <div className="flex flex-wrap gap-1.5">
        {trainer.tags.map((tag) => (
          <span key={tag} className="text-[10px] font-semibold uppercase tracking-wider text-gray-600 bg-[#F4F4F4] border border-[#DADADA] px-2 py-0.5 rounded-[6px]">
            {tag}
          </span>
        ))}
      </div>

      {/* Footer row */}
      <div className="flex items-center justify-between pt-2 border-t border-[#F0F0F0] mt-auto">
        <span className="text-sm font-bold text-[#111]">{trainer.price}</span>
        <button className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-white bg-[#111] hover:bg-[#FC4C02] px-4 py-2 rounded-[8px] transition-colors duration-200">
          View Profile <ChevronRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}

export default function TrainersPage() {
  const [trainersData, setTrainersData] = useState(TRAINERS);
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');

  useEffect(() => {
    async function loadTrainers() {
      try {
        const res = await api.get('/trainers');
        if (res && res.success && Array.isArray(res.data) && res.data.length > 0) {
          const apiTrainers = res.data.map((t) => ({
            id: t._id,
            name: t.name || t.user?.name || 'Coach',
            specialization: (t.specializations && t.specializations[0]) || 'Personal Trainer',
            category: 'strength',
            experience: `${t.experienceYears || 5} Years`,
            rating: t.rating || 4.9,
            reviews: t.totalReviews || 80,
            location: t.gym?.city || 'India',
            price: `₹${t.hourlyRate || 1500}/session`,
            description: t.bio || 'Certified fitness trainer dedicated to client goal achievement.',
            tags: t.specializations || ['Strength', 'Fitness'],
            avatar: (t.name || t.user?.name || 'TR').split(' ').map(n=>n[0]).join('').substring(0,2),
            avatarBg: 'from-[#FC4C02] to-[#FF7A40]',
            verified: t.isVerified || true,
          }));
          setTrainersData(apiTrainers);
        }
      } catch (err) {
        console.error('Failed to load trainers from backend API:', err);
      }
    }
    loadTrainers();
  }, []);

  const filtered = trainersData.filter((t) => {
    const matchesCategory = activeCategory === 'all' || t.category === activeCategory;
    const q = search.toLowerCase();
    const matchesSearch =
      !q ||
      t.name.toLowerCase().includes(q) ||
      t.specialization.toLowerCase().includes(q) ||
      t.location.toLowerCase().includes(q) ||
      (t.tags && t.tags.some((tag) => tag.toLowerCase().includes(q)));
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="bg-[#F9F9F9] min-h-screen text-[#111] font-sans">

      {/* ── HERO ── */}
      <section className="bg-white border-b border-[#DADADA] py-12 md:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center">
          <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-[#FC4C02] bg-[#FC4C02]/8 border border-[#FC4C02]/25 px-3 py-1 rounded-[6px] mb-5">
            <Award className="h-3 w-3" /> Certified Professionals
          </span>
          <h1
            className="text-4xl sm:text-5xl md:text-7xl font-black uppercase tracking-tight leading-[0.95] text-[#111] mb-5"
            style={{ fontFamily: "'Bebas Neue', sans-serif" }}
          >
            Find Your<br />
            <span className="text-[#FC4C02]">Expert Coach</span>
          </h1>
          <p className="text-sm md:text-base font-light text-gray-500 leading-relaxed max-w-xl mx-auto mb-8">
            Browse our network of verified, certified trainers. Filter by specialisation, location, and experience to find the coach who fits your goals.
          </p>

          {/* Search bar */}
          <div className="relative max-w-lg mx-auto">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search by name, specialization, or location…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-11 pr-4 py-3 text-sm bg-white border border-[#DADADA] rounded-[12px] outline-none focus:border-[#FC4C02] focus:ring-1 focus:ring-[#FC4C02]/30 transition-all placeholder:text-gray-400"
            />
          </div>
        </div>
      </section>

      {/* ── STATS BAR ── */}
      <div className="bg-white border-b border-[#DADADA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between flex-wrap gap-3">
          <div className="flex items-center gap-4 sm:gap-8 flex-wrap text-[11px] font-bold uppercase tracking-wider text-gray-500">
            <span><strong className="text-[#FC4C02] text-base font-black font-sans mr-1">1,200+</strong> Certified Trainers</span>
            <span><strong className="text-[#111] text-base font-black font-sans mr-1">98%</strong> Client Satisfaction</span>
            <span><strong className="text-[#111] text-base font-black font-sans mr-1">15+</strong> Specialisations</span>
          </div>
          <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-gray-400">
            <Filter className="h-3.5 w-3.5" />
            <span>{filtered.length} results</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
        {/* ── CATEGORY FILTERS ── */}
        <div className="flex flex-wrap gap-2 mb-10">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider px-4 py-2 rounded-[8px] border transition-all duration-150 ${
                activeCategory === cat.id
                  ? 'bg-[#FC4C02] border-[#FC4C02] text-white'
                  : 'bg-white border-[#DADADA] text-gray-600 hover:border-[#FC4C02]/50 hover:text-[#FC4C02]'
              }`}
            >
              {cat.icon}
              {cat.label}
            </button>
          ))}
        </div>

        {/* ── GRID ── */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filtered.map((trainer) => (
              <TrainerCard key={trainer.id} trainer={trainer} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 text-gray-400">
            <Dumbbell className="h-12 w-12 mx-auto mb-4 opacity-30" />
            <p className="font-bold text-sm uppercase tracking-wider">No trainers found</p>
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
            Are You a <span className="text-[#FC4C02]">Trainer?</span>
          </h2>
          <p className="text-sm text-gray-400 leading-relaxed mb-8 max-w-md mx-auto">
            Join LiftLink's verified trainer network. Grow your client base, manage sessions, and build your fitness brand.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/login"
              className="inline-flex items-center gap-2 bg-[#FC4C02] hover:bg-[#e04300] text-white text-[11px] font-bold uppercase tracking-wider px-8 py-3 rounded-[8px] transition-colors"
            >
              Apply as a Trainer <ChevronRight className="h-4 w-4" />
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