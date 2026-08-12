import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Heart,
  MessageCircle,
  Share2,
  TrendingUp,
  Users,
  Flame,
  Trophy,
  Hash,
  ChevronRight,
  Plus,
  Star,
  Award,
  Zap,
  Activity,
  BarChart3,
} from 'lucide-react';

// ─── Mock Data ────────────────────────────────────────────────────────────────

const POSTS = [
  {
    id: 1,
    author: 'Arjun K.',
    avatar: 'AK',
    avatarBg: 'from-[#FC4C02] to-[#FF7A40]',
    role: 'Powerlifter · Pune',
    time: '2h ago',
    content:
      'Hit a new all-time PR today — 220kg deadlift at 83kg bodyweight! 18 months of consistent programming finally paying off. Gratitude to @LiftLink for connecting me with my coach Siddharth. 🔥',
    image: 'https://images.unsplash.com/photo-1534367507873-d2d7e24c797f?auto=format&fit=crop&w=800&q=80',
    likes: 147,
    comments: 38,
    tags: ['#Deadlift', '#PR', '#Powerlifting'],
    liked: false,
  },
  {
    id: 2,
    author: 'Priya S.',
    avatar: 'PS',
    avatarBg: 'from-[#8B5CF6] to-[#A78BFA]',
    role: 'Trainer · Mumbai',
    time: '5h ago',
    content:
      'Quick reminder: progressive overload is non-negotiable. Even 2.5kg added per week compounds massively over a year. Stop ego-lifting and start tracking. What metrics are you tracking right now?',
    image: null,
    likes: 213,
    comments: 62,
    tags: ['#Training', '#ProgressiveOverload', '#CoachTips'],
    liked: true,
  },
  {
    id: 3,
    author: 'Rahul M.',
    avatar: 'RM',
    avatarBg: 'from-[#0EA5E9] to-[#38BDF8]',
    role: 'Bodybuilder · Bangalore',
    time: '8h ago',
    content:
      'Six months of cut complete. Down 14kg, maintained 95% of strength. Diet discipline + workout structure + rest. No shortcuts. The LiftLink community kept me accountable every single week.',
    image: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=800&q=80',
    likes: 389,
    comments: 91,
    tags: ['#Transformation', '#Cutting', '#Accountability'],
    liked: false,
  },
  {
    id: 4,
    author: 'Ananya I.',
    avatar: 'AI',
    avatarBg: 'from-[#10B981] to-[#34D399]',
    role: 'Yoga Instructor · Chennai',
    time: '12h ago',
    content:
      'Recovery is training. If you\'re not spending at least 20 mins on mobility and breathwork per day, you\'re leaving performance on the table. Here\'s my morning routine that I recommend to all my clients 👇',
    image: null,
    likes: 176,
    comments: 44,
    tags: ['#Recovery', '#Mobility', '#Yoga'],
    liked: false,
  },
];

const CHALLENGES = [
  {
    id: 1,
    title: '30-Day Squat Challenge',
    participants: 2847,
    daysLeft: 12,
    reward: 'LiftLink Gold Badge',
    icon: <Zap className="h-5 w-5" />,
    accent: 'text-[#FC4C02]',
    bg: 'bg-[#FC4C02]/8',
    border: 'border-[#FC4C02]/25',
  },
  {
    id: 2,
    title: '5K Steps Every Day',
    participants: 5412,
    daysLeft: 8,
    reward: 'Community Champion',
    icon: <Activity className="h-5 w-5" />,
    accent: 'text-[#0EA5E9]',
    bg: 'bg-[#0EA5E9]/8',
    border: 'border-[#0EA5E9]/25',
  },
  {
    id: 3,
    title: 'Push-Up Progression',
    participants: 1934,
    daysLeft: 19,
    reward: 'Strength Badge',
    icon: <TrendingUp className="h-5 w-5" />,
    accent: 'text-[#10B981]',
    bg: 'bg-[#10B981]/8',
    border: 'border-[#10B981]/25',
  },
];

