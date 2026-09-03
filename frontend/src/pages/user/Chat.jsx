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
  ChevronLeft,
  CheckCircle,
  X
} from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import chatService from '../../services/chatService';
import { useAuth } from '../../context/AuthContext';

export const Chat = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user: currentUser } = useAuth();

  const targetConvId = location.state?.conversationId;

  // Chat States
  const [conversations, setConversations] = useState([]);
  const [activeChatId, setActiveChatId] = useState(targetConvId || null);
  const [messages, setMessages] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');
  const [messageText, setMessageText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [showMobileConversation, setShowMobileConversation] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);
  const [isCallModalOpen, setIsCallModalOpen] = useState(false);
  const [callType, setCallType] = useState('voice');
  const [loading, setLoading] = useState(true);

  const messagesEndRef = useRef(null);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  // 1. Load conversations from backend
  const fetchConversations = async () => {
    try {
      setLoading(true);
      const res = await chatService.getConversations();
      if (res.success && res.data) {
        setConversations(res.data);
        if (targetConvId && res.data.some(c => c._id === targetConvId)) {
          setActiveChatId(targetConvId);
        } else if (res.data.length > 0 && !activeChatId) {
          setActiveChatId(res.data[0]._id);
        }
      }
    } catch (err) {
      console.error('Failed to load conversations:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchConversations();
  }, [targetConvId]);

  // 2. Load messages when activeChatId changes
  useEffect(() => {
    if (!activeChatId) return;

    const fetchMessages = async () => {
      try {
        const res = await chatService.getMessages(activeChatId);
        if (res.success && res.data) {
          setMessages(res.data);
        }
      } catch (err) {
        console.error('Failed to load messages:', err);
      }
    };

    fetchMessages();
  }, [activeChatId]);

  // Current active conversation object
  const activeChat = conversations.find(c => c._id === activeChatId) || (conversations.length > 0 ? conversations[0] : null);
  const activePartner = activeChat?.partner || null;

  // Scroll to bottom helper
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!messageText.trim()) return;

    const content = messageText.trim();
    setMessageText('');

    try {
      const res = await chatService.sendMessage({
        conversationId: activeChatId,
        recipientId: activePartner?._id,
        content
      });

      if (res.success && res.data) {
        const newMsg = res.data;
        setMessages(prev => [...prev, newMsg]);

        if (!activeChatId && newMsg.conversation) {
          setActiveChatId(newMsg.conversation);
          fetchConversations();
        } else {
          setConversations(prev => prev.map(c => {
            if (c._id === (activeChatId || newMsg.conversation)) {
              return { ...c, lastMessage: { content, sender: { name: currentUser?.name } } };
            }
            return c;
          }));
        }
      }
    } catch (err) {
      console.error('Send message failed:', err);
      showToast('Failed to send message.');
    }
  };

  const handleStartCall = (type) => {
    setCallType(type);
    setIsCallModalOpen(true);
  };

  // Filter conversations
  const filteredConversations = conversations.filter(c => {
    const name = c.partner?.name || 'User';
    const matchesSearch = name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = activeFilter === 'all' || (c.partner?.role === activeFilter);
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="h-[calc(100vh-6rem)] text-[#242428] font-sans selection:bg-[#FF6B35] selection:text-white pb-6 flex flex-col">

      {/* Toast notification overlay */}
      {toastMessage && (
        <div className="fixed top-5 right-5 z-50 bg-[#242428] text-white px-4 py-3 rounded-[12px] shadow-lg border border-[#E5E5E5] flex items-center space-x-2 text-xs font-semibold animate-in fade-in slide-in-from-top-2">
          <CheckCircle className="h-4 w-4 text-[#FF6B35]" />
          <span>{toastMessage}</span>
        </div>
      )}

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
      <div className="flex-grow bg-white border border-[#E5E5E5] rounded-[12px] overflow-hidden shadow-sm flex h-[620px] relative">

        {/* COLUMN 1: LEFT SIDEBAR */}
        <div className={`w-full md:w-[320px] border-r border-[#E5E5E5] flex flex-col shrink-0 bg-[#F9F9F9] ${showMobileConversation ? 'hidden md:flex' : 'flex'
          }`}>

          {/* Search bar inside sidebar */}
          <div className="p-4 border-b border-[#E5E5E5] bg-white">
            <div className="relative">
              <Search className="absolute left-3 top-2.5 h-4.5 w-4.5 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search conversations..."
                className="w-full border border-[#E5E5E5] rounded-[12px] h-9 pl-9 pr-3 text-xs bg-[#F9F9F9] outline-none focus:border-black font-semibold"
              />
            </div>
          </div>

          {/* Quick Filter tabs */}
          <div className="flex px-4 py-3 bg-white space-x-1.5 border-b border-gray-100 overflow-x-auto text-[9px] font-heading font-bold uppercase tracking-wider shrink-0">
            {[
              { id: 'all', label: 'All' },
              { id: 'user', label: 'Partners' },
              { id: 'trainer', label: 'Trainers' },
              { id: 'gymOwner', label: 'Gyms' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveFilter(tab.id)}
                className={`px-3 py-1.5 rounded-[6px] border transition-colors shrink-0 cursor-pointer ${activeFilter === tab.id
                  ? 'border-[#FF6B35] bg-[#FF6B35] text-white'
                  : 'border-[#E5E5E5] bg-white text-gray-600 hover:border-black'
                  }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Recents list */}
          <div className="flex-grow overflow-y-auto p-2 space-y-1 bg-white">
            {loading ? (
              <div className="p-8 text-center text-xs text-gray-400">Loading conversations...</div>
            ) : filteredConversations.length === 0 ? (
              <div className="p-8 text-center text-xs text-gray-400">No active conversations. Start matching to chat!</div>
            ) : (
              filteredConversations.map(chat => {
                const partner = chat.partner || {};
                const isSelected = activeChatId === chat._id;
                return (
                  <div
                    key={chat._id}
                    onClick={() => {
                      setActiveChatId(chat._id);
                      setShowMobileConversation(true);
                    }}
                    className={`p-3 rounded-[12px] flex items-center justify-between gap-3 cursor-pointer transition-colors ${isSelected ? 'bg-gray-100 border border-[#E5E5E5]' : 'hover:bg-gray-50'
                      }`}
                  >
                    <div className="flex items-center space-x-3 text-left">
                      <div className="relative shrink-0">
                        <img
                          src={partner.avatar || 'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?auto=format&fit=crop&w=150&h=150&q=80'}
                          alt={partner.name || 'User'}
                          className="h-10 w-10 rounded-full object-cover border border-[#E5E5E5]"
                        />
                        <span className="absolute bottom-0 right-0 h-3 w-3 bg-emerald-500 rounded-full border-2 border-white" />
                      </div>

                      <div className="space-y-0.5 max-w-[160px] text-xs">
                        <div className="flex items-center space-x-1 font-bold text-[#242428]">
                          <span className="truncate">{partner.name || 'User'}</span>
                          <ShieldCheck className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                        </div>
                        <p className="text-[10px] text-gray-400 truncate leading-tight">
                          {chat.lastMessage?.content || 'No messages yet'}
                        </p>
                      </div>
                    </div>

                    <div className="text-right space-y-1 shrink-0 font-mono text-[9px] font-bold">
                      <div className="text-gray-400">
                        {chat.updatedAt ? new Date(chat.updatedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : ''}
                      </div>
                      {chat.unreadCount > 0 && (
                        <span className="inline-block bg-[#FF6B35] text-white px-1.5 py-0.5 rounded-[4px] text-[8.5px]">
                          {chat.unreadCount}
                        </span>
                      )}
                    </div>
                  </div>
                );
              })
            )}
          </div>

        </div>

        {/* COLUMN 2: CENTER CHAT WINDOW */}
        <div className={`flex-grow flex flex-col bg-white ${showMobileConversation ? 'flex' : 'hidden md:flex'
          }`}>
          {!activePartner ? (
            <div className="h-full flex flex-col items-center justify-center p-8 text-center space-y-4">
              <div className="h-16 w-16 rounded-full bg-gray-100 flex items-center justify-center text-gray-400 text-2xl">
                💬
              </div>
              <div className="space-y-1">
                <h3 className="font-heading font-extrabold text-lg uppercase text-[#242428]">No Conversation Selected</h3>
                <p className="text-xs text-gray-500 max-w-sm">Select a partner from the sidebar or click CHAT on partner matching cards to start messaging.</p>
              </div>
            </div>
          ) : (
            <>
              {/* Header block */}
              <div className="p-4 border-b border-[#E5E5E5] flex items-center justify-between bg-white select-none text-left">
                <div className="flex items-center space-x-3">
                  <button
                    onClick={() => setShowMobileConversation(false)}
                    className="md:hidden p-1.5 hover:bg-gray-100 rounded-full cursor-pointer"
                  >
                    <ChevronLeft className="h-5 w-5 text-gray-600" />
                  </button>

                  <div className="relative">
                    <img
                      src={activePartner.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150&q=80'}
                      alt={activePartner.name || 'User'}
                      className="h-10 w-10 rounded-full object-cover border border-[#E5E5E5]"
                    />
                    <span className="absolute bottom-0 right-0 h-2.5 w-2.5 bg-emerald-500 rounded-full border-2 border-white" />
                  </div>

                  <div>
                    <div className="flex items-center space-x-1.5">
                      <h3 className="font-extrabold text-sm text-[#242428] uppercase font-heading">{activePartner.name || 'User'}</h3>
                      <ShieldCheck className="h-4 w-4 text-emerald-600" />
                    </div>
                    <span className="text-[10px] text-emerald-600 font-medium tracking-wide flex items-center space-x-1">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                      <span>Online • Ready for Split</span>
                    </span>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => handleStartCall('voice')}
                    className="p-2 border border-[#E5E5E5] hover:bg-gray-50 rounded-[6px] text-gray-700 transition-colors cursor-pointer"
                    title="Voice Call"
                  >
                    <Phone className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => handleStartCall('video')}
                    className="p-2 border border-[#E5E5E5] hover:bg-gray-50 rounded-[6px] text-gray-700 transition-colors cursor-pointer"
                    title="Video Call"
                  >
                    <Video className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Messages timeline */}
              <div className="flex-grow overflow-y-auto p-4 space-y-3 bg-[#F9F9F9]">
                {messages.length === 0 ? (
                  <div className="p-8 text-center text-xs text-gray-400">No messages yet. Send a message to start chatting!</div>
                ) : (
                  messages.map((msg) => {
                    const isMe = msg.sender?._id === currentUser?.id || msg.sender === currentUser?.id || msg.sender?.name === currentUser?.name;
                    return (
                      <div
                        key={msg._id || msg.id}
                        className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}
                      >
                        <div className={`max-w-[75%] p-3 rounded-[12px] text-xs font-medium leading-relaxed text-left shadow-sm ${isMe
                          ? 'bg-[#242428] text-white rounded-br-none'
                          : 'bg-white border border-[#E5E5E5] text-[#242428] rounded-bl-none'
                          }`}>
                          {msg.messageType === 'invite' && msg.invitation ? (
                            <div className="space-y-2 border-b border-gray-700/40 pb-2 mb-2">
                              <div className="flex items-center space-x-1.5 text-[10px] font-mono font-bold text-[#FF6B35] uppercase">
                                <Flame className="h-3.5 w-3.5" />
                                <span>WORKOUT INVITATION</span>
                              </div>
                              <div className="font-extrabold text-sm uppercase font-heading">{msg.invitation.title}</div>
                              <div className="text-[10px] opacity-80 flex items-center space-x-1">
                                <MapPin className="h-3 w-3" />
                                <span>{msg.invitation.location} • {msg.invitation.time}</span>
                              </div>
                            </div>
                          ) : null}

                          <p>{msg.content || msg.text}</p>
                        </div>

                        <span className="text-[9px] font-mono text-gray-400 mt-1 px-1">
                          {msg.createdAt ? new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : msg.time}
                        </span>
                      </div>
                    );
                  })
                )}

                {isTyping && (
                  <div className="flex items-center space-x-2 text-[10px] text-gray-400 font-mono italic">
                    <span className="h-1.5 w-1.5 bg-gray-400 rounded-full animate-bounce" />
                    <span>Typing...</span>
                  </div>
                )}

                <div ref={messagesEndRef} />
              </div>

              {/* Message input bar */}
              <form onSubmit={handleSendMessage} className="p-3 border-t border-[#E5E5E5] bg-white flex items-center space-x-2">
                <input
                  type="text"
                  value={messageText}
                  onChange={(e) => setMessageText(e.target.value)}
                  placeholder="Type your message..."
                  className="flex-grow border border-[#E5E5E5] rounded-[12px] h-10 px-4 text-xs bg-[#F9F9F9] outline-none focus:border-black font-semibold text-left"
                />

                <button
                  type="submit"
                  className="bg-[#242428] hover:bg-black text-white px-4 h-10 rounded-[12px] text-xs font-bold font-heading uppercase tracking-wider flex items-center space-x-1.5 transition-colors cursor-pointer shrink-0"
                >
                  <span>SEND</span>
                  <Send className="h-3.5 w-3.5 text-[#FF6B35]" />
                </button>
              </form>
            </>
          )}
        </div>

        {/* COLUMN 3: RIGHT DETAILS SIDEBAR */}
        <div className="hidden lg:flex w-[260px] border-l border-[#E5E5E5] flex-col p-4 bg-[#F9F9F9] shrink-0 text-left space-y-6">
          {!activePartner ? (
            <div className="h-full flex flex-col items-center justify-center text-center text-xs text-gray-400">
              No participant details to display.
            </div>
          ) : (
            <>
              <div className="text-center space-y-2 border-b border-[#E5E5E5] pb-4">
                <img
                  src={activePartner.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150&q=80'}
                  alt={activePartner.name}
                  className="h-16 w-16 rounded-full object-cover border-2 border-white mx-auto shadow-sm"
                />
                <div className="font-extrabold text-sm uppercase font-heading text-[#242428]">{activePartner.name || 'User'}</div>
                <p className="text-[10px] text-gray-500 font-medium">
                  {Array.isArray(activePartner.fitnessGoals) ? activePartner.fitnessGoals.join(', ') : 'Fitness Enthusiast'}
                </p>
              </div>

              <div className="space-y-3 text-xs font-sans">
                <div className="flex items-center space-x-2 text-gray-600">
                  <MapPin className="h-4 w-4 text-[#FF6B35] shrink-0" />
                  <span className="font-semibold text-gray-800">
                    {typeof activePartner.location === 'object' ? activePartner.location.city || 'New Delhi' : activePartner.location || 'New Delhi'}
                  </span>
                </div>

                <div className="flex items-center space-x-2 text-gray-600">
                  <Flame className="h-4 w-4 text-[#FF6B35] shrink-0" />
                  <span className="font-semibold text-gray-800">
                    Level: {activePartner.fitnessLevel || 'Intermediate'}
                  </span>
                </div>
              </div>

              <div className="pt-4 border-t border-[#E5E5E5]">
                <button
                  onClick={() => navigate('/user/partners')}
                  className="w-full bg-[#FF6B35] hover:bg-[#E85C27] text-white py-2 rounded-[6px] text-xs font-extrabold font-heading uppercase tracking-wider transition-colors cursor-pointer"
                >
                  VIEW PARTNER MATCHES
                </button>
              </div>
            </>
          )}
        </div>

      </div>

      {/* CALL MODAL OVERLAY */}
      {isCallModalOpen && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className="bg-[#242428] text-white p-6 rounded-[12px] max-w-sm w-full text-center space-y-4 border border-gray-700 shadow-2xl">
            <div className="relative mx-auto w-20 h-20">
              <img src={activePartner.avatar} alt="Calling" className="w-20 h-20 rounded-full object-cover border-2 border-[#FF6B35] mx-auto animate-pulse" />
            </div>
            <div className="space-y-1">
              <h3 className="font-extrabold uppercase font-heading text-lg">{activePartner.name}</h3>
              <p className="text-xs text-gray-400 font-mono">
                {callType === 'video' ? 'Connecting Video Call...' : 'Connecting Voice Call...'}
              </p>
            </div>
            <div className="pt-4 flex justify-center space-x-4">
              <button
                onClick={() => setIsCallModalOpen(false)}
                className="bg-rose-600 hover:bg-rose-700 text-white px-6 py-2 rounded-[6px] text-xs font-bold uppercase tracking-wider font-heading cursor-pointer"
              >
                End Call
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default Chat;
