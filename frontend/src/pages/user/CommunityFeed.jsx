import React, { useState, useEffect } from 'react';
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
  X,
  Trash2
} from 'lucide-react';
import communityService from '../../services/communityService';
import { useAuth } from '../../context/AuthContext';

export const CommunityFeed = () => {
  const { user: currentUser } = useAuth();

  // Post inputs state
  const [newPostText, setNewPostText] = useState('');
  const [activeCommentPost, setActiveCommentPost] = useState(null);
  const [commentInput, setCommentInput] = useState('');
  const [isEmptyState, setIsEmptyState] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);
  const [feedPosts, setFeedPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  // Load feed posts from backend
  const fetchPosts = async () => {
    try {
      setLoading(true);
      const res = await communityService.getPosts();
      if (res.success && res.data) {
        setFeedPosts(res.data);
      }
    } catch (err) {
      console.error('Failed to load posts:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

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

  const handlePostSubmit = async (e) => {
    e.preventDefault();
    if (!newPostText.trim()) return;

    try {
      const res = await communityService.createPost({
        content: newPostText.trim(),
        img: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=800&q=80',
        workoutDetails: {
          gym: 'Alpha Power Fitness',
          duration: '45 mins',
          calories: '320 kcal',
          activity: 'Custom Workout split'
        }
      });

      if (res.success && res.data) {
        setFeedPosts(prev => [res.data, ...prev]);
        setNewPostText('');
        showToast('Workout split shared to community feed!');
      }
    } catch (err) {
      console.error('Failed to create post:', err);
      showToast('Error publishing post.');
    }
  };

  const handleLikeToggle = async (postId) => {
    try {
      const res = await communityService.likePost(postId);
      if (res.success) {
        setFeedPosts(prev => prev.map(post => {
          if (post._id === postId || post.id === postId) {
            const likesArr = post.likes || [];
            const userIdStr = currentUser?.id || currentUser?._id;
            let newLikes = [...likesArr];
            if (res.liked) {
              newLikes.push(userIdStr);
            } else {
              newLikes = newLikes.filter(id => id.toString() !== userIdStr?.toString());
            }
            return { ...post, likes: newLikes, liked: res.liked };
          }
          return post;
        }));
      }
    } catch (err) {
      console.error('Like toggle failed:', err);
    }
  };

  const handleDeletePost = async (postId) => {
    try {
      const res = await communityService.deletePost(postId);
      if (res.success) {
        setFeedPosts(prev => prev.filter(p => p._id !== postId));
        showToast('Post deleted.');
      }
    } catch (err) {
      console.error('Delete post failed:', err);
      showToast('Not authorized to delete post.');
    }
  };

  const handleCommentSubmit = async (e, postId) => {
    e.preventDefault();
    if (!commentInput.trim()) return;

    try {
      const res = await communityService.addComment(postId, commentInput.trim());
      if (res.success && res.data) {
        setFeedPosts(prev => prev.map(post => {
          if (post._id === postId || post.id === postId) {
            return res.data;
          }
          return post;
        }));
        setCommentInput('');
        showToast('Comment added!');
      }
    } catch (err) {
      console.error('Comment submit failed:', err);
    }
  };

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
            <span>Toggle Empty View</span>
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
                    <img 
                      src={currentUser?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&h=120&q=80'} 
                      alt="Self" 
                      className="h-full w-full object-cover" 
                    />
                  </div>
                  
                  <textarea 
                    value={newPostText}
                    onChange={(e) => setNewPostText(e.target.value)}
                    placeholder="Share today's workout split, personal record or transformation progress..."
                    className="flex-grow border-0 outline-none text-xs text-[#242428] placeholder-gray-400 resize-none h-14 pt-2.5"
                  />
                </div>

                <div className="flex justify-between items-center border-t border-gray-100 pt-3">
                  <div className="flex items-center space-x-2 text-xs font-mono font-bold">
                    <button type="button" onClick={() => showToast("Image attachment ready.")} className="flex items-center space-x-1 text-gray-500 hover:text-black cursor-pointer px-2 py-1 rounded-[6px] hover:bg-gray-100">
                      <Image className="h-4 w-4 text-[#FF6B35]" />
                      <span>Photo</span>
                    </button>
                    <button type="button" onClick={() => showToast("Attached workout log summary.")} className="flex items-center space-x-1 text-gray-500 hover:text-black cursor-pointer px-2 py-1 rounded-[6px] hover:bg-gray-100">
                      <Flame className="h-4 w-4 text-[#FF6B35]" />
                      <span>Workout Split</span>
                    </button>
                  </div>

                  <button 
                    type="submit"
                    className="bg-[#242428] hover:bg-black text-white px-5 py-2 rounded-[12px] font-heading text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
                  >
                    POST LOG
                  </button>
                </div>
              </form>
            </div>

            {/* FEED POSTS TIMELINE */}
            {loading ? (
              <div className="p-8 text-center text-xs text-gray-400">Loading community feed...</div>
            ) : (
              feedPosts.map((post) => {
                const postId = post._id || post.id;
                const authorName = post.author?.name || post.name || 'Community Member';
                const authorAvatar = post.author?.avatar || post.avatar || 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=800&q=80';
                const likesCount = Array.isArray(post.likes) ? post.likes.length : (post.likes || 0);
                const isLiked = Array.isArray(post.likes) 
                  ? post.likes.some(l => l.toString() === (currentUser?.id || currentUser?._id)?.toString())
                  : post.liked;
                const isAuthor = (post.author?._id || post.author) === (currentUser?.id || currentUser?._id);

                return (
                  <div key={postId} className="bg-white border border-[#E5E5E5] rounded-[12px] overflow-hidden shadow-sm text-left">
                    
                    {/* Header */}
                    <div className="p-4 border-b border-gray-100 flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <img src={authorAvatar} alt={authorName} className="h-10 w-10 rounded-full object-cover border border-[#E5E5E5]" />
                        <div>
                          <div className="flex items-center space-x-1 font-bold text-xs text-[#242428]">
                            <span>{authorName}</span>
                            <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
                          </div>
                          <span className="text-[10px] text-gray-400 font-mono">
                            {post.createdAt ? new Date(post.createdAt).toLocaleDateString() : post.time}
                          </span>
                        </div>
                      </div>

                      {isAuthor && (
                        <button 
                          onClick={() => handleDeletePost(postId)}
                          className="text-gray-400 hover:text-rose-600 p-1 cursor-pointer"
                          title="Delete Post"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      )}
                    </div>

                    {/* Image */}
                    {post.img && (
                      <div className="h-72 overflow-hidden bg-gray-100 border-b border-gray-100">
                        <img src={post.img} alt="Post content" className="w-full h-full object-cover" />
                      </div>
                    )}

                    {/* Content */}
                    <div className="p-5 space-y-3 font-sans">
                      <p className="text-xs text-[#242428] leading-relaxed font-medium">{post.content || post.caption}</p>

                      {/* Workout summary badge */}
                      {post.workoutDetails && (post.workoutDetails.activity || post.workout?.activity) && (
                        <div className="bg-[#F9F9F9] border border-[#E5E5E5] rounded-[12px] p-3 flex items-center justify-between text-xs">
                          <div>
                            <span className="font-bold text-[#242428] block">{post.workoutDetails?.activity || post.workout?.activity}</span>
                            <span className="text-[10px] text-gray-500 font-mono">{post.workoutDetails?.gym || post.workout?.gym}</span>
                          </div>
                          <div className="text-right font-mono text-[10px] font-bold text-[#FF6B35]">
                            <div>{post.workoutDetails?.duration || post.workout?.duration}</div>
                            <div>{post.workoutDetails?.calories || post.workout?.calories}</div>
                          </div>
                        </div>
                      )}

                      {/* Action buttons */}
                      <div className="flex items-center justify-between border-t border-gray-100 pt-3 text-xs font-mono font-bold text-gray-500">
                        <button 
                          onClick={() => handleLikeToggle(postId)}
                          className={`flex items-center space-x-1.5 transition-colors cursor-pointer ${
                            isLiked ? 'text-rose-600 font-extrabold' : 'hover:text-black'
                          }`}
                        >
                          <Heart className={`h-4 w-4 ${isLiked ? 'fill-rose-600 text-rose-600' : ''}`} />
                          <span>{likesCount} Likes</span>
                        </button>

                        <button 
                          onClick={() => setActiveCommentPost(activeCommentPost === postId ? null : postId)}
                          className="flex items-center space-x-1.5 hover:text-black cursor-pointer"
                        >
                          <MessageSquare className="h-4 w-4 text-gray-500" />
                          <span>{post.comments?.length || 0} Comments</span>
                        </button>
                      </div>

                      {/* Comments view */}
                      {activeCommentPost === postId && (
                        <div className="pt-3 border-t border-gray-100 space-y-3">
                          <div className="space-y-2 max-h-40 overflow-y-auto">
                            {(post.comments || []).map((c, idx) => (
                              <div key={idx} className="bg-gray-50 p-2.5 rounded-[8px] text-xs">
                                <span className="font-bold text-[#242428] mr-2">{c.author?.name || c.author || 'User'}:</span>
                                <span className="text-gray-700">{c.text}</span>
                              </div>
                            ))}
                          </div>

                          <form onSubmit={(e) => handleCommentSubmit(e, postId)} className="flex space-x-2">
                            <input 
                              type="text" 
                              value={commentInput}
                              onChange={(e) => setCommentInput(e.target.value)}
                              placeholder="Write a comment..."
                              className="flex-grow border border-[#E5E5E5] rounded-[12px] h-8 px-3 text-xs outline-none focus:border-black"
                            />
                            <button type="submit" className="bg-[#242428] text-white px-3 h-8 rounded-[12px] text-xs font-bold font-heading uppercase cursor-pointer">
                              Send
                            </button>
                          </form>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })
            )}

          </div>

          {/* RIGHT COLUMN SIDEBAR */}
          <div className="lg:col-span-4 space-y-8 text-left">
            
            {/* TRENDING WORKOUTS */}
            <div className="bg-white border border-[#E5E5E5] rounded-[12px] p-5 shadow-sm space-y-3">
              <h3 className="text-sm font-bold uppercase font-heading text-[#242428] tracking-tight">Trending Workouts</h3>
              <div className="space-y-2">
                {trendingWorkouts.map((w, idx) => (
                  <div key={idx} className="flex justify-between items-center text-xs font-semibold text-gray-700 hover:text-black cursor-pointer">
                    <span>{w}</span>
                    <span className="text-[10px] font-mono text-gray-400">🔥 Popular</span>
                  </div>
                ))}
              </div>
            </div>

            {/* POPULAR GYMS */}
            <div className="bg-white border border-[#E5E5E5] rounded-[12px] p-5 shadow-sm space-y-3">
              <h3 className="text-sm font-bold uppercase font-heading text-[#242428] tracking-tight">Top Gym Centers</h3>
              <div className="space-y-2">
                {popularGyms.map((g, idx) => (
                  <div key={idx} className="flex justify-between items-center text-xs font-semibold text-gray-700 hover:text-black cursor-pointer">
                    <span>{g}</span>
                    <span className="text-[10px] font-mono text-emerald-600">Verified</span>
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