const TRENDING_TOPICS = [
  { tag: '#Powerlifting', posts: '4.2K posts' },
  { tag: '#FatLoss', posts: '3.8K posts' },
  { tag: '#ProgressiveOverload', posts: '2.9K posts' },
  { tag: '#HomeWorkout', posts: '2.4K posts' },
  { tag: '#NutritionTips', posts: '1.8K posts' },
  { tag: '#GymBro', posts: '1.5K posts' },
];

const ACTIVE_MEMBERS = [
  { name: 'Arjun K.', avatar: 'AK', avatarBg: 'from-[#FC4C02] to-[#FF7A40]', role: 'Powerlifter', badge: 'PRO' },
  { name: 'Priya S.', avatar: 'PS', avatarBg: 'from-[#8B5CF6] to-[#A78BFA]', role: 'Trainer', badge: 'COACH' },
  { name: 'Rahul M.', avatar: 'RM', avatarBg: 'from-[#0EA5E9] to-[#38BDF8]', role: 'Bodybuilder', badge: 'PRO' },
  { name: 'Vikram S.', avatar: 'VS', avatarBg: 'from-[#F59E0B] to-[#FCD34D]', role: 'Athlete', badge: null },
  { name: 'Kavya P.', avatar: 'KP', avatarBg: 'from-[#6366F1] to-[#818CF8]', role: 'Trainer', badge: 'COACH' },
];

// ─── Sub-components ───────────────────────────────────────────────────────────

