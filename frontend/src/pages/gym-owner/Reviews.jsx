import React, { useState } from 'react';
import { 
  ResponsiveContainer, 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  Tooltip, 
  CartesianGrid 
} from 'recharts';
import { 
  Star, 
  MessageSquare, 
  Download, 
  CornerDownRight, 
  Heart,
  CheckCircle
} from 'lucide-react';
import { Button, Card, Badge } from '../../components/common';

export const Reviews = () => {
  const [toastMessage, setToastMessage] = useState(null);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  // Mock Data for Line Chart (Rating trends)
  const ratingTrendData = [
    { month: 'Jan', rating: 4.5 },
    { month: 'Feb', rating: 4.6 },
    { month: 'Mar', rating: 4.6 },
    { month: 'Apr', rating: 4.5 },
    { month: 'May', rating: 4.7 },
    { month: 'Jun', rating: 4.7 },
    { month: 'Jul', rating: 4.8 },
    { month: 'Aug', rating: 4.8 }
  ];

  // Mock Reviews Database
  const [reviews, setReviews] = useState([
    {
      id: 'r-1',
      name: 'Kunal Sen',
      plan: 'Quarterly Pro',
      visitDate: '2026-08-01',
      rating: 5,
      title: 'Amazing strength training space',
      text: 'Spanning over 5,000 sqft, Alpha Power has the best lifting platforms in Okhla. The equipment condition is excellent. Coach Vikram Malhotra optimized my lift mechanics in a single session.',
      status: 'Resolved',
      photos: [
        'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&w=300&q=80',
        'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=300&q=80'
      ],
      reply: {
        text: 'Thank you Kunal! Glad you are finding the lifting platforms useful. Vikram is indeed one of our finest strength coaches.',
        time: 'Today, 10:15 AM'
      },
      img: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=128&h=128&q=80'
    },
    {
      id: 'r-2',
      name: 'Simran Kaur',
      plan: 'Monthly Standard',
      visitDate: '2026-07-28',
      rating: 4,
      title: 'Very clean, but lockers get crowded',
      text: 'The trainers are friendly, and the yoga classes are fantastic. However, during peak hours (6 PM - 8 PM), the locker room gets extremely packed. Consider expanding locker numbers.',
      status: 'Pending',
      photos: [],
      reply: null,
      img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=128&h=128&q=80'
    },
    {
      id: 'r-3',
      name: 'Rohan Puri',
      plan: 'Annual Legacy',
      visitDate: '2026-07-20',
      rating: 5,
      title: 'A true 5-star fitness experience',
      text: 'Clean environments, top-tier trainers, and great vibe. Parking space is verified and free. Highly recommended!',
      status: 'Resolved',
      photos: [],
      reply: {
        text: 'Appreciate your review Rohan! We take pride in building a real fitness community.',
        time: '3 days ago'
      },
      img: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=128&h=128&q=80'
    }
  ]);

  // Activity Timeline
  const recentActivity = [
    { title: 'New 5★ review from Kunal Sen', time: 'Today, 08:30 AM' },
    { title: 'Owner replied to Simran Kaur', time: 'Yesterday' },
    { title: 'Review marked resolved: Rohan Puri', time: '3 days ago' }
  ];

  // Filters State
  const [filterRating, setFilterRating] = useState('All');
  const [filterType, setFilterType] = useState('All');
  const [sortBy, setSortBy] = useState('Newest');

  // Input states for writing replies
  const [replyInputs, setReplyInputs] = useState({});
  const [activeReplyId, setActiveReplyId] = useState(null);

  // Filter & Sort Logic
  const filteredReviews = reviews.filter(rev => {
    const matchesRating = filterRating === 'All' || rev.rating === parseInt(filterRating);
    const matchesType = filterType === 'All' || 
                        (filterType === 'Replied' && rev.reply !== null) ||
                        (filterType === 'Pending' && rev.reply === null);
    return matchesRating && matchesType;
  });
  const [replyingId, setReplyingId] = useState(null);
  const [replyText, setReplyText] = useState('');

  const handleSendReply = (id) => {
    if (!replyText.trim()) return;
    setReviews(prev => prev.map(rev => {
      if (rev.id === id) {
        return { ...rev, reply: replyText, status: 'Resolved' };
      }
      return rev;
    }));
    setReplyingId(null);
    setReplyText('');
    showToast("Reply posted successfully!");
  };

  const handleMarkResolved = (id) => {
    setReviews(prev => prev.map(rev => {
      if (rev.id === id) {
        const nextStatus = rev.status === 'Resolved' ? 'Pending' : 'Resolved';
        return { ...rev, status: nextStatus };
      }
      return rev;
    }));
    showToast("Review status updated.");
  };

  const handleDeleteReview = (id) => {
    setReviews(prev => prev.filter(rev => rev.id !== id));
    showToast("Review removed.");
  };

  return (
    <div className="space-y-8 text-[#242428] font-sans selection:bg-[#FF6B35] selection:text-[#242428] pb-12">
      {/* Toast notification overlay */}
      {toastMessage && (
        <div className="fixed top-5 right-5 z-50 bg-[#242428] text-white px-4 py-3 rounded-[12px] shadow-lg border border-[#E5E5E5] flex items-center space-x-2 text-xs font-semibold animate-in fade-in slide-in-from-top-2">
          <CheckCircle className="h-4 w-4 text-[#FF6B35]" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* 1. HEADER SECTION & TOP ACTIONS */}
      <div className="flex flex-col justify-between items-start gap-4 border-b border-gray-200 pb-8 sm:flex-row sm:items-center">
        <div className="text-left space-y-1">
          <span className="text-[10px] font-extrabold uppercase tracking-widest text-gray-400 font-mono">Feedback Terminal</span>
          <h1 className="text-6xl font-black tracking-tighter uppercase font-heading leading-none">
            REVIEWS & RATINGS
          </h1>
          <p className="text-xs text-gray-500 font-medium">
            Understand member feedback, manage public reviews and improve your gym experience.
          </p>
        </div>
        
        <div className="flex gap-3 font-heading">
          <Button 
            onClick={() => showToast("Exporting feedback report...")}
            className="flex items-center space-x-1.5 bg-[#FF6B35] hover:bg-[#E85C27] text-white border border-[#FF6B35] hover:border-[#E85C27] text-xs font-bold uppercase tracking-widest h-10 px-4 rounded-[6px] transition-all duration-300"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Export Reviews</span>
          </Button>
        </div>
      </div>

      {/* 2. SUMMARY KPI & BREAKDOWN */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 text-left">
        
        {/* KPI Summaries (8/12 Span) */}
        <div className="lg:col-span-8 grid grid-cols-2 gap-4">
          {[
            { label: 'Overall Ratings', count: '4.8★', sub: 'Average of 452 votes', icon: <Star className="h-4 w-4 text-amber-500 fill-amber-500" /> },
            { label: 'Total Reviews', count: '452', sub: 'Syncing live sources', icon: <MessageSquare className="h-4 w-4" /> },
            { label: '5-Star Reviews', count: '392', sub: '86% of total shares', icon: <Heart className="h-4 w-4 text-red-500" /> },
            { label: 'Pending Owner Replies', count: reviews.filter(r => r.reply === null).length, sub: 'Needs response', icon: <CornerDownRight className="h-4 w-4" /> }
          ].map((stat, idx) => (
            <div key={idx} className="border border-[#E5E5E5] bg-white rounded-[16px] p-5 text-left transition-all duration-300 hover:-translate-y-1 hover:shadow-md hover:border-[#242428] shadow-sm flex flex-col justify-between">
              <div className="flex justify-between items-center text-gray-400 mb-2">
                <span className="text-[9px] font-extrabold uppercase tracking-widest font-mono text-gray-500">{stat.label}</span>
                <div className="p-2 bg-[#FF6B35]/10 border border-[#FF6B35]/20 text-[#FF6B35] rounded-[8px] flex items-center justify-center">{stat.icon}</div>
              </div>
              <h3 className="text-3xl font-black font-heading text-[#242428] tracking-wide">{stat.count}</h3>
              <span className="text-[10px] text-gray-400 font-mono block mt-1">{stat.sub}</span>
            </div>
          ))}
        </div>

        {/* Rating Breakdown Bars (4/12 Span) */}
        <Card className="lg:col-span-4 bg-white border border-[#E5E5E5] rounded-[24px] p-6 shadow-sm flex flex-col justify-between">
          <div>
            <span className="text-[9px] font-extrabold uppercase tracking-widest text-gray-400 font-mono font-bold">Vote counts</span>
            <h4 className="text-xl font-bold font-heading uppercase text-[#242428]">Ratings Breakdown</h4>
          </div>

          <div className="space-y-2 mt-4 font-mono text-[10px] text-gray-500 uppercase tracking-wider font-bold">
            {[
              { star: '5 Star', pct: '86%', count: 392 },
              { star: '4 Star', pct: '10%', count: 45 },
              { star: '3 Star', pct: '3%', count: 12 },
              { star: '2 Star', pct: '1%', count: 3 },
              { star: '1 Star', pct: '0%', count: 0 }
            ].map((row, idx) => (
              <div key={idx} className="flex items-center space-x-3">
                <span className="w-12 text-left">{row.star}</span>
                <div className="flex-1 h-2.5 bg-gray-100 rounded-full overflow-hidden border border-gray-200/50">
                  <div className="h-full bg-[#242428] rounded-full" style={{ width: row.pct }} />
                </div>
                <span className="w-8 text-right text-gray-400">{row.pct}</span>
              </div>
            ))}
          </div>
        </Card>

      </div>

      {/* 3. TREND SECTION CHART & TOP FEEDBACKS */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 text-left">
        
        {/* Rating over 12 Months (8/12) */}
        <Card className="lg:col-span-8 bg-white border border-[#E5E5E5] rounded-[24px] p-6 shadow-sm space-y-4">
          <div>
            <span className="text-[9px] font-extrabold uppercase tracking-widest text-gray-400 font-mono font-bold">Analytics trend</span>
            <h4 className="text-xl font-bold font-heading uppercase text-[#242428]">Average Rating History (12 Mo)</h4>
          </div>
          <div className="h-60 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={ratingTrendData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                <CartesianGrid stroke="#F3F3F3" strokeDasharray="3 3" />
                <XAxis dataKey="month" stroke="#999999" fontSize={10} tickLine={false} />
                <YAxis domain={[4.0, 5.0]} stroke="#999999" fontSize={10} tickLine={false} />
                <Tooltip contentStyle={{ background: '#242428', color: '#FFFFFF', border: 'none', borderRadius: '8px', fontSize: '11px' }} />
                <Line type="monotone" dataKey="rating" stroke="#242428" strokeWidth={2.5} dot={{ fill: '#FF6B35', stroke: '#242428', strokeWidth: 1.5, r: 4 }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Top Appreciated vs Needs Work (4/12) */}
        <Card className="lg:col-span-4 bg-white border border-[#E5E5E5] rounded-[24px] p-6 shadow-sm flex flex-col justify-between">
          <div>
            <span className="text-[9px] font-extrabold uppercase tracking-widest text-gray-400 font-mono font-bold">Client audits</span>
            <h4 className="text-xl font-bold font-heading uppercase text-[#242428]">Top Feedback Signals</h4>
          </div>

          <div className="space-y-4 font-sans text-xs">
            <div>
              <span className="text-[8.5px] font-extrabold text-emerald-600 uppercase tracking-widest font-mono block mb-1.5">Most Appreciated</span>
              <div className="flex flex-wrap gap-1.5">
                {['Cleanliness', 'Premium Equipment', 'Coaches', 'Environment'].map((t, idx) => (
                  <span key={idx} className="bg-emerald-50 text-emerald-600 rounded px-2.5 py-1 font-bold border border-emerald-100 uppercase text-[8.5px] tracking-wider">
                    {t}
                  </span>
                ))}
              </div>
            </div>
            
            <div className="border-t border-gray-50 pt-4">
              <span className="text-[8.5px] font-extrabold text-amber-500 uppercase tracking-widest font-mono block mb-1.5">Top Requested Improvements</span>
              <div className="flex flex-wrap gap-1.5">
                {['Locker Space', 'Shower Ventilation', 'Parking slots'].map((t, idx) => (
                  <span key={idx} className="bg-amber-50/50 text-amber-600 rounded px-2.5 py-1 font-bold border border-amber-100 uppercase text-[8.5px] tracking-wider">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </Card>

      </div>

      {/* 4. SPLIT GRID (LEFT: Filtered Reviews List / RIGHT: Recent Activity Timeline) */}
      <div className="grid grid-cols-1 gap-8 xl:grid-cols-12 text-left">
        
        {/* Left Column (Reviews Cards Stack - 8/12 Span) */}
        <div className="xl:col-span-8 space-y-6">
          
          {/* Filters Bar Card */}
          <div className="bg-white border border-[#E5E5E5] rounded-[16px] p-4 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-bold uppercase tracking-wider text-[#242428]">
            <span className="text-gray-400 font-mono text-[9px]">Interactive Filters Dashboard</span>
            
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center space-x-1.5">
                <span className="text-gray-400 text-[10px]">Rating:</span>
                <select value={filterRating} onChange={(e) => setFilterRating(e.target.value)} className="border border-[#E5E5E5] rounded-md p-1.5 bg-white outline-none cursor-pointer">
                  <option value="All">All Stars</option>
                  <option value="5">5★ Only</option>
                  <option value="4">4★ Only</option>
                  <option value="3">3★ Only</option>
                </select>
              </div>

              <div className="flex items-center space-x-1.5">
                <span className="text-gray-400 text-[10px]">Type:</span>
                <select value={filterType} onChange={(e) => setFilterType(e.target.value)} className="border border-[#E5E5E5] rounded-md p-1.5 bg-white outline-none cursor-pointer">
                  <option value="All">All Feed</option>
                  <option value="Photos">With Photos</option>
                  <option value="Replied">Replied</option>
                  <option value="Pending">Pending Reply</option>
                </select>
              </div>

              <div className="flex items-center space-x-1.5">
                <span className="text-gray-400 text-[10px]">Sort:</span>
                <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="border border-[#E5E5E5] rounded-md p-1.5 bg-white outline-none cursor-pointer">
                  <option value="Newest">Newest</option>
                  <option value="Oldest">Oldest</option>
                </select>
              </div>
            </div>
          </div>

          {/* Stack of Review Cards */}
          <div className="space-y-6">
            {filteredReviews.map((rev) => (
              <div key={rev.id} className="bg-white border border-[#E5E5E5] rounded-[24px] p-6 lg:p-8 text-left shadow-sm space-y-6 transition-all hover:border-[#242428]">
                
                {/* Header Row: Profile photo, Name, Rating, Visit Date */}
                <div className="flex justify-between items-start gap-4">
                  <div className="flex items-center space-x-3.5">
                    <div className="h-11 w-11 rounded-full border border-gray-200 overflow-hidden">
                      <img src={rev.img} alt={rev.name} className="h-full w-full object-cover" />
                    </div>
                    <div>
                      <h4 className="text-base font-bold text-[#242428]">{rev.name}</h4>
                      <div className="flex items-center space-x-2 text-[10px] text-gray-400 font-mono mt-0.5">
                        <span>{rev.plan}</span>
                        <span>&bull;</span>
                        <span>Visit: {rev.visitDate}</span>
                      </div>
                    </div>
                  </div>

                  <div className="text-right space-y-1">
                    {/* Stars */}
                    <div className="flex items-center space-x-0.5 text-amber-500">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className={`h-4 w-4 ${i < rev.rating ? 'fill-amber-500' : 'text-gray-200'}`} />
                      ))}
                    </div>
                    <Badge variant={rev.status === 'Resolved' ? 'accent' : 'outline'} className={`text-[8px] uppercase tracking-wider font-bold ${
                      rev.status === 'Resolved' ? 'bg-[#FF6B35] text-[#242428] border-transparent' : 'text-gray-400 bg-gray-50 border-gray-200'
                    }`}>
                      {rev.status}
                    </Badge>
                  </div>
                </div>

                {/* Review Body */}
                <div className="space-y-2 text-left">
                  <h5 className="text-lg font-bold text-[#242428]">{rev.title}</h5>
                  <p className="text-xs text-[#242428] leading-relaxed font-sans">{rev.text}</p>
                </div>

                {/* Review Photos Grid */}
                {rev.photos.length > 0 && (
                  <div className="flex gap-3">
                    {rev.photos.map((photoUrl, pIdx) => (
                      <div key={pIdx} className="h-20 w-28 rounded-[8px] overflow-hidden border border-gray-200 bg-black group relative cursor-zoom-in">
                        <img src={photoUrl} alt="Attached review feedback" className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-300" />
                      </div>
                    ))}
                  </div>
                )}

                {/* Inline Owner Response Render */}
                {rev.reply && (
                  <div className="bg-gray-50 border border-gray-100 rounded-[16px] p-5 flex items-start space-x-3.5 text-xs text-left relative">
                    <div className="absolute top-0 left-6 h-1.5 w-10 bg-[#FF6B35]" />
                    <div className="h-8.5 w-8.5 rounded-full bg-[#242428] text-[#FF6B35] font-black font-heading flex items-center justify-center text-[10px]">
                      OWNER
                    </div>
                    <div className="flex-1 space-y-1 font-sans">
                      <div className="flex justify-between items-center">
                        <span className="font-bold text-[#242428]">Alpha Power Management</span>
                        <span className="text-[9px] font-mono text-gray-400">{rev.reply.time}</span>
                      </div>
                      <p className="text-gray-500 leading-relaxed">{rev.reply.text}</p>
                    </div>
                  </div>
                )}

                {/* Review Actions Panel */}
                <div className="border-t border-gray-100 pt-4 flex flex-wrap gap-2 font-heading text-[9px] font-bold uppercase tracking-wider">
                  {!rev.reply && activeReplyId !== rev.id && (
                    <button 
                      onClick={() => setActiveReplyId(rev.id)}
                      className="border border-[#E5E5E5] hover:border-black hover:bg-gray-50 text-[#242428] px-3 py-1.5 rounded transition-all"
                    >
                      Reply to Review
                    </button>
                  )}
                  <button 
                    onClick={() => handleMarkResolved(rev.id)}
                    className="border border-[#E5E5E5] hover:border-black hover:bg-gray-50 text-[#242428] px-3 py-1.5 rounded transition-all"
                  >
                    {rev.status === 'Resolved' ? 'Mark Pending' : 'Mark Resolved'}
                  </button>
                  <button 
                    onClick={() => showToast("Review report flag sent to admin queue.")}
                    className="border border-red-100 hover:border-red-200 text-red-600 bg-red-50/50 hover:bg-red-50 px-3 py-1.5 rounded transition-all"
                  >
                    Report
                  </button>
                  <button 
                    onClick={() => handleDeleteReview(rev.id)}
                    className="border border-red-200 bg-red-50 hover:bg-red-100 text-red-600 px-3 py-1.5 rounded transition-all"
                  >
                    Delete
                  </button>
                </div>

                {/* Reply Write-in box */}
                {activeReplyId === rev.id && (
                  <div className="border-t border-gray-100 pt-5 space-y-3">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold uppercase tracking-wider text-gray-500 block">Response Statement</label>
                      <textarea 
                        rows="3"
                        value={replyInputs[rev.id] || ''}
                        onChange={(e) => setReplyInputs(prev => ({ ...prev, [rev.id]: e.target.value }))}
                        placeholder="Write a professional response to the member..."
                        className="w-full border border-[#E5E5E5] focus:border-[#242428] p-3 rounded-[6px] text-xs font-sans outline-none"
                      />
                    </div>
                    <div className="flex justify-end gap-2 font-heading text-[9px] font-bold uppercase tracking-wider">
                      <button 
                        type="button" 
                        onClick={() => setActiveReplyId(null)}
                        className="border border-[#E5E5E5] hover:border-black bg-white py-1.5 px-4 rounded transition-colors"
                      >
                        Cancel
                      </button>
                      <button 
                        type="button" 
                        onClick={() => handlePostReply(rev.id)}
                        className="bg-[#FF6B35] hover:bg-[#E85C27] text-white border border-[#FF6B35] hover:border-[#E85C27] py-1.5 px-6 rounded transition-colors"
                      >
                        Post Response
                      </button>
                    </div>
                  </div>
                )}

              </div>
            ))}
            {filteredReviews.length === 0 && (
              <div className="py-12 text-center text-xs font-mono text-gray-400 uppercase tracking-widest border border-dashed border-gray-200 rounded-[24px] bg-white">
                No matching feedback terminals found in search scope
              </div>
            )}
          </div>

        </div>

        {/* Right Column (Activity Timeline - 4/12 Span) */}
        <div className="xl:col-span-4 space-y-6">
          
          <Card className="bg-white border border-[#E5E5E5] rounded-[24px] p-6 shadow-sm space-y-6">
            <div>
              <span className="text-[9px] font-extrabold uppercase tracking-widest text-gray-400 font-mono font-bold">Roster feed</span>
              <h4 className="text-xl font-bold font-heading uppercase text-[#242428]">Reviews activity Feed</h4>
            </div>

            <div className="space-y-5">
              {recentActivity.map((item, idx) => (
                <div key={idx} className="flex justify-between items-start text-xs font-sans">
                  <div className="flex items-start space-x-3">
                    <div className="relative mt-1">
                      <span className="flex h-2.5 w-2.5 rounded-full bg-[#242428] border border-white relative z-10" />
                      {idx !== recentActivity.length - 1 && (
                        <span className="absolute left-[4px] top-2 h-10 border-l border-dashed border-gray-200" />
                      )}
                    </div>
                    <div>
                      <span className="font-bold text-[#242428] block">{item.title}</span>
                      <span className="text-[9px] font-mono text-gray-400 uppercase tracking-widest">Recorded Status</span>
                    </div>
                  </div>
                  <span className="text-[10px] text-gray-400 font-mono whitespace-nowrap">{item.time}</span>
                </div>
              ))}
            </div>
          </Card>

        </div>

      </div>

    </div>
  );
};

export default Reviews;
