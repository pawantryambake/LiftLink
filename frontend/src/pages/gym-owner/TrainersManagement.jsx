import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { 
  Plus, 
  FileText, 
  Users, 
  X, 
  Search, 
  Star, 
  Award, 
  Clock, 
  Activity, 
  UserPlus, 
  UserCheck,
  CheckCircle
} from 'lucide-react';
import { Button, Input, Card, Badge } from '../../components/common';

export const TrainersManagement = () => {
  const location = useLocation();

  // State for Trainer Profile Modal & Add Trainer Modal
  const [selectedTrainer, setSelectedTrainer] = useState(null);
  const [isAddTrainerModalOpen, setIsAddTrainerModalOpen] = useState(false);

  // Add Trainer Form State
  const [newTrainerName, setNewTrainerName] = useState('');
  const [newTrainerSpec, setNewTrainerSpec] = useState('Strength & Conditioning');
  const [newTrainerExp, setNewTrainerExp] = useState('5');
  const [newTrainerEmail, setNewTrainerEmail] = useState('');
  const [newTrainerPhone, setNewTrainerPhone] = useState('');

  useEffect(() => {
    if (location.state?.openAddTrainer) {
      setIsAddTrainerModalOpen(true);
    }
  }, [location.state]);

  // Toast State
  const [toastMessage, setToastMessage] = useState(null);
  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const handleAddTrainerSubmit = (e) => {
    e.preventDefault();
    if (!newTrainerName.trim()) return;

    const newT = {
      id: `t-${Date.now()}`,
      name: newTrainerName,
      specialization: newTrainerSpec,
      experience: parseInt(newTrainerExp) || 3,
      rating: 4.8,
      assignedMembers: 5,
      status: 'Active',
      certifications: ['Certified Personal Trainer', 'CPR/AED'],
      email: newTrainerEmail || `${newTrainerName.toLowerCase().replace(/\s+/g, '')}@liftlink.com`,
      phone: newTrainerPhone || '+91 98765 77777',
      age: 28,
      gender: 'Male',
      languages: ['English', 'Hindi'],
      salary: '₹55,000/mo',
      bio: `${newTrainerName} is a dedicated certified trainer with ${newTrainerExp} years of coaching experience specializing in ${newTrainerSpec}.`,
      img: 'https://images.unsplash.com/photo-1567013127542-490d757e51fc?auto=format&fit=crop&w=150&h=150&q=80',
      schedule: {
        Mon: { morning: 'Available', afternoon: 'Available', evening: 'Available' },
        Tue: { morning: 'Available', afternoon: 'Busy', evening: 'Available' },
        Wed: { morning: 'Available', afternoon: 'Available', evening: 'Available' },
        Thu: { morning: 'Available', afternoon: 'Available', evening: 'Available' },
        Fri: { morning: 'Available', afternoon: 'Busy', evening: 'Available' },
        Sat: { morning: 'Available', afternoon: 'Available', evening: 'Busy' },
        Sun: { morning: 'Off', afternoon: 'Off', evening: 'Off' }
      },
      performance: {
        sessions: 45,
        clientRetention: '90%',
        punctuality: '98%'
      }
    };

    setTrainers([newT, ...trainers]);
    setIsAddTrainerModalOpen(false);
    setNewTrainerName('');
    setNewTrainerEmail('');
    showToast(`Trainer "${newTrainerName}" added to gym roster successfully!`);
  };

  // Mock Trainers Database
  const [trainers, setTrainers] = useState([
    {
      id: 't-1',
      name: 'Vikram Malhotra',
      specialization: 'Strength & Conditioning',
      experience: 8,
      rating: 4.9,
      assignedMembers: 14,
      status: 'Active',
      certifications: ['CSCS (NSCA)', 'Precision Nutrition L1', 'CPR/AED Certified'],
      email: 'vikram@liftlink.com',
      phone: '+91 98765 88888',
      age: 31,
      gender: 'Male',
      languages: ['English', 'Hindi', 'Punjabi'],
      salary: '₹65,000/mo',
      bio: 'Vikram is a national-level powerlifter with over 8 years of experience coaching elite athletes and gym members. He specializes in mechanical optimization and strength progression splits.',
      img: 'https://images.unsplash.com/photo-1567013127542-490d757e51fc?auto=format&fit=crop&w=150&h=150&q=80',
      schedule: {
        Mon: { morning: 'Available', afternoon: 'Busy', evening: 'Available' },
        Tue: { morning: 'Available', afternoon: 'Busy', evening: 'Available' },
        Wed: { morning: 'Available', afternoon: 'Available', evening: 'Busy' },
        Thu: { morning: 'Available', afternoon: 'Busy', evening: 'Available' },
        Fri: { morning: 'Available', afternoon: 'Busy', evening: 'Available' },
        Sat: { morning: 'Busy', afternoon: 'Available', evening: 'Busy' },
        Sun: { morning: 'Busy', afternoon: 'Busy', evening: 'Busy' }
      },
      performance: {
        sessions: 148,
        rating: 4.9,
        attendance: '98%',
        retention: '92%'
      },
      activities: [
        { desc: 'Completed strength assessment for Kunal Sen', time: 'Today, 09:30 AM' },
        { desc: 'Assigned 2 new members to Hypertrophy protocol', time: 'Yesterday' }
      ]
    },
    {
      id: 't-2',
      name: 'Ananya Roy',
      specialization: 'Yoga & Pilates',
      experience: 6,
      rating: 4.8,
      assignedMembers: 18,
      status: 'Active',
      certifications: ['RYT 500 Yoga Alliance', 'Pilates Method Alliance', 'Kinesiology Dip.'],
      email: 'ananya@liftlink.com',
      phone: '+91 98765 77777',
      age: 28,
      gender: 'Female',
      languages: ['English', 'Hindi', 'Bengali'],
      salary: '₹55,000/mo',
      bio: 'Ananya combines traditional Hatha Yoga flow with modern anatomy-focused Pilates routines. She emphasizes breathing mechanics, posture correction, and active recovery splits.',
      img: 'https://images.unsplash.com/photo-1518310383802-640c2de311b2?auto=format&fit=crop&w=150&h=150&q=80',
      schedule: {
        Mon: { morning: 'Available', afternoon: 'Available', evening: 'Available' },
        Tue: { morning: 'Busy', afternoon: 'Available', evening: 'Available' },
        Wed: { morning: 'Available', afternoon: 'Busy', evening: 'Available' },
        Thu: { morning: 'Available', afternoon: 'Available', evening: 'Available' },
        Fri: { morning: 'Available', afternoon: 'Available', evening: 'Busy' },
        Sat: { morning: 'Available', afternoon: 'Busy', evening: 'Busy' },
        Sun: { morning: 'Busy', afternoon: 'Busy', evening: 'Busy' }
      },
      performance: {
        sessions: 165,
        rating: 4.8,
        attendance: '95%',
        retention: '89%'
      },
      activities: [
        { desc: 'Conducted group Vinyasa studio class', time: 'Today, 07:00 AM' },
        { desc: 'Renewed alignment plans for 4 premium members', time: '2 days ago' }
      ]
    },
    {
      id: 't-3',
      name: 'Rohan Dev',
      specialization: 'CrossFit & HIIT',
      experience: 5,
      rating: 4.7,
      assignedMembers: 12,
      status: 'On Leave',
      certifications: ['CrossFit L2 Trainer', 'NASM-PES Performance', 'FMS Level 1'],
      email: 'rohan@liftlink.com',
      phone: '+91 98765 66666',
      age: 29,
      gender: 'Male',
      languages: ['English', 'Hindi'],
      salary: '₹58,000/mo',
      bio: 'Rohan is a high-energy coach specializing in athletic performance, metabolic conditioning, and functional movement screening. He helps members build explosive conditioning profiles.',
      img: 'https://images.unsplash.com/photo-1548690312-e3b507d8c110?auto=format&fit=crop&w=150&h=150&q=80',
      schedule: {
        Mon: { morning: 'Busy', afternoon: 'Busy', evening: 'Busy' },
        Tue: { morning: 'Busy', afternoon: 'Busy', evening: 'Busy' },
        Wed: { morning: 'Busy', afternoon: 'Busy', evening: 'Busy' },
        Thu: { morning: 'Busy', afternoon: 'Busy', evening: 'Busy' },
        Fri: { morning: 'Busy', afternoon: 'Busy', evening: 'Busy' },
        Sat: { morning: 'Busy', afternoon: 'Busy', evening: 'Busy' },
        Sun: { morning: 'Busy', afternoon: 'Busy', evening: 'Busy' }
      },
      performance: {
        sessions: 92,
        rating: 4.7,
        attendance: '92%',
        retention: '95%'
      },
      activities: [
        { desc: 'Leave application submitted for recovery split', time: '4 days ago' }
      ]
    }
  ]);

  // Search & Filter States
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [sortBy, setSortBy] = useState('Highest Rated');

  // Filter & Sort Logic
  const filteredTrainers = trainers.filter(trainer => {
    const matchesSearch = trainer.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          trainer.specialization.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'All' || trainer.status === statusFilter;
    return matchesSearch && matchesStatus;
  }).sort((a, b) => {
    if (sortBy === 'Highest Rated') return b.rating - a.rating;
    if (sortBy === 'Most Experienced') return b.experience - a.experience;
    if (sortBy === 'Newest') return b.id.localeCompare(a.id);
    return 0;
  });

  const handleDeleteTrainer = (id) => {
    if (window.confirm("Are you sure you want to remove this trainer from your gym database?")) {
      setTrainers(prev => prev.filter(t => t.id !== id));
    }
  };

  const handleToggleDeactivate = (id) => {
    setTrainers(prev => prev.map(t => {
      if (t.id === id) {
        const nextStatus = t.status === 'Inactive' ? 'Active' : 'Inactive';
        showToast(`Trainer status updated to ${nextStatus}.`);
        return { 
          ...t, 
          status: nextStatus
        };
      }
      return t;
    }));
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
          <span className="text-[10px] font-extrabold uppercase tracking-widest text-gray-400 font-mono">Staffing Terminal</span>
          <h1 className="text-6xl font-black tracking-tighter uppercase font-heading leading-none">
            TRAINERS
          </h1>
          <p className="text-xs text-gray-500 font-medium">
            Manage certified trainers, schedules, availability and performance metrics.
          </p>
        </div>
        
        <div className="flex gap-3 font-heading">
          <Button 
            onClick={() => setIsAddTrainerModalOpen(true)}
            className="flex items-center space-x-1.5 bg-[#FF6B35] hover:bg-[#E85C27] text-white border border-[#FF6B35] hover:border-[#E85C27] text-xs font-bold uppercase tracking-wider h-10 px-4 rounded-[12px] transition-all duration-300 shadow-sm cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            <span>Add Trainer</span>
          </Button>
          <Button 
            onClick={() => showToast("Sending system integration invite token to trainer email...")}
            className="flex items-center space-x-1.5 bg-white hover:bg-gray-50 text-[#242428] border border-[#E5E5E5] text-xs font-bold uppercase tracking-widest h-10 px-4 rounded-[6px] transition-all"
          >
            <UserPlus className="h-3.5 w-3.5" />
            <span>Invite Trainer</span>
          </Button>
          <Button 
            onClick={() => showToast("Exporting trainers performance metrics...")}
            className="flex items-center space-x-1.5 bg-white hover:bg-gray-50 text-[#242428] border border-[#E5E5E5] text-xs font-bold uppercase tracking-widest h-10 px-4 rounded-[6px] transition-all"
          >
            <FileText className="h-3.5 w-3.5" />
            <span>Export CSV</span>
          </Button>
        </div>
      </div>

      {/* 2. SUMMARY KPI STATS CARDS */}
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {[
          { label: 'Total Trainers', count: trainers.length, sub: 'Registered rosters', icon: <Users className="h-4 w-4" /> },
          { label: 'Active On floor', count: trainers.filter(t => t.status === 'Active').length, sub: 'Currently tracking', icon: <UserCheck className="h-4 w-4" /> },
          { label: 'Average Ratings', count: '4.8★', sub: 'Calculated client splits', icon: <Star className="h-4 w-4 text-amber-500 fill-amber-500" /> },
          { label: 'PT Sessions (Mo)', count: '405', sub: 'Completed bookings', icon: <Activity className="h-4 w-4 text-emerald-500" /> }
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

      {/* 3. FILTERS & SEARCH MODULE */}
      <Card className="bg-white border border-[#E5E5E5] rounded-[16px] p-4 flex flex-col md:flex-row justify-between items-center gap-4 text-left shadow-sm">
        
        {/* Search Input */}
        <div className="relative w-full md:w-85">
          <Input 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search trainer name or specialization..."
            className="pl-10 h-10 rounded-[6px] w-full"
          />
          <Search className="absolute left-3.5 top-3.5 h-4 w-4 text-gray-400" />
        </div>

        {/* Filters Group */}
        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto text-xs font-bold uppercase tracking-wider">
          
          <div className="flex items-center space-x-2">
            <span className="text-gray-400 text-[10px]">Status:</span>
            <select 
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="border border-[#E5E5E5] focus:border-[#242428] rounded-[6px] p-2 bg-white outline-none cursor-pointer"
            >
              <option value="All">All Rosters</option>
              <option value="Active">Active</option>
              <option value="On Leave">On Leave</option>
              <option value="Inactive">Inactive</option>
            </select>
          </div>

          <div className="flex items-center space-x-2">
            <span className="text-gray-400 text-[10px]">Sort:</span>
            <select 
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="border border-[#E5E5E5] focus:border-[#242428] rounded-[6px] p-2 bg-white outline-none cursor-pointer"
            >
              <option value="Highest Rated">Highest Rated</option>
              <option value="Most Experienced">Most Experienced</option>
              <option value="Newest">Newest Added</option>
            </select>
          </div>

        </div>

      </Card>

      {/* 4. TRAINERS GRID (Cards display) */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 text-left">
        {filteredTrainers.map((trainer) => (
          <div 
            key={trainer.id}
            className={`border rounded-[20px] bg-white p-6 shadow-sm flex flex-col justify-between relative transition-all duration-300 ${
              trainer.status === 'Active' ? 'border-[#E5E5E5] hover:border-[#242428]' : 'border-dashed border-gray-200 bg-gray-50/50'
            }`}
          >
            {/* Header info */}
            <div>
              <div className="flex justify-between items-start mb-4">
                <Badge 
                  variant={trainer.status === 'Active' ? 'accent' : 'outline'}
                  className={`text-[8px] uppercase tracking-widest font-mono font-bold ${
                    trainer.status === 'Active' ? 'bg-[#FF6B35] text-[#242428] border-transparent' : 'text-gray-400 bg-gray-100 border-gray-200'
                  }`}
                >
                  {trainer.status}
                </Badge>
                <span className="flex items-center text-[10px] font-bold text-amber-500">
                  <Star className="h-3.5 w-3.5 fill-amber-500 mr-0.5" />
                  {trainer.rating} Rating
                </span>
              </div>

              {/* Photo & Name Section */}
              <div className="flex items-center space-x-4 mb-5">
                <div className="h-14 w-14 rounded-full overflow-hidden border border-gray-200">
                  <img src={trainer.img} alt={trainer.name} className="h-full w-full object-cover" />
                </div>
                <div>
                  <h4 className="text-xl font-bold font-heading uppercase tracking-wide text-[#242428] leading-none">{trainer.name}</h4>
                  <span className="text-[10px] text-gray-500 font-medium block mt-1">{trainer.specialization}</span>
                  <span className="text-[9px] font-mono text-gray-400 uppercase mt-0.5 block">Exp: {trainer.experience} Years</span>
                </div>
              </div>

              {/* Certifications badges list */}
              <div className="space-y-1.5 mb-5 border-t border-gray-100 pt-4">
                <span className="text-[8px] font-extrabold text-gray-400 block uppercase tracking-widest font-mono">Certificates Verified</span>
                <div className="flex flex-wrap gap-1">
                  {trainer.certifications.slice(0, 2).map((cert, cIdx) => (
                    <span key={cIdx} className="border border-gray-200 text-gray-500 rounded px-1.5 py-0.5 text-[8.5px] font-bold tracking-wide uppercase">
                      {cert}
                    </span>
                  ))}
                  {trainer.certifications.length > 2 && (
                    <span className="text-gray-400 text-[8.5px] font-bold pt-0.5 font-mono">+{trainer.certifications.length - 2} more</span>
                  )}
                </div>
              </div>
            </div>

            {/* Performance Stats & Actions Bar */}
            <div className="border-t border-gray-100 pt-4 mt-2">
              <div className="flex justify-between items-center text-xs font-sans text-gray-500 mb-4">
                <span>Clients assigned: <strong className="text-[#242428]">{trainer.assignedMembers}</strong></span>
                <span>Sessions/mo: <strong className="text-[#242428]">{trainer.performance.sessions}</strong></span>
              </div>

              {/* Card actions */}
              <div className="grid grid-cols-2 gap-2 text-center text-[10px] font-bold uppercase tracking-wider font-heading">
                <button 
                  onClick={() => setSelectedTrainer(trainer)}
                  className="border border-[#E5E5E5] hover:border-black hover:bg-gray-50 text-[#242428] py-1.5 rounded-[4px] transition-colors"
                >
                  View Profile
                </button>
                <button 
                  onClick={() => showToast(`Assign members modal active for ${trainer.name}`)}
                  className="border border-[#E5E5E5] hover:border-black hover:bg-gray-50 text-[#242428] py-1.5 rounded-[4px] transition-colors"
                >
                  Assign Clients
                </button>
                <button 
                  onClick={() => handleToggleDeactivate(trainer.id)}
                  className="border border-[#E5E5E5] hover:border-black hover:bg-gray-50 text-[#242428] py-1.5 rounded-[4px] transition-colors"
                >
                  {trainer.status === 'Inactive' ? 'Activate' : 'Deactivate'}
                </button>
                <button 
                  onClick={() => handleDeleteTrainer(trainer.id)}
                  className="border border-red-200 bg-red-50 hover:bg-red-100 text-red-600 py-1.5 rounded-[4px] transition-colors"
                >
                  Delete
                </button>
              </div>
            </div>

          </div>
        ))}
        {filteredTrainers.length === 0 && (
          <div className="col-span-full py-12 text-center text-xs font-mono text-gray-400 uppercase tracking-widest border border-dashed border-gray-200 rounded-[20px]">
            No trainer credentials found in selected roster index
          </div>
        )}
      </div>

      {/* 5. TRAINER PROFILE MODAL OVERLAY */}
      {selectedTrainer && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-white border border-[#E5E5E5] rounded-[24px] max-w-[850px] w-full max-h-[92vh] overflow-y-auto p-8 shadow-2xl relative text-left grid grid-cols-1 md:grid-cols-12 gap-8 animate-in fade-in zoom-in-95 duration-200">
            
            {/* Top Indicator bar */}
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-[#FF6B35]" />

            {/* Close trigger */}
            <button 
              onClick={() => setSelectedTrainer(null)}
              className="absolute top-6 right-6 p-1.5 border border-gray-200 hover:border-black rounded-[6px] text-gray-400 hover:text-black transition-colors"
            >
              <X className="h-4 w-4" />
            </button>

            {/* LEFT PROFILE INFO CARD (4/12 Span) */}
            <div className="md:col-span-4 space-y-6">
              
              {/* Photo & Identity */}
              <div className="space-y-4">
                <div className="h-28 w-28 rounded-full overflow-hidden border border-[#E5E5E5] mx-auto md:mx-0">
                  <img src={selectedTrainer.img} alt={selectedTrainer.name} className="h-full w-full object-cover" />
                </div>
                <div className="text-center md:text-left space-y-1">
                  <h3 className="text-3xl font-black font-heading uppercase text-[#242428] leading-none">{selectedTrainer.name}</h3>
                  <span className="text-xs font-bold text-gray-400 block uppercase tracking-wide">{selectedTrainer.specialization}</span>
                  <div className="flex items-center justify-center md:justify-start space-x-1.5 text-amber-500 font-bold text-xs mt-1">
                    <Star className="h-3.5 w-3.5 fill-amber-500" />
                    <span>{selectedTrainer.rating} Rating</span>
                  </div>
                </div>
              </div>

              {/* Bio block */}
              <div className="space-y-1.5 border-t border-gray-100 pt-4 text-xs font-sans text-[#555555]">
                <span className="text-[8px] font-extrabold text-gray-400 block uppercase tracking-widest font-mono">Trainer Bio</span>
                <p className="leading-relaxed">{selectedTrainer.bio}</p>
              </div>

              {/* Info grid */}
              <div className="space-y-3.5 border-t border-gray-100 pt-4 text-xs font-sans">
                <div>
                  <span className="text-[8px] font-extrabold text-gray-400 block uppercase tracking-widest font-mono">Email / Phone</span>
                  <span className="font-bold text-[#242428] block mt-0.5">{selectedTrainer.email}</span>
                  <span className="font-bold text-[#242428] block mt-0.5">{selectedTrainer.phone}</span>
                </div>
                <div>
                  <span className="text-[8px] font-extrabold text-gray-400 block uppercase tracking-widest font-mono">Experience / Salary tier</span>
                  <span className="font-bold text-[#242428] block mt-0.5">{selectedTrainer.experience} Years &bull; {selectedTrainer.salary}</span>
                </div>
                <div>
                  <span className="text-[8px] font-extrabold text-gray-400 block uppercase tracking-widest font-mono">Age / Languages</span>
                  <span className="font-bold text-[#242428] block mt-0.5">{selectedTrainer.age} Years &bull; {selectedTrainer.languages.join(', ')}</span>
                </div>
              </div>

              {/* Verified certificates */}
              <div className="space-y-2 border-t border-gray-100 pt-4">
                <span className="text-[8px] font-extrabold text-gray-400 block uppercase tracking-widest font-mono">Audited Certifications</span>
                <div className="flex flex-col gap-1.5">
                  {selectedTrainer.certifications.map((cert, cIdx) => (
                    <div key={cIdx} className="flex items-center space-x-1.5 text-xs text-[#242428] font-medium font-sans">
                      <Award className="h-3.5 w-3.5 text-[#242428] flex-shrink-0" />
                      <span>{cert}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* RIGHT PERFORMANCE & SCHEDULING (8/12 Span) */}
            <div className="md:col-span-8 space-y-6">
              
              {/* Performance Stats Cards */}
              <div className="grid grid-cols-2 gap-4 md:grid-cols-4 text-center font-sans">
                {[
                  { label: 'Completed (Mo)', value: selectedTrainer.performance.sessions },
                  { label: 'Avg Rating', value: `${selectedTrainer.performance.rating}★` },
                  { label: 'Attendance', value: selectedTrainer.performance.attendance },
                  { label: 'Retention Rate', value: selectedTrainer.performance.retention }
                ].map((stat, idx) => (
                  <div key={idx} className="bg-gray-50 border border-gray-100 p-3 rounded-[12px]">
                    <span className="text-[8px] font-extrabold text-gray-400 block uppercase tracking-widest font-mono">{stat.label}</span>
                    <span className="text-lg font-black text-[#242428] block mt-1">{stat.value}</span>
                  </div>
                ))}
              </div>

              {/* Schedule Grid */}
              <div className="space-y-3">
                <h5 className="text-[10px] font-extrabold uppercase tracking-widest text-[#242428] border-b border-gray-100 pb-1.5">Weekly Availability Roster</h5>
                <div className="overflow-x-auto">
                  <table className="w-full text-xs font-sans border-collapse text-left">
                    <thead>
                      <tr className="border-b border-gray-100 text-gray-400 font-mono uppercase text-[8px] tracking-widest">
                        <th className="py-2 font-extrabold">Day</th>
                        <th className="py-2 font-extrabold">Morning (06AM - 12PM)</th>
                        <th className="py-2 font-extrabold">Afternoon (12PM - 04PM)</th>
                        <th className="py-2 font-extrabold">Evening (04PM - 09PM)</th>
                      </tr>
                    </thead>
                    <tbody>
                      {Object.entries(selectedTrainer.schedule).map(([day, slots]) => (
                        <tr key={day} className="border-b border-gray-50 font-medium">
                          <td className="py-2 text-[#242428] font-bold">{day}</td>
                          {[slots.morning, slots.afternoon, slots.evening].map((slot, sIdx) => (
                            <td key={sIdx} className="py-2">
                              <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                                slot === 'Available' 
                                  ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' 
                                  : 'bg-red-50 text-red-400 border border-red-100'
                              }`}>
                                {slot}
                              </span>
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Recent Activities timeline */}
              <div className="space-y-3">
                <h5 className="text-[10px] font-extrabold uppercase tracking-widest text-[#242428] border-b border-gray-100 pb-1.5">Recent Activities</h5>
                <div className="space-y-3">
                  {selectedTrainer.activities.map((act, aIdx) => (
                    <div key={aIdx} className="flex justify-between items-start text-xs font-sans">
                      <div className="flex space-x-2">
                        <Clock className="h-4 w-4 text-gray-400 mt-0.5" />
                        <span className="text-[#242428] font-medium">{act.desc}</span>
                      </div>
                      <span className="text-[10px] text-gray-400 font-mono whitespace-nowrap ml-4">{act.time}</span>
                    </div>
                  ))}
                  {selectedTrainer.activities.length === 0 && (
                    <span className="text-xs text-gray-400 font-mono">No recent activity logs recorded</span>
                  )}
                </div>
              </div>

              {/* Modal Actions */}
              <div className="border-t border-gray-100 pt-5 mt-6 flex justify-end font-heading">
                <Button 
                  onClick={() => setSelectedTrainer(null)}
                  className="bg-[#FF6B35] hover:bg-[#E85C27] text-white border border-[#FF6B35] hover:border-[#E85C27] text-white text-xs font-bold uppercase tracking-widest py-2 px-6 rounded-[6px] transition-colors"
                >
                  Close Profile
                </Button>
              </div>

            </div>

          </div>
        </div>
      )}

      {/* ADD TRAINER MODAL */}
      {isAddTrainerModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-xs" onClick={() => setIsAddTrainerModalOpen(false)} />
          
          <div className="bg-white border border-[#E5E5E5] rounded-[12px] max-w-md w-full p-6 relative z-10 shadow-lg text-left space-y-4 animate-in fade-in zoom-in-95 duration-200 font-sans">
            <div className="flex justify-between items-center border-b border-gray-150 pb-3">
              <div>
                <span className="text-[9px] font-mono font-bold uppercase tracking-widest text-[#FF6B35] block">Staff Onboarding</span>
                <h3 className="text-xl font-black font-heading uppercase text-[#242428] leading-none">Add Certified Trainer</h3>
              </div>
              <button 
                onClick={() => setIsAddTrainerModalOpen(false)}
                className="p-1.5 rounded-[6px] border border-[#E5E5E5] hover:border-black text-gray-500 hover:text-black transition-colors cursor-pointer"
              >
                <X className="h-4.5 w-4.5" />
              </button>
            </div>

            <form onSubmit={handleAddTrainerSubmit} className="space-y-3.5 text-xs">
              <div className="space-y-1">
                <label className="text-[9px] font-mono font-bold uppercase tracking-wider text-gray-500 block">Trainer Full Name</label>
                <input 
                  type="text"
                  required
                  value={newTrainerName}
                  onChange={(e) => setNewTrainerName(e.target.value)}
                  placeholder="e.g. Aryan Kumar"
                  className="w-full border border-[#E5E5E5] rounded-[6px] h-9 px-3 bg-white outline-none focus:border-black font-semibold text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[9px] font-mono font-bold uppercase tracking-wider text-gray-500 block">Specialization</label>
                  <select 
                    value={newTrainerSpec}
                    onChange={(e) => setNewTrainerSpec(e.target.value)}
                    className="w-full border border-[#E5E5E5] rounded-[6px] h-9 px-3 bg-white outline-none focus:border-black font-semibold text-xs"
                  >
                    <option value="Strength & Conditioning">Strength & Conditioning</option>
                    <option value="Hypertrophy & Physique">Hypertrophy & Physique</option>
                    <option value="HIIT & Athletic Performance">HIIT & Athletic Performance</option>
                    <option value="Yoga & Mobility">Yoga & Mobility</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[9px] font-mono font-bold uppercase tracking-wider text-gray-500 block">Experience (Years)</label>
                  <input 
                    type="number"
                    value={newTrainerExp}
                    onChange={(e) => setNewTrainerExp(e.target.value)}
                    className="w-full border border-[#E5E5E5] rounded-[6px] h-9 px-3 bg-white outline-none focus:border-black font-semibold text-xs"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[9px] font-mono font-bold uppercase tracking-wider text-gray-500 block">Email Address</label>
                  <input 
                    type="email"
                    value={newTrainerEmail}
                    onChange={(e) => setNewTrainerEmail(e.target.value)}
                    placeholder="aryan@liftlink.com"
                    className="w-full border border-[#E5E5E5] rounded-[6px] h-9 px-3 bg-white outline-none focus:border-black font-semibold text-xs"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[9px] font-mono font-bold uppercase tracking-wider text-gray-500 block">Phone Number</label>
                  <input 
                    type="text"
                    value={newTrainerPhone}
                    onChange={(e) => setNewTrainerPhone(e.target.value)}
                    placeholder="+91 98765 00000"
                    className="w-full border border-[#E5E5E5] rounded-[6px] h-9 px-3 bg-white outline-none focus:border-black font-semibold text-xs"
                  />
                </div>
              </div>

              <div className="pt-2 flex justify-end gap-2.5">
                <Button 
                  type="button"
                  variant="outline"
                  onClick={() => setIsAddTrainerModalOpen(false)}
                  className="border border-[#E5E5E5] text-[#242428] text-xs font-bold uppercase tracking-wider h-9 px-4 rounded-[6px]"
                >
                  Cancel
                </Button>
                <Button 
                  type="submit"
                  className="bg-[#FF6B35] hover:bg-[#E85C27] text-white border border-[#FF6B35] text-xs font-bold uppercase tracking-wider h-9 px-6 rounded-[6px]"
                >
                  Add Trainer
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

export default TrainersManagement;
