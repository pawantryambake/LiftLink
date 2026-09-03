import React, { useState, useEffect } from 'react';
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
import challengeService from '../../services/challengeService';
import { useAuth } from '../../context/AuthContext';

export const Challenges = () => {
  const { user: currentUser } = useAuth();
  // State variables for challenges from API
  const [challenges, setChallenges] = useState([]);
  const [userChallenges, setUserChallenges] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isEmptyState, setIsEmptyState] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);
  const [selectedChallengeDetails, setSelectedChallengeDetails] = useState(null);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  // Load challenges and user progress from backend
  const fetchData = async () => {
    try {
      setLoading(true);
      const [allRes, userRes] = await Promise.all([
        challengeService.getChallenges(),
        challengeService.getUserChallenges()
      ]);

      if (allRes.success && allRes.data) {
        setChallenges(allRes.data);
      }

      if (userRes.success && userRes.data) {
        setUserChallenges(userRes.data);
      }
    } catch (err) {
      console.error('Failed to load challenges:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Joined challenge IDs set for quick lookup
  const joinedChallengeIds = new Set(userChallenges.map(uc => uc.challenge?._id || uc.challenge));

  // User details calculated from real progress
  const userStats = {
    joined: userChallenges.length,
    completed: userChallenges.filter(uc => uc.status === 'completed').length,
    rank: '#42',
    points: `${userChallenges.length * 500 + 450} pts`
  };

  // Badges lists
  const badges = [
    { title: 'Gold Champion', desc: 'Complete 30-day challenge splits', icon: '🥇', color: 'bg-amber-50 text-amber-600 border-amber-200' },
    { title: '30-Day Streak', desc: 'Consistent workouts logged', icon: '🔥', color: 'bg-red-50 text-red-600 border-red-200' },
    { title: 'Muscle Master', desc: 'Lifted 10,000kg in cumulative volume', icon: '💪', color: 'bg-blue-50 text-blue-600 border-blue-200' },
    { title: 'Cardio King', desc: 'Burned 5,000 kcal in cardio logs', icon: '🏃', color: 'bg-emerald-50 text-emerald-600 border-emerald-200' },
    { title: 'Fitness Legend', desc: 'Earned 2,000 points on leaderboards', icon: '⚡', color: 'bg-violet-50 text-violet-600 border-violet-200' },
    { title: 'Community Hero', desc: 'Matched with 5 workout partners', icon: '🏆', color: 'bg-indigo-50 text-indigo-600 border-indigo-200' }
  ];

  // Leaderboard data
  const leaderboard = [
    { rank: 1, name: 'Aryan Kumar', points: 3820, workouts: 45, badge: '🥇 Power Legend' },
    { rank: 2, name: 'Neha Sharma', points: 3450, workouts: 38, badge: '🔥 Consistent' },
    { rank: 3, name: 'Kabir Sen', points: 3100, workouts: 34, badge: '💪 Force' },
    { rank: 4, name: `${currentUser?.name || 'You'} (You)`, points: 2450, workouts: 28, badge: '⚡ Rising Star', isCurrentUser: true },
    { rank: 5, name: 'Priya Verma', points: 2200, workouts: 22, badge: '🧘 Yogi' },
    { rank: 6, name: 'Rohan Mehta', points: 1980, workouts: 18, badge: '🦾 Builder' }
  ];

  // Upcoming Challenges
  const upcomingChallenges = [
    { title: 'Push-up Blitz Week', date: 'Starts in 2 days', img: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80' },
    { title: 'Marathon Endurance Week', date: 'Starts in 5 days', img: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=150&q=80' },
    { title: 'Yoga Stretch Challenge', date: 'Starts in 9 days', img: 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&w=150&q=80' }
  ];

  const handleToggleJoin = async (challenge) => {
    const isJoined = joinedChallengeIds.has(challenge._id);
    try {
      if (isJoined) {
        const res = await challengeService.leaveChallenge(challenge._id);
        if (res.success) {
          showToast(`Left ${challenge.title}.`);
          fetchData();
        }
      } else {
        const res = await challengeService.joinChallenge(challenge._id);
        if (res.success) {
          showToast(`Enrolled in ${challenge.title}!`);
          fetchData();
        }
      }
    } catch (err) {
      console.error('Challenge join toggle failed:', err);
      showToast('Error updating challenge enrollment.');
    }
  };

  const handleUpdateProgress = async (challengeId, newProgress) => {
    try {
      const res = await challengeService.updateProgress(challengeId, newProgress);
      if (res.success) {
        showToast(`Progress updated to ${newProgress}%`);
        fetchData();
      }
    } catch (err) {
      console.error('Progress update failed:', err);
    }
  };

  const featuredChallenge = challenges.find(c => c.tag === 'featured') || challenges[0];
  const otherChallenges = challenges.filter(c => c._id !== featuredChallenge?._id);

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
            <span>Toggle Empty View</span>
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
            {featuredChallenge && (
              <div className="bg-white border border-[#E5E5E5] rounded-[12px] overflow-hidden shadow-sm hover:border-black transition-colors relative group">
                <div className="h-56 relative overflow-hidden border-b border-gray-150">
                  <img 
                    src={featuredChallenge.img || 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=600&q=80'} 
                    alt={featuredChallenge.title} 
                    className="h-full w-full object-cover group-hover:scale-101 transition-transform duration-300" 
                  />
                  
                  <span className="absolute top-4 left-4 bg-[#242428] text-[#FF6B35] border border-white/10 font-mono text-[8.5px] font-extrabold px-3 py-1 rounded-[6px] flex items-center space-x-1 shadow-sm">
                    <Sparkles className="h-3.5 w-3.5 text-[#FF6B35]" />
                    <span>FEATURED MONTHLY EVENT</span>
                  </span>

                  <span className="absolute bottom-4 right-4 bg-emerald-50 text-emerald-700 font-mono text-[8.5px] font-extrabold px-2.5 py-1 rounded-[6px] shadow-sm border border-emerald-200">
                    {featuredChallenge.duration || '30 Days'} Split
                  </span>
                </div>

                <div className="p-6 space-y-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-2xl font-bold tracking-tight text-[#242428]">{featuredChallenge.title}</h3>
                      <p className="text-[10px] text-gray-500 font-semibold uppercase tracking-wider mt-0.5">{featuredChallenge.description}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-3 border-t border-b border-gray-100 py-3.5 text-xs">
                    <div>
                      <span className="text-[8.5px] font-bold text-gray-400 uppercase font-mono block">Difficulty</span>
                      <strong className="text-[#242428]">{featuredChallenge.difficulty}</strong>
                    </div>
                    <div>
                      <span className="text-[8.5px] font-bold text-gray-400 uppercase font-mono block">Participants</span>
                      <strong className="text-[#242428]">{featuredChallenge.participantsCount || 0} joined</strong>
                    </div>
                    <div>
                      <span className="text-[8.5px] font-bold text-gray-400 uppercase font-mono block">Completion Reward</span>
                      <strong className="text-[#242428]">{featuredChallenge.reward}</strong>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex justify-between items-center pt-1">
                    <button 
                      onClick={() => setSelectedChallengeDetails(featuredChallenge)}
                      className="text-xs text-gray-500 hover:text-black font-bold uppercase tracking-wider font-heading flex items-center space-x-1 cursor-pointer"
                    >
                      <span>View Details</span>
                      <ChevronRight className="h-4 w-4" />
                    </button>

                    <button 
                      onClick={() => handleToggleJoin(featuredChallenge)}
                      className={`px-5 py-2.5 rounded-[12px] font-heading text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer flex items-center space-x-1.5 ${
                        joinedChallengeIds.has(featuredChallenge._id)
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-300'
                          : 'bg-[#242428] hover:bg-black text-white'
                      }`}
                    >
                      {joinedChallengeIds.has(featuredChallenge._id) ? (
                        <>
                          <Check className="h-4 w-4 text-emerald-600" />
                          <span>ENROLLED</span>
                        </>
                      ) : (
                        <span>JOIN EVENT</span>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* OTHER ACTIVE CHALLENGES LIST */}
            <div className="space-y-4">
              <h3 className="text-xl font-bold uppercase font-heading text-[#242428] tracking-tight">
                All Challenges ({otherChallenges.length})
              </h3>

              {otherChallenges.map((item) => {
                const isJoined = joinedChallengeIds.has(item._id);
                return (
                  <div key={item._id} className="bg-white border border-[#E5E5E5] rounded-[12px] p-5 shadow-sm hover:border-black transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-center space-x-4">
                      <img 
                        src={item.img || 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=600&q=80'} 
                        alt={item.title} 
                        className="h-16 w-16 rounded-[12px] object-cover shrink-0 border border-[#E5E5E5]" 
                      />
                      <div className="space-y-1">
                        <div className="flex items-center space-x-2">
                          <h4 className="font-bold text-sm text-[#242428]">{item.title}</h4>
                          <span className="text-[9px] font-mono font-extrabold uppercase px-2 py-0.5 rounded-[4px] bg-gray-100 border border-gray-200">
                            {item.difficulty}
                          </span>
                        </div>
                        <p className="text-xs text-gray-500 line-clamp-1">{item.description}</p>
                        <div className="text-[10px] text-gray-400 font-mono flex items-center space-x-3 pt-0.5">
                          <span>{item.participantsCount || 0} joined</span>
                          <span>•</span>
                          <span>{item.reward}</span>
                        </div>
                      </div>
                    </div>

                    <button 
                      onClick={() => handleToggleJoin(item)}
                      className={`px-4 py-2 rounded-[12px] font-heading text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer shrink-0 ${
                        isJoined 
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' 
                          : 'bg-[#FF6B35] hover:bg-[#E85C27] text-white'
                      }`}
                    >
                      {isJoined ? 'ENROLLED' : 'JOIN'}
                    </button>
                  </div>
                );
              })}
            </div>

            {/* MY TIMELINE PROGRESS */}
            <div className="bg-white border border-[#E5E5E5] rounded-[12px] p-6 shadow-sm space-y-4">
              <h3 className="text-xl font-bold uppercase font-heading text-[#242428] tracking-tight">
                My Challenge Progress ({userChallenges.length})
              </h3>

              {userChallenges.length === 0 ? (
                <p className="text-xs text-gray-400 italic">You have not joined any challenges yet.</p>
              ) : (
                <div className="space-y-4">
                  {userChallenges.map((uc) => {
                    const ch = uc.challenge || {};
                    return (
                      <div key={uc._id} className="space-y-2 border-b border-gray-100 pb-3 last:border-0">
                        <div className="flex justify-between text-xs font-bold">
                          <span>{ch.title || 'Challenge'}</span>
                          <span className="font-mono text-[#FF6B35]">{uc.progress}%</span>
                        </div>
                        <div className="w-full bg-gray-100 rounded-full h-2 overflow-hidden">
                          <div 
                            className="bg-[#FF6B35] h-full rounded-full transition-all duration-500" 
                            style={{ width: `${uc.progress}%` }} 
                          />
                        </div>
                        <div className="flex justify-between items-center text-[10px] text-gray-400 font-mono pt-1">
                          <span>Status: {uc.status}</span>
                          <div className="flex space-x-1">
                            {[25, 50, 75, 100].map(val => (
                              <button
                                key={val}
                                onClick={() => handleUpdateProgress(ch._id, val)}
                                className="px-1.5 py-0.5 rounded bg-gray-100 hover:bg-black hover:text-white transition-colors cursor-pointer"
                              >
                                {val}%
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

          </div>

          {/* RIGHT COLUMN: LEADERBOARD & BADGES */}
          <div className="lg:col-span-4 space-y-8 text-left">
            
            {/* LEADERBOARD CARD */}
            <div className="bg-white border border-[#E5E5E5] rounded-[12px] p-6 shadow-sm space-y-4">
              <div className="flex justify-between items-center border-b border-[#E5E5E5] pb-3">
                <h3 className="text-lg font-bold uppercase font-heading text-[#242428] tracking-tight">Leaderboard</h3>
                <span className="text-[9px] font-mono font-bold text-gray-400">Delhi NCR Region</span>
              </div>

              <div className="space-y-2.5">
                {leaderboard.map(item => (
                  <div 
                    key={item.rank}
                    className={`p-3 rounded-[12px] flex items-center justify-between text-xs border ${
                      item.isCurrentUser ? 'bg-amber-50 border-amber-300 font-bold' : 'bg-[#F9F9F9] border-transparent'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <span className="font-mono font-extrabold text-gray-500 w-4">{item.rank}</span>
                      <div>
                        <div className="font-bold text-[#242428]">{item.name}</div>
                        <div className="text-[9px] text-gray-400 font-mono">{item.badge}</div>
                      </div>
                    </div>
                    <div className="font-mono font-extrabold text-[#242428]">{item.points} pts</div>
                  </div>
                ))}
              </div>
            </div>

            {/* BADGES GALLERY */}
            <div className="bg-white border border-[#E5E5E5] rounded-[12px] p-6 shadow-sm space-y-4">
              <h3 className="text-lg font-bold uppercase font-heading text-[#242428] tracking-tight">Earnable Badges</h3>
              <div className="grid grid-cols-2 gap-3">
                {badges.map((b, idx) => (
                  <div key={idx} className={`p-3 rounded-[12px] border ${b.color} space-y-1 text-left`}>
                    <div className="text-2xl">{b.icon}</div>
                    <div className="font-bold text-xs leading-tight">{b.title}</div>
                    <div className="text-[9px] opacity-80 leading-tight">{b.desc}</div>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>
      )}

      {/* CHALLENGE DETAILS MODAL */}
      {selectedChallengeDetails && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-[12px] max-w-lg w-full p-6 text-left space-y-4 border border-[#E5E5E5] shadow-2xl relative">
            <button 
              onClick={() => setSelectedChallengeDetails(null)}
              className="absolute top-4 right-4 text-gray-400 hover:text-black cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="space-y-2">
              <span className="text-[9px] font-mono font-bold uppercase px-2 py-0.5 bg-[#242428] text-[#FF6B35] rounded-[4px]">
                {selectedChallengeDetails.difficulty} DIFFICULTY
              </span>
              <h3 className="text-2xl font-bold uppercase font-heading text-[#242428]">{selectedChallengeDetails.title}</h3>
              <p className="text-xs text-gray-600 leading-relaxed">{selectedChallengeDetails.description}</p>
            </div>

            <div className="space-y-2 border-t border-b border-gray-100 py-3 text-xs">
              <div className="flex justify-between">
                <span className="text-gray-400 font-mono text-[10px] uppercase">Reward Badge:</span>
                <span className="font-bold">{selectedChallengeDetails.reward}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400 font-mono text-[10px] uppercase">Target Goal:</span>
                <span className="font-bold">{selectedChallengeDetails.target || 'Complete all targets'}</span>
              </div>
            </div>

            <div className="flex justify-end space-x-3 pt-2">
              <button 
                onClick={() => setSelectedChallengeDetails(null)}
                className="px-4 py-2 border border-[#E5E5E5] rounded-[12px] text-xs font-bold uppercase tracking-wider font-heading hover:bg-gray-50 cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default Challenges;
