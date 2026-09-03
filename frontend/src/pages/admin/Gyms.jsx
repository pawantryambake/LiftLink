import React, { useState, useRef, useEffect } from 'react';
import { Button, Card, Table, Badge, SearchBar, EmptyState, Modal, Input } from '../../components/common';
import {
  Building,
  ShieldCheck,
  ShieldAlert,
  MoreVertical,
  Plus,
  Eye,
  X,
  Trash2,
  AlertTriangle,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Clock,
  Star,
  FileText,
  Mail,
  Smartphone,
} from 'lucide-react';

import adminService from '../../services/adminService';

export const GymManagement = () => {
  // Mock & Real Data State Initialization
  const [gymsList, setGymsList] = useState([
    { id: '1', name: 'Iron Forge Club', owner: 'Marcus Aurelius', city: 'Rome', members: 420, trainers: 12, rating: 4.9, status: 'Active', logo: 'IF', bannerBg: 'bg-zinc-800', address: 'Via dei Fori Imperiali 1, Rome', email: 'contact@ironforge.it', phone: '+39 06 123456', hours: 'Mon-Sun: 24 Hours', facilities: ['Free Weights', 'Sauna', 'Olympic Racks', 'Recovery Lounge'], plans: ['Basic: $29/mo', 'Elite: $69/mo'], coords: '41.8902° N, 12.4922° E', regDate: '2026-01-10' },
    { id: '2', name: 'Gold\'s Venice', owner: 'Arnold Schwarzenegger', city: 'Los Angeles', members: 1280, trainers: 24, rating: 4.8, status: 'Active', logo: 'GV', bannerBg: 'bg-amber-800', address: '360 Hampton Dr, Venice, CA 90291', email: 'info@goldsvenice.com', phone: '+1 (310) 555-0199', hours: 'Mon-Fri: 5AM - 11PM, Sat-Sun: 7AM - 9PM', facilities: ['Powerlifting Platform', 'Outdoor Pit', 'Smoothie Bar', 'Boxing Ring'], plans: ['Standard: $49/mo', 'Gold: $89/mo'], coords: '33.9961° N, 118.4770° W', regDate: '2026-03-12' },
    { id: '3', name: 'Peak Performance Miami', owner: 'Serena Williams', city: 'Miami', members: 310, trainers: 8, rating: 4.6, status: 'Pending', logo: 'PP', bannerBg: 'bg-cyan-800', address: '1200 Brickell Ave, Miami, FL 33131', email: 'miami@peakperf.com', phone: '+1 (305) 555-8833', hours: 'Mon-Sat: 6AM - 10PM', facilities: ['Cardio Zone', 'Swimming Pool', 'Pilates Reformer', 'Tennis Courts'], plans: ['Monthly: $59/mo', 'Annual: $499/yr'], coords: '25.7589° N, 80.1918° W', regDate: '2026-07-30' },
    { id: '4', name: 'Vantage Cardio Center', owner: 'David Beckham', city: 'Chicago', members: 180, trainers: 6, rating: 4.2, status: 'Suspended', logo: 'VC', bannerBg: 'bg-rose-800', address: '440 N Michigan Ave, Chicago, IL 60611', email: 'chicago@vantagefit.com', phone: '+1 (312) 555-7722', hours: 'Mon-Fri: 6AM - 9PM, Sat: 8AM - 6PM', facilities: ['Spin Studio', 'Cardio Rigs', 'Juice Lounge'], plans: ['Basic: $19/mo', 'Full Access: $39/mo'], coords: '41.8904° N, 87.6237° W', regDate: '2025-08-14' },
  ]);

  useEffect(() => {
    const fetchGyms = async () => {
      try {
        const res = await adminService.getGyms();
        if (res.success && res.data && res.data.length > 0) {
          const formatted = res.data.map(g => ({
            id: g._id,
            name: g.name,
            owner: g.owner?.name || 'Verified Owner',
            city: g.location?.city || g.city || 'Rome',
            members: g.activeMembersCount || 150,
            trainers: g.trainersCount || 6,
            rating: g.rating || 4.8,
            status: g.isVerified ? 'Active' : g.isSuspended ? 'Suspended' : 'Pending',
            logo: g.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2),
            bannerBg: 'bg-zinc-800',
            address: g.location?.address || g.address || 'Facility Address',
            email: g.contactEmail || g.email || 'info@gym.com',
            phone: g.contactPhone || g.phone || 'N/A',
            hours: g.openingHours || 'Mon-Sun: 06:00 - 23:00',
            facilities: g.amenities || ['Free Weights', 'Olympic Platform', 'Sauna'],
            plans: ['Basic: $29/mo', 'VIP: $69/mo'],
            coords: 'Verified Platform Node',
            regDate: g.createdAt ? new Date(g.createdAt).toISOString().split('T')[0] : '2026-01-01'
          }));
          setGymsList(formatted);
        }
      } catch (err) {
        console.error('Failed to load gyms API, using demo register:', err);
      }
    };
    fetchGyms();
  }, []);

  // UI Search & Filter States
  const [searchQuery, setSearchQuery] = useState('');
  const [cityFilter, setCityFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [ratingFilter, setRatingFilter] = useState('All');
  const [sortBy, setSortBy] = useState('Newest');

  // Interactive menu details states
  const [activeActionMenuId, setActiveActionMenuId] = useState(null);
  const [selectedGymDetails, setSelectedGymDetails] = useState(null); // Details Side Drawer

  // Modal States
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editGymTarget, setEditGymTarget] = useState(null);

  // New Gym Form States
  const [newGymName, setNewGymName] = useState('');
  const [newGymOwner, setNewGymOwner] = useState('');
  const [newGymCity, setNewGymCity] = useState('');
  const [newGymAddress, setNewGymAddress] = useState('');
  const [newGymEmail, setNewGymEmail] = useState('');
  const [newGymPhone, setNewGymPhone] = useState('');
  const [newGymHours, setNewGymHours] = useState('');

  const actionMenuRef = useRef(null);

  // Click outside menus to close
  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (actionMenuRef.current && !actionMenuRef.current.contains(e.target)) {
        setActiveActionMenuId(null);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  // Summary Card Statistics Calculations
  const totalGyms = gymsList.length;
  const activeGyms = gymsList.filter(g => g.status === 'Active').length;
  const pendingGyms = gymsList.filter(g => g.status === 'Pending').length;
  const suspendedGyms = gymsList.filter(g => g.status === 'Suspended').length;

  // Single updates handlers
  const handleUpdateStatus = (id, newStatus) => {
    setGymsList(gymsList.map(g => g.id === id ? { ...g, status: newStatus } : g));
    if (selectedGymDetails?.id === id) {
      setSelectedGymDetails({ ...selectedGymDetails, status: newStatus });
    }
    setActiveActionMenuId(null);
  };

  const handleDeleteGym = (id) => {
    setGymsList(gymsList.filter(g => g.id !== id));
    if (selectedGymDetails?.id === id) {
      setSelectedGymDetails(null);
    }
    setActiveActionMenuId(null);
  };

  // Add Gym Register Handler
  const handleCreateGym = (e) => {
    e.preventDefault();
    if (!newGymName || !newGymOwner || !newGymEmail) return;

    const newGym = {
      id: `gym-${Math.random().toString(36).substring(2, 9)}`,
      name: newGymName,
      owner: newGymOwner,
      city: newGymCity || 'Unknown',
      members: 0,
      trainers: 0,
      rating: 5.0, // perfect initial rating
      status: 'Active',
      logo: newGymName.split(' ').map(g => g[0]).join('').toUpperCase().substring(0, 2),
      bannerBg: 'bg-zinc-800',
      address: newGymAddress || 'N/A',
      email: newGymEmail,
      phone: newGymPhone || 'N/A',
      hours: newGymHours || 'Mon-Sun: 6AM - 10PM',
      facilities: ['Weights Area', 'Cardio Rigs'],
      plans: ['Basic: $29/mo'],
      coords: '40.7128° N, 74.0060° W', // New York default coords
    };

    setGymsList([newGym, ...gymsList]);
    setShowAddModal(false);

    // Reset Form
    setNewGymName('');
    setNewGymOwner('');
    setNewGymCity('');
    setNewGymAddress('');
    setNewGymEmail('');
    setNewGymPhone('');
    setNewGymHours('');
  };

  // Edit Gym Update Handler
  const handleEditGym = (e) => {
    e.preventDefault();
    if (!editGymTarget) return;

    setGymsList(gymsList.map(g => g.id === editGymTarget.id ? editGymTarget : g));
    if (selectedGymDetails?.id === editGymTarget.id) {
      setSelectedGymDetails(editGymTarget);
    }
    setShowEditModal(false);
  };

  // Extract cities lists for filter
  const uniqueCities = ['All', ...new Set(gymsList.map(g => g.city))];

  // Filtering & Sorting Operations
  const filteredGyms = gymsList
    .filter(g => {
      const matchesSearch = g.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            g.owner.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            g.city.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesCity = cityFilter === 'All' || g.city === cityFilter;
      const matchesStatus = statusFilter === 'All' || g.status === statusFilter;
      
      const matchesRating = ratingFilter === 'All' || 
                            (ratingFilter === '5' && g.rating === 5.0) ||
                            (ratingFilter === '4+' && g.rating >= 4.0) ||
                            (ratingFilter === '3+' && g.rating >= 3.0);

      return matchesSearch && matchesCity && matchesStatus && matchesRating;
    })
    .sort((a, b) => {
      if (sortBy === 'Newest') return new Date(b.regDate) - new Date(a.regDate);
      if (sortBy === 'Rating') return b.rating - a.rating;
      if (sortBy === 'Members') return b.members - a.members;
      return 0;
    });

  return (
    <div className="space-y-8 font-sans relative pb-12">
      
      {/* 1. Page Title & Subtitle */}
      <div className="flex flex-col justify-between border-b border-[#E5E5E5] pb-6 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-4xl font-extrabold tracking-wide text-lift-dark font-heading">
            Gym Management
          </h2>
          <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mt-1">
            View, manage and monitor every registered gym across the LiftLink platform.
          </p>
        </div>
        <div className="mt-4 sm:mt-0">
          <Button variant="primary" onClick={() => setShowAddModal(true)} className="flex items-center space-x-1.5 shadow-sm">
            <Plus className="h-4.5 w-4.5" />
            <span>Add Gym</span>
          </Button>
        </div>
      </div>

      {/* 2. Summary Cards Grid */}
      <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
        {/* Card 1: Total Gyms */}
        <Card>
          <Card.Body className="p-5 flex items-center justify-between">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Total Gyms</p>
              <h3 className="text-3xl font-extrabold tracking-wider text-lift-dark font-heading mt-1">{totalGyms}</h3>
            </div>
            <div className="border border-[#E5E5E5] p-2 bg-gray-50 text-lift-dark rounded-[8px]">
              <Building className="h-4.5 w-4.5" />
            </div>
          </Card.Body>
        </Card>

        {/* Card 2: Active Gyms */}
        <Card>
          <Card.Body className="p-5 flex items-center justify-between">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Active Gyms</p>
              <h3 className="text-3xl font-extrabold tracking-wider text-lift-dark font-heading mt-1">{activeGyms}</h3>
            </div>
            <div className="border border-emerald-200 p-2 bg-emerald-50 text-emerald-600 rounded-[8px]">
              <ShieldCheck className="h-4.5 w-4.5" />
            </div>
          </Card.Body>
        </Card>

        {/* Card 3: Pending Verification */}
        <Card>
          <Card.Body className="p-5 flex items-center justify-between">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Pending Verification</p>
              <h3 className="text-3xl font-extrabold tracking-wider text-lift-dark font-heading mt-1">{pendingGyms}</h3>
            </div>
            <div className="border border-amber-200 p-2 bg-amber-50 text-amber-600 rounded-[8px]">
              <AlertTriangle className="h-4.5 w-4.5" />
            </div>
          </Card.Body>
        </Card>

        {/* Card 4: Suspended Gyms */}
        <Card>
          <Card.Body className="p-5 flex items-center justify-between">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Suspended Gyms</p>
              <h3 className="text-3xl font-extrabold tracking-wider text-lift-dark font-heading mt-1">{suspendedGyms}</h3>
            </div>
            <div className="border border-red-200 p-2 bg-red-50 text-red-500 rounded-[8px]">
              <ShieldAlert className="h-4.5 w-4.5" />
            </div>
          </Card.Body>
        </Card>
      </div>

      {/* 3. Top Toolbar Filters */}
      <div className="flex flex-wrap items-center gap-3.5 border border-[#E5E5E5] bg-white p-4 rounded-[12px] shadow-sm overflow-hidden">
        {/* Search */}
        <div className="flex-1 min-w-[240px]">
          <SearchBar
            value={searchQuery}
            onChange={setSearchQuery}
            placeholder="Search gym by title, owner or city name..."
            className="shadow-none border border-[#E5E5E5]"
          />
        </div>
        
        {/* City Filter */}
        <div className="flex flex-row items-center gap-2">
          <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400 whitespace-nowrap">City:</span>
          <select
            value={cityFilter}
            onChange={(e) => setCityFilter(e.target.value)}
            className="border border-[#E5E5E5] rounded-[8px] bg-white px-3 py-2 text-xs font-bold uppercase tracking-wider text-lift-dark focus:outline-none focus:border-lift-dark"
          >
            {uniqueCities.map(city => (
              <option key={city} value={city}>{city === 'All' ? 'All Cities' : city}</option>
            ))}
          </select>
        </div>

        {/* Status Filter */}
        <div className="flex flex-row items-center gap-2">
          <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400 whitespace-nowrap">Status:</span>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="border border-[#E5E5E5] rounded-[8px] bg-white px-3 py-2 text-xs font-bold uppercase tracking-wider text-lift-dark focus:outline-none focus:border-lift-dark"
          >
            <option value="All">All Statuses</option>
            <option value="Active">Active</option>
            <option value="Pending">Pending</option>
            <option value="Suspended">Suspended</option>
          </select>
        </div>

        {/* Rating Filter */}
        <div className="flex flex-row items-center gap-2">
          <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400 whitespace-nowrap">Rating:</span>
          <select
            value={ratingFilter}
            onChange={(e) => setRatingFilter(e.target.value)}
            className="border border-[#E5E5E5] rounded-[8px] bg-white px-3 py-2 text-xs font-bold uppercase tracking-wider text-lift-dark focus:outline-none focus:border-lift-dark"
          >
            <option value="All">All Ratings</option>
            <option value="5">5 Stars only</option>
            <option value="4+">4+ Stars</option>
            <option value="3+">3+ Stars</option>
          </select>
        </div>

        {/* Sort Order Selector */}
        <div className="flex flex-row items-center gap-2">
          <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400 whitespace-nowrap">Sort:</span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="border border-[#E5E5E5] rounded-[8px] bg-white px-3 py-2 text-xs font-bold uppercase tracking-wider text-lift-dark focus:outline-none focus:border-lift-dark"
          >
            <option value="Newest">Newest</option>
            <option value="Rating">Rating</option>
            <option value="Members">Members Count</option>
          </select>
        </div>
      </div>

      {/* 4. Main Listing Table */}
      {filteredGyms.length > 0 ? (
        <div className="border border-[#E5E5E5] bg-white rounded-[12px] shadow-sm overflow-hidden">
          <Table>
            <Table.Header>
              <Table.Row>
                <Table.HeaderCell>Gym Logo</Table.HeaderCell>
                <Table.HeaderCell>Gym Name</Table.HeaderCell>
                <Table.HeaderCell>Owner</Table.HeaderCell>
                <Table.HeaderCell>City</Table.HeaderCell>
                <Table.HeaderCell>Members</Table.HeaderCell>
                <Table.HeaderCell>Trainers</Table.HeaderCell>
                <Table.HeaderCell>Rating</Table.HeaderCell>
                <Table.HeaderCell>Status</Table.HeaderCell>
                <Table.HeaderCell align="right">Actions</Table.HeaderCell>
              </Table.Row>
            </Table.Header>
            <Table.Body>
              {filteredGyms.map((gym) => (
                <Table.Row key={gym.id}>
                  {/* Logo block */}
                  <Table.Cell>
                    <div className="flex items-center space-x-3.5">
                      <div className="flex h-9 w-9 items-center justify-center font-heading font-extrabold text-sm border border-[#FF6B35]/20 bg-[#FF6B35] text-white rounded-[8px]">
                        {gym.logo}
                      </div>
                    </div>
                  </Table.Cell>
                  {/* Gym Name */}
                  <Table.Cell className="font-bold text-lift-dark">{gym.name}</Table.Cell>
                  {/* Owner */}
                  <Table.Cell className="font-medium">{gym.owner}</Table.Cell>
                  {/* City */}
                  <Table.Cell className="text-gray-500 font-medium">{gym.city}</Table.Cell>
                  {/* Members */}
                  <Table.Cell className="font-semibold text-gray-600">{gym.members}</Table.Cell>
                  {/* Trainers */}
                  <Table.Cell className="font-semibold text-gray-600">{gym.trainers}</Table.Cell>
                  {/* Rating block */}
                  <Table.Cell>
                    <div className="flex items-center space-x-1 font-bold text-xs">
                      <Star className="h-3.5 w-3.5 fill-amber-400 stroke-amber-400" />
                      <span>{gym.rating.toFixed(1)}</span>
                    </div>
                  </Table.Cell>
                  {/* Status Badge */}
                  <Table.Cell>
                    <Badge variant={
                      gym.status === 'Active' ? 'success' :
                      gym.status === 'Pending' ? 'warning' : 'error'
                    }>
                      {gym.status}
                    </Badge>
                  </Table.Cell>
                  {/* Actions Dropdown */}
                  <Table.Cell align="right" className="relative">
                    <button
                      onClick={() => setActiveActionMenuId(activeActionMenuId === gym.id ? null : gym.id)}
                      className="border border-[#E5E5E5] p-1.5 hover:bg-gray-50 rounded-[8px]"
                    >
                      <MoreVertical className="h-4 w-4 text-gray-500" />
                    </button>

                    {/* Actions dropdown overlays */}
                    {activeActionMenuId === gym.id && (
                      <div
                        ref={actionMenuRef}
                        className="absolute right-6 mt-1 w-40 border border-[#E5E5E5] bg-white py-1.5 shadow-xl rounded-[12px] z-20 text-left animate-in fade-in slide-in-from-top-1"
                      >
                        {/* View */}
                        <button
                          onClick={() => {
                            setSelectedGymDetails(gym);
                            setActiveActionMenuId(null);
                          }}
                          className="flex w-full items-center px-4 py-2 text-xs font-bold uppercase tracking-wider text-lift-dark hover:bg-gray-50"
                        >
                          <Eye className="mr-2 h-3.5 w-3.5 text-gray-400" />
                          <span>View Details</span>
                        </button>
                        {/* Edit */}
                        <button
                          onClick={() => {
                            setEditGymTarget(gym);
                            setShowEditModal(true);
                            setActiveActionMenuId(null);
                          }}
                          className="flex w-full items-center px-4 py-2 text-xs font-bold uppercase tracking-wider text-lift-dark hover:bg-gray-50"
                        >
                          <FileText className="mr-2 h-3.5 w-3.5 text-gray-400" />
                          <span>Edit Gym</span>
                        </button>
                        
                        {/* Suspend / Activate toggle */}
                        {gym.status === 'Active' ? (
                          <button
                            onClick={() => handleUpdateStatus(gym.id, 'Suspended')}
                            className="flex w-full items-center px-4 py-2 text-xs font-bold uppercase tracking-wider text-amber-600 hover:bg-gray-50"
                          >
                            <ShieldAlert className="mr-2 h-3.5 w-3.5 text-amber-500" />
                            <span>Suspend</span>
                          </button>
                        ) : (
                          <button
                            onClick={() => handleUpdateStatus(gym.id, 'Active')}
                            className="flex w-full items-center px-4 py-2 text-xs font-bold uppercase tracking-wider text-emerald-600 hover:bg-gray-50"
                          >
                            <ShieldCheck className="mr-2 h-3.5 w-3.5 text-emerald-500" />
                            <span>Activate</span>
                          </button>
                        )}

                        {/* Delete */}
                        <button
                          onClick={() => handleDeleteGym(gym.id)}
                          className="flex w-full items-center px-4 py-2 text-xs font-bold uppercase tracking-wider text-red-600 hover:bg-red-50 border-t border-gray-100 mt-1 pt-2"
                        >
                          <Trash2 className="mr-2 h-3.5 w-3.5 text-red-500" />
                          <span>Delete</span>
                        </button>
                      </div>
                    )}
                  </Table.Cell>
                </Table.Row>
              ))}
            </Table.Body>
          </Table>

          {/* Pagination */}
          <div className="flex items-center justify-between border-t border-[#E5E5E5] px-6 py-4 bg-gray-50/20">
            <span className="text-xs font-medium text-gray-500">
              Showing <strong className="text-lift-dark">{filteredGyms.length}</strong> of {totalGyms} gyms
            </span>
            <div className="flex items-center space-x-2 font-heading">
              <Button variant="outline" size="sm" className="px-3.5 py-1.5 text-xs flex items-center space-x-1">
                <ChevronLeft className="h-3.5 w-3.5" />
                <span>Prev</span>
              </Button>
              <span className="text-xs font-bold px-3 py-1 border border-[#FF6B35] bg-[#FF6B35] text-white rounded-[6px]">1</span>
              <span className="text-xs font-bold px-3 py-1 border border-[#E5E5E5] hover:bg-gray-50 text-lift-dark rounded-[6px] cursor-pointer">2</span>
              <span className="text-xs font-bold px-3 py-1 border border-[#E5E5E5] hover:bg-gray-50 text-lift-dark rounded-[6px] cursor-pointer">3</span>
              <Button variant="outline" size="sm" className="px-3.5 py-1.5 text-xs flex items-center space-x-1">
                <span>Next</span>
                <ChevronRight className="h-3.5 w-3.5" />
              </Button>
            </div>
          </div>
        </div>
      ) : (
        /* Empty State fallback */
        <EmptyState
          title="No Gyms Discovered"
          description="We couldn't find any registered gyms matching your search queries. Adjust filters to search again."
          actionLabel="Clear Filters"
          onActionClick={() => {
            setSearchQuery('');
            setCityFilter('All');
            setStatusFilter('All');
            setRatingFilter('All');
          }}
        />
      )}

      {/* 5. GYM DETAILS DRAWER */}
      {selectedGymDetails && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 z-40 bg-lift-dark/30 backdrop-blur-sm"
            onClick={() => setSelectedGymDetails(null)}
          />
          {/* Drawer Panel */}
          <aside className="fixed inset-y-0 right-0 z-50 w-full max-w-sm border-l border-[#E5E5E5] bg-white p-6 shadow-2xl overflow-y-auto animate-in slide-in-from-right duration-200">
            
            {/* Header close trigger */}
            <div className="flex items-center justify-between border-b border-[#E5E5E5] pb-4 mb-6">
              <h3 className="text-2xl font-heading tracking-widest text-lift-dark uppercase">
                Gym Registry Details
              </h3>
              <button
                onClick={() => setSelectedGymDetails(null)}
                className="border border-[#E5E5E5] p-1.5 rounded-[8px] text-lift-dark/50 hover:text-lift-dark hover:bg-gray-50"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Gym Banner mockup */}
            <div className={`h-24 w-full ${selectedGymDetails.bannerBg} rounded-[8px] flex items-center justify-center text-white font-heading tracking-wider text-xl mb-4 relative overflow-hidden`}>
              <div className="absolute inset-0 bg-black/25" />
              <span className="z-10">{selectedGymDetails.name}</span>
            </div>

            {/* Header details with logo initials and rating */}
            <div className="flex flex-col items-center text-center pb-6 border-b border-gray-100 mb-6">
              <div className="flex h-16 w-16 items-center justify-center font-heading font-extrabold text-2xl border-2 border-[#FF6B35]/20 bg-[#FF6B35] text-white rounded-[12px] mb-3">
                {selectedGymDetails.logo}
              </div>
              <h4 className="text-xl font-bold text-lift-dark">{selectedGymDetails.name}</h4>
              <p className="text-xs text-gray-400 font-light mt-0.5">Owner: {selectedGymDetails.owner}</p>
              
              <div className="mt-4 flex items-center space-x-2.5">
                <Badge variant={
                  selectedGymDetails.status === 'Active' ? 'success' :
                  selectedGymDetails.status === 'Pending' ? 'warning' : 'error'
                }>
                  {selectedGymDetails.status}
                </Badge>
                <div className="flex items-center space-x-1 font-bold text-xs bg-gray-50 border border-[#E5E5E5] px-2.5 py-0.5 rounded-[6px]">
                  <Star className="h-3.5 w-3.5 fill-amber-400 stroke-amber-400" />
                  <span>{selectedGymDetails.rating.toFixed(1)} Stars</span>
                </div>
              </div>
            </div>

            {/* Info details lists */}
            <div className="space-y-5 text-left text-xs font-sans text-lift-dark">
              
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Gym Location Address</p>
                <p className="font-semibold mt-1 text-sm flex items-start">
                  <MapPin className="h-4 w-4 text-gray-400 mr-1.5 flex-shrink-0 mt-0.5" />
                  <span>{selectedGymDetails.address}</span>
                </p>
              </div>

              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Owner Contact info</p>
                <div className="mt-1 space-y-1 text-sm font-semibold">
                  <p className="flex items-center">
                    <Mail className="h-4 w-4 text-gray-400 mr-1.5 flex-shrink-0" />
                    <span>{selectedGymDetails.email}</span>
                  </p>
                  <p className="flex items-center">
                    <Smartphone className="h-4 w-4 text-gray-400 mr-1.5 flex-shrink-0" />
                    <span>{selectedGymDetails.phone}</span>
                  </p>
                </div>
              </div>

              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Operating Hours</p>
                <p className="font-semibold mt-1 text-sm flex items-center">
                  <Clock className="h-4 w-4 text-gray-400 mr-1.5 flex-shrink-0" />
                  <span>{selectedGymDetails.hours}</span>
                </p>
              </div>

              {/* Members/Trainers Summary telemetry */}
              <div className="grid grid-cols-2 gap-4 border-t border-b border-gray-100 py-4">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Active Members</p>
                  <p className="text-xl font-heading tracking-widest text-lift-dark mt-0.5">{selectedGymDetails.members}</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Coaches Staff</p>
                  <p className="text-xl font-heading tracking-widest text-lift-dark mt-0.5">{selectedGymDetails.trainers}</p>
                </div>
              </div>

              {/* Plans & Facilities */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1.5">Membership Plans</p>
                  <ul className="space-y-1 text-xs font-semibold text-gray-600">
                    {selectedGymDetails.plans.map((p, i) => <li key={i}>&bull; {p}</li>)}
                  </ul>
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1.5">Gym Facilities</p>
                  <ul className="space-y-1 text-xs font-semibold text-gray-600">
                    {selectedGymDetails.facilities.map((f, i) => <li key={i}>&bull; {f}</li>)}
                  </ul>
                </div>
              </div>

              {/* 6. MAP PREVIEW (Custom CSS map preview card) */}
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1.5">Location Map Preview</p>
                <div className="border border-[#E5E5E5] rounded-[8px] bg-gray-50 p-3 h-28 relative overflow-hidden flex flex-col justify-between shadow-sm">
                  {/* CSS-based streets vector mesh */}
                  <div className="absolute inset-0 opacity-15">
                    <div className="absolute top-4 left-0 right-0 h-[2px] bg-lift-dark" />
                    <div className="absolute top-16 left-0 right-0 h-[2px] bg-lift-dark" />
                    <div className="absolute left-8 top-0 bottom-0 w-[2px] bg-lift-dark" />
                    <div className="absolute left-24 top-0 bottom-0 w-[2px] bg-lift-dark" />
                    <div className="absolute left-40 top-0 bottom-0 w-[2px] bg-lift-dark" />
                  </div>
                  {/* Location pulsing lime pin indicator */}
                  <div className="absolute top-10 left-20 z-10 flex items-center justify-center">
                    <span className="absolute h-6 w-6 rounded-full bg-lift-accent opacity-50 animate-ping" />
                    <MapPin className="h-5 w-5 text-lift-dark stroke-[2.5]" />
                  </div>
                  {/* Bottom details label */}
                  <div className="mt-auto z-10 flex justify-between items-center text-[9px] font-extrabold uppercase tracking-widest text-gray-400 font-mono">
                    <span>GPS Target</span>
                    <span>{selectedGymDetails.coords}</span>
                  </div>
                </div>
              </div>

              {/* Action buttons directly inside Drawer */}
              <div className="border-t border-gray-100 pt-5 mt-6 space-y-3">
                {selectedGymDetails.status === 'Active' ? (
                  <Button
                    variant="outline"
                    className="w-full text-amber-600 border-amber-200 hover:bg-amber-50"
                    onClick={() => handleUpdateStatus(selectedGymDetails.id, 'Suspended')}
                  >
                    Suspend Gym Location
                  </Button>
                ) : (
                  <Button
                    variant="outline"
                    className="w-full text-emerald-600 border-emerald-200 hover:bg-emerald-50"
                    onClick={() => handleUpdateStatus(selectedGymDetails.id, 'Active')}
                  >
                    Activate Gym Location
                  </Button>
                )}

                <Button
                  variant="danger"
                  className="w-full"
                  onClick={() => handleDeleteGym(selectedGymDetails.id)}
                >
                  Remove Gym
                </Button>
              </div>

            </div>

          </aside>
        </>
      )}

      {/* Add Gym Modal */}
      <Modal isOpen={showAddModal} onClose={() => setShowAddModal(false)} title="Register Gym Location Account" size="md">
        <form onSubmit={handleCreateGym} className="space-y-4">
          <Input
            label="Gym Club Name"
            type="text"
            required
            value={newGymName}
            onChange={(e) => setNewGymName(e.target.value)}
            placeholder="Peak Performance Club"
          />
          <Input
            label="Owner Name"
            type="text"
            required
            value={newGymOwner}
            onChange={(e) => setNewGymOwner(e.target.value)}
            placeholder="John Doe"
          />
          <Input
            label="City"
            type="text"
            required
            value={newGymCity}
            onChange={(e) => setNewGymCity(e.target.value)}
            placeholder="e.g. Miami"
          />
          <Input
            label="Gym Location Address"
            type="text"
            value={newGymAddress}
            onChange={(e) => setNewGymAddress(e.target.value)}
            placeholder="e.g. 1200 Brickell Ave"
          />
          <Input
            label="Contact Email"
            type="email"
            required
            value={newGymEmail}
            onChange={(e) => setNewGymEmail(e.target.value)}
            placeholder="contact@peakmiami.com"
          />
          <Input
            label="Phone Number"
            type="text"
            value={newGymPhone}
            onChange={(e) => setNewGymPhone(e.target.value)}
            placeholder="+1 (305) 555-8833"
          />
          <Input
            label="Operating Hours"
            type="text"
            value={newGymHours}
            onChange={(e) => setNewGymHours(e.target.value)}
            placeholder="e.g. Mon-Fri: 6AM - 10PM"
          />

          <div className="flex justify-end space-x-3 pt-4 border-t border-gray-100">
            <Button variant="outline" type="button" onClick={() => setShowAddModal(false)}>Cancel</Button>
            <Button variant="primary" type="submit">Submit Registration</Button>
          </div>
        </form>
      </Modal>

      {/* Edit Gym Modal */}
      <Modal isOpen={showEditModal} onClose={() => setShowEditModal(false)} title="Modify Gym Listing" size="md">
        {editGymTarget && (
          <form onSubmit={handleEditGym} className="space-y-4">
            <Input
              label="Gym Name"
              type="text"
              required
              value={editGymTarget.name}
              onChange={(e) => setEditGymTarget({ ...editGymTarget, name: e.target.value })}
            />
            <Input
              label="Owner Name"
              type="text"
              required
              value={editGymTarget.owner}
              onChange={(e) => setEditGymTarget({ ...editGymTarget, owner: e.target.value })}
            />
            <Input
              label="Operating City"
              type="text"
              required
              value={editGymTarget.city}
              onChange={(e) => setEditGymTarget({ ...editGymTarget, city: e.target.value })}
            />
            <Input
              label="Street Address"
              type="text"
              value={editGymTarget.address}
              onChange={(e) => setEditGymTarget({ ...editGymTarget, address: e.target.value })}
            />
            <Input
              label="Contact Email"
              type="email"
              required
              value={editGymTarget.email}
              onChange={(e) => setEditGymTarget({ ...editGymTarget, email: e.target.value })}
            />
            <Input
              label="Phone Contact"
              type="text"
              value={editGymTarget.phone}
              onChange={(e) => setEditGymTarget({ ...editGymTarget, phone: e.target.value })}
            />
            <Input
              label="Operating Hours"
              type="text"
              value={editGymTarget.hours}
              onChange={(e) => setEditGymTarget({ ...editGymTarget, hours: e.target.value })}
            />

            <div className="flex justify-end space-x-3 pt-4 border-t border-gray-100">
              <Button variant="outline" type="button" onClick={() => setShowEditModal(false)}>Cancel</Button>
              <Button variant="primary" type="submit">Save Changes</Button>
            </div>
          </form>
        )}
      </Modal>

    </div>
  );
};

export default GymManagement;