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
  ChevronRight,
  CheckCircle,
  X
} from 'lucide-react';

export const Challenges = () => {
  // State variables for challenge joins & triggers
  const [joinedFeatured, setJoinedFeatured] = useState(false);
  const [joinedList, setJoinedList] = useState([]);
  const [isEmptyState, setIsEmptyState] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);
  const [selectedChallengeDetails, setSelectedChallengeDetails] = useState(null);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  // User details
  const userStats = {
    joined: 3 + joinedList.length + (joinedFeatured ? 1 : 0),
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
    showToast(joinedFeatured ? "Left 30-Day Transformation Challenge." : "Enrolled in 30-Day Transformation Challenge!");
  };

  const handleJoinChallenge = (id, title) => {
    if (!joinedList.includes(id)) {
      setJoinedList(prev => [...prev, id]);
      showToast(`Enrolled in ${title}!`);
    } else {
      setJoinedList(prev => prev.filter(item => item !== id));
      showToast(`Left ${title}.`);
    }
  };

  return (
    <div className="min-h-screen bg-[#F9F9F9] text-[#242428] font-sans selection:bg-[#FF6B35] selection:text-white pb-12">
      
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
            Fitness Challenges
          </h2>
          <p className="text-xs text-gray-500 font-medium tracking-wide mt-1">
            Push your boundaries, earn leaderboard badges, and stay consistent.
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

      {/* STATS OVERVIEW CARDS */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8 text-left">
        {[
          { title: "Enrolled", val: `${userStats.joined} Active`, icon: <Target className="h-4 w-4 text-[#FF6B35]" /> },
          { title: "Completed", val: `${userStats.completed} Badges`, icon: <Award className="h-4 w-4 text-emerald-500" /> },
          { title: "Global Rank", val: userStats.rank, icon: <Trophy className="h-4 w-4 text-amber-500" /> },
          { title: "Total Points", val: userStats.points, icon: <Zap className="h-4 w-4 text-indigo-500" /> }
        ].map((stat, idx) => (
          <div key={idx} className="bg-white border border-[#E5E5E5] rounded-[12px] p-4.5 shadow-sm hover:border-[#242428] transition-colors">
            <div className="flex justify-between items-center mb-2">
              <span className="text-[8.5px] font-extrabold uppercase tracking-widest text-gray-400 font-mono">{stat.title}</span>
              {stat.icon}
            </div>
            <div className="text-xl font-bold tracking-tight text-[#242428]">{stat.val}</div>
          </div>
        ))}
      </div>

      {isEmptyState ? (
        /* EMPTY STATE SCREEN */
        <div className="bg-white border border-[#E5E5E5] rounded-[12px] p-12 text-center shadow-sm max-w-lg mx-auto space-y-6">
          <div className="h-20 w-20 rounded-full bg-gray-50 border-2 border-dashed border-[#E5E5E5] flex items-center justify-center mx-auto text-3xl">
            🏆
          </div>
          <div className="space-y-1.5 text-center">
            <h3 className="text-2xl font-bold tracking-tight text-[#242428]">No Challenges Enrolled</h3>
            <p className="text-xs text-gray-500 max-w-xs mx-auto leading-relaxed">
              Join active community challenges to earn badges and unlock leaderboard points.
            </p>
          </div>
          <button 
            onClick={() => setIsEmptyState(false)}
            className="bg-[#FF6B35] hover:bg-[#E85C27] text-white border border-[#FF6B35] font-heading text-[10px] font-bold uppercase tracking-widest px-6 py-3 rounded-[12px] transition-colors cursor-pointer"
          >
            Explore Active Challenges
          </button>
        </div>
      ) : (
        /* MAIN GRID CONTENT VIEW */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT COLUMN */}
          <div className="lg:col-span-8 space-y-8 text-left">
            
            {/* FEATURED HERO CHALLENGE CARD */}
            <div className="bg-white border border-[#E5E5E5] rounded-[12px] overflow-hidden shadow-sm hover:border-black transition-colors relative group">
              <div className="h-56 relative overflow-hidden border-b border-gray-150">
                <img src={activeChallenges[0].img} alt={activeChallenges[0].title} className="h-full w-full object-cover group-hover:scale-101 transition-transform duration-300" />
                
                <span className="absolute top-4 left-4 bg-[#242428] text-[#FF6B35] border border-white/10 font-mono text-[8.5px] font-extrabold px-3 py-1 rounded-[6px] flex items-center space-x-1 shadow-sm">
                  <Sparkles className="h-3.5 w-3.5 text-[#FF6B35]" />
                  <span>FEATURED MONTHLY EVENT</span>
                </span>

                <span className="absolute bottom-4 right-4 bg-emerald-50 text-emerald-700 font-mono text-[8.5px] font-extrabold px-2.5 py-1 rounded-[6px] shadow-sm border border-emerald-200">
                  {activeChallenges[0].duration} Split
                </span>
              </div>

              <div className="p-6 space-y-4">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-2xl font-bold tracking-tight text-[#242428]">{activeChallenges[0].title}</h3>
                    <p className="text-[10px] text-gray-500 font-semibold uppercase tracking-wider mt-0.5">{activeChallenges[0].desc}</p>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3 border-t border-b border-gray-100 py-3.5 text-xs">
                  <div>
                    <span className="text-[8.5px] font-bold text-gray-400 uppercase font-mono block">Difficulty</span>
                    <strong className="text-[#242428]">{activeChallenges[0].difficulty}</strong>
                  </div>
                  <div>
                    <span className="text-[8.5px] font-bold text-gray-400 uppercase font-mono block">Participants</span>
                    <strong className="text-[#242428]">{activeChallenges[0].participants}</strong>
                  </div>
                  <div>
                    <span className="text-[8.5px] font-bold text-gray-400 uppercase font-mono block">Completion Reward</span>
                    <strong className="text-[#242428]">{activeChallenges[0].reward}</strong>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex justify-between items-center pt-1">
                  <button 
                    onClick={() => setSelectedChallengeDetails(activeChallenges[0])}
                    className="text-xs text-gray-500 hover:text-black font-bold uppercase tracking-wider font-heading flex items-center space-x-1 cursor-pointer"
                  >
                    <span>View Details</span>
                    <ChevronRight className="h-4 w-4" />
                  </button>

                  <button 
                    onClick={handleJoinFeatured}
                    className={`font-heading text-[10px] font-bold uppercase tracking-widest h-10 px-6 rounded-[12px] transition-colors border cursor-pointer ${
                      joinedFeatured 
                        ? 'border-emerald-500 bg-emerald-50 text-emerald-700' 
                        : 'border-[#FF6B35] bg-[#FF6B35] text-white hover:bg-[#E85C27]'
                    }`}
                  >
                    {joinedFeatured ? 'Joined Challenge' : 'Join Challenge'}
                  </button>
                </div>

              </div>
            </div>

            {/* MY CURRENT ENROLLED TIMELINE PROGRESS */}
            <div className="bg-white border border-[#E5E5E5] rounded-[12px] p-6 shadow-sm space-y-4">
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-gray-400 font-mono block">My Challenges Timeline</span>
              
              <div className="space-y-4">
                {myTimeline.map((item, idx) => (
                  <div key={idx} className="border-b border-gray-150 last:border-b-0 pb-4 last:pb-0 space-y-2">
                    <div className="flex justify-between items-center text-xs">
                      <div className="font-bold text-[#242428]">{item.name}</div>
                      <span className={`font-mono text-[9.5px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-[6px] ${
                        item.status === 'completed' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-amber-50 text-amber-700 border border-amber-200'
                      }`}>
                        {item.progress} &bull; {item.status}
                      </span>
                    </div>

                    <div className="flex items-center space-x-3.5">
                      <div className="flex-grow h-2 bg-gray-150 rounded-full overflow-hidden">
                        <div className={`h-full bg-[#FF6B35] rounded-full ${item.bg}`} />
                      </div>
                      
                      <button 
                        onClick={() => showToast(`Resumed challenge tracking for ${item.name}`)}
                        className="bg-[#FF6B35] hover:bg-[#E85C27] text-white border border-[#FF6B35] font-heading text-[9px] font-bold uppercase tracking-wider h-7 px-3.5 rounded-[6px] transition-colors shrink-0 cursor-pointer"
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
                {activeChallenges.slice(1).map((ch) => {
                  const isEnrolled = joinedList.includes(ch.id);
                  return (
                    <div key={ch.id} className="bg-white border border-[#E5E5E5] rounded-[12px] overflow-hidden shadow-sm hover:border-black transition-colors flex flex-col group">
                      
                      <div className="h-44 relative overflow-hidden border-b border-gray-150 shrink-0">
                        <img src={ch.img} alt={ch.title} className="h-full w-full object-cover group-hover:scale-101 transition-transform duration-300" />
                        
                        <span className={`absolute top-3 left-3 border font-mono text-[7.5px] font-extrabold px-2.5 py-0.5 rounded-[6px] shadow-sm ${
                          ch.difficulty === 'Hard' ? 'bg-red-50 text-red-700 border-red-200' : 'bg-amber-50 text-amber-700 border-amber-200'
                        }`}>
                          {ch.difficulty} DIFFICULTY
                        </span>

                        <span className="absolute bottom-3 right-3 bg-[#242428] text-white font-mono text-[7.5px] font-extrabold px-2 py-0.5 rounded-[6px] shadow-sm">
                          {ch.duration}
                        </span>
                      </div>

                      <div className="p-4 flex-grow flex flex-col justify-between space-y-4 text-left">
                        
                        <div className="space-y-1">
                          <div className="flex justify-between items-start gap-1">
                            <h5 className="font-bold text-[#242428] text-base leading-tight">{ch.title}</h5>
                          </div>
                          <p className="text-[10px] text-gray-500 font-medium font-sans leading-relaxed">{ch.desc}</p>
                        </div>

                        <div className="p-2.5 bg-gray-50 border border-[#E5E5E5] rounded-[12px] text-[10px] font-sans flex items-center justify-between">
                          <span className="text-gray-400 font-mono text-[9px] font-bold">REWARD</span>
                          <strong className="text-[#242428]">{ch.reward}</strong>
                        </div>

                        <div className="flex items-center justify-between border-t border-gray-100 pt-3.5">
                          <div className="text-[9.5px] font-mono text-gray-400 font-bold uppercase tracking-wider flex items-center space-x-1">
                            <Users className="h-3.5 w-3.5" />
                            <span>{ch.participants}</span>
                          </div>

                          <button 
                            onClick={() => handleJoinChallenge(ch.id, ch.title)}
                            className={`border h-8 px-4 rounded-[12px] transition-colors font-heading text-[9.5px] font-bold uppercase tracking-wider cursor-pointer ${
                              isEnrolled ? 'border-emerald-500 bg-emerald-50 text-emerald-700' : 'border-[#FF6B35] bg-[#FF6B35] text-white hover:bg-[#E85C27]'
                            }`}
                          >
                            {isEnrolled ? 'Enrolled' : 'Join Now'}
                          </button>
                        </div>

                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>

          {/* RIGHT COLUMN */}
          <div className="lg:col-span-4 space-y-8 text-left">
            
            {/* LEADERBOARD TABLE CARD */}
            <div className="bg-white border border-[#E5E5E5] rounded-[12px] p-5 shadow-sm space-y-4">
              <div className="space-y-0.5">
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-gray-400 font-mono block">Community Standings</span>
                <h4 className="text-xl font-heading font-black tracking-widest text-[#242428] uppercase">Top 6 Leaderboard</h4>
              </div>

              <div className="space-y-2">
                {leaderboard.map((item, idx) => (
                  <div 
                    key={idx} 
                    className={`flex items-center justify-between p-2.5 rounded-[12px] border transition-colors ${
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
                      <div className={`text-[8.5px] ${item.isCurrentUser ? 'text-gray-300' : 'text-gray-400'}`}>
                        {item.workouts} logs
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* AI RECOMMENDATION BOX */}
            <div className="bg-[#242428] text-white rounded-[12px] p-6 shadow-sm border border-[#E5E5E5] relative overflow-hidden">
              <div className="space-y-4 relative z-10 font-sans">
                <div className="flex items-center space-x-2 text-[#FF6B35] font-mono text-[9px] font-extrabold uppercase tracking-widest">
                  <Sparkles className="h-3.5 w-3.5 animate-pulse text-[#FF6B35]" />
                  <span>Coach Recommendation Match</span>
                </div>

                <h4 className="text-2xl font-black uppercase font-heading tracking-tight leading-none text-white">
                  Recommended Challenge
                </h4>

                <div className="p-3.5 bg-white/5 border border-white/10 rounded-[12px] space-y-2 text-xs">
                  <p className="text-[11px] text-gray-300 leading-relaxed">
                    "Based on your push day logs and streak metrics, we recommend the 10K Squat Community Event to maximize core stability."
                  </p>
                </div>

                <button 
                  onClick={() => handleJoinChallenge(2, '10K Squat Community Event')}
                  className="w-full bg-[#FF6B35] hover:bg-[#E85C27] text-white font-heading text-[10px] font-bold uppercase tracking-widest h-10 rounded-[12px] transition-colors cursor-pointer"
                >
                  Join Challenge Now
                </button>
              </div>
            </div>

            {/* BADGES & REWARDS GRID */}
            <div className="bg-white border border-[#E5E5E5] rounded-[12px] p-5 shadow-sm space-y-4">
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
            <div className="bg-white border border-[#E5E5E5] rounded-[12px] p-5 shadow-sm space-y-3.5">
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-gray-400 font-mono block">Upcoming Splits</span>
              
              <div className="space-y-3">
                {upcomingChallenges.map((ch, idx) => (
                  <div key={idx} className="flex items-center space-x-3 p-1.5 rounded-[12px] hover:bg-gray-50 transition-colors cursor-pointer">
                    <img src={ch.img} alt={ch.title} className="h-10 w-10 rounded-[6px] object-cover border border-[#E5E5E5]" />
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

      {/* CHALLENGE DETAILS MODAL */}
      {selectedChallengeDetails && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-xs" onClick={() => setSelectedChallengeDetails(null)} />
          
          <div className="bg-white border border-[#E5E5E5] rounded-[12px] max-w-md w-full p-6 relative z-10 shadow-lg text-left space-y-4 animate-in fade-in zoom-in-95 duration-200 font-sans">
            <div className="flex justify-between items-center border-b border-gray-150 pb-3">
              <div>
                <span className="text-[9px] font-mono font-bold uppercase tracking-widest text-gray-400 block">Challenge Specifications</span>
                <h3 className="text-xl font-black font-heading uppercase text-[#242428] leading-none">{selectedChallengeDetails.title}</h3>
              </div>
              <button 
                onClick={() => setSelectedChallengeDetails(null)}
                className="p-1.5 rounded-[6px] border border-[#E5E5E5] hover:border-black text-gray-500 hover:text-black transition-colors cursor-pointer"
              >
                <X className="h-4.5 w-4.5" />
              </button>
            </div>

            <div className="space-y-3 text-xs text-gray-600">
              <p>{selectedChallengeDetails.desc}</p>
              <div className="bg-gray-50 border border-[#E5E5E5] rounded-[12px] p-3 space-y-1 font-mono text-[10.5px]">
                <div>Duration: <strong>{selectedChallengeDetails.duration}</strong></div>
                <div>Difficulty: <strong>{selectedChallengeDetails.difficulty}</strong></div>
                <div>Reward: <strong>{selectedChallengeDetails.reward}</strong></div>
              </div>
            </div>

            <button
              onClick={() => {
                setSelectedChallengeDetails(null);
                handleJoinFeatured();
              }}
              className="w-full bg-[#FF6B35] hover:bg-[#E85C27] text-white font-heading text-[10px] uppercase font-bold tracking-widest h-10 rounded-[12px] transition-colors cursor-pointer"
            >
              {joinedFeatured ? 'Already Enrolled' : 'Enroll in Challenge'}
            </button>
          </div>
        </div>
      )}

    </div>
  );
};

export default Challenges;