function PostCard({ post }) {
  const [liked, setLiked] = useState(post.liked);
  const [likeCount, setLikeCount] = useState(post.likes);

  const handleLike = () => {
    setLiked(!liked);
    setLikeCount((c) => (liked ? c - 1 : c + 1));
  };

  return (
    <div className="bg-white border border-[#DADADA] rounded-[12px] overflow-hidden shadow-sm hover:shadow-md transition-all duration-200">
      {/* Author header */}
      <div className="flex items-center gap-3 p-5 pb-3">
        <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${post.avatarBg} flex items-center justify-center text-white font-bold text-sm shrink-0`}>
          {post.avatar}
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-bold text-[#111] leading-tight">{post.author}</p>
          <p className="text-[11px] text-gray-500">{post.role} · {post.time}</p>
        </div>
      </div>

      {/* Body */}
      <div className="px-5 pb-3">
        <p className="text-sm text-gray-700 leading-relaxed">{post.content}</p>
      </div>

      {/* Image */}
      {post.image && (
        <div className="mx-5 mb-3 rounded-[8px] overflow-hidden h-52">
          <img src={post.image} alt="Post" className="w-full h-full object-cover" />
        </div>
      )}

      {/* Tags */}
      <div className="px-5 pb-3 flex flex-wrap gap-1.5">
        {post.tags.map((tag) => (
          <span key={tag} className="text-[10px] font-semibold text-[#FC4C02] bg-[#FC4C02]/6 px-2 py-0.5 rounded-[6px]">
            {tag}
          </span>
        ))}
      </div>

      {/* Actions */}
      <div className="px-5 py-3 border-t border-[#F0F0F0] flex items-center gap-5">
        <button
          onClick={handleLike}
          className={`flex items-center gap-1.5 text-[11px] font-bold transition-colors ${liked ? 'text-[#FC4C02]' : 'text-gray-400 hover:text-[#FC4C02]'}`}
        >
          <Heart className={`h-4 w-4 ${liked ? 'fill-[#FC4C02]' : ''}`} />
          {likeCount}
        </button>
        <button className="flex items-center gap-1.5 text-[11px] font-bold text-gray-400 hover:text-[#111] transition-colors">
          <MessageCircle className="h-4 w-4" />
          {post.comments}
        </button>
        <button className="flex items-center gap-1.5 text-[11px] font-bold text-gray-400 hover:text-[#111] transition-colors ml-auto">
          <Share2 className="h-4 w-4" />
          Share
        </button>
      </div>
    </div>
  );
}

function ChallengeCard({ challenge }) {
  return (
    <div className={`border ${challenge.border} ${challenge.bg} rounded-[12px] p-4 hover:shadow-sm transition-all`}>
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className={`${challenge.accent}`}>{challenge.icon}</div>
        <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400 bg-white border border-[#DADADA] px-2 py-0.5 rounded-[6px]">
          {challenge.daysLeft}d left
        </span>
      </div>
      <h4 className="text-sm font-bold text-[#111] mb-1">{challenge.title}</h4>
      <p className="text-[11px] text-gray-500 mb-3">{challenge.participants.toLocaleString()} participants</p>
      <div className="flex items-center justify-between">
        <span className={`text-[10px] font-bold ${challenge.accent}`}>{challenge.reward}</span>
        <button className={`text-[10px] font-bold uppercase tracking-wider ${challenge.accent} hover:underline flex items-center gap-1`}>
          Join <ChevronRight className="h-3 w-3" />
        </button>
      </div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function CommunityPage() {
  return (
    <div className="bg-[#F9F9F9] min-h-screen text-[#111] font-sans">

      {/* ── HERO ── */}
      <section className="bg-white border-b border-[#DADADA] py-14 md:py-20">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-[#FC4C02] bg-[#FC4C02]/8 border border-[#FC4C02]/25 px-3 py-1 rounded-[6px] mb-5">
            <Users className="h-3 w-3" /> LiftLink Community
          </span>
          <h1
            className="text-5xl md:text-7xl font-black uppercase tracking-tight leading-[0.95] text-[#111] mb-5"
            style={{ fontFamily: "'Bebas Neue', sans-serif" }}
          >
            Train Together.<br />
            <span className="text-[#FC4C02]">Grow Together.</span>
          </h1>
          <p className="text-sm md:text-base font-light text-gray-500 leading-relaxed max-w-xl mx-auto mb-8">
            Share milestones, join fitness challenges, follow top athletes and trainers — all in one community built for serious fitness people.
          </p>

          {/* Stats row */}
          <div className="flex flex-wrap items-center justify-center gap-8 text-center">
            {[
              { value: '50K+', label: 'Active Members', icon: <Users className="h-4 w-4 text-[#FC4C02]" /> },
              { value: '1.2K+', label: 'Daily Posts', icon: <BarChart3 className="h-4 w-4 text-[#FC4C02]" /> },
              { value: '300+', label: 'Live Challenges', icon: <Trophy className="h-4 w-4 text-[#FC4C02]" /> },
            ].map((stat) => (
              <div key={stat.label} className="flex flex-col items-center">
                <div className="flex items-center gap-1.5 mb-1">{stat.icon}
                  <span className="text-2xl font-black text-[#111]">{stat.value}</span>
                </div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── MAIN LAYOUT: Feed + Sidebar ── */}
      <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 lg:grid-cols-3 gap-8">

        {/* ─ LEFT / FEED ─ */}
        <div className="lg:col-span-2 space-y-5">

          {/* Compose prompt */}
          <div className="bg-white border border-[#DADADA] rounded-[12px] p-4 flex items-center gap-3 shadow-sm">
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#FC4C02] to-[#FF7A40] flex items-center justify-center text-white font-bold text-sm shrink-0">
              U
            </div>
            <div className="flex-1 bg-[#F4F4F4] rounded-[8px] px-4 py-2.5 text-sm text-gray-400 cursor-pointer hover:bg-[#EFEFEF] transition-colors">
              Share a milestone, tip, or question…
            </div>
            <Link
              to="/login"
              className="inline-flex items-center gap-1.5 bg-[#FC4C02] hover:bg-[#e04300] text-white text-[10px] font-bold uppercase tracking-wider px-3 py-2 rounded-[8px] transition-colors shrink-0"
            >
              <Plus className="h-3.5 w-3.5" /> Post
            </Link>
          </div>

          {/* Feed label */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Flame className="h-4 w-4 text-[#FC4C02]" />
              <span className="text-[11px] font-bold uppercase tracking-wider text-gray-500">Trending Posts</span>
            </div>
            <span className="text-[10px] font-bold text-[#FC4C02] cursor-pointer hover:underline">View All</span>
          </div>

          {/* Posts */}
          {POSTS.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}

          {/* Load more */}
          <div className="text-center pt-4">
            <Link
              to="/login"
              className="inline-flex items-center gap-2 bg-white border border-[#DADADA] hover:border-[#FC4C02]/50 text-[#111] text-[11px] font-bold uppercase tracking-wider px-6 py-2.5 rounded-[8px] transition-all shadow-sm"
            >
              Load More Posts <ChevronRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        {/* ─ RIGHT / SIDEBAR ─ */}
        <div className="space-y-6">

          {/* Active Challenges */}
          <div className="bg-white border border-[#DADADA] rounded-[12px] p-5 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Trophy className="h-4 w-4 text-[#FC4C02]" />
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#111]">Active Challenges</span>
              </div>
              <span className="text-[10px] font-bold text-[#FC4C02] cursor-pointer hover:underline">See All</span>
            </div>
            <div className="space-y-3">
              {CHALLENGES.map((c) => (
                <ChallengeCard key={c.id} challenge={c} />
              ))}
            </div>
          </div>

          {/* Trending Topics */}
          <div className="bg-white border border-[#DADADA] rounded-[12px] p-5 shadow-sm">
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp className="h-4 w-4 text-[#FC4C02]" />
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#111]">Trending Topics</span>
            </div>
            <div className="space-y-2.5">
              {TRENDING_TOPICS.map((t, i) => (
                <div key={t.tag} className="flex items-center justify-between group cursor-pointer">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold text-gray-300 w-4">{i + 1}</span>
                    <span className="text-[11px] font-bold text-[#FC4C02] group-hover:underline">{t.tag}</span>
                  </div>
                  <span className="text-[10px] text-gray-400">{t.posts}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Active Members */}
          <div className="bg-white border border-[#DADADA] rounded-[12px] p-5 shadow-sm">
            <div className="flex items-center gap-2 mb-4">
              <Star className="h-4 w-4 text-[#FC4C02]" />
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#111]">Top Members</span>
            </div>
            <div className="space-y-3">
              {ACTIVE_MEMBERS.map((m) => (
                <div key={m.name} className="flex items-center gap-3">
                  <div className={`w-9 h-9 rounded-full bg-gradient-to-br ${m.avatarBg} flex items-center justify-center text-white font-bold text-sm shrink-0`}>
                    {m.avatar}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold text-[#111] leading-tight">{m.name}</p>
                    <p className="text-[10px] text-gray-500">{m.role}</p>
                  </div>
                  {m.badge && (
                    <span className="text-[9px] font-bold uppercase tracking-wider text-[#FC4C02] bg-[#FC4C02]/8 border border-[#FC4C02]/25 px-2 py-0.5 rounded-[6px]">
                      {m.badge}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Join CTA card */}
          <div className="bg-[#111] rounded-[12px] p-6 text-center">
            <Award className="h-8 w-8 text-[#FC4C02] mx-auto mb-3" />
            <h4
              className="text-xl font-black uppercase text-white mb-2"
              style={{ fontFamily: "'Bebas Neue', sans-serif" }}
            >
              Join the Movement
            </h4>
            <p className="text-[11px] text-gray-400 leading-relaxed mb-4">
              Connect with athletes, track challenges, and share your progress with a community that keeps you accountable.
            </p>
            <Link
              to="/login"
              className="inline-flex items-center gap-2 bg-[#FC4C02] hover:bg-[#e04300] text-white text-[10px] font-bold uppercase tracking-wider px-6 py-2.5 rounded-[8px] transition-colors w-full justify-center"
            >
              Get Started Free <ChevronRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}