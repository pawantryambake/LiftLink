import React, { useState } from 'react';
import { 
  Sparkles, 
  Award, 
  Check, 
  RefreshCw,
  Trophy,
  Target,
  Zap,
  Users,
  Medal,
  ChevronRight
} from 'lucide-react';

export const Challenges = () => {
  // State variables for challenge joins & triggers
  const [joinedFeatured, setJoinedFeatured] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [isEmptyState, setIsEmptyState] = useState(false);

  // User details
  const userStats = {
    joined: 3,
    completed: 8,
    rank: '#42',
    points: '2,450 pts'
  };

  // Mock Active Challenges database
  const activeChallenges = [
    {
      id: 1,
      title: '30-Day Transformation Challenge',
      desc: 'Complete 20 strength splits, track calories daily, and achieve your goal consistency targets.',
      difficulty: 'Hard',
      participants: '3,420 joined',
      duration: '30 Days',
      reward: '🥇 Gold Champion Badge',
      progress: 65,
      img: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=600&q=80',
      tag: 'featured'
    },
    {
      id: 2,
      title: '10K Squat Community Event',
      desc: 'A collaborative target for all Delhi NCR members to hit a collective squat split.',
      difficulty: 'Medium',
      participants: '850 joined',
      duration: '7 Days',
      reward: '🔥 Squat Master Badge',
      progress: 40,
      img: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=600&q=80',
      tag: 'active'
    },
    {
      id: 3,
      title: 'HIIT Cardio Interval Blitz',
      desc: 'High intensity cardiovascular training splits. Burn maximum calories per session.',
      difficulty: 'Easy',
      participants: '1,200 joined',
      duration: '14 Days',
      reward: '⚡ Cardio King Badge',
      progress: 90,
      img: 'https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?auto=format&fit=crop&w=600&q=80',
      tag: 'active'
    }
  ];

  // My current enrolled timeline
  const myTimeline = [
    { name: 'HIIT Cardio Interval Blitz', progress: '90%', status: 'active', bg: 'w-[90%]' },
    { name: '10K Squat Community Event', progress: '40%', status: 'active', bg: 'w-[40%]' },
    { name: 'Delhi Powerlifting Meet', progress: '100%', status: 'completed', bg: 'w-[100%]' }
  ];

  // Leaderboard data
  const leaderboard = [
    { rank: 1, name: 'Aryan Kumar', points: 3820, workouts: 45, badge: '🥇 Power Legend' },
    { rank: 2, name: 'Neha Sharma', points: 3450, workouts: 38, badge: '🔥 Consistent' },
    { rank: 3, name: 'Kabir Sen', points: 3100, workouts: 34, badge: '💪 Force' },
    { rank: 4, name: 'Pawan Kumar (You)', points: 2450, workouts: 28, badge: '⚡ Rising Star', isCurrentUser: true },
    { rank: 5, name: 'Priya Verma', points: 2200, workouts: 22, badge: '🧘 Yogi' },
    { rank: 6, name: 'Rohan Mehta', points: 1980, workouts: 18, badge: '🦾 Builder' }
  ];

  // Upcoming Challenges
  const upcomingChallenges = [
    { title: 'Push-up Blitz Week', date: 'Starts in 2 days', img: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80' },
    { title: 'Marathon Endurance Week', date: 'Starts in 5 days', img: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=150&q=80' },
    { title: 'Yoga Stretch Challenge', date: 'Starts in 9 days', img: 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&w=150&q=80' }
  ];

  // Badges lists
  const badges = [
    { title: 'Gold Champion', desc: 'Complete 30-day challenge splits', icon: '🥇', color: 'bg-amber-50 text-amber-600 border-amber-200' },
    { title: '30-Day Streak', desc: 'Consistent workouts logged', icon: '🔥', color: 'bg-red-50 text-red-600 border-red-200' },
    { title: 'Muscle Master', desc: 'Lifted 10,000kg in cumulative volume', icon: '💪', color: 'bg-blue-50 text-blue-600 border-blue-200' },
    { title: 'Cardio King', desc: 'Burned 5,000 kcal in cardio logs', icon: '🏃', color: 'bg-emerald-50 text-emerald-600 border-emerald-200' },
    { title: 'Fitness Legend', desc: 'Earned 2,000 points on leaderboards', icon: '⚡', color: 'bg-violet-50 text-violet-600 border-violet-200' },
    { title: 'Community Hero', desc: 'Matched with 5 workout partners', icon: '🏆', color: 'bg-indigo-50 text-indigo-600 border-indigo-200' }
  ];

  const handleJoinFeatured = () => {
    setJoinedFeatured(!joinedFeatured);
    if (!joinedFeatured) {
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 3000);
    }
  };

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#242428] font-sans selection:bg-[#FF6B35] selection:text-[#242428] pb-12 relative overflow-hidden">
      
      {/* Dynamic simulated vector confetti overlay */}
      {showConfetti && (
        <div className="absolute inset-0 pointer-events-none z-50 overflow-hidden flex items-center justify-center">
          <div className="absolute h-96 w-96 rounded-full bg-[#FF6B35]/10 animate-ping opacity-75" />
          <div className="bg-[#242428]/95 text-[#FF6B35] border border-white/10 rounded-[12px] px-6 py-4 flex items-center space-x-3.5 shadow-2xl animate-bounce">
            <Trophy className="h-6 w-6 text-[#FF6B35]" />
            <div className="text-xs text-left">
              <div className="font-bold uppercase tracking-wider text-[10px]">Challenge Enrolled!</div>
              <p className="text-white mt-0.5 font-sans leading-none">Goal splits successfully logged on your tracker.</p>
            </div>
          </div>
        </div>
      )}

      {/* HEADER SECTION */}
      <div className="mb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="text-left">
          <h2 className="text-5xl font-black tracking-tight uppercase font-heading text-[#242428] leading-none">
            Fitness Challenges
          </h2>
          <p className="text-xs text-gray-500 font-medium tracking-wide mt-1">
            Push yourself, earn rewards and stay consistent.
          </p>
        </div>

        {/* Toggle Empty State controls */}
        <div className="flex items-center space-x-2 text-[10px] font-heading font-bold uppercase tracking-widest w-full md:w-auto shrink-0 pb-1 md:pb-0 overflow-x-auto">
          <button 
            onClick={() => setIsEmptyState(!isEmptyState)}
            className="flex items-center space-x-1.5 border border-dashed border-[#E5E5E5] hover:border-black text-gray-400 hover:text-black bg-white h-9 px-3.5 rounded-[6px] transition-colors shrink-0"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            <span>Toggle Empty State</span>
          </button>
        </div>
      </div>

      {/* QUICK STATS ROW */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8 text-left">
        {[
          { label: 'Challenges Enrolled', value: userStats.joined, icon: <Target className="h-5 w-5 text-indigo-500" /> },
          { label: 'Completed Targets', value: userStats.completed, icon: <Check className="h-5 w-5 text-emerald-500" /> },
          { label: 'Current Leaderboard Rank', value: userStats.rank, icon: <Medal className="h-5 w-5 text-amber-500" /> },
          { label: 'Lifetime Reward Points', value: userStats.points, icon: <Zap className="h-5 w-5 text-violet-500 animate-pulse" /> }
        ].map((item, idx) => (
          <div key={idx} className="bg-white border border-[#E5E5E5] rounded-[16px] p-4 shadow-sm flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-[9px] font-extrabold uppercase tracking-wider text-gray-400 font-mono block">{item.label}</span>
              <div className="text-xl font-bold text-[#242428]">{item.value}</div>
            </div>
            <div className="h-10 w-10 bg-gray-50 rounded-[10px] flex items-center justify-center border border-gray-100">
              {item.icon}
            </div>
          </div>
        ))}
      </div>

      {isEmptyState ? (
        /* EMPTY STATE SCREEN */
        <div className="bg-white border border-[#E5E5E5] rounded-[24px] p-12 text-center shadow-sm max-w-lg mx-auto space-y-6">
          <div className="h-20 w-20 rounded-full bg-gray-50 border-2 border-dashed border-[#E5E5E5] flex items-center justify-center mx-auto text-3xl">
            🏆
          </div>
          <div className="space-y-1.5 text-center">
            <h3 className="text-2xl font-bold tracking-tight text-[#242428]">No Enrolled Challenges</h3>
            <p className="text-xs text-gray-500 max-w-xs mx-auto leading-relaxed">
              You haven't joined any challenges yet. Push your boundaries and join splits below to start.
            </p>
          </div>
          <button 
            onClick={() => setIsEmptyState(false)}
            className="bg-[#FF6B35] hover:bg-[#E85C27] text-white border border-[#FF6B35] hover:border-[#E85C27] font-heading text-[10px] font-bold uppercase tracking-widest px-6 py-3 rounded-[6px] transition-colors cursor-pointer"
          >
            Explore Challenges
          </button>
        </div>
      ) : (
        /* DISCOVER PANELS VIEW */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT COLUMN: Featured Hero, Active list, timelines (8/12 span) */}
          <div className="lg:col-span-8 space-y-8 text-left">
            
            {/* FEATURED HERO CHALLENGE */}
            <div className="bg-white border border-[#E5E5E5] rounded-[24px] overflow-hidden shadow-sm hover:border-black transition-colors relative group">
              
              {/* Photo Frame */}
              <div className="h-64 relative overflow-hidden border-b border-gray-150">
                <img 
                  src={activeChallenges[0].img} 
                  alt={activeChallenges[0].title} 
                  className="h-full w-full object-cover group-hover:scale-101 transition-transform duration-300"
                />
                
                <span className="absolute top-4 left-4 bg-[#FF6B35] text-[#242428] border border-black/5 font-mono text-[8.5px] font-extrabold px-3 py-1 rounded-full flex items-center space-x-1 shadow-sm">
                  <Award className="h-3.5 w-3.5 text-[#242428]" />
                  <span>FEATURED CHALLENGE</span>
                </span>

                <span className="absolute bottom-4 right-4 bg-red-50 text-red-600 font-mono text-[8.5px] font-bold px-2.5 py-1 rounded shadow-sm">
                  12 Days Remaining
                </span>
              </div>

              {/* Details block */}
              <div className="p-6 space-y-5">
                
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                  <div className="space-y-0.5">
                    <h3 className="text-2xl font-bold tracking-tight text-[#242428]">{activeChallenges[0].title}</h3>
                    <p className="text-[10px] text-gray-400 font-semibold uppercase tracking-wider">
                      Target Prize: {activeChallenges[0].reward}
                    </p>
                  </div>

                  <div className="flex items-center space-x-1 text-indigo-600 font-bold text-xs bg-indigo-50 border border-indigo-150 rounded-[8px] px-2.5 py-1 shrink-0">
                    <Users className="h-4 w-4" />
                    <span>{activeChallenges[0].participants}</span>
                  </div>
                </div>

                <p className="text-xs text-gray-500 font-medium leading-relaxed font-sans">{activeChallenges[0].desc}</p>

                {/* Progress bar info */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-[10px] font-mono font-bold text-gray-400 uppercase tracking-wider">
                    <span>Enrolled Progress</span>
                    <span>{joinedFeatured ? '65%' : '0%'}</span>
                  </div>

                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div 
                      className={`h-full bg-[#242428] rounded-full transition-all duration-500 ${
                        joinedFeatured ? 'w-[65%]' : 'w-0'
                      }`} 
                    />
                  </div>
                </div>

                {/* Actions */}
                <div className="flex justify-between items-center pt-2">
                  <button 
                    onClick={() => alert("Transformations splits detail sheet loaded.")}
                    className="text-xs text-gray-500 hover:text-black font-bold uppercase tracking-wider font-heading flex items-center space-x-1"
                  >
                    <span>View Details</span>
                    <ChevronRight className="h-4 w-4" />
                  </button>

                  <button 
                    onClick={handleJoinFeatured}
                    className={`font-heading text-[10px] font-bold uppercase tracking-widest h-10 px-6 rounded-[6px] transition-colors border cursor-pointer ${
                      joinedFeatured 
                        ? 'border-emerald-500 bg-emerald-50 text-emerald-600' 
                        : 'border-[#242428] bg-[#242428] text-white hover:bg-[#FF6B35] hover:text-[#242428]'
                    }`}
                  >
                    {joinedFeatured ? 'Joined Challenge' : 'Join Challenge'}
                  </button>
                </div>

              </div>
            </div>

            {/* MY CURRENT ENROLLED TIMELINE PROGRESS */}
            <div className="bg-white border border-[#E5E5E5] rounded-[20px] p-6 shadow-sm space-y-4">
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-gray-400 font-mono block">My Challenges Timeline</span>
              
              <div className="space-y-4">
                {myTimeline.map((item, idx) => (
                  <div key={idx} className="border-b border-gray-150 last:border-b-0 pb-4 last:pb-0 space-y-2">
                    <div className="flex justify-between items-center text-xs">
                      <div className="font-bold text-[#242428]">{item.name}</div>
                      <span className={`font-mono text-[9.5px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${
                        item.status === 'completed' ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'
                      }`}>
                        {item.progress} &bull; {item.status}
                      </span>
                    </div>

                    <div className="flex items-center space-x-3.5">
                      <div className="flex-grow h-2 bg-gray-100 rounded-full overflow-hidden">
                        <div className={`h-full bg-emerald-500 rounded-full ${item.bg}`} />
                      </div>
                      
                      <button 
                        onClick={() => alert(`Resuming log sheets for ${item.name}`)}
                        className="bg-[#FF6B35] hover:bg-[#E85C27] text-white border border-[#FF6B35] hover:border-[#E85C27] font-heading text-[9px] font-bold uppercase tracking-wider h-7 px-3.5 rounded-[4px] transition-colors shrink-0"
                      >
                        Continue
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* ACTIVE DISCOVER CARDS LIST */}
            <div className="space-y-4">
              <h4 className="text-xl font-heading font-black tracking-widest text-[#242428] uppercase">Explore Active Challenges</h4>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {activeChallenges.slice(1).map((ch) => (
                  <div key={ch.id} className="bg-white border border-[#E5E5E5] rounded-[20px] overflow-hidden shadow-sm hover:border-black transition-colors flex flex-col group cursor-pointer">
                    
                    {/* Image frame */}
                    <div className="h-44 relative overflow-hidden border-b border-gray-150 shrink-0">
                      <img src={ch.img} alt={ch.title} className="h-full w-full object-cover group-hover:scale-101 transition-transform duration-300" />
                      
                      <span className={`absolute top-3 left-3 border font-mono text-[7.5px] font-extrabold px-2.5 py-0.5 rounded-full shadow-sm ${
                        ch.difficulty === 'Hard' ? 'bg-red-50 text-red-600 border-red-200' : 'bg-amber-50 text-amber-600 border-amber-200'
                      }`}>
                        {ch.difficulty} DIFFICULTY
                      </span>

                      <span className="absolute bottom-3 right-3 bg-[#242428] text-white font-mono text-[7.5px] font-extrabold px-2 py-0.5 rounded shadow-sm">
                        {ch.duration}
                      </span>
                    </div>

                    {/* Details block */}
                    <div className="p-4 flex-grow flex flex-col justify-between space-y-4 text-left">
                      
                      <div className="space-y-1">
                        <div className="flex justify-between items-start gap-1">
                          <h5 className="font-bold text-[#242428] text-base leading-tight">{ch.title}</h5>
                        </div>
                        <p className="text-[10px] text-gray-500 font-medium font-sans leading-relaxed">{ch.desc}</p>
                      </div>

                      {/* Reward status */}
                      <div className="p-2.5 bg-gray-50 border border-gray-150 rounded-[8px] text-[10px] font-sans flex items-center justify-between">
                        <span className="text-gray-400 font-mono text-[9px] font-bold">REWARD</span>
                        <strong className="text-[#242428]">{ch.reward}</strong>
                      </div>

                      {/* Card Footer Actions */}
                      <div className="flex items-center justify-between border-t border-gray-100 pt-3.5">
                        <div className="text-[9.5px] font-mono text-gray-400 font-bold uppercase tracking-wider flex items-center space-x-1">
                          <Users className="h-3.5 w-3.5" />
                          <span>{ch.participants}</span>
                        </div>

                        <button 
                          onClick={() => alert(`Enrolled in ${ch.title}!`)}
                          className="bg-[#FF6B35] hover:bg-[#E85C27] text-white border border-[#FF6B35] hover:border-[#E85C27] h-8 px-4 rounded-[4px] transition-colors font-heading text-[9.5px] font-bold uppercase tracking-wider"
                        >
                          Join Now
                        </button>
                      </div>

                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* RIGHT COLUMN: Leaderboard panel, Badges grid, AI recommendation (4/12 span) */}
          <div className="lg:col-span-4 space-y-8 text-left">
            
            {/* LEADERBOARD TABLE CARD */}
            <div className="bg-white border border-[#E5E5E5] rounded-[24px] p-5 shadow-sm space-y-4">
              <div className="space-y-0.5">
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-gray-400 font-mono block">Community Standings</span>
                <h4 className="text-xl font-heading font-black tracking-widest text-[#242428] uppercase">Top 6 Leaderboard</h4>
              </div>

              <div className="space-y-2">
                {leaderboard.map((item, idx) => (
                  <div 
                    key={idx} 
                    className={`flex items-center justify-between p-2 rounded-[10px] border transition-colors ${
                      item.isCurrentUser 
                        ? 'bg-[#242428] text-white border-[#242428]' 
                        : 'hover:bg-gray-50 border-transparent hover:border-gray-200'
                    }`}
                  >
                    <div className="flex items-center space-x-3 text-xs">
                      <span className={`font-mono font-bold text-sm w-4 shrink-0 ${
                        item.rank === 1 ? 'text-amber-500 font-extrabold' : ''
                      }`}>
                        #{item.rank}
                      </span>
                      
                      <div className="space-y-0.5">
                        <div className="font-bold leading-tight">{item.name}</div>
                        <div className={`text-[9px] ${item.isCurrentUser ? 'text-[#FF6B35]' : 'text-gray-400'}`}>
                          {item.badge}
                        </div>
                      </div>
                    </div>

                    <div className="text-right text-[10px] font-mono font-bold">
                      <div>{item.points} pts</div>
                      <div className={`text-[8.5px] ${item.isCurrentUser ? 'text-gray-400' : 'text-gray-300'}`}>
                        {item.workouts} logs
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* AI RECOMMENDATION BOX */}
            <div className="bg-[#242428] text-white rounded-[24px] p-6 shadow-sm border border-white/5 relative overflow-hidden">
              <div className="absolute -bottom-20 -right-20 w-44 h-44 bg-white/5 rounded-full pointer-events-none" />
              
              <div className="space-y-4 relative z-10 font-sans">
                <div className="flex items-center space-x-2 text-[#FF6B35] font-mono text-[9px] font-extrabold uppercase tracking-widest">
                  <Sparkles className="h-3.5 w-3.5 animate-pulse" />
                  <span>Coach Recommendation Match</span>
                </div>

                <h4 className="text-2xl font-black uppercase font-heading tracking-tight leading-none">
                  Recommended Challenge
                </h4>

                <div className="p-3.5 bg-white/5 border border-white/10 rounded-[10px] space-y-2 text-xs">
                  <p className="text-[11px] text-gray-300 leading-relaxed">
                    "Based on your push day logs and streak metrics, we recommend the 10K Squat Community Event to maximize core stability."
                  </p>
                </div>

                <button 
                  onClick={() => alert("squat challenge enrolled success!")}
                  className="w-full bg-[#FF6B35] hover:bg-white text-[#242428] font-heading text-[10px] font-bold uppercase tracking-widest h-10 rounded-[6px] transition-colors"
                >
                  Join Challenge Now
                </button>
              </div>
            </div>

            {/* BADGES & REWARDS GRID */}
            <div className="bg-white border border-[#E5E5E5] rounded-[24px] p-5 shadow-sm space-y-4">
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-gray-400 font-mono block">Unlocked Achievements</span>
              
              <div className="grid grid-cols-2 gap-3 text-left">
                {badges.map((badge, idx) => (
                  <div key={idx} className={`p-3 border rounded-[12px] flex flex-col justify-between h-24 transition-colors ${badge.color}`}>
                    <span className="text-2xl select-none leading-none">{badge.icon}</span>
                    <div>
                      <div className="font-bold text-[#242428] text-[10.5px] leading-tight mt-1">{badge.title}</div>
                      <p className="text-[8px] text-gray-400 leading-none mt-0.5">{badge.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* UPCOMING CHALLENGES */}
            <div className="bg-white border border-[#E5E5E5] rounded-[24px] p-5 shadow-sm space-y-3.5">
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-gray-400 font-mono block">Upcoming Splits</span>
              
              <div className="space-y-3">
                {upcomingChallenges.map((ch, idx) => (
                  <div key={idx} className="flex items-center space-x-3 p-1 rounded-[10px] hover:bg-gray-50 transition-colors cursor-pointer">
                    <img src={ch.img} alt={ch.title} className="h-10 w-10 rounded-[8px] object-cover border border-gray-200" />
                    <div className="space-y-0.5 text-xs text-left">
                      <div className="font-bold text-[#242428]">{ch.title}</div>
                      <div className="text-[9.5px] text-gray-400">{ch.date}</div>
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

export default Challenges;
