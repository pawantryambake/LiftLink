import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Sparkles, 
  MapPin, 
  Target, 
  Clock, 
  ShieldCheck, 
  AlertTriangle, 
  RefreshCw, 
  Star, 
  Info, 
  Filter
} from 'lucide-react';

export const PartnerMatching = () => {
  const navigate = useNavigate();
  // State for search filters
  const [location, setLocation] = useState('New Delhi');
  const [distance, setDistance] = useState('5');
  const [goal, setGoal] = useState('muscle');
  const [time, setTime] = useState('evening');
  const [gender, setGender] = useState('any');

  // Loading & Empty States simulators
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isEmptyState, setIsEmptyState] = useState(false);

  // Connection list state
  const [connections, setConnections] = useState([
    { id: 1, name: 'Rohan Mehta', status: 'Accepted', time: '10m ago', img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&h=120&q=80' },
    { id: 2, name: 'Priya Verma', status: 'Pending', time: '1h ago', img: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=120&h=120&q=80' },
    { id: 3, name: 'Vikram Kapoor', status: 'Rejected', time: '1d ago', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&h=120&q=80' }
  ]);

  const handleRefreshMatches = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
      // Toggle between empty and regular state randomly for rich UI experience
      setIsEmptyState(prev => !prev);
    }, 850);
  };

  const handleSendRequest = (name) => {
    alert(`Success: Matching request sent to ${name}.`);
    // Add to pending connections
    const newConn = {
      id: Date.now(),
      name,
      status: 'Pending',
      time: 'Just now',
      img: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&h=120&q=80'
    };
    setConnections([newConn, ...connections]);
  };

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#242428] font-sans selection:bg-[#FF6B35] selection:text-[#242428] pb-12">
      
      {/* HEADER SECTION */}
      <div className="mb-8 text-left">
        <h2 className="text-5xl font-black tracking-tight uppercase font-heading text-[#242428] leading-none">
          AI Partner Matching
        </h2>
        <p className="text-xs text-gray-500 font-medium tracking-wide mt-1">
          We've found workout partners who match your fitness journey.
        </p>
      </div>

      {/* FILTER BAR SECTION */}
      <div className="bg-white border border-[#E5E5E5] rounded-[20px] p-5 shadow-sm mb-8 text-left">
        <div className="flex items-center space-x-2 text-[10px] font-extrabold uppercase tracking-widest text-[#242428] font-mono mb-4">
          <Filter className="h-4 w-4 text-[#242428]" />
          <span>Intelligent Filters</span>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-6 gap-4 text-xs font-sans">
          
          <div className="space-y-1">
            <label className="text-[9px] font-bold uppercase tracking-wider text-gray-400 font-mono block">Location</label>
            <input 
              type="text" 
              value={location} 
              onChange={(e) => setLocation(e.target.value)}
              className="w-full border border-[#E5E5E5] rounded-[6px] h-9 text-xs px-2.5 bg-white outline-none focus:border-black font-semibold"
            />
          </div>

          <div className="space-y-1">
            <label className="text-[9px] font-bold uppercase tracking-wider text-gray-400 font-mono block">Max Distance</label>
            <select 
              value={distance} 
              onChange={(e) => setDistance(e.target.value)}
              className="w-full border border-[#E5E5E5] rounded-[6px] h-9 text-xs px-2 bg-white outline-none cursor-pointer font-semibold"
            >
              <option value="2">Within 2 km</option>
              <option value="5">Within 5 km</option>
              <option value="10">Within 10 km</option>
              <option value="25">Within 25 km</option>
            </select>
          </div>

          <div className="space-y-1">
            <label className="text-[9px] font-bold uppercase tracking-wider text-gray-400 font-mono block">Workout Goal</label>
            <select 
              value={goal} 
              onChange={(e) => setGoal(e.target.value)}
              className="w-full border border-[#E5E5E5] rounded-[6px] h-9 text-xs px-2 bg-white outline-none cursor-pointer font-semibold"
            >
              <option value="muscle">Muscle Gain</option>
              <option value="weight">Lose Weight</option>
              <option value="endurance">Endurance</option>
              <option value="strength">Gain Strength</option>
            </select>
          </div>

          <div className="space-y-1">
            <label className="text-[9px] font-bold uppercase tracking-wider text-gray-400 font-mono block">Preferred Time</label>
            <select 
              value={time} 
              onChange={(e) => setTime(e.target.value)}
              className="w-full border border-[#E5E5E5] rounded-[6px] h-9 text-xs px-2 bg-white outline-none cursor-pointer font-semibold"
            >
              <option value="morning">Morning</option>
              <option value="afternoon">Afternoon</option>
              <option value="evening">Evening</option>
              <option value="night">Night</option>
            </select>
          </div>

          <div className="space-y-1">
            <label className="text-[9px] font-bold uppercase tracking-wider text-gray-400 font-mono block">Gender Pref.</label>
            <select 
              value={gender} 
              onChange={(e) => setGender(e.target.value)}
              className="w-full border border-[#E5E5E5] rounded-[6px] h-9 text-xs px-2 bg-white outline-none cursor-pointer font-semibold"
            >
              <option value="any">Doesn't Matter</option>
              <option value="male">Male Only</option>
              <option value="female">Female Only</option>
            </select>
          </div>

          <div className="space-y-1 self-end">
            <button 
              onClick={handleRefreshMatches}
              disabled={isRefreshing}
              className="w-full bg-[#FF6B35] hover:bg-[#E85C27] text-white border border-[#FF6B35] hover:border-[#E85C27] font-heading text-[10px] font-bold uppercase tracking-widest h-9 rounded-[6px] transition-colors flex items-center justify-center space-x-1.5 cursor-pointer disabled:opacity-50"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${isRefreshing ? 'animate-spin' : ''}`} />
              <span>{isRefreshing ? 'Searching...' : 'Refresh'}</span>
            </button>
          </div>

        </div>
      </div>

      {isRefreshing ? (
        /* LOADING PLACEHOLDER ANIMATION STATE */
        <div className="h-64 flex flex-col items-center justify-center space-y-4">
          <div className="h-10 w-10 border-4 border-gray-200 border-t-black rounded-full animate-spin" />
          <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400 font-mono">Syncing AI recommendations...</span>
        </div>
      ) : isEmptyState ? (
        /* EMPTY STATE SCREEN */
        <div className="bg-white border border-[#E5E5E5] rounded-[24px] p-12 text-center shadow-sm max-w-lg mx-auto space-y-6">
          <div className="h-20 w-20 rounded-full bg-gray-50 border-2 border-dashed border-[#E5E5E5] flex items-center justify-center mx-auto text-3xl">
            🔍
          </div>
          <div className="space-y-1.5">
            <h3 className="text-2xl font-bold tracking-tight text-[#242428]">No matches found near you</h3>
            <p className="text-xs text-gray-500 max-w-sm mx-auto leading-relaxed">
              We're searching for the perfect workout partner near you. Try loosening your distance or timing filters to find more fitness partners.
            </p>
          </div>
          <button 
            onClick={() => { setIsEmptyState(false); }}
            className="bg-[#FF6B35] hover:bg-[#E85C27] text-white border border-[#FF6B35] hover:border-[#E85C27] font-heading text-[10px] font-bold uppercase tracking-widest px-6 py-3 rounded-[6px] transition-colors"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        /* ACTIVE MATCHING DASHBOARD */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT PANEL: Recommendations & Suggestions (8/12 span) */}
          <div className="lg:col-span-8 space-y-8">
            
            {/* FEATURED BEST MATCH RECOMMENDATION */}
            <div className="bg-white border border-[#E5E5E5] rounded-[24px] p-6 shadow-sm text-left relative overflow-hidden">
              <div className="absolute -top-32 -left-32 w-72 h-72 border border-black/5 rounded-full pointer-events-none" />
              
              <div className="flex justify-between items-center mb-6 relative z-10">
                <div className="flex items-center space-x-2 text-[#242428] font-mono text-[9px] font-extrabold uppercase tracking-widest bg-[#FF6B35] px-3.5 py-1.5 rounded-full border border-black/5">
                  <Sparkles className="h-3.5 w-3.5 text-[#242428] animate-pulse" />
                  <span>Best Match For You</span>
                </div>
                <div className="text-xs text-gray-400 font-bold flex items-center space-x-1.5">
                  <ShieldCheck className="h-4.5 w-4.5 text-emerald-500" />
                  <span className="uppercase text-[9px] font-mono tracking-wider font-extrabold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">Verified User</span>
                </div>
              </div>

              <div className="flex flex-col md:flex-row gap-6 relative z-10">
                {/* Profile Avatar Frame */}
                <div className="w-full md:w-2/5 shrink-0 relative overflow-hidden rounded-[16px] border border-gray-200 aspect-[4/3] md:aspect-auto md:h-64">
                  <img 
                    src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600&q=80" 
                    alt="Best Match Profile" 
                    className="h-full w-full object-cover" 
                  />
                  <div className="absolute bottom-3 left-3 bg-black/60 backdrop-blur-sm text-white px-3 py-1.5 rounded-[8px] text-[10px] font-bold font-mono">
                    1.2 KM AWAY
                  </div>
                </div>

                {/* Match Information block */}
                <div className="flex-grow flex flex-col justify-between space-y-4">
                  <div className="space-y-3">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="text-3xl font-black uppercase font-heading text-[#242428] leading-none">Aryan Kumar, 25</h3>
                        <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest font-mono mt-1">Delhi, IN</p>
                      </div>
                      
                      {/* Compatibility Score Circular ring */}
                      <div className="relative h-14 w-14 flex items-center justify-center shrink-0">
                        <svg className="w-full h-full transform -rotate-90">
                          <circle cx="28" cy="28" r="24" strokeWidth="4" stroke="#E5E5E5" fill="transparent" />
                          <circle cx="28" cy="28" r="24" strokeWidth="4" stroke="#2563EB" fill="transparent" strokeDasharray="150.7" strokeDashoffset="6" />
                        </svg>
                        <div className="absolute flex flex-col items-center">
                          <span className="text-xs font-black text-[#242428]">96%</span>
                        </div>
                      </div>
                    </div>

                    {/* Metadata chips grid */}
                    <div className="grid grid-cols-2 gap-2 text-xs font-sans text-gray-600">
                      <div className="flex items-center space-x-2">
                        <Target className="h-3.5 w-3.5 text-gray-400" />
                        <span><strong>Goal:</strong> Muscle Gain</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Clock className="h-3.5 w-3.5 text-gray-400" />
                        <span><strong>Time:</strong> Evening (7 PM)</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <MapPin className="h-3.5 w-3.5 text-gray-400" />
                        <span><strong>Gym:</strong> Gold's Gym, Okhla</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Star className="h-3.5 w-3.5 text-gray-400" />
                        <span><strong>Level:</strong> Intermediate</span>
                      </div>
                    </div>

                    <div className="text-[10px] text-gray-400 font-semibold uppercase tracking-wider font-mono">
                      Languages: English, Hindi
                    </div>
                  </div>

                  {/* Highlight box */}
                  <div className="p-3 bg-gray-50 border border-gray-150 rounded-[10px] flex items-start space-x-2.5 text-xs text-gray-500">
                    <Info className="h-4.5 w-4.5 text-gray-400 shrink-0 mt-0.5" />
                    <p className="leading-relaxed">
                      "Both of you work out in the evening, have the same muscle gain goal and visit the same gym."
                    </p>
                  </div>

                  {/* Actions */}
                  <div className="flex space-x-3 text-[10px] font-heading font-bold uppercase tracking-widest pt-1">
                    <button 
                      onClick={() => navigate('/user/partner-profile')}
                      className="w-1/2 border border-[#E5E5E5] hover:border-black text-[#242428] h-10.5 rounded-[6px] transition-colors cursor-pointer"
                    >
                      View Profile
                    </button>
                    <button 
                      onClick={() => handleSendRequest('Aryan Kumar')}
                      className="w-1/2 bg-[#FF6B35] hover:bg-[#E85C27] text-white border border-[#FF6B35] hover:border-[#E85C27] h-10.5 rounded-[6px] transition-colors cursor-pointer"
                    >
                      Send Request
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* SUGGESTED MATCHES LIST */}
            <div className="space-y-4 text-left">
              <h4 className="text-xl font-heading font-black tracking-widest text-[#242428] uppercase">Suggested Workout Partners</h4>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { name: 'Kunal Sen', age: 26, dist: '2.5 km', goal: 'Strength Training', score: '91%', img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80' },
                  { name: 'Riya Gupta', age: 23, dist: '3.1 km', goal: 'Cardio Workout', score: '88%', img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80' }
                ].map((sug, idx) => (
                  <div key={idx} className="bg-white border border-[#E5E5E5] rounded-[20px] overflow-hidden flex shadow-sm hover:border-[#242428] transition-colors group">
                    <div className="w-1/3 relative overflow-hidden">
                      <img src={sug.img} alt={sug.name} className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300" />
                    </div>
                    <div className="w-2/3 p-4 flex flex-col justify-between text-xs font-sans">
                      <div className="space-y-2">
                        <div className="flex justify-between items-start">
                          <div>
                            <div className="font-bold text-[#242428] text-sm leading-tight">{sug.name}, {sug.age}</div>
                            <div className="text-[9.5px] text-gray-400 flex items-center space-x-1 mt-0.5">
                              <MapPin className="h-3 w-3" />
                              <span>{sug.dist} away</span>
                            </div>
                          </div>
                          
                          <span className="bg-[#2563EB] text-white font-mono text-[8px] font-extrabold px-1.5 py-0.5 rounded-full shrink-0">
                            {sug.score} MATCH
                          </span>
                        </div>
                        <div className="text-gray-500 text-[10px]">
                          <strong>Goal:</strong> {sug.goal}
                        </div>
                      </div>

                      <div className="flex space-x-2 pt-2 text-[9px] font-heading font-bold uppercase tracking-wider">
                        <button 
                          onClick={() => navigate('/user/partner-profile')}
                          className="w-1/2 border border-[#E5E5E5] hover:border-black text-[#242428] h-8 rounded-[4px] transition-colors"
                        >
                          View
                        </button>
                        <button 
                          onClick={() => handleSendRequest(sug.name)}
                          className="w-1/2 bg-[#FF6B35] hover:bg-[#E85C27] text-white border border-[#FF6B35] hover:border-[#E85C27] h-8 rounded-[4px] transition-colors"
                        >
                          Connect
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* MATCH INSIGHTS SEGMENT */}
            <div className="space-y-4 text-left">
              <h4 className="text-xl font-heading font-black tracking-widest text-[#242428] uppercase">Compatibility Insights</h4>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-left font-sans text-xs">
                {[
                  { title: 'Same Gym', val: '4 Partners', sub: 'Alpha Gym branches', badge: 'bg-[#2563EB]' },
                  { title: 'Same Workout Time', val: '8 Partners', sub: 'Evening schedules', badge: 'bg-indigo-500' },
                  { title: 'Same Goal', val: '12 Partners', sub: 'Strength/Muscle build', badge: 'bg-emerald-500' },
                  { title: 'Nearby Location', val: '15 Partners', sub: 'Within 5 km range', badge: 'bg-amber-500' }
                ].map((ins, idx) => (
                  <div key={idx} className="bg-white border border-[#E5E5E5] rounded-[16px] p-4 shadow-sm hover:border-[#242428] transition-colors flex flex-col justify-between h-28">
                    <div className="flex justify-between items-center">
                      <span className="text-[9px] font-extrabold uppercase tracking-widest text-gray-400 font-mono">{ins.title}</span>
                      <span className={`h-2 w-2 rounded-full ${ins.badge}`} />
                    </div>
                    <div>
                      <div className="text-lg font-bold text-[#242428]">{ins.val}</div>
                      <div className="text-[9.5px] text-gray-400 mt-0.5">{ins.sub}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* RIGHT PANEL: Recent connections & safety rules (4/12 span) */}
          <div className="lg:col-span-4 space-y-8">
            
            {/* RECENT CONNECTIONS PANEL */}
            <div className="bg-white border border-[#E5E5E5] rounded-[24px] p-5 text-left shadow-sm">
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-gray-400 font-mono block mb-4">Recent Connections</span>
              
              <div className="space-y-3.5">
                {connections.map((conn) => {
                  const isAccepted = conn.status === 'Accepted';
                  const isPending = conn.status === 'Pending';
                  
                  return (
                    <div key={conn.id} className="flex items-center justify-between p-2 rounded-[12px] hover:bg-gray-50 transition-colors">
                      <div className="flex items-center space-x-3">
                        <img src={conn.img} alt={conn.name} className="h-9 w-9 rounded-full object-cover border border-gray-200" />
                        <div className="space-y-0.5 text-xs">
                          <div className="font-bold text-[#242428]">{conn.name}</div>
                          <div className="text-[9px] text-gray-400 font-mono">{conn.time}</div>
                        </div>
                      </div>
                      
                      {/* Connection status tag */}
                      <span className={`font-mono text-[8px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                        isAccepted ? 'bg-emerald-50 text-emerald-600' :
                        isPending ? 'bg-amber-50 text-amber-600' : 'bg-red-50 text-red-600'
                      }`}>
                        {conn.status}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* SAFETY & GUIDELINES CONTAINER */}
            <div className="bg-white border border-[#E5E5E5] rounded-[24px] p-5 text-left shadow-sm space-y-4">
              <div className="flex items-center space-x-2 text-[10px] font-extrabold uppercase tracking-widest text-[#242428] font-mono border-b border-gray-100 pb-3">
                <ShieldCheck className="h-4.5 w-4.5 text-emerald-500 fill-emerald-50" />
                <span>Safety & Verification</span>
              </div>

              <div className="space-y-3 text-xs text-gray-500">
                <div className="flex items-start space-x-2.5">
                  <div className="h-4.5 w-4.5 bg-emerald-50 text-emerald-600 rounded flex items-center justify-center shrink-0 font-bold text-[9px]">✓</div>
                  <p className="leading-relaxed">
                    <strong className="text-[#242428]">Background Verified:</strong> All matches with a verified badge have linked mobile credentials.
                  </p>
                </div>

                <div className="flex items-start space-x-2.5">
                  <div className="h-4.5 w-4.5 bg-gray-50 text-[#242428] rounded flex items-center justify-center shrink-0 font-bold text-[9px]">ℹ</div>
                  <p className="leading-relaxed">
                    Review our <button onClick={() => alert("Loading community safety guidelines documentation...")} className="underline font-bold text-[#242428]">Community Guidelines</button> before meeting partners offline.
                  </p>
                </div>

                <div className="border-t border-gray-100 pt-3 flex justify-between items-center">
                  <span className="text-[10px] text-gray-400 font-medium">Uncomfortable?</span>
                  <button 
                    onClick={() => alert("Form loaded to report account violations...")}
                    className="text-[9px] font-extrabold uppercase tracking-wider text-red-600 hover:underline flex items-center space-x-1"
                  >
                    <AlertTriangle className="h-3.5 w-3.5" />
                    <span>Report User</span>
                  </button>
                </div>
              </div>
            </div>

          </div>

        </div>
      )}

    </div>
  );
};

export default PartnerMatching;
