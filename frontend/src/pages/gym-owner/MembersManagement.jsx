import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { 
  FileText, 
  Users, 
  Check, 
  X, 
  Search, 
  Activity, 
  UserPlus,
  ShieldAlert,
  Flame,
  CheckCircle
} from 'lucide-react';
import { Button, Input, Card, Badge } from '../../components/common';

export const MembersManagement = () => {
  // Mock Data States
  const [members, setMembers] = useState([
    { 
      id: 'm-1', 
      name: 'Rahul Sharma', 
      plan: 'Quarterly Pro', 
      joined: '2026-05-12', 
      expiry: '2026-08-12', 
      phone: '+91 98765 11111', 
      email: 'rahul@gmail.com',
      age: 26,
      gender: 'Male',
      height: '178 cm',
      weight: '74 kg',
      goal: 'Muscle Hypertrophy',
      streak: 5,
      totalVisits: 45,
      lastCheckin: 'Today, 08:15 AM',
      emergency: 'Father (98765 00000)',
      payments: [
        { amt: '₹6,500', method: 'UPI', date: '2026-05-12', status: 'Success' }
      ],
      status: 'Active', 
      img: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=128&h=128&q=80' 
    },
    { 
      id: 'm-2', 
      name: 'Simran Kaur', 
      plan: 'Monthly Standard', 
      joined: '2026-07-01', 
      expiry: '2026-08-01', 
      phone: '+91 98765 22222', 
      email: 'simran@gmail.com',
      age: 24,
      gender: 'Female',
      height: '165 cm',
      weight: '58 kg',
      goal: 'Cardio Fitness',
      streak: 3,
      totalVisits: 12,
      lastCheckin: 'Yesterday, 06:30 PM',
      emergency: 'Spouse (98765 00001)',
      payments: [
        { amt: '₹2,500', method: 'Card', date: '2026-07-01', status: 'Success' }
      ],
      status: 'Expired', 
      img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=128&h=128&q=80' 
    },
    { 
      id: 'm-3', 
      name: 'Kabir Mehta', 
      plan: 'Annual Legacy', 
      joined: '2026-01-15', 
      expiry: '2027-01-15', 
      phone: '+91 98765 33333', 
      email: 'kabir@gmail.com',
      age: 32,
      gender: 'Male',
      height: '182 cm',
      weight: '88 kg',
      goal: 'Strength & Power',
      streak: 12,
      totalVisits: 140,
      lastCheckin: 'Today, 09:00 AM',
      emergency: 'Wife (98765 00002)',
      payments: [
        { amt: '₹18,000', method: 'UPI', date: '2026-01-15', status: 'Success' }
      ],
      status: 'Active', 
      img: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=128&h=128&q=80' 
    },
    { 
      id: 'm-4', 
      name: 'Aditi Roy', 
      plan: 'Half-Yearly Elite', 
      joined: '2026-03-20', 
      expiry: '2026-09-20', 
      phone: '+91 98765 44444', 
      email: 'aditi@gmail.com',
      age: 28,
      gender: 'Female',
      height: '168 cm',
      weight: '62 kg',
      goal: 'Fat Loss',
      streak: 0,
      totalVisits: 32,
      lastCheckin: '3 days ago',
      emergency: 'Mother (98765 00003)',
      payments: [
        { amt: '₹11,000', method: 'Cash', date: '2026-03-20', status: 'Success' }
      ],
      status: 'Suspended', 
      img: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=128&h=128&q=80' 
    }
  ]);

  const location = useLocation();

  // Drawer & Modal States
  const [selectedMember, setSelectedMember] = useState(null);
  const [renewalMember, setRenewalMember] = useState(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [sortBy, setSortBy] = useState('Newest');

  // Add Member Form State
  const [newMemberName, setNewMemberName] = useState('');
  const [newMemberPhone, setNewMemberPhone] = useState('');
  const [newMemberEmail, setNewMemberEmail] = useState('');
  const [newMemberPlan, setNewMemberPlan] = useState('Quarterly Pro');
  const [newMemberGender, setNewMemberGender] = useState('Male');

  useEffect(() => {
    if (location.state?.openAddMember) {
      setIsAddModalOpen(true);
    }
  }, [location.state]);

  // Toast state
  const [toastMessage, setToastMessage] = useState(null);
  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const handleAddMemberSubmit = (e) => {
    e.preventDefault();
    if (!newMemberName.trim()) return;
    
    const today = new Date().toISOString().split('T')[0];
    const expiryDate = new Date();
    expiryDate.setMonth(expiryDate.getMonth() + 3);

    const newM = {
      id: `m-${Date.now()}`,
      name: newMemberName,
      plan: newMemberPlan,
      joined: today,
      expiry: expiryDate.toISOString().split('T')[0],
      phone: newMemberPhone || '+91 98765 99999',
      email: newMemberEmail || `${newMemberName.toLowerCase().replace(/\s+/g, '')}@gmail.com`,
      age: 25,
      gender: newMemberGender,
      height: '175 cm',
      weight: '70 kg',
      goal: 'Fitness & Health',
      streak: 1,
      totalVisits: 1,
      lastCheckin: 'Just now',
      emergency: 'Family (98765 00000)',
      payments: [
        { amt: '₹6,500', method: 'UPI', date: today, status: 'Success' }
      ],
      status: 'Active',
      img: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=128&h=128&q=80'
    };

    setMembers([newM, ...members]);
    setIsAddModalOpen(false);
    setNewMemberName('');
    setNewMemberPhone('');
    setNewMemberEmail('');
    showToast(`Member "${newMemberName}" registered successfully!`);
  };

  // Renewal Form States
  const [renewPlan, setRenewPlan] = useState('Quarterly Pro');
  const [renewPrice, setRenewPrice] = useState('6500');
  const [renewMethod, setRenewMethod] = useState('UPI');

  // Filtering & Sorting Logics
  const filteredMembers = members.filter(member => {
    const matchesSearch = member.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          member.phone.includes(searchQuery);
    const matchesStatus = statusFilter === 'All' || member.status === statusFilter;
    return matchesSearch && matchesStatus;
  }).sort((a, b) => {
    if (sortBy === 'Newest') return new Date(b.joined) - new Date(a.joined);
    if (sortBy === 'Oldest') return new Date(a.joined) - new Date(b.joined);
    if (sortBy === 'Expiry') return new Date(a.expiry) - new Date(b.expiry);
    return 0;
  });

  // Action Triggers
  const handleRenewSubmit = (e) => {
    e.preventDefault();
    setMembers(prev => prev.map(m => {
      if (m.id === renewalMember.id) {
        // Mock new expiry calculation (approx 3 months or based on duration)
        const dateObj = new Date();
        dateObj.setMonth(dateObj.getMonth() + 3);
        const nextExpiry = dateObj.toISOString().split('T')[0];
        
        return {
          ...m,
          status: 'Active',
          expiry: nextExpiry,
          plan: renewPlan,
          payments: [
            { amt: `₹${renewPrice}`, method: renewMethod, date: new Date().toISOString().split('T')[0], status: 'Success' },
            ...m.payments
          ]
        };
      }
      return m;
    }));
    
    showToast(`Membership for ${renewalMember.name} renewed successfully!`);
    setRenewalMember(null);
  };

  const handleToggleSuspend = (id, currentStatus) => {
    setMembers(prev => prev.map(m => {
      if (m.id === id) {
        const nextStatus = currentStatus === 'Suspended' ? 'Active' : 'Suspended';
        return { ...m, status: nextStatus };
      }
      return m;
    }));
    showToast("Member status updated.");
  };

  const handleDeleteMember = (id) => {
    if (window.confirm("Are you sure you want to delete this member registration?")) {
      setMembers(prev => prev.filter(m => m.id !== id));
      if (selectedMember?.id === id) {
        setSelectedMember(null);
      }
      showToast("Member record deleted.");
    }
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

      {/* 1. HEADER SECTION & ACTIONS */}
      <div className="flex flex-col justify-between items-start gap-4 border-b border-gray-200 pb-8 sm:flex-row sm:items-center">
        <div className="text-left space-y-1">
          <span className="text-[10px] font-extrabold uppercase tracking-widest text-gray-400 font-mono">Member Registry</span>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tighter uppercase font-heading leading-none">
            MEMBERS
          </h1>
          <p className="text-xs text-gray-500 font-medium">
            Manage memberships, renewals and member information from one place.
          </p>
        </div>
        
        <div className="flex gap-3 font-heading flex-wrap">
          <Button 
            onClick={() => setIsAddModalOpen(true)}
            className="flex items-center space-x-1.5 bg-[#FF6B35] hover:bg-[#E85C27] text-white border border-[#FF6B35] hover:border-[#E85C27] text-xs font-bold uppercase tracking-wider h-10 px-4 rounded-[12px] transition-all duration-300 shadow-sm cursor-pointer"
          >
            <UserPlus className="h-4 w-4" />
            <span>Add Member</span>
          </Button>
          <Button 
            onClick={() => showToast("Downloading members CSV registry...")}
            className="flex items-center space-x-1.5 bg-white hover:bg-gray-50 text-[#242428] border border-[#E5E5E5] text-xs font-bold uppercase tracking-widest h-10 px-4 rounded-[6px] transition-all duration-300"
          >
            <FileText className="h-3.5 w-3.5" />
            <span>Export CSV</span>
          </Button>
        </div>
      </div>

      {/* 2. SUMMARY STATISTIC CARDS */}
      <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-3.5 sm:gap-4">
        {[
          { label: 'Total Registrations', count: members.length, sub: 'All recorded splits', icon: <Users className="h-4 w-4" /> },
          { label: 'Active Contracts', count: members.filter(m => m.status === 'Active').length, sub: 'Sync nodes active', icon: <Check className="h-4 w-4" /> },
          { label: 'Expiring Contracts', count: members.filter(m => m.status === 'Expired').length, sub: 'Requires renewal', icon: <ShieldAlert className="h-4 w-4" /> },
          { label: 'Growth Streak', count: '5', sub: 'Visits average today', icon: <Activity className="h-4 w-4 text-emerald-500" /> }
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
        
        {/* Search Field */}
        <div className="relative w-full md:w-80">
          <Input 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search member name or phone..."
            className="pl-10 h-10 rounded-[6px] w-full"
          />
          <Search className="absolute left-3.5 top-3.5 h-4 w-4 text-gray-400" />
        </div>

        {/* Filters Group */}
        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto text-xs font-bold uppercase tracking-wider">
          
          <div className="flex items-center space-x-2">
            <span className="text-gray-400 text-[10px]">Filter:</span>
            <select 
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="border border-[#E5E5E5] focus:border-[#242428] rounded-[6px] p-2 bg-white outline-none cursor-pointer"
            >
              <option value="All">All Statuses</option>
              <option value="Active">Active</option>
              <option value="Expired">Expired</option>
              <option value="Suspended">Suspended</option>
            </select>
          </div>

          <div className="flex items-center space-x-2">
            <span className="text-gray-400 text-[10px]">Sort:</span>
            <select 
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="border border-[#E5E5E5] focus:border-[#242428] rounded-[6px] p-2 bg-white outline-none cursor-pointer"
            >
              <option value="Newest">Newest Join</option>
              <option value="Oldest">Oldest Join</option>
              <option value="Expiry">Expiry Schedule</option>
            </select>
          </div>

        </div>

      </Card>

      {/* 4. MAIN REGISTRY DATA TABLE */}
      <div className="bg-white border border-[#E5E5E5] rounded-[24px] p-6 text-left shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left border-collapse">
            <thead>
              <tr className="border-b border-gray-100 text-gray-400 font-mono uppercase text-[9px] tracking-widest">
                <th className="py-3 font-extrabold">Profile</th>
                <th className="py-3 font-extrabold">Member Name</th>
                <th className="py-3 font-extrabold">Plan Level</th>
                <th className="py-3 font-extrabold">Joining Date</th>
                <th className="py-3 font-extrabold">Expiry Date</th>
                <th className="py-3 font-extrabold">Contact Phone</th>
                <th className="py-3 font-extrabold">Status</th>
                <th className="py-3 font-extrabold text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredMembers.map((member) => (
                <tr key={member.id} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                  
                  {/* Photo */}
                  <td className="py-3.5">
                    <div className="h-9 w-9 rounded-full border border-gray-200 overflow-hidden">
                      <img src={member.img} alt={member.name} className="h-full w-full object-cover" />
                    </div>
                  </td>
                  
                  {/* Name */}
                  <td className="py-3.5">
                    <span 
                      onClick={() => setSelectedMember(member)}
                      className="font-bold text-[#242428] hover:underline cursor-pointer block text-sm"
                    >
                      {member.name}
                    </span>
                    <span className="text-[10px] text-gray-400 font-mono mt-0.5 block">{member.email}</span>
                  </td>

                  {/* Plan */}
                  <td className="py-3.5 font-medium text-[#242428]">{member.plan}</td>

                  {/* Joined */}
                  <td className="py-3.5 font-mono text-[10px] text-gray-400">{member.joined}</td>

                  {/* Expiry */}
                  <td className="py-3.5 font-mono text-[10px] text-gray-400">{member.expiry}</td>

                  {/* Phone */}
                  <td className="py-3.5 font-medium text-gray-500">{member.phone}</td>

                  {/* Status */}
                  <td className="py-3.5">
                    <Badge 
                      variant={member.status === 'Active' ? 'accent' : 'outline'}
                      className={`text-[8px] uppercase tracking-wider font-bold ${
                        member.status === 'Active' 
                          ? 'bg-[#FF6B35] text-[#242428] border-transparent' 
                          : member.status === 'Expired'
                            ? 'bg-red-50 text-red-600 border-red-100'
                            : 'bg-gray-100 text-gray-500 border-gray-200'
                      }`}
                    >
                      {member.status}
                    </Badge>
                  </td>

                  {/* Actions Panel */}
                  <td className="py-3.5 text-right">
                    <div className="inline-flex gap-1.5 font-heading text-[9px] font-bold uppercase tracking-wider">
                      <button 
                        onClick={() => setSelectedMember(member)}
                        className="border border-[#E5E5E5] hover:border-black hover:bg-gray-50 text-[#242428] px-2 py-1.5 rounded transition-colors"
                      >
                        View Profile
                      </button>
                      <button 
                        onClick={() => setRenewalMember(member)}
                        className="border border-[#E5E5E5] hover:border-black hover:bg-gray-50 text-[#242428] px-2 py-1.5 rounded transition-colors"
                      >
                        Renew
                      </button>
                      <button 
                        onClick={() => handleToggleSuspend(member.id, member.status)}
                        className="border border-[#E5E5E5] hover:border-black hover:bg-gray-50 text-[#242428] px-2 py-1.5 rounded transition-colors"
                      >
                        {member.status === 'Suspended' ? 'Activate' : 'Suspend'}
                      </button>
                      <button 
                        onClick={() => handleDeleteMember(member.id)}
                        className="border border-red-200 bg-red-50 hover:bg-red-100 text-red-600 px-2 py-1.5 rounded transition-colors"
                      >
                        Delete
                      </button>
                    </div>
                  </td>

                </tr>
              ))}
              {filteredMembers.length === 0 && (
                <tr>
                  <td colSpan="8" className="py-10 text-center text-xs font-mono text-gray-400 uppercase tracking-widest">
                    No matching member terminals found in database
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* 5. MEMBER PROFILE DRAWER (Slide in from Right) */}
      {selectedMember && (
        <div className="fixed inset-0 z-50 overflow-hidden select-none">
          {/* Backdrop blur overlay */}
          <div 
            className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300"
            onClick={() => setSelectedMember(null)}
          />

          <div className="absolute inset-y-0 right-0 flex max-w-full pl-10">
            <div className="w-screen max-w-md bg-white border-l border-[#E5E5E5] shadow-2xl p-8 overflow-y-auto text-left relative flex flex-col justify-between">
              
              {/* Neon border top accent indicator */}
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-[#FF6B35]" />

              <div className="space-y-8">
                {/* Header Close */}
                <div className="flex justify-between items-center">
                  <span className="text-[9px] font-extrabold uppercase tracking-widest text-gray-400 font-mono">Profile Details</span>
                  <button 
                    onClick={() => setSelectedMember(null)}
                    className="p-1 border border-gray-200 hover:border-black text-gray-400 hover:text-black rounded-[4px] transition-colors"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                {/* Profile Header Card */}
                <div className="flex items-center space-x-4">
                  <div className="h-16 w-16 rounded-full overflow-hidden border border-[#E5E5E5]">
                    <img src={selectedMember.img} alt={selectedMember.name} className="h-full w-full object-cover" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-3xl font-black font-heading uppercase text-[#242428] leading-none">{selectedMember.name}</h3>
                    <div className="flex items-center space-x-2">
                      <span className="text-[10px] text-gray-400 font-mono">{selectedMember.email}</span>
                      <Badge variant="accent" className="bg-[#FF6B35] text-[#242428] border-transparent font-bold text-[7px] py-0 px-1 font-sans">
                        {selectedMember.status}
                      </Badge>
                    </div>
                  </div>
                </div>

                {/* Grid Info Split */}
                <div className="grid grid-cols-2 gap-4 border-t border-gray-100 pt-5 text-xs font-sans">
                  <div>
                    <span className="text-[8px] font-extrabold text-gray-400 block uppercase tracking-widest font-mono">Contact Phone</span>
                    <span className="font-bold text-[#242428] block mt-0.5">{selectedMember.phone}</span>
                  </div>
                  <div>
                    <span className="text-[8px] font-extrabold text-gray-400 block uppercase tracking-widest font-mono">Target Fitness Goal</span>
                    <span className="font-bold text-[#242428] block mt-0.5">{selectedMember.goal}</span>
                  </div>
                  <div>
                    <span className="text-[8px] font-extrabold text-gray-400 block uppercase tracking-widest font-mono">Age / Gender</span>
                    <span className="font-bold text-[#242428] block mt-0.5">{selectedMember.age} Years / {selectedMember.gender}</span>
                  </div>
                  <div>
                    <span className="text-[8px] font-extrabold text-gray-400 block uppercase tracking-widest font-mono">Metrics splits</span>
                    <span className="font-bold text-[#242428] block mt-0.5">{selectedMember.height} &bull; {selectedMember.weight}</span>
                  </div>
                  <div className="col-span-2 border-t border-gray-50 pt-3">
                    <span className="text-[8px] font-extrabold text-gray-400 block uppercase tracking-widest font-mono">Emergency Contact</span>
                    <span className="font-bold text-[#242428] block mt-0.5">{selectedMember.emergency}</span>
                  </div>
                </div>

                {/* Streak & Attendance Node */}
                <div className="bg-gray-50 border border-gray-100 rounded-[12px] p-4 grid grid-cols-3 gap-2 text-center">
                  <div className="space-y-0.5">
                    <span className="text-[8px] font-extrabold text-gray-400 uppercase tracking-widest font-mono block">Streak</span>
                    <span className="text-base font-bold text-[#242428] flex items-center justify-center">
                      <Flame className="h-4 w-4 text-amber-500 fill-amber-500 mr-0.5" />
                      {selectedMember.streak} Days
                    </span>
                  </div>
                  <div className="space-y-0.5">
                    <span className="text-[8px] font-extrabold text-gray-400 uppercase tracking-widest font-mono block">Total Visits</span>
                    <span className="text-base font-bold text-[#242428]">{selectedMember.totalVisits}</span>
                  </div>
                  <div className="space-y-0.5">
                    <span className="text-[8px] font-extrabold text-gray-400 uppercase tracking-widest font-mono block">Last Checkin</span>
                    <span className="text-[10px] font-bold text-[#242428] truncate block mt-0.5">{selectedMember.lastCheckin}</span>
                  </div>
                </div>

                {/* Payment Splits */}
                <div className="space-y-3">
                  <h5 className="text-[10px] font-extrabold uppercase tracking-widest text-[#242428] border-b border-gray-100 pb-1.5">Payment History</h5>
                  <div className="space-y-2 text-xs">
                    {selectedMember.payments.map((p, pIdx) => (
                      <div key={pIdx} className="flex justify-between items-center bg-gray-50 border border-gray-100 p-2.5 rounded-[6px]">
                        <div>
                          <span className="font-bold text-[#242428] block">{selectedMember.plan}</span>
                          <span className="text-[9px] font-mono text-gray-400">{p.date} &bull; {p.method}</span>
                        </div>
                        <span className="font-bold text-[#242428]">{p.amt}</span>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

              {/* Bottom Drawer actions */}
              <div className="border-t border-gray-100 pt-5 mt-8 flex justify-end font-heading">
                <Button 
                  onClick={() => { setRenewalMember(selectedMember); setSelectedMember(null); }}
                  className="bg-[#FF6B35] hover:bg-[#E85C27] text-white border border-[#FF6B35] hover:border-[#E85C27] text-white text-xs font-bold uppercase tracking-widest py-2 px-6 rounded-[6px] transition-colors"
                >
                  Renew Membership
                </Button>
              </div>

            </div>
          </div>
        </div>
      )}

      {/* 6. RENEW MEMBERSHIP MODAL (Centered Dialog) */}
      {renewalMember && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-white border border-[#E5E5E5] rounded-[24px] max-w-[440px] w-full p-8 shadow-2xl relative text-left animate-in fade-in zoom-in-95 duration-200">
            
            {/* Top indicator bar */}
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-[#FF6B35]" />

            {/* Close trigger */}
            <button 
              onClick={() => setRenewalMember(null)}
              className="absolute top-6 right-6 p-1.5 border border-gray-200 hover:border-black rounded-[6px] text-gray-400 hover:text-black transition-colors"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Modal Header */}
            <div className="mb-6">
              <span className="text-[9px] font-extrabold uppercase tracking-widest text-gray-400 font-mono">Terminal Command</span>
              <h3 className="text-3xl font-black font-heading uppercase text-[#242428]">Renew Membership</h3>
            </div>

            {/* Form */}
            <form onSubmit={handleRenewSubmit} className="space-y-5">
              
              <div className="bg-gray-50 border border-gray-100 p-4 rounded-[12px] flex items-center space-x-3 mb-2">
                <div className="h-10 w-10 rounded-full border border-gray-200 overflow-hidden">
                  <img src={renewalMember.img} alt={renewalMember.name} className="h-full w-full object-cover" />
                </div>
                <div>
                  <span className="font-bold text-[#242428] block text-sm">{renewalMember.name}</span>
                  <span className="text-[10px] text-gray-400 font-mono uppercase">Current Plan: {renewalMember.plan}</span>
                </div>
              </div>

              {/* Choose Plan select options */}
              <div className="space-y-1">
                <label className="text-[10px] font-bold uppercase tracking-wider text-gray-500 block">Choose Target Plan</label>
                <select 
                  value={renewPlan}
                  onChange={(e) => {
                    setRenewPlan(e.target.value);
                    setRenewPrice(e.target.value === 'Monthly Standard' ? '2500' : e.target.value === 'Quarterly Pro' ? '6500' : '18000');
                  }}
                  className="w-full h-11 border border-[#E5E5E5] focus:border-[#242428] px-3.5 rounded-[6px] text-xs bg-white font-medium"
                >
                  <option value="Monthly Standard">Monthly Standard (₹2,500)</option>
                  <option value="Quarterly Pro">Quarterly Pro (₹6,500)</option>
                  <option value="Annual Legacy">Annual Legacy (₹18,000)</option>
                </select>
              </div>

              {/* Payment Method */}
              <div className="space-y-1">
                <label className="text-[10px] font-bold uppercase tracking-wider text-gray-500 block">Payment Method</label>
                <select 
                  value={renewMethod}
                  onChange={(e) => setRenewMethod(e.target.value)}
                  className="w-full h-11 border border-[#E5E5E5] px-3 rounded-[6px] text-xs bg-white font-medium"
                >
                  <option value="UPI">UPI Payment</option>
                  <option value="Card">Credit/Debit Card</option>
                  <option value="Cash">Cash Ledger</option>
                </select>
              </div>

              {/* Confirm details */}
              <div className="border-t border-gray-100 pt-5 mt-5 flex justify-end gap-3 font-heading">
                <Button 
                  type="button" 
                  onClick={() => setRenewalMember(null)}
                  className="bg-white hover:bg-gray-50 text-[#242428] border border-[#E5E5E5] text-xs font-bold uppercase tracking-widest h-10 px-6 rounded-[6px] transition-colors"
                >
                  Cancel
                </Button>
                <Button 
                  type="submit"
                  className="bg-[#FF6B35] hover:bg-[#E85C27] text-white border border-[#FF6B35] hover:border-[#E85C27] text-xs font-bold uppercase tracking-widest h-10 px-8 rounded-[6px] transition-colors"
                >
                  Confirm Renewal
                </Button>
              </div>

            </form>

          </div>
        </div>
      )}

      {/* ADD MEMBER MODAL */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-xs" onClick={() => setIsAddModalOpen(false)} />
          
          <div className="bg-white border border-[#E5E5E5] rounded-[12px] max-w-md w-full p-6 relative z-10 shadow-lg text-left space-y-4 animate-in fade-in zoom-in-95 duration-200 font-sans">
            <div className="flex justify-between items-center border-b border-gray-150 pb-3">
              <div>
                <span className="text-[9px] font-mono font-bold uppercase tracking-widest text-[#FF6B35] block">Member Onboarding</span>
                <h3 className="text-xl font-black font-heading uppercase text-[#242428] leading-none">Register New Member</h3>
              </div>
              <button 
                onClick={() => setIsAddModalOpen(false)}
                className="p-1.5 rounded-[6px] border border-[#E5E5E5] hover:border-black text-gray-500 hover:text-black transition-colors cursor-pointer"
              >
                <X className="h-4.5 w-4.5" />
              </button>
            </div>

            <form onSubmit={handleAddMemberSubmit} className="space-y-3.5 text-xs">
              <div className="space-y-1">
                <label className="text-[9px] font-mono font-bold uppercase tracking-wider text-gray-500 block">Full Name</label>
                <input 
                  type="text"
                  required
                  value={newMemberName}
                  onChange={(e) => setNewMemberName(e.target.value)}
                  placeholder="e.g. Vikram Singh"
                  className="w-full border border-[#E5E5E5] rounded-[6px] h-9 px-3 bg-white outline-none focus:border-black font-semibold text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[9px] font-mono font-bold uppercase tracking-wider text-gray-500 block">Phone Number</label>
                  <input 
                    type="text"
                    required
                    value={newMemberPhone}
                    onChange={(e) => setNewMemberPhone(e.target.value)}
                    placeholder="+91 98765 00000"
                    className="w-full border border-[#E5E5E5] rounded-[6px] h-9 px-3 bg-white outline-none focus:border-black font-semibold text-xs"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[9px] font-mono font-bold uppercase tracking-wider text-gray-500 block">Email Address</label>
                  <input 
                    type="email"
                    value={newMemberEmail}
                    onChange={(e) => setNewMemberEmail(e.target.value)}
                    placeholder="member@gmail.com"
                    className="w-full border border-[#E5E5E5] rounded-[6px] h-9 px-3 bg-white outline-none focus:border-black font-semibold text-xs"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[9px] font-mono font-bold uppercase tracking-wider text-gray-500 block">Membership Plan</label>
                  <select 
                    value={newMemberPlan}
                    onChange={(e) => setNewMemberPlan(e.target.value)}
                    className="w-full border border-[#E5E5E5] rounded-[6px] h-9 px-3 bg-white outline-none focus:border-black font-semibold text-xs"
                  >
                    <option value="Quarterly Pro">Quarterly Pro (₹6,500)</option>
                    <option value="Monthly Standard">Monthly Standard (₹2,500)</option>
                    <option value="Annual Legacy">Annual Legacy (₹18,000)</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[9px] font-mono font-bold uppercase tracking-wider text-gray-500 block">Gender</label>
                  <select 
                    value={newMemberGender}
                    onChange={(e) => setNewMemberGender(e.target.value)}
                    className="w-full border border-[#E5E5E5] rounded-[6px] h-9 px-3 bg-white outline-none focus:border-black font-semibold text-xs"
                  >
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                  </select>
                </div>
              </div>

              <div className="pt-2 flex justify-end gap-2.5">
                <Button 
                  type="button"
                  variant="outline"
                  onClick={() => setIsAddModalOpen(false)}
                  className="border border-[#E5E5E5] text-[#242428] text-xs font-bold uppercase tracking-wider h-9 px-4 rounded-[6px]"
                >
                  Cancel
                </Button>
                <Button 
                  type="submit"
                  className="bg-[#FF6B35] hover:bg-[#E85C27] text-white border border-[#FF6B35] text-xs font-bold uppercase tracking-wider h-9 px-6 rounded-[6px]"
                >
                  Register Member
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

export default MembersManagement;
