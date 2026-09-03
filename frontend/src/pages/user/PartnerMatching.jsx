import React, { useState, useEffect } from 'react';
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
  Filter,
  CheckCircle,
  MessageSquare,
  X
} from 'lucide-react';
import partnerService from '../../services/partnerService';
import chatService from '../../services/chatService';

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
  const [toastMessage, setToastMessage] = useState(null);
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);

  // Dynamic state from backend
  const [partners, setPartners] = useState([]);
  const [connections, setConnections] = useState([]);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  // Load partner matches and connections from backend
  const fetchData = async () => {
    try {
      setIsRefreshing(true);
      const [matchesRes, partnersRes] = await Promise.all([
        partnerService.getPartnerMatches({ goal, distance, time, gender }),
        partnerService.getUserPartners()
      ]);

      if (matchesRes.success && matchesRes.data) {
        setPartners(matchesRes.data);
      }

      if (partnersRes.success && partnersRes.data) {
        setConnections(partnersRes.data);
      }
    } catch (err) {
      console.error('Failed to load partner matches:', err);
    } finally {
      setIsRefreshing(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleRefreshMatches = () => {
    fetchData();
    showToast('AI partner recommendation list updated!');
  };

  const handleSendRequest = async (partnerId, name) => {
    try {
      const res = await partnerService.sendMatchRequest(partnerId);
      if (res.success) {
        showToast(`Matching request sent to ${name}!`);
        fetchData();
      }
    } catch (err) {
      console.error('Send match request failed:', err);
      showToast('Error sending partner request.');
    }
  };

  const handleRespondRequest = async (requestId, status) => {
    try {
      const res = await partnerService.respondToRequest(requestId, status);
      if (res.success) {
        showToast(`Partner request ${status}!`);
        fetchData();
      }
    } catch (err) {
      console.error('Respond request failed:', err);
    }
  };

  const handleStartChat = async (partnerId) => {
    try {
      const res = await chatService.startConversation(partnerId);
      if (res.success && res.data) {
        navigate('/user/chat', { state: { conversationId: res.data._id, partnerId } });
      } else {
        navigate('/user/chat');
      }
    } catch (err) {
      console.error('Failed to start chat:', err);
      navigate('/user/chat');
    }
  };

  const renderPartnerActionButton = (item, isLarge = false) => {
    const sizeClasses = isLarge
      ? 'px-6 py-3 rounded-[12px] text-xs'
      : 'px-4 py-2 rounded-[8px] text-xs';

    if (item.requestStatus === 'accepted') {
      return (
        <button
          onClick={() => handleStartChat(item._id)}
          className={`${sizeClasses} font-heading font-bold uppercase tracking-wider bg-[#FF6B35] hover:bg-[#E85C27] text-white transition-colors cursor-pointer shrink-0 flex items-center space-x-1.5`}
        >
          <MessageSquare className="h-3.5 w-3.5" />
          <span>CHAT</span>
        </button>
      );
    }

    if (item.requestStatus === 'pending') {
      if (item.requestDirection === 'incoming') {
        return (
          <button
            onClick={() => handleRespondRequest(item.matchId, 'accepted')}
            className={`${sizeClasses} font-heading font-bold uppercase tracking-wider bg-emerald-600 hover:bg-emerald-700 text-white transition-colors cursor-pointer shrink-0`}
          >
            ACCEPT REQUEST
          </button>
        );
      } else {
        return (
          <button
            onClick={() => item.matchId && handleRespondRequest(item.matchId, 'cancelled')}
            title="Click to cancel pending request"
            className={`${sizeClasses} font-heading font-bold uppercase tracking-wider bg-amber-50 text-amber-700 border border-amber-300 hover:bg-amber-100 transition-colors cursor-pointer shrink-0`}
          >
            PENDING
          </button>
        );
      }
    }

    if (item.requestStatus === 'rejected') {
      return (
        <button
          onClick={() => handleSendRequest(item._id, item.name)}
          className={`${sizeClasses} font-heading font-bold uppercase tracking-wider bg-rose-50 text-rose-700 border border-rose-200 hover:bg-rose-100 transition-colors cursor-pointer shrink-0`}
        >
          RE-CONNECT
        </button>
      );
    }

    return (
      <button
        onClick={() => handleSendRequest(item._id, item.name)}
        className={`${sizeClasses} font-heading font-bold uppercase tracking-wider bg-[#FF6B35] hover:bg-[#E85C27] text-white transition-colors cursor-pointer shrink-0`}
      >
        CONNECT
      </button>
    );
  };

  const bestMatch = partners[0];
  const otherPartners = partners.slice(1);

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
      <div className="mb-8 text-left">
        <h2 className="text-5xl font-black tracking-tight uppercase font-heading text-[#242428] leading-none">
          AI Partner Matching
        </h2>
        <p className="text-xs text-gray-500 font-medium tracking-wide mt-1">
          We've found workout partners who match your fitness journey.
        </p>
      </div>

      {/* FILTER BAR SECTION */}
      <div className="bg-white border border-[#E5E5E5] rounded-[12px] p-5 shadow-sm mb-8 text-left">
        <div className="flex items-center space-x-2 text-[10px] font-extrabold uppercase tracking-widest text-[#242428] font-mono mb-4">
          <Filter className="h-4 w-4 text-[#FF6B35]" />
          <span>Intelligent Filters</span>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-6 gap-4 text-xs font-sans">
          
          <div className="space-y-1">
            <label className="text-[9px] font-bold uppercase tracking-wider text-gray-400 font-mono block">Location</label>
            <input 
              type="text" 
              value={location} 
              onChange={(e) => setLocation(e.target.value)}
              className="w-full border border-[#E5E5E5] rounded-[12px] h-9 text-xs px-2.5 bg-white outline-none focus:border-black font-semibold"
            />
          </div>

          <div className="space-y-1">
            <label className="text-[9px] font-bold uppercase tracking-wider text-gray-400 font-mono block">Max Distance</label>
            <select 
              value={distance} 
              onChange={(e) => setDistance(e.target.value)}
              className="w-full border border-[#E5E5E5] rounded-[12px] h-9 text-xs px-2 bg-white outline-none cursor-pointer font-semibold"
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
              className="w-full border border-[#E5E5E5] rounded-[12px] h-9 text-xs px-2 bg-white outline-none cursor-pointer font-semibold"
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
              className="w-full border border-[#E5E5E5] rounded-[12px] h-9 text-xs px-2 bg-white outline-none cursor-pointer font-semibold"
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
              className="w-full border border-[#E5E5E5] rounded-[12px] h-9 text-xs px-2 bg-white outline-none cursor-pointer font-semibold"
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
              className="w-full bg-[#FF6B35] hover:bg-[#E85C27] text-white border border-[#FF6B35] font-heading text-[10px] font-bold uppercase tracking-widest h-9 rounded-[12px] transition-colors flex items-center justify-center space-x-1.5 cursor-pointer disabled:opacity-50"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${isRefreshing ? 'animate-spin' : ''}`} />
              <span>{isRefreshing ? 'Searching...' : 'Refresh'}</span>
            </button>
          </div>

        </div>
      </div>

      {isRefreshing ? (
        <div className="h-64 flex flex-col items-center justify-center space-y-4">
          <div className="h-10 w-10 border-4 border-gray-200 border-t-[#FF6B35] rounded-full animate-spin" />
          <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400 font-mono">Syncing AI recommendations...</span>
        </div>
      ) : partners.length === 0 ? (
        <div className="bg-white border border-[#E5E5E5] rounded-[12px] p-12 text-center shadow-sm max-w-lg mx-auto space-y-6">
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
            onClick={fetchData}
            className="bg-[#FF6B35] hover:bg-[#E85C27] text-white border border-[#FF6B35] font-heading text-[10px] font-bold uppercase tracking-widest px-6 py-3 rounded-[12px] transition-colors cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT PANEL */}
          <div className="lg:col-span-8 space-y-8">
            
            {/* FEATURED BEST MATCH RECOMMENDATION */}
            {bestMatch && (
              <div className="bg-white border border-[#E5E5E5] rounded-[12px] p-6 shadow-sm text-left relative overflow-hidden">
                <div className="flex justify-between items-center mb-6 relative z-10">
                  <div className="flex items-center space-x-2 text-white font-mono text-[9px] font-extrabold uppercase tracking-widest bg-[#FF6B35] px-3.5 py-1.5 rounded-[6px]">
                    <Sparkles className="h-3.5 w-3.5 text-white animate-pulse" />
                    <span>Best Match For You</span>
                  </div>
                  <div className="text-xs text-gray-400 font-bold flex items-center space-x-1.5">
                    <ShieldCheck className="h-4.5 w-4.5 text-emerald-600" />
                    <span className="uppercase text-[9px] font-mono tracking-wider font-extrabold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-[4px] border border-emerald-200">Verified User</span>
                  </div>
                </div>

                <div className="flex flex-col md:flex-row gap-6 relative z-10">
                  <div className="w-full md:w-2/5 shrink-0 relative overflow-hidden rounded-[12px] border border-[#E5E5E5] aspect-[4/3] md:aspect-auto md:h-64">
                    <img 
                      src={bestMatch.avatar || 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600&q=80'} 
                      alt={bestMatch.name} 
                      className="h-full w-full object-cover" 
                    />
                    <div className="absolute bottom-3 left-3 bg-[#242428]/80 text-white px-3 py-1.5 rounded-[6px] text-[10px] font-bold font-mono border border-white/10">
                      {typeof bestMatch.location === 'object' ? bestMatch.location.city || 'Delhi' : bestMatch.location || 'Delhi'}
                    </div>
                  </div>

                  <div className="flex-grow flex flex-col justify-between space-y-4">
                    <div className="space-y-3">
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="text-3xl font-black uppercase font-heading text-[#242428] leading-none">{bestMatch.name}, {bestMatch.age || 24}</h3>
                          <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest font-mono mt-1">
                            {typeof bestMatch.location === 'object' ? bestMatch.location.city || 'India' : bestMatch.location || 'India'}
                          </p>
                        </div>
                        
                        <div className="relative h-14 w-14 flex items-center justify-center shrink-0">
                          <svg className="w-full h-full transform -rotate-90">
                            <circle cx="28" cy="28" r="24" strokeWidth="4" stroke="#E5E5E5" fill="transparent" />
                            <circle cx="28" cy="28" r="24" strokeWidth="4" stroke="#FF6B35" fill="transparent" strokeDasharray="150.7" strokeDashoffset="6" />
                          </svg>
                          <div className="absolute flex flex-col items-center">
                            <span className="text-xs font-black text-[#242428]">{bestMatch.matchScore || 96}%</span>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-2 border-t border-b border-gray-100 py-3 text-xs">
                        <div className="flex items-center space-x-2 text-gray-700">
                          <Target className="h-4 w-4 text-[#FF6B35] shrink-0" />
                          <span className="font-semibold">Goal: {Array.isArray(bestMatch.fitnessGoals) ? bestMatch.fitnessGoals.join(', ') : 'Strength & Fitness'}</span>
                        </div>
                        <div className="flex items-center space-x-2 text-gray-700">
                          <Clock className="h-4 w-4 text-[#FF6B35] shrink-0" />
                          <span className="font-semibold">Level: {bestMatch.fitnessLevel || 'Intermediate'}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-3 pt-2">
                      <button 
                        onClick={() => navigate(`/user/partner/${bestMatch._id}`)}
                        className="flex-grow bg-[#242428] hover:bg-black text-white py-3 rounded-[12px] font-heading text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
                      >
                        View Full Profile
                      </button>

                      {renderPartnerActionButton(bestMatch, true)}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* OTHER MATCHES GRID */}
            <div className="space-y-4 text-left">
              <h3 className="text-xl font-bold uppercase font-heading text-[#242428] tracking-tight">Other Matches</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {otherPartners.map((item) => (
                  <div key={item._id} className="bg-white border border-[#E5E5E5] rounded-[12px] p-4 shadow-sm hover:border-black transition-colors flex flex-col justify-between space-y-4">
                    <div className="flex items-start justify-between space-x-3">
                      <div className="flex items-center space-x-3">
                        <img 
                          src={item.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150&q=80'} 
                          alt={item.name} 
                          className="h-12 w-12 rounded-full object-cover border border-[#E5E5E5]" 
                        />
                        <div>
                          <h4 className="font-bold text-sm text-[#242428]">{item.name}</h4>
                          <span className="text-[10px] text-gray-400 font-mono">
                            {typeof item.location === 'object' ? item.location.city || 'Delhi' : item.location || 'Delhi'}
                          </span>
                        </div>
                      </div>

                      <span className="bg-[#FF6B35]/10 text-[#FF6B35] font-mono text-[9px] font-extrabold px-2 py-0.5 rounded-[4px]">
                        {item.matchScore}% MATCH
                      </span>
                    </div>

                    <div className="text-xs text-gray-600 space-y-1">
                      <div className="font-semibold">Goal: {Array.isArray(item.fitnessGoals) ? item.fitnessGoals.join(', ') : 'Fitness'}</div>
                      <div className="text-[10px] text-gray-400">Level: {item.fitnessLevel || 'Intermediate'}</div>
                    </div>

                    <div className="flex gap-2 pt-2 border-t border-gray-100">
                      <button 
                        onClick={() => navigate(`/user/partner/${item._id}`)}
                        className="flex-grow border border-[#E5E5E5] hover:border-black text-[#242428] py-2 rounded-[8px] font-heading text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
                      >
                        Profile
                      </button>

                      {renderPartnerActionButton(item, false)}
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* RIGHT PANEL: CONNECTIONS HISTORY */}
          <div className="lg:col-span-4 space-y-8 text-left">
            <div className="bg-white border border-[#E5E5E5] rounded-[12px] p-6 shadow-sm space-y-4">
              <h3 className="text-lg font-bold uppercase font-heading text-[#242428] tracking-tight">Partner Requests ({connections.length})</h3>

              {connections.length === 0 ? (
                <p className="text-xs text-gray-400 italic">No partner requests yet.</p>
              ) : (
                <div className="space-y-3">
                  {connections.map((c) => {
                    const partner = c.partner || {};
                    return (
                      <div key={c._id} className="p-3 rounded-[12px] border border-[#E5E5E5] bg-[#F9F9F9] space-y-2">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            <img src={partner.avatar || 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&h=120&q=80'} alt={partner.name} className="h-8 w-8 rounded-full object-cover" />
                            <div>
                              <div className="font-bold text-xs text-[#242428]">{partner.name || 'Partner'}</div>
                              <div className="text-[9px] text-gray-400 font-mono">{c.direction} request</div>
                            </div>
                          </div>

                          <span className={`text-[9px] font-mono font-extrabold uppercase px-2 py-0.5 rounded-[4px] ${
                            c.status === 'accepted' ? 'bg-emerald-100 text-emerald-700' : c.status === 'rejected' ? 'bg-rose-100 text-rose-700' : 'bg-amber-100 text-amber-700'
                          }`}>
                            {c.status}
                          </span>
                        </div>

                        {c.status === 'pending' && c.direction === 'incoming' && (
                          <div className="flex gap-2 pt-1">
                            <button 
                              onClick={() => handleRespondRequest(c._id, 'accepted')}
                              className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white py-1 rounded-[6px] text-[10px] font-bold font-heading uppercase cursor-pointer"
                            >
                              Accept
                            </button>
                            <button 
                              onClick={() => handleRespondRequest(c._id, 'rejected')}
                              className="flex-1 bg-rose-600 hover:bg-rose-700 text-white py-1 rounded-[6px] text-[10px] font-bold font-heading uppercase cursor-pointer"
                            >
                              Reject
                            </button>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

        </div>
      )}

    </div>
  );
};

export default PartnerMatching;
