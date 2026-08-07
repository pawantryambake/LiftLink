import React, { useState, useEffect, useRef } from 'react';
import { 
  Search, 
  ShieldCheck, 
  Check, 
  Phone, 
  Video, 
  Send, 
  Smile, 
  Paperclip, 
  Flame, 
  MapPin,
  ChevronLeft
} from 'lucide-react';

export const Chat = () => {
  // Chat States
  const [activeChatId, setActiveChatId] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');
  const [messageText, setMessageText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [showMobileConversation, setShowMobileConversation] = useState(false);

  const messagesEndRef = useRef(null);

  // Mock Conversations list
  const [conversations, setConversations] = useState([
    {
      id: 1,
      name: 'Aryan Kumar',
      verified: true,
      type: 'partner',
      avatar: 'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?auto=format&fit=crop&w=150&h=150&q=80',
      lastMessage: 'Let\'s smash that hypertrophy push day at 6:30 PM.',
      time: '12:45 PM',
      unread: 2,
      online: true,
      goal: 'Hypertrophy & Powerlifting',
      gym: 'Alpha Power Fitness',
      mutualFriends: 4,
      timePreference: '06:30 PM',
      sharedChallenges: 2,
      messages: [
        { id: 1, sender: 'them', text: 'Hey Pawan! Did you check out the new barbell platform logs?', time: '11:20 AM', type: 'text' },
        { id: 2, sender: 'me', text: 'Yeah, looks incredible. Are we hitting the push day volume today?', time: '11:22 AM', type: 'text' },
        { id: 3, sender: 'them', text: 'Workout invitation attached.', time: '12:40 PM', type: 'invite', invitation: { title: 'Hypertrophy Push Day A', location: 'Alpha Power Fitness', time: 'Today, 6:30 PM' } },
        { id: 4, sender: 'them', text: 'Let\'s smash that hypertrophy push day at 6:30 PM.', time: '12:45 PM', type: 'text' }
      ]
    },
    {
      id: 2,
      name: 'Coach Ananya Sen',
      verified: true,
      type: 'trainer',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80',
      lastMessage: 'Awesome split. Remember to focus on recovery yoga.',
      time: 'Yesterday',
      unread: 0,
      online: false,
      goal: 'Yoga, Balance & Pilates',
      gym: 'Oozone Gym, Saket',
      mutualFriends: 1,
      timePreference: '08:00 AM',
      sharedChallenges: 1,
      messages: [
        { id: 1, sender: 'them', text: 'Pawan, your yoga stretching intervals are logged.', time: '04:10 PM', type: 'text' },
        { id: 2, sender: 'them', text: 'Awesome split. Remember to focus on recovery yoga.', time: '04:12 PM', type: 'text' }
      ]
    },
    {
      id: 3,
      name: 'Alpha Power Fitness',
      verified: true,
      type: 'gym',
      avatar: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=150&h=150&q=80',
      lastMessage: 'Your membership check-in slot is approved.',
      time: '2 days ago',
      unread: 0,
      online: true,
      goal: 'Gym Center',
      gym: 'Okhla Phase 3',
      mutualFriends: 12,
      timePreference: '24 Hours',
      sharedChallenges: 5,
      messages: [
        { id: 1, sender: 'them', text: 'Your membership check-in slot is approved.', time: '10:00 AM', type: 'text' }
      ]
    }
  ]);

  const activeChat = conversations.find(c => c.id === activeChatId) || conversations[0];

  // Scroll to bottom helper
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [activeChat.messages, isTyping]);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!messageText.trim()) return;

    const newMsg = {
      id: Date.now(),
      sender: 'me',
      text: messageText,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      type: 'text'
    };

    setConversations(prev => prev.map(chat => {
      if (chat.id === activeChatId) {
        return {
          ...chat,
          lastMessage: messageText,
          unread: 0,
          messages: [...chat.messages, newMsg]
        };
      }
      return chat;
    }));

    setMessageText('');

    // Trigger typing simulation reply
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      const replyMsg = {
        id: Date.now() + 1,
        sender: 'them',
        text: 'Awesome, logged! Let\'s lock it in.',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        type: 'text'
      };

      setConversations(prev => prev.map(chat => {
        if (chat.id === activeChatId) {
          return {
            ...chat,
            lastMessage: replyMsg.text,
            messages: [...chat.messages, replyMsg]
          };
        }
        return chat;
      }));
    }, 2000);
  };

  // Filter conversations
  const filteredConversations = conversations.filter(c => {
    const matchesSearch = c.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = activeFilter === 'all' || c.type === activeFilter;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#242428] font-sans selection:bg-[#FF6B35] selection:text-[#242428] pb-6 flex flex-col">
      
      {/* HEADER TITLE BAR */}
      <div className="mb-6 text-left">
        <h2 className="text-5xl font-black tracking-tight uppercase font-heading text-[#242428] leading-none">
          Messages
        </h2>
        <p className="text-xs text-gray-500 font-medium tracking-wide mt-1">
          Communicate with workout partners, certified trainers and gyms.
        </p>
      </div>

      {/* THREE-COLUMN WORKSPACE FRAME */}
      <div className="flex-grow bg-white border border-[#E5E5E5] rounded-[24px] overflow-hidden shadow-sm flex h-[620px] relative">
        
        {/* COLUMN 1: LEFT SIDEBAR (Lists & filters) */}
        <div className={`w-full md:w-[320px] border-r border-gray-150 flex flex-col shrink-0 bg-[#F7F7FA] ${
          showMobileConversation ? 'hidden md:flex' : 'flex'
        }`}>
          
          {/* Search bar inside sidebar */}
          <div className="p-4 border-b border-gray-150 bg-white">
            <div className="relative">
              <Search className="absolute left-3 top-2.5 h-4.5 w-4.5 text-gray-400" />
              <input 
                type="text" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search conversations..."
                className="w-full border border-[#E5E5E5] rounded-[6px] h-9 pl-9 pr-3 text-xs bg-[#F7F7FA] outline-none focus:border-black font-semibold"
              />
            </div>
          </div>

          {/* Quick Filter tabs */}
          <div className="flex px-4 py-3 bg-white space-x-1.5 border-b border-gray-100 overflow-x-auto text-[9px] font-heading font-bold uppercase tracking-wider scrollbar-none shrink-0">
            {[
              { id: 'all', label: 'All' },
              { id: 'partner', label: 'Partners' },
              { id: 'trainer', label: 'Trainers' },
              { id: 'gym', label: 'Gyms' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveFilter(tab.id)}
                className={`px-3 py-1.5 rounded-full border transition-colors shrink-0 cursor-pointer ${
                  activeFilter === tab.id 
                    ? 'border-[#242428] bg-[#242428] text-white' 
                    : 'border-[#E5E5E5] bg-white text-gray-500 hover:border-black'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Recents list */}
          <div className="flex-grow overflow-y-auto p-2 space-y-1 bg-white">
            {filteredConversations.map(chat => (
              <div
                key={chat.id}
                onClick={() => {
                  setActiveChatId(chat.id);
                  setShowMobileConversation(true);
                  // Clear unread indicator
                  setConversations(prev => prev.map(c => c.id === chat.id ? { ...c, unread: 0 } : c));
                }}
                className={`p-3 rounded-[12px] flex items-center justify-between gap-3 cursor-pointer transition-colors ${
                  activeChatId === chat.id ? 'bg-gray-100' : 'hover:bg-gray-50'
                }`}
              >
                <div className="flex items-center space-x-3 text-left">
                  
                  {/* Avatar with online status ring */}
                  <div className="relative shrink-0">
                    <img src={chat.avatar} alt={chat.name} className="h-10 w-10 rounded-full object-cover border border-gray-200" />
                    {chat.online && (
                      <span className="absolute bottom-0 right-0 h-3 w-3 bg-[#FF6B35] rounded-full border-2 border-white animate-pulse" />
                    )}
                  </div>

                  <div className="space-y-0.5 max-w-[160px] text-xs">
                    <div className="flex items-center space-x-1 font-bold text-[#242428]">
                      <span className="truncate">{chat.name}</span>
                      {chat.verified && <ShieldCheck className="h-3.5 w-3.5 text-[#FF6B35] shrink-0" />}
                    </div>
                    <p className="text-[10px] text-gray-400 truncate leading-tight">{chat.lastMessage}</p>
                  </div>
                </div>

                <div className="text-right space-y-1 shrink-0 font-mono text-[9px] font-bold">
                  <div className="text-gray-400">{chat.time}</div>
                  {chat.unread > 0 && (
                    <span className="inline-block bg-[#242428] text-[#FF6B35] px-1.5 py-0.5 rounded-full text-[8.5px] scale-95 animate-bounce">
                      {chat.unread}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>

        </div>

        {/* COLUMN 2: CENTER CHAT WINDOW */}
        <div className={`flex-grow flex flex-col bg-white ${
          showMobileConversation ? 'flex' : 'hidden md:flex'
        }`}>
          
          {/* Header block */}
          <div className="p-4 border-b border-gray-150 flex items-center justify-between bg-white select-none text-left">
            <div className="flex items-center space-x-3">
              
              {/* Back mobile button */}
              <button 
                onClick={() => setShowMobileConversation(false)}
                className="md:hidden p-1.5 hover:bg-gray-100 rounded-full cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5 text-gray-500" />
              </button>

              <div className="relative shrink-0">
                <img src={activeChat.avatar} alt={activeChat.name} className="h-10 w-10 rounded-full object-cover border border-gray-200" />
                {activeChat.online && (
                  <span className="absolute bottom-0 right-0 h-3 w-3 bg-[#FF6B35] rounded-full border-2 border-white" />
                )}
              </div>

              <div className="space-y-0.5 text-xs">
                <div className="flex items-center space-x-1 font-bold text-[#242428]">
                  <span>{activeChat.name}</span>
                  {activeChat.verified && <ShieldCheck className="h-3.5 w-3.5 text-[#FF6B35]" />}
                </div>
                <p className="text-[10px] text-gray-400">{activeChat.online ? 'Online now' : 'Last seen recently'}</p>
              </div>
            </div>

            {/* Calling triggers */}
            <div className="flex space-x-2">
              <button 
                onClick={() => alert("Launching voice split dialer...")}
                className="h-9 w-9 rounded-full bg-[#F7F7FA] hover:bg-gray-100 flex items-center justify-center text-gray-500 transition-colors cursor-pointer"
              >
                <Phone className="h-4.5 w-4.5" />
              </button>

              <button 
                onClick={() => alert("Launching video split connector...")}
                className="h-9 w-9 rounded-full bg-[#F7F7FA] hover:bg-gray-100 flex items-center justify-center text-gray-500 transition-colors cursor-pointer"
              >
                <Video className="h-4.5 w-4.5" />
              </button>
            </div>
          </div>

          {/* Bubbles messages scrolling pane */}
          <div className="flex-grow overflow-y-auto p-4 bg-gray-50/50 space-y-4 text-left">
            <div className="text-center my-3.5 select-none">
              <span className="text-[9px] font-mono font-bold bg-white border border-gray-150 text-gray-400 px-3 py-1 rounded-full uppercase tracking-wider">
                Today
              </span>
            </div>

            {activeChat.messages.map(msg => {
              const isMe = msg.sender === 'me';
              return (
                <div key={msg.id} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-sm rounded-[16px] p-4 text-xs shadow-sm ${
                    isMe 
                      ? 'bg-[#242428] text-white rounded-tr-none' 
                      : 'bg-white text-[#242428] rounded-tl-none border border-[#E5E5E5]'
                  }`}>
                    
                    {/* Normal text bubble */}
                    {msg.type === 'text' && (
                      <p className="leading-relaxed font-sans font-medium">{msg.text}</p>
                    )}

                    {/* Workout invitation card inside bubble */}
                    {msg.type === 'invite' && (
                      <div className="space-y-3.5 font-sans">
                        <div className="flex items-center space-x-2 text-[#FF6B35] font-mono text-[9px] font-bold uppercase tracking-widest">
                          <Flame className="h-4 w-4 animate-pulse text-[#FF6B35]" />
                          <span>Workout Invitation</span>
                        </div>
                        
                        <div className="p-3 bg-white/5 border border-white/10 rounded-[8px] space-y-1">
                          <div className="font-bold">{msg.invitation.title}</div>
                          <div className="text-[10px] text-gray-400 flex items-center space-x-1 mt-0.5">
                            <MapPin className="h-3 w-3 shrink-0" />
                            <span>{msg.invitation.location}</span>
                          </div>
                        </div>

                        <div className="flex space-x-2 text-[9px] font-heading font-bold uppercase tracking-wider">
                          <button 
                            onClick={() => alert("Workout invitation declined.")}
                            className="w-1/2 border border-white/20 hover:border-white h-8 rounded transition-colors text-white"
                          >
                            Decline
                          </button>
                          <button 
                            onClick={() => alert("Workout invitation accepted! Added to calendar.")}
                            className="w-1/2 bg-[#FF6B35] hover:bg-white text-[#242428] h-8 rounded transition-colors"
                          >
                            Accept
                          </button>
                        </div>
                      </div>
                    )}

                    <div className={`text-[8.5px] font-mono font-bold mt-1 text-right block ${
                      isMe ? 'text-gray-400' : 'text-gray-400'
                    }`}>
                      {msg.time} {isMe && '• Read'}
                    </div>

                  </div>
                </div>
              );
            })}

            {/* Typing status indicator */}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-white border border-[#E5E5E5] rounded-[16px] rounded-tl-none p-3.5 text-xs text-gray-400 flex items-center space-x-1.5 shadow-sm font-sans select-none">
                  <span className="h-2 w-2 bg-gray-400 rounded-full animate-bounce" />
                  <span className="h-2 w-2 bg-gray-400 rounded-full animate-bounce [animation-delay:0.2s]" />
                  <span className="h-2 w-2 bg-gray-400 rounded-full animate-bounce [animation-delay:0.4s]" />
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Form write input */}
          <form onSubmit={handleSendMessage} className="p-4 border-t border-gray-150 bg-white flex items-center space-x-3 shrink-0">
            
            <div className="flex space-x-1.5 text-gray-400 shrink-0">
              <button 
                type="button" 
                onClick={() => alert("Attachment dialog loading...")}
                className="h-8.5 w-8.5 rounded-full hover:bg-gray-100 flex items-center justify-center transition-colors cursor-pointer"
              >
                <Paperclip className="h-4 w-4" />
              </button>

              <button 
                type="button" 
                onClick={() => alert("Emoji picker loading...")}
                className="h-8.5 w-8.5 rounded-full hover:bg-gray-100 flex items-center justify-center transition-colors cursor-pointer"
              >
                <Smile className="h-4 w-4" />
              </button>
            </div>

            <input 
              type="text"
              value={messageText}
              onChange={(e) => setMessageText(e.target.value)}
              placeholder="Type your message here..."
              className="flex-grow border border-[#E5E5E5] rounded-[6px] h-9.5 px-3 text-xs bg-white outline-none focus:border-black font-semibold"
            />

            <button 
              type="submit" 
              className="bg-[#FF6B35] hover:bg-[#E85C27] text-white border border-[#FF6B35] hover:border-[#E85C27] h-9.5 w-9.5 rounded-[6px] flex items-center justify-center transition-colors cursor-pointer shrink-0"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>

        </div>

        {/* COLUMN 3: RIGHT PANEL (Conversation specifications details) */}
        <div className="hidden lg:flex w-[260px] border-l border-gray-150 flex-col bg-[#F7F7FA] shrink-0 text-left overflow-y-auto">
          
          <div className="p-5 space-y-6">
            
            {/* Top overview info */}
            <div className="text-center space-y-2">
              <img src={activeChat.avatar} alt={activeChat.name} className="h-16 w-16 rounded-full object-cover border-2 border-white shadow mx-auto" />
              <div className="space-y-0.5 text-xs text-center">
                <div className="font-bold text-[#242428] text-sm flex items-center justify-center space-x-1">
                  <span>{activeChat.name}</span>
                  {activeChat.verified && <ShieldCheck className="h-4 w-4 text-[#FF6B35]" />}
                </div>
                <div className="text-gray-400 capitalize font-mono text-[9px] font-bold">{activeChat.type} account</div>
              </div>
            </div>

            {/* Profile stats info */}
            <div className="space-y-4 border-t border-gray-150 pt-5 text-xs font-sans text-gray-600">
              <div>
                <span className="text-[8.5px] font-bold text-gray-400 uppercase font-mono block mb-0.5">Workout Goal</span>
                <strong className="text-[#242428]">{activeChat.goal}</strong>
              </div>
              
              <div>
                <span className="text-[8.5px] font-bold text-gray-400 uppercase font-mono block mb-0.5">Primary Gym</span>
                <strong className="text-[#242428]">{activeChat.gym}</strong>
              </div>

              <div>
                <span className="text-[8.5px] font-bold text-gray-400 uppercase font-mono block mb-0.5">Preferred Timing</span>
                <strong className="text-[#242428]">{activeChat.timePreference}</strong>
              </div>

              <div>
                <span className="text-[8.5px] font-bold text-gray-400 uppercase font-mono block mb-0.5">Mutual Friends</span>
                <strong className="text-[#242428]">{activeChat.mutualFriends} active buddies</strong>
              </div>
            </div>

            {/* Right actions */}
            <div className="space-y-2 text-[10px] font-heading font-bold uppercase tracking-widest pt-4 border-t border-gray-150">
              <button 
                onClick={() => alert("Opening profile details view...")}
                className="w-full border border-[#E5E5E5] hover:border-black text-[#242428] bg-white h-9 rounded-[6px] transition-colors cursor-pointer"
              >
                View Full Profile
              </button>
              
              <button 
                onClick={() => alert("Workout scheduler module loaded.")}
                className="w-full bg-[#FF6B35] hover:bg-[#E85C27] text-white border border-[#FF6B35] hover:border-[#E85C27] h-9 rounded-[6px] transition-colors cursor-pointer"
              >
                Schedule Workout
              </button>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
};

export default Chat;
