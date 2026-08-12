import React, { useState } from 'react';
import { 
  Sparkles, 
  ShieldCheck, 
  Heart, 
  MessageSquare, 
  Share2, 
  Bookmark, 
  Image, 
  Flame, 
  Trophy, 
  Send,
  RefreshCw,
  CheckCircle,
  X
} from 'lucide-react';

export const CommunityFeed = () => {
  // Post inputs state
  const [newPostText, setNewPostText] = useState('');
  const [activeCommentPost, setActiveCommentPost] = useState(null);
  const [commentInput, setCommentInput] = useState('');
  const [isEmptyState, setIsEmptyState] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  // Dynamic feed list
  const [feedPosts, setFeedPosts] = useState([
    {
      id: 1,
      name: 'Rohan Mehta',
      verified: true,
      time: '1h ago',
      partner: 'Aryan Kumar',
      img: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=800&q=80',
      caption: 'Absolutely crushed today\'s hypertrophy push day. Aryan kept the spots clean and solid. PR matching was spot on!',
      workout: {
        gym: 'Alpha Power Fitness',
        duration: '55 mins',
        calories: '420 kcal',
        activity: 'Push Day Hypertrophy'
      },
      likes: 42,
      liked: false,
      saved: false,
      comments: [
        { author: 'Neha Sharma', text: 'Insane volume! What weight did you hit on flat bench?' },
        { author: 'Aryan Kumar', text: 'Always here to spot! Core alignment was great on that last set.' }
      ]
    },
    {
      id: 2,
      name: 'Priya Verma',
      verified: true,
      time: '3h ago',
      partner: 'None',
      img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=800&q=80',
      caption: 'Sunrise yoga restoration flow. Perfect recovery split after heavy leg splits yesterday.',
      workout: {
        gym: 'Ozone Gym, Saket',
        duration: '60 mins',
        calories: '280 kcal',
        activity: 'Vinyasa Yoga'
      },
      likes: 28,
      liked: false,
      saved: false,
      comments: []
    }
  ]);

  // Mock stories list
  const stories = [
    { name: 'Your Story', img: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&h=120&q=80', type: 'self' },
    { name: 'Aryan K.', img: 'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?auto=format&fit=crop&w=120&h=120&q=80', type: 'workout' },
    { name: 'Neha S.', img: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&h=120&q=80', type: 'transformation' },
    { name: 'Rohan M.', img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&h=120&q=80', type: 'challenge' },
    { name: 'Ananya S.', img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&h=120&q=80', type: 'gym' }
  ];

  // Mock sidebar elements
  const trendingWorkouts = ['10K Squat Split', 'Push Day A', '5K Cardio Blast', 'Ashtanga Flow'];
  const popularGyms = ['Alpha Power Fitness', 'Golds Gym Okhla', 'Ozone Gym Station'];
  const followSuggestions = [
    { name: 'Kabir Sen', spec: 'Powerlifter', img: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=120&h=120&q=80' },
    { name: 'Pooja Roy', spec: 'HIIT Coach', img: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=120&h=120&q=80' }
  ];

  const handlePostSubmit = (e) => {
    e.preventDefault();
    if (!newPostText.trim()) return;

    const newPost = {
      id: Date.now(),
      name: 'Pawan Kumar',
      verified: true,
      time: 'Just now',
      partner: 'None',
      img: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=800&q=80',
      caption: newPostText,
      workout: {
        gym: 'Alpha Power Fitness',
        duration: '45 mins',
        calories: '320 kcal',
        activity: 'Custom Workout split'
      },
      likes: 1,
      liked: true,
      saved: false,
      comments: []
    };

    setFeedPosts([newPost, ...feedPosts]);
    setNewPostText('');
    showToast('Workout split shared to community feed!');
  };

  const handleLikeToggle = (id) => {
    setFeedPosts(prev => prev.map(post => {
      if (post.id === id) {
        return {
          ...post,
          liked: !post.liked,
          likes: post.liked ? post.likes - 1 : post.likes + 1
        };
      }
      return post;
    }));
  };

  const handleSaveToggle = (id) => {
    setFeedPosts(prev => prev.map(post => {
      if (post.id === id) {
        const nextState = !post.saved;
        showToast(nextState ? "Post saved to your bookmarks." : "Post removed from bookmarks.");
        return { ...post, saved: nextState };
      }
      return post;
    }));
  };

  const handleCommentSubmit = (e, postId) => {
    e.preventDefault();
    if (!commentInput.trim()) return;

    setFeedPosts(prev => prev.map(post => {
      if (post.id === postId) {
        return {
          ...post,
          comments: [...post.comments, { author: 'Pawan Kumar', text: commentInput }]
        };
      }
      return post;
    }));
    setCommentInput('');
    showToast('Comment added!');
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
            Community Feed
          </h2>
          <p className="text-xs text-gray-500 font-medium tracking-wide mt-1">
            Share your progress and stay inspired by the LiftLink community.
          </p>
        </div>

        {/* Action tags */}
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

      {/* STORIES ROW */}
      <div className="flex space-x-4 overflow-x-auto pb-4 mb-8 select-none shrink-0 scrollbar-none text-center">
        {stories.map((st, idx) => (
          <div key={idx} onClick={() => showToast(`Viewing ${st.name}'s workout story...`)} className="flex flex-col items-center shrink-0 space-y-1.5 cursor-pointer group">
            <div className="h-15 w-15 rounded-full p-0.5 border-2 border-[#FF6B35] overflow-hidden bg-white shadow-sm transition-transform group-hover:-translate-y-0.5">
              <img src={st.img} alt={st.name} className="h-full w-full object-cover rounded-full" />
            </div>
            <span className="text-[10px] font-bold text-gray-600 group-hover:text-black leading-none">{st.name}</span>
          </div>
        ))}
      </div>

      {isEmptyState ? (
        /* EMPTY STATE SCREEN */
        <div className="bg-white border border-[#E5E5E5] rounded-[12px] p-12 text-center shadow-sm max-w-lg mx-auto space-y-6">
          <div className="h-20 w-20 rounded-full bg-gray-50 border-2 border-dashed border-[#E5E5E5] flex items-center justify-center mx-auto text-3xl">
            💬
          </div>
          <div className="space-y-1.5 text-center">
            <h3 className="text-2xl font-bold tracking-tight text-[#242428]">Your Feed is Waiting</h3>
            <p className="text-xs text-gray-500 max-w-xs mx-auto leading-relaxed">
              Follow more people and gym partners to discover amazing transformation splits and workout diaries.
            </p>
          </div>
          <button 
            onClick={() => setIsEmptyState(false)}
            className="bg-[#FF6B35] hover:bg-[#E85C27] text-white border border-[#FF6B35] font-heading text-[10px] font-bold uppercase tracking-widest px-6 py-3 rounded-[12px] transition-colors cursor-pointer"
          >
            Clear Filters
          </button>
        </div>
      ) : (
        /* MAIN FEED GRID TWO-COLUMN */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT COLUMN */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* CREATE POST CARD */}
            <div className="bg-white border border-[#E5E5E5] rounded-[12px] p-5 shadow-sm text-left">
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-gray-400 font-mono block mb-3.5">Share Today's Training</span>
              
              <form onSubmit={handlePostSubmit} className="space-y-4 font-sans">
                <div className="flex items-start space-x-3">
                  <div className="h-10 w-10 rounded-full bg-gray-150 overflow-hidden shrink-0 border border-[#E5E5E5]">
                    <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&h=120&q=80" alt="Self" className="h-full w-full object-cover" />
                  </div>
                  
                  <textarea 
                    value={newPostText}
                    onChange={(e) => setNewPostText(e.target.value)}
                    placeholder="Share today's workout split, personal record or transformation progress..."
                    className="flex-grow border-0 outline-none text-xs text-[#242428] placeholder-gray-400 resize-none h-14 pt-2.5"
                  />
                </div>

                <div className="flex justify-between items-center border-t border-gray-100 pt-3 text-[9px] font-heading font-bold uppercase tracking-wider">
                  <div className="flex space-x-2 text-gray-600">
                    <button 
                      type="button" 
                      onClick={() => showToast("Photo attached to post!")}
                      className="border border-[#E5E5E5] hover:border-black text-[#242428] rounded-[6px] h-8 px-3 flex items-center space-x-1.5 transition-colors bg-white cursor-pointer"
                    >
                      <Image className="h-3.5 w-3.5 text-blue-600" />
                      <span>Photo</span>
                    </button>
                    
                    <button 
                      type="button" 
                      onClick={() => showToast("Today's Push Day A workout attached!")}
                      className="border border-[#E5E5E5] hover:border-black text-[#242428] rounded-[6px] h-8 px-3 flex items-center space-x-1.5 transition-colors bg-white cursor-pointer"
                    >
                      <Flame className="h-3.5 w-3.5 text-red-500 animate-pulse" />
                      <span>Workout</span>
                    </button>

                    <button 
                      type="button" 
                      onClick={() => showToast("Streak Badge attached!")}
                      className="border border-[#E5E5E5] hover:border-black text-[#242428] rounded-[6px] h-8 px-3 flex items-center space-x-1.5 transition-colors bg-white cursor-pointer"
                    >
                      <Trophy className="h-3.5 w-3.5 text-amber-500" />
                      <span>Achievement</span>
                    </button>
                  </div>

                  <button 
                    type="submit" 
                    className="bg-[#FF6B35] hover:bg-[#E85C27] text-white border border-[#FF6B35] h-8 px-4 rounded-[12px] transition-colors cursor-pointer"
                  >
                    Post Split
                  </button>
                </div>
              </form>
            </div>

            {/* FEED ITEMS */}
            <div className="space-y-6">
              {feedPosts.map((post) => (
                <div key={post.id} className="bg-white border border-[#E5E5E5] rounded-[12px] overflow-hidden shadow-sm text-left font-sans">
                  
                  {/* Card Header details */}
                  <div className="p-5 flex justify-between items-center border-b border-gray-100">
                    <div className="flex items-center space-x-3">
                      <div className="h-10 w-10 rounded-full bg-gray-150 overflow-hidden shrink-0 border border-[#E5E5E5]">
                        <img src={post.img} alt={post.name} className="h-full w-full object-cover" />
                      </div>

                      <div className="space-y-0.5 text-xs">
                        <div className="flex items-center space-x-1.5 font-bold text-[#242428]">
                          <span>{post.name}</span>
                          {post.verified && <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />}
                          {post.partner !== 'None' && (
                            <span className="text-[10px] text-gray-400 font-normal">
                              with <strong className="text-gray-600">{post.partner}</strong>
                            </span>
                          )}
                        </div>
                        <div className="text-[9.5px] text-gray-400 font-mono font-semibold">{post.time}</div>
                      </div>
                    </div>
                    
                    <span className="bg-emerald-50 text-emerald-700 border border-emerald-200 font-mono text-[7.5px] font-extrabold px-2 py-0.5 rounded-[4px] uppercase tracking-wider">
                      Completed Split
                    </span>
                  </div>

                  {/* Post Image Banner */}
                  <div className="h-64 relative overflow-hidden border-b border-gray-150 bg-gray-100">
                    <img src={post.img} alt="Post content" className="h-full w-full object-cover hover:scale-101 transition-transform duration-300" />
                  </div>

                  {/* Performance stats split */}
                  <div className="bg-gray-50/50 border-b border-gray-100 p-4.5 text-left font-sans text-xs">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div>
                        <span className="text-[8.5px] font-bold text-gray-400 uppercase font-mono block">Workout split</span>
                        <strong className="text-[#242428]">{post.workout.activity}</strong>
                      </div>
                      <div>
                        <span className="text-[8.5px] font-bold text-gray-400 uppercase font-mono block">Station gym</span>
                        <strong className="text-[#242428]">{post.workout.gym}</strong>
                      </div>
                      <div>
                        <span className="text-[8.5px] font-bold text-gray-400 uppercase font-mono block">Active minutes</span>
                        <strong className="text-[#242428]">{post.workout.duration}</strong>
                      </div>
                      <div>
                        <span className="text-[8.5px] font-bold text-gray-400 uppercase font-mono block">Calorie burn</span>
                        <strong className="text-[#242428]">{post.workout.calories}</strong>
                      </div>
                    </div>
                  </div>

                  {/* Caption */}
                  <div className="p-5 space-y-4">
                    <p className="text-xs text-gray-700 leading-relaxed font-medium">"{post.caption}"</p>

                    {/* Post Action Buttons */}
                    <div className="flex justify-between items-center border-t border-gray-100 pt-4 text-[9px] font-heading font-bold uppercase tracking-wider text-gray-500 font-sans">
                      <div className="flex space-x-4">
                        
                        {/* Like */}
                        <button 
                          onClick={() => handleLikeToggle(post.id)}
                          className={`flex items-center space-x-1.5 hover:text-black transition-colors cursor-pointer ${
                            post.liked ? 'text-red-600 hover:text-red-700' : ''
                          }`}
                        >
                          <Heart className={`h-4.5 w-4.5 ${post.liked ? 'fill-current' : ''}`} />
                          <span>{post.likes} Likes</span>
                        </button>

                        {/* Comment Toggle */}
                        <button 
                          onClick={() => setActiveCommentPost(activeCommentPost === post.id ? null : post.id)}
                          className="flex items-center space-x-1.5 hover:text-black transition-colors cursor-pointer"
                        >
                          <MessageSquare className="h-4.5 w-4.5 text-[#FF6B35]" />
                          <span>{post.comments.length} Comments</span>
                        </button>

                      </div>

                      <div className="flex space-x-3">
                        <button 
                          onClick={() => {
                            navigator.clipboard.writeText(window.location.href);
                            showToast("Post link copied to clipboard!");
                          }}
                          className="hover:text-black transition-colors cursor-pointer"
                        >
                          <Share2 className="h-4.5 w-4.5" />
                        </button>
                        
                        <button 
                          onClick={() => handleSaveToggle(post.id)}
                          className={`hover:text-black transition-colors cursor-pointer ${
                            post.saved ? 'text-amber-500 hover:text-amber-600' : ''
                          }`}
                        >
                          <Bookmark className={`h-4.5 w-4.5 ${post.saved ? 'fill-current' : ''}`} />
                        </button>
                      </div>
                    </div>

                    {/* Expandable comments list section */}
                    {activeCommentPost === post.id && (
                      <div className="border-t border-gray-100 pt-4.5 space-y-4 font-sans text-xs">
                        <span className="text-[8.5px] font-bold text-gray-400 uppercase font-mono block">Comments Thread</span>
                        
                        {post.comments.map((comm, idx) => (
                          <div key={idx} className="bg-gray-50 border border-[#E5E5E5] p-3 rounded-[12px] space-y-1">
                            <div className="font-bold text-[#242428]">{comm.author}</div>
                            <p className="text-gray-600 leading-relaxed font-medium">"{comm.text}"</p>
                          </div>
                        ))}

                        {/* Comment Input */}
                        <form onSubmit={(e) => handleCommentSubmit(e, post.id)} className="flex items-center space-x-2 border border-[#E5E5E5] rounded-[12px] h-9.5 pl-3 pr-1.5 bg-white">
                          <input 
                            type="text" 
                            value={commentInput}
                            onChange={(e) => setCommentInput(e.target.value)}
                            placeholder="Write a comment reply..."
                            className="flex-grow text-xs outline-none bg-transparent"
                          />
                          <button type="submit" className="text-gray-400 hover:text-[#FF6B35] cursor-pointer">
                            <Send className="h-4 w-4" />
                          </button>
                        </form>
                      </div>
                    )}

                  </div>
                </div>
              ))}
            </div>

          </div>

          {/* RIGHT COLUMN */}
          <div className="lg:col-span-4 space-y-8 text-left font-sans">
            
            {/* AI COMMUNITY SUGGESTION */}
            <div className="bg-[#242428] text-white rounded-[12px] p-6 shadow-sm border border-[#E5E5E5] relative overflow-hidden">
              <div className="space-y-4 relative z-10">
                <div className="flex items-center space-x-2 text-[#FF6B35] font-mono text-[9px] font-extrabold uppercase tracking-widest">
                  <Sparkles className="h-3.5 w-3.5 animate-pulse text-[#FF6B35]" />
                  <span>Coach Feed Recommendation</span>
                </div>

                <h4 className="text-2xl font-black uppercase font-heading tracking-tight leading-none text-white">
                  Goal Matching Splits
                </h4>

                <p className="text-xs text-gray-300 leading-relaxed">
                  "People with similar hypertrophy goals are currently sharing these workout routines. Explore their timelines to map parameters."
                </p>

                <button 
                  onClick={() => showToast("Filtered feed for Hypertrophy splits!")}
                  className="w-full bg-[#FF6B35] hover:bg-[#E85C27] text-white font-heading text-[10px] font-bold uppercase tracking-widest h-10 rounded-[12px] transition-colors cursor-pointer"
                >
                  Explore Splits
                </button>
              </div>
            </div>

            {/* SUGGESTED FOLLOWS BUDDIES LIST */}
            <div className="bg-white border border-[#E5E5E5] rounded-[12px] p-5 shadow-sm space-y-3.5">
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-gray-400 font-mono block">Suggested fitness buddies</span>
              
              <div className="space-y-3">
                {followSuggestions.map((user, idx) => (
                  <div key={idx} className="flex items-center justify-between p-1 rounded-[12px] hover:bg-gray-50 border border-transparent transition-all cursor-pointer">
                    <div className="flex items-center space-x-3">
                      <img src={user.img} alt={user.name} className="h-9 w-9 rounded-full object-cover border border-[#E5E5E5]" />
                      <div className="space-y-0.5 text-xs">
                        <div className="font-bold text-[#242428]">{user.name}</div>
                        <div className="text-[9.5px] text-gray-400">{user.spec}</div>
                      </div>
                    </div>
                    <button 
                      onClick={() => showToast(`Following ${user.name}!`)}
                      className="border border-[#E5E5E5] hover:border-black text-[#242428] font-heading text-[9.5px] font-bold uppercase tracking-wider px-3.5 h-8 rounded-[12px] bg-white transition-colors cursor-pointer"
                    >
                      Follow
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* TRENDING BAR SPLIT */}
            <div className="bg-white border border-[#E5E5E5] rounded-[12px] p-5 shadow-sm space-y-4">
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-gray-400 font-mono block">Trending Metrics</span>
              
              <div className="space-y-2.5 text-xs text-gray-600">
                <span className="text-[8.5px] font-bold uppercase tracking-wider text-gray-400 font-mono block">Trending Splits</span>
                {trendingWorkouts.map((w, idx) => (
                  <div key={idx} className="flex justify-between items-center py-1.5 border-b border-gray-50 last:border-b-0">
                    <span className="font-bold text-[#242428]">{w}</span>
                    <span className="text-[10px] text-gray-400 font-mono font-bold">#1.5k shares</span>
                  </div>
                ))}
              </div>

              <div className="space-y-2.5 text-xs text-gray-600 pt-3 border-t border-gray-100">
                <span className="text-[8.5px] font-bold uppercase tracking-wider text-gray-400 font-mono block">Popular gym stations</span>
                {popularGyms.map((g, idx) => (
                  <div key={idx} className="flex justify-between items-center py-1.5 border-b border-gray-50 last:border-b-0">
                    <span className="font-bold text-[#242428]">{g}</span>
                    <span className="text-[10px] text-gray-400 font-mono font-bold">Okhla</span>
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

export default CommunityFeed;
