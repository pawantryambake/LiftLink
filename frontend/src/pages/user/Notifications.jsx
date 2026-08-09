import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Sparkles, 
  Search, 
  RefreshCw,
  MessageSquare,
  Flame,
  UserPlus,
  Bell,
  ArrowUpRight,
  CheckCircle
} from 'lucide-react';

export const Notifications = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');
  const [isEmptyState, setIsEmptyState] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  // Dynamic notification state
  const [notificationsList, setNotificationsList] = useState([
    {
      id: 1,
      type: 'partner-request',
      title: 'New Workout Partner Request',
      desc: 'Aryan Kumar requested to partner up for your push day hypertrophy routine.',
      time: 'Today, 10:30 AM',
      read: false,
      sender: { name: 'Aryan Kumar', avatar: 'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?auto=format&fit=crop&w=120&h=120&q=80' },
      section: 'today'
    },
    {
      id: 2,
      type: 'message',
      title: 'New Message from Coach Ananya',
      desc: '"Remember to keep your core braced during kettlebell splits today."',
      time: 'Today, 08:15 AM',
      read: false,
      sender: { name: 'Ananya Sen', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&h=120&q=80' },
      section: 'today'
    },
    {
      id: 3,
      type: 'membership',
      title: 'Membership Approved',
      desc: 'Alpha Power Fitness approved your premium membership renew schedule.',
      time: 'Yesterday, 04:30 PM',
      read: true,
      sender: { name: 'Alpha Power Fitness', avatar: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=120&h=120&q=80' },
      section: 'yesterday'
    },
    {
      id: 4,
      type: 'challenge',
      title: 'Challenge Started',
      desc: '10K Squat Community Event is now live. Hit target counts with buddies.',
      time: 'Yesterday, 09:00 AM',
      read: true,
      section: 'yesterday'
    },
    {
      id: 5,
      type: 'like',
      title: 'Post Liked',
      desc: 'Rohan Mehta liked your Push Day transformation split photo.',
      time: '3 days ago',
      read: true,
      sender: { name: 'Rohan Mehta', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&h=120&q=80' },
      section: 'this-week'
    }
  ]);

  const handleMarkAllRead = () => {
    setNotificationsList(prev => prev.map(notif => ({ ...notif, read: true })));
    showToast("All notifications marked as read!");
  };

  const handleActionClick = (id, action) => {
    if (action === 'reply') {
      navigate('/user/chat');
      return;
    }
    if (action === 'view-gym') {
      navigate('/user/gym-details');
      return;
    }
    showToast(`Notification action (${action}) completed.`);
    setNotificationsList(prev => prev.filter(notif => notif.id !== id));
  };

  // Filter calculations
  const filteredNotifications = notificationsList.filter(n => {
    const matchesSearch = n.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          n.desc.toLowerCase().includes(searchQuery.toLowerCase());
    
    if (activeFilter === 'all') return matchesSearch;
    if (activeFilter === 'unread') return matchesSearch && !n.read;
    if (activeFilter === 'partners') return matchesSearch && n.type === 'partner-request';
    if (activeFilter === 'message') return matchesSearch && n.type === 'message';
    if (activeFilter === 'gyms') return matchesSearch && n.type === 'membership';
    if (activeFilter === 'challenges') return matchesSearch && n.type === 'challenge';
    return matchesSearch;
  });

  const todayNotifs = filteredNotifications.filter(n => n.section === 'today');
  const yesterdayNotifs = filteredNotifications.filter(n => n.section === 'yesterday');
  const weekNotifs = filteredNotifications.filter(n => n.section === 'this-week');

  const unreadCount = notificationsList.filter(n => !n.read).length;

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
            Notifications
          </h2>
          <p className="text-xs text-gray-500 font-medium tracking-wide mt-1">
            Stay updated with everything happening in your fitness journey.
          </p>
        </div>

        {/* Action controls */}
        <div className="flex items-center space-x-2 text-[10px] font-heading font-bold uppercase tracking-widest w-full md:w-auto shrink-0 pb-1 md:pb-0 overflow-x-auto">
          <button 
            onClick={handleMarkAllRead}
            className="flex items-center space-x-1.5 border border-[#E5E5E5] hover:border-black text-[#242428] bg-white h-9 px-3.5 rounded-[12px] transition-colors shrink-0 cursor-pointer"
          >
            <span>Mark All as Read</span>
          </button>
          
          <button 
            onClick={() => setIsEmptyState(!isEmptyState)}
            className="flex items-center space-x-1.5 border border-dashed border-[#E5E5E5] hover:border-black text-gray-500 hover:text-black bg-white h-9 px-3.5 rounded-[12px] transition-colors shrink-0 cursor-pointer"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            <span>Toggle Empty State</span>
          </button>
        </div>
      </div>

      {/* QUICK STATS SUMMARY CARDS */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8 text-left">
        {[
          { label: 'Unread alerts', value: unreadCount, icon: <Bell className="h-5 w-5 text-red-500" /> },
          { label: 'Workout Reminders', value: 1, icon: <Flame className="h-5 w-5 text-[#FF6B35]" /> },
          { label: 'Direct Messages', value: 1, icon: <MessageSquare className="h-5 w-5 text-indigo-500" /> },
          { label: 'Partner Requests', value: 1, icon: <UserPlus className="h-5 w-5 text-emerald-600" /> }
        ].map((item, idx) => (
          <div key={idx} className="bg-white border border-[#E5E5E5] rounded-[12px] p-4 shadow-sm flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-[9px] font-extrabold uppercase tracking-wider text-gray-400 font-mono block">{item.label}</span>
              <div className="text-xl font-bold text-[#242428]">{item.value}</div>
            </div>
            <div className="h-10 w-10 bg-gray-50 rounded-[12px] flex items-center justify-center border border-[#E5E5E5]">
              {item.icon}
            </div>
          </div>
        ))}
      </div>

      {/* FILTER & SEARCH BAR */}
      <div className="bg-white border border-[#E5E5E5] rounded-[12px] p-5 shadow-sm space-y-4 mb-8 text-left">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="relative flex-grow">
            <Search className="absolute left-3 top-2.5 h-4.5 w-4.5 text-gray-400" />
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search notifications..."
              className="w-full border border-[#E5E5E5] rounded-[12px] h-10 pl-10 pr-3 text-xs bg-white outline-none focus:border-black font-semibold"
            />
          </div>
        </div>

        {/* Filter tags list */}
        <div className="flex flex-wrap gap-2 text-[9px] font-heading font-bold uppercase tracking-wider border-t border-gray-100 pt-4 shrink-0">
          {[
            { id: 'all', label: 'All notifications' },
            { id: 'unread', label: 'Unread alert' },
            { id: 'partners', label: 'Partners' },
            { id: 'message', label: 'Messages' },
            { id: 'gyms', label: 'Gym updates' },
            { id: 'challenges', label: 'Challenges' }
          ].map((tag) => (
            <button
              key={tag.id}
              onClick={() => setActiveFilter(tag.id)}
              className={`px-3.5 py-1.5 rounded-[6px] border transition-colors cursor-pointer ${
                activeFilter === tag.id
                  ? 'border-[#FF6B35] bg-[#FF6B35] text-white'
                  : 'border-[#E5E5E5] bg-white text-gray-600 hover:border-black'
              }`}
            >
              {tag.label}
            </button>
          ))}
        </div>
      </div>

      {isEmptyState || filteredNotifications.length === 0 ? (
        /* EMPTY STATE SCREEN */
        <div className="bg-white border border-[#E5E5E5] rounded-[12px] p-12 text-center shadow-sm max-w-lg mx-auto space-y-6">
          <div className="h-20 w-20 rounded-full bg-gray-50 border-2 border-dashed border-[#E5E5E5] flex items-center justify-center mx-auto text-3xl">
            🔔
          </div>
          <div className="space-y-1.5 text-center">
            <h3 className="text-2xl font-bold tracking-tight text-[#242428]">You're all caught up!</h3>
            <p className="text-xs text-gray-500 max-w-xs mx-auto leading-relaxed">
              No new alerts or workout invitations found. Make sure to stay consistent!
            </p>
          </div>
        </div>
      ) : (
        /* DISCOVER PANELS LAYOUT TWO-COLUMN */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start font-sans">
          
          {/* LEFT COLUMN */}
          <div className="lg:col-span-8 space-y-8 text-left">
            
            {/* TODAY NOTIFICATIONS */}
            {todayNotifs.length > 0 && (
              <div className="space-y-4">
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-gray-400 font-mono block">Today</span>
                
                <div className="space-y-3">
                  {todayNotifs.map(notif => (
                    <div 
                      key={notif.id} 
                      className={`bg-white border rounded-[12px] p-4 flex items-start gap-4 transition-all duration-300 ${
                        notif.read ? 'border-[#E5E5E5]' : 'border-[#FF6B35] shadow-sm'
                      }`}
                    >
                      {notif.sender ? (
                        <img src={notif.sender.avatar} alt={notif.sender.name} className="h-10 w-10 rounded-full object-cover shrink-0 border border-[#E5E5E5]" />
                      ) : (
                        <div className="h-10 w-10 rounded-full bg-gray-50 flex items-center justify-center border border-[#E5E5E5] shrink-0 text-lg">
                          🔥
                        </div>
                      )}

                      <div className="flex-grow space-y-3.5">
                        <div className="flex justify-between items-start text-xs text-left">
                          <div className="space-y-0.5">
                            <h5 className="font-bold text-[#242428] flex items-center space-x-1.5">
                              <span>{notif.title}</span>
                              {!notif.read && <span className="h-2 w-2 rounded-full bg-[#FF6B35] shrink-0" />}
                            </h5>
                            <p className="text-gray-600 leading-relaxed font-medium">{notif.desc}</p>
                          </div>
                          
                          <span className="text-[8.5px] font-mono text-gray-400 font-bold shrink-0">{notif.time}</span>
                        </div>

                        {/* Quick actions depending on type */}
                        {notif.type === 'partner-request' && (
                          <div className="flex space-x-2 text-[9px] font-heading font-bold uppercase tracking-wider">
                            <button 
                              onClick={() => handleActionClick(notif.id, 'decline')}
                              className="border border-[#E5E5E5] hover:border-black text-[#242428] h-8 px-4 rounded-[12px] bg-white transition-colors cursor-pointer"
                            >
                              Decline
                            </button>
                            <button 
                              onClick={() => handleActionClick(notif.id, 'accept')}
                              className="bg-[#FF6B35] hover:bg-[#E85C27] text-white border border-[#FF6B35] h-8 px-5 rounded-[12px] transition-colors cursor-pointer"
                            >
                              Accept Request
                            </button>
                          </div>
                        )}

                        {notif.type === 'message' && (
                          <div className="text-[9.5px] font-heading font-bold uppercase tracking-wider">
                            <button 
                              onClick={() => handleActionClick(notif.id, 'reply')}
                              className="bg-[#FF6B35] hover:bg-[#E85C27] text-white border border-[#FF6B35] h-8 px-4 rounded-[12px] transition-colors cursor-pointer flex items-center space-x-1"
                            >
                              <span>Reply Message</span>
                              <ArrowUpRight className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        )}

                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* YESTERDAY NOTIFICATIONS */}
            {yesterdayNotifs.length > 0 && (
              <div className="space-y-4">
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-gray-400 font-mono block">Yesterday</span>
                
                <div className="space-y-3">
                  {yesterdayNotifs.map(notif => (
                    <div 
                      key={notif.id} 
                      className="bg-white border border-[#E5E5E5] rounded-[12px] p-4 flex items-start gap-4 transition-all"
                    >
                      {notif.sender ? (
                        <img src={notif.sender.avatar} alt={notif.sender.name} className="h-10 w-10 rounded-full object-cover shrink-0 border border-[#E5E5E5]" />
                      ) : (
                        <div className="h-10 w-10 rounded-full bg-gray-50 flex items-center justify-center border border-[#E5E5E5] shrink-0 text-lg">
                          🏆
                        </div>
                      )}

                      <div className="flex-grow space-y-3">
                        <div className="flex justify-between items-start text-xs text-left">
                          <div className="space-y-0.5">
                            <h5 className="font-bold text-[#242428]">{notif.title}</h5>
                            <p className="text-gray-600 leading-relaxed font-medium">{notif.desc}</p>
                          </div>
                          
                          <span className="text-[8.5px] font-mono text-gray-400 font-bold shrink-0">{notif.time}</span>
                        </div>

                        {notif.type === 'membership' && (
                          <div className="text-[9.5px] font-heading font-bold uppercase tracking-wider">
                            <button 
                              onClick={() => handleActionClick(notif.id, 'view-gym')}
                              className="border border-[#E5E5E5] hover:border-black text-[#242428] h-8 px-4.5 rounded-[12px] bg-white transition-colors cursor-pointer"
                            >
                              View Gym Details
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* THIS WEEK NOTIFICATIONS */}
            {weekNotifs.length > 0 && (
              <div className="space-y-4">
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-gray-400 font-mono block">This Week</span>
                
                <div className="space-y-3">
                  {weekNotifs.map(notif => (
                    <div 
                      key={notif.id} 
                      className="bg-white border border-[#E5E5E5] rounded-[12px] p-4 flex items-start gap-4 transition-all"
                    >
                      {notif.sender ? (
                        <img src={notif.sender.avatar} alt={notif.sender.name} className="h-10 w-10 rounded-full object-cover shrink-0 border border-[#E5E5E5]" />
                      ) : (
                        <div className="h-10 w-10 rounded-full bg-gray-50 flex items-center justify-center border border-[#E5E5E5] shrink-0 text-lg">
                          ❤️
                        </div>
                      )}

                      <div className="flex-grow space-y-3">
                        <div className="flex justify-between items-start text-xs text-left">
                          <div className="space-y-0.5">
                            <h5 className="font-bold text-[#242428]">{notif.title}</h5>
                            <p className="text-gray-600 leading-relaxed font-medium">{notif.desc}</p>
                          </div>
                          
                          <span className="text-[8.5px] font-mono text-gray-400 font-bold shrink-0">{notif.time}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>

          {/* RIGHT COLUMN */}
          <div className="lg:col-span-4 space-y-8 text-left font-sans">
            
            {/* AI SMART REMINDER */}
            <div className="bg-[#242428] text-white rounded-[12px] p-6 shadow-sm border border-[#E5E5E5] relative overflow-hidden">
              <div className="space-y-4 relative z-10 font-sans">
                <div className="flex items-center space-x-2 text-[#FF6B35] font-mono text-[9px] font-extrabold uppercase tracking-widest">
                  <Sparkles className="h-3.5 w-3.5 animate-pulse text-[#FF6B35]" />
                  <span>Smart Coach reminder</span>
                </div>

                <h4 className="text-2xl font-black uppercase font-heading tracking-tight leading-none text-white">
                  Smart Reminder
                </h4>

                <div className="p-3.5 bg-white/5 border border-white/10 rounded-[12px] space-y-2 text-xs">
                  <p className="text-[11px] text-gray-300 leading-relaxed">
                    "You usually work out at 6:30 PM. Today's push day hypertrophy volume target is waiting. Don't miss today's session."
                  </p>
                </div>

                <button 
                  onClick={() => navigate('/user/workouts')}
                  className="w-full bg-[#FF6B35] hover:bg-[#E85C27] text-white font-heading text-[10px] font-bold uppercase tracking-widest h-10 rounded-[12px] transition-colors cursor-pointer"
                >
                  Start Workout
                </button>
              </div>
            </div>

            {/* NOTIFICATION SETTINGS HIGHLIGHT */}
            <div className="bg-white border border-[#E5E5E5] rounded-[12px] p-5 shadow-sm space-y-4">
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-gray-400 font-mono block font-bold">Preferences</span>
              
              <div className="space-y-3.5 text-xs text-gray-600 font-sans leading-relaxed text-left">
                <p>Configure push alerts and email notifications to keep you accountable.</p>
                
                <div className="space-y-3 border-t border-gray-100 pt-4 text-xs font-sans">
                  {[
                    { label: 'Workout Reminders', active: true },
                    { label: 'Partner Match Alerts', active: true },
                    { label: 'Trainer Messages', active: false }
                  ].map((pref, idx) => (
                    <div key={idx} className="flex justify-between items-center">
                      <span className="font-bold text-[#242428]">{pref.label}</span>
                      <span className={`text-[8.5px] font-mono font-bold uppercase tracking-widest px-2 py-0.5 rounded-[4px] ${
                        pref.active ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-gray-100 text-gray-400'
                      }`}>
                        {pref.active ? 'Enabled' : 'Disabled'}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </div>

        </div>
      )}

    </div>
  );
};

export default Notifications;
