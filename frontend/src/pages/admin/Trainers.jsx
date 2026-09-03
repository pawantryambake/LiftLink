import React, { useState, useRef, useEffect } from 'react';
import { Button, Card, Table, Badge, SearchBar, EmptyState, Modal, Input } from '../../components/common';
import {
  UserCheck,
  ShieldCheck,
  ShieldAlert,
  Users,
  MoreVertical,
  Plus,
  Eye,
  Check,
  X,
  Trash2,
  AlertTriangle,
  ChevronLeft,
  ChevronRight,
  Flame,
  Award,
  Star,
  Mail,
  Smartphone,
  CheckCircle,
  FileText,
} from 'lucide-react';

import adminService from '../../services/adminService';

export const TrainerManagement = () => {
  // Mock & Real Data State Initialization
  const [trainersList, setTrainersList] = useState([
    { id: '1', name: 'Liam Carter', gymName: 'Iron Forge Club', specialization: 'Strength & Conditioning', experience: 8, rating: 4.9, status: 'Verified', logo: 'LC', email: 'liam@carterfit.com', phone: '+39 06 991122', certs: ['NASM-CPT', 'USA-W Weightlifting L1'], expertise: ['Olympic Lifts', 'Powerlifting', 'Core Stability'], clients: 24, regDate: '2026-01-12' },
    { id: '2', name: 'Mia Toretto', gymName: 'Gold\'s Venice', specialization: 'CrossFit & Calisthenics', experience: 6, rating: 4.8, status: 'Verified', logo: 'MT', email: 'mia@toretto.fit', phone: '+1 (310) 555-8844', certs: ['CrossFit Level 2 Coach', 'FMS Level 1 Mobility'], expertise: ['Gymnastics Strength', 'Cardio Conditioning'], clients: 32, regDate: '2026-03-20' },
    { id: '3', name: 'Sarah Jenkins', gymName: 'Peak Performance Miami', specialization: 'Yoga & Functional Mobility', experience: 4, rating: 4.7, status: 'Pending', logo: 'SJ', email: 'sarah@jenkinsyoga.com', phone: '+1 (305) 555-0011', certs: ['RYT 500 Yoga Teacher', 'Corrective Exercise Specialist'], expertise: ['Vinyasa Flow', 'Posture Correction', 'Flexibility'], clients: 12, regDate: '2026-07-28' },
    { id: '4', name: 'Marcus Aurelius', gymName: 'Iron Forge Club', specialization: 'Weight Loss & Hypertrophy', experience: 12, rating: 4.5, status: 'Suspended', logo: 'MA', email: 'marcus@aureliusfit.it', phone: '+39 06 887766', certs: ['ACE-CPT', 'FNS Nutritionist Certificate'], expertise: ['Body Recomposition', 'Meal Prep Strategies'], clients: 45, regDate: '2025-08-10' },
    { id: '5', name: 'Clara Oswald', gymName: 'Gold\'s Venice', specialization: 'Pilates & Barre Strength', experience: 5, rating: 4.9, status: 'Pending', logo: 'CO', email: 'clara@oswaldfit.com', phone: '+1 (310) 555-9080', certs: ['PMA Certified Pilates Coach', 'Barre Method Certificate'], expertise: ['Reformer Pilates', 'Muscular Endurance'], clients: 15, regDate: '2026-07-31' },
  ]);

  useEffect(() => {
    const fetchTrainers = async () => {
      try {
        const res = await adminService.getTrainers();
        if (res.success && res.data && res.data.length > 0) {
          const formatted = res.data.map(t => ({
            id: t._id,
            name: t.name,
            gymName: t.gym?.name || 'Verified Gym Network',
            specialization: t.specialization || 'Fitness & Conditioning',
            experience: t.experienceYears || 5,
            rating: t.rating || 4.9,
            status: t.isVerified ? 'Verified' : t.isSuspended ? 'Suspended' : 'Pending',
            logo: t.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2),
            email: t.email,
            phone: t.phone || 'N/A',
            certs: t.certifications || ['NASM-CPT', 'CPR/AED'],
            expertise: t.specializations || ['Strength Training', 'Bodybuilding'],
            clients: t.clientsCount || 18,
            regDate: t.createdAt ? new Date(t.createdAt).toISOString().split('T')[0] : '2026-01-01'
          }));
          setTrainersList(formatted);
        }
      } catch (err) {
        console.error('Failed to load trainers API, using demo register:', err);
      }
    };
    fetchTrainers();
  }, []);

  // UI Search & Filter States
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [gymFilter, setGymFilter] = useState('All');
  const [specFilter, setSpecFilter] = useState('All');
  const [sortBy, setSortBy] = useState('Newest');

  // Interactive state selectors
  const [selectedTrainerIds, setSelectedTrainerIds] = useState([]);
  const [activeActionMenuId, setActiveActionMenuId] = useState(null);
  const [selectedTrainerDetails, setSelectedTrainerDetails] = useState(null); // Details Side Drawer

  // Modal States
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editTrainerTarget, setEditTrainerTarget] = useState(null);

  // Form States for Registration
  const [newTrainerName, setNewTrainerName] = useState('');
  const [newTrainerGym, setNewTrainerGym] = useState('');
  const [newTrainerSpec, setNewTrainerSpec] = useState('');
  const [newTrainerExp, setNewTrainerExp] = useState('');
  const [newTrainerEmail, setNewTrainerEmail] = useState('');
  const [newTrainerPhone, setNewTrainerPhone] = useState('');
  const [newTrainerCerts, setNewTrainerCerts] = useState('');
  const [newTrainerExpertise, setNewTrainerExpertise] = useState('');

  const actionMenuRef = useRef(null);

  // Close menus on click outside
  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (actionMenuRef.current && !actionMenuRef.current.contains(e.target)) {
        setActiveActionMenuId(null);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  // Summary Cards Calculations
  const totalTrainers = trainersList.length;
  const verifiedTrainers = trainersList.filter(t => t.status === 'Verified').length;
  const pendingTrainers = trainersList.filter(t => t.status === 'Pending').length;
  const suspendedTrainers = trainersList.filter(t => t.status === 'Suspended').length;

  // Single updates handlers
  const handleUpdateStatus = (id, newStatus) => {
    setTrainersList(trainersList.map(t => t.id === id ? { ...t, status: newStatus } : t));
    if (selectedTrainerDetails?.id === id) {
      setSelectedTrainerDetails({ ...selectedTrainerDetails, status: newStatus });
    }
    setActiveActionMenuId(null);
  };

  const handleDeleteTrainer = (id) => {
    setTrainersList(trainersList.filter(t => t.id !== id));
    if (selectedTrainerDetails?.id === id) {
      setSelectedTrainerDetails(null);
    }
    setSelectedTrainerIds(selectedTrainerIds.filter(tId => tId !== id));
    setActiveActionMenuId(null);
  };

  // Checkbox table select toggles
  const handleToggleSelectAll = () => {
    if (selectedTrainerIds.length === filteredTrainers.length) {
      setSelectedTrainerIds([]);
    } else {
      setSelectedTrainerIds(filteredTrainers.map(t => t.id));
    }
  };

  const handleToggleSelectTrainer = (id) => {
    if (selectedTrainerIds.includes(id)) {
      setSelectedTrainerIds(selectedTrainerIds.filter(tId => tId !== id));
    } else {
      setSelectedTrainerIds([...selectedTrainerIds, id]);
    }
  };

  // Bulk Handlers
  const handleBulkStatusChange = (newStatus) => {
    setTrainersList(trainersList.map(t => selectedTrainerIds.includes(t.id) ? { ...t, status: newStatus } : t));
    setSelectedTrainerIds([]);
  };

  const handleBulkDelete = () => {
    setTrainersList(trainersList.filter(t => !selectedTrainerIds.includes(t.id)));
    setSelectedTrainerIds([]);
  };

  // Create Trainer Handler
  const handleCreateTrainer = (e) => {
    e.preventDefault();
    if (!newTrainerName || !newTrainerEmail) return;

    const newTrainer = {
      id: `trainer-${Math.random().toString(36).substring(2, 9)}`,
      name: newTrainerName,
      gymName: newTrainerGym || 'Independent Coach',
      specialization: newTrainerSpec || 'General Fitness',
      experience: parseInt(newTrainerExp) || 1,
      rating: 5.0, // initial review value
      status: 'Pending', // Awaiting document checks
      logo: newTrainerName.split(' ').map(t => t[0]).join('').toUpperCase().substring(0, 2),
      email: newTrainerEmail,
      phone: newTrainerPhone || 'N/A',
      certs: newTrainerCerts ? newTrainerCerts.split(',').map(c => c.trim()) : ['CPT Certificate'],
      expertise: newTrainerExpertise ? newTrainerExpertise.split(',').map(e => e.trim()) : ['Posture Correction'],
      clients: 0,
      regDate: new Date().toISOString().split('T')[0],
    };

    setTrainersList([newTrainer, ...trainersList]);
    setShowAddModal(false);

    // Reset forms
    setNewTrainerName('');
    setNewTrainerGym('');
    setNewTrainerSpec('');
    setNewTrainerExp('');
    setNewTrainerEmail('');
    setNewTrainerPhone('');
    setNewTrainerCerts('');
    setNewTrainerExpertise('');
  };

  // Edit Trainer Update Handler
  const handleEditTrainer = (e) => {
    e.preventDefault();
    if (!editTrainerTarget) return;

    setTrainersList(trainersList.map(t => t.id === editTrainerTarget.id ? editTrainerTarget : t));
    if (selectedTrainerDetails?.id === editTrainerTarget.id) {
      setSelectedTrainerDetails(editTrainerTarget);
    }
    setShowEditModal(false);
  };

  // Filter criteria options extractors
  const uniqueGyms = ['All', ...new Set(trainersList.map(t => t.gymName))];
  const uniqueSpecs = ['All', ...new Set(trainersList.map(t => t.specialization))];

  // Filtering & Sorting
  const filteredTrainers = trainersList
    .filter(t => {
      const matchesSearch = t.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            t.gymName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            t.specialization.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesStatus = statusFilter === 'All' || t.status === statusFilter;
      const matchesGym = gymFilter === 'All' || t.gymName === gymFilter;
      const matchesSpec = specFilter === 'All' || t.specialization === specFilter;

      return matchesSearch && matchesStatus && matchesGym && matchesSpec;
    })
    .sort((a, b) => {
      if (sortBy === 'Newest') return new Date(b.regDate) - new Date(a.regDate);
      if (sortBy === 'Experience') return b.experience - a.experience;
      if (sortBy === 'Rating') return b.rating - a.rating;
      return 0;
    });

  // Pending verification sub-list (only those whose status is 'Pending')
  const pendingAwaitingApproval = trainersList.filter(t => t.status === 'Pending');

  return (
    <div className="space-y-8 font-sans relative pb-12">
      
      {/* 1. Page Title & Subtitle */}
      <div className="flex flex-col justify-between border-b border-[#E5E5E5] pb-6 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-4xl font-extrabold tracking-wide text-lift-dark font-heading">
            Trainer Management
          </h2>
          <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mt-1">
            Manage, verify and monitor all trainers registered on the LiftLink platform.
          </p>
        </div>
        <div className="mt-4 sm:mt-0">
          <Button variant="primary" onClick={() => setShowAddModal(true)} className="flex items-center space-x-1.5 shadow-sm">
            <Plus className="h-4.5 w-4.5" />
            <span>Add Trainer</span>
          </Button>
        </div>
      </div>

      {/* 2. Summary Cards Grid */}
      <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
        {/* Card 1: Total Trainers */}
        <Card>
          <Card.Body className="p-5 flex items-center justify-between">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Total Trainers</p>
              <h3 className="text-3xl font-extrabold tracking-wider text-lift-dark font-heading mt-1">{totalTrainers}</h3>
            </div>
            <div className="border border-[#E5E5E5] p-2 bg-gray-50 text-lift-dark rounded-[8px]">
              <Users className="h-4.5 w-4.5" />
            </div>
          </Card.Body>
        </Card>

        {/* Card 2: Verified Trainers */}
        <Card>
          <Card.Body className="p-5 flex items-center justify-between">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Verified Trainers</p>
              <h3 className="text-3xl font-extrabold tracking-wider text-lift-dark font-heading mt-1">{verifiedTrainers}</h3>
            </div>
            <div className="border border-emerald-200 p-2 bg-emerald-50 text-emerald-600 rounded-[8px]">
              <UserCheck className="h-4.5 w-4.5" />
            </div>
          </Card.Body>
        </Card>

        {/* Card 3: Pending Verification */}
        <Card>
          <Card.Body className="p-5 flex items-center justify-between">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Pending Verification</p>
              <h3 className="text-3xl font-extrabold tracking-wider text-lift-dark font-heading mt-1">{pendingTrainers}</h3>
            </div>
            <div className="border border-amber-200 p-2 bg-amber-50 text-amber-600 rounded-[8px]">
              <AlertTriangle className="h-4.5 w-4.5" />
            </div>
          </Card.Body>
        </Card>

        {/* Card 4: Suspended Trainers */}
        <Card>
          <Card.Body className="p-5 flex items-center justify-between">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Suspended Trainers</p>
              <h3 className="text-3xl font-extrabold tracking-wider text-lift-dark font-heading mt-1">{suspendedTrainers}</h3>
            </div>
            <div className="border border-red-200 p-2 bg-red-50 text-red-500 rounded-[8px]">
              <ShieldAlert className="h-4.5 w-4.5" />
            </div>
          </Card.Body>
        </Card>
      </div>

      {/* 3. Pending Verification Highlight Cards Section */}
      {pendingAwaitingApproval.length > 0 && (
        <div className="border border-amber-200 bg-amber-50/20 p-6 rounded-[12px] space-y-4">
          <div className="flex items-center justify-between border-b border-amber-200/50 pb-3">
            <h3 className="text-2xl font-bold tracking-wider font-heading text-amber-800 uppercase flex items-center space-x-2">
              <AlertTriangle className="h-5 w-5 text-amber-500 flex-shrink-0" />
              <span>Coaches Awaiting Certification Checks</span>
            </h3>
            <span className="text-xs font-bold uppercase tracking-widest text-amber-700">
              {pendingTrainers} Requests
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {pendingAwaitingApproval.map(trainer => (
              <div key={trainer.id} className="border border-amber-200 bg-white p-5 rounded-[12px] shadow-sm flex flex-col justify-between">
                <div>
                  <div className="flex items-center space-x-3 mb-3">
                    <div className="flex h-10 w-10 items-center justify-center font-heading font-extrabold text-base border border-amber-200 bg-amber-50 text-amber-800 rounded-[8px]">
                      {trainer.logo}
                    </div>
                    <div>
                      <h4 className="font-bold text-lift-dark text-sm">{trainer.name}</h4>
                      <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mt-0.5">Submitted: {trainer.regDate}</p>
                    </div>
                  </div>
                  <div className="space-y-1.5 text-xs text-left mb-5">
                    <p className="text-gray-500"><strong className="font-bold text-lift-dark">Gym:</strong> {trainer.gymName}</p>
                    <p className="text-gray-500"><strong className="font-bold text-lift-dark">Specialization:</strong> {trainer.specialization}</p>
                    <p className="text-gray-500"><strong className="font-bold text-lift-dark">Experience:</strong> {trainer.experience} Years</p>
                  </div>
                </div>
                <div className="flex gap-2.5">
                  <Button
                    variant="primary"
                    size="sm"
                    className="w-full flex items-center justify-center space-x-1 border border-lift-dark/5"
                    onClick={() => handleUpdateStatus(trainer.id, 'Verified')}
                  >
                    <Check className="h-3.5 w-3.5" />
                    <span className="font-heading text-xs">Verify</span>
                  </Button>
                  <Button
                    variant="danger"
                    size="sm"
                    className="w-full flex items-center justify-center space-x-1"
                    onClick={() => handleUpdateStatus(trainer.id, 'Rejected')}
                  >
                    <X className="h-3.5 w-3.5" />
                    <span className="font-heading text-xs">Reject</span>
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 4. Top Toolbar Filters */}
      <div className="flex flex-wrap items-center gap-3.5 border border-[#E5E5E5] bg-white p-4 rounded-[12px] shadow-sm overflow-hidden">
        {/* Search */}
        <div className="flex-1 min-w-[240px]">
          <SearchBar
            value={searchQuery}
            onChange={setSearchQuery}
            placeholder="Search trainers by name, gym, or expertise..."
            className="shadow-none border border-[#E5E5E5]"
          />
        </div>

        {/* Filters Select Options Group */}
        <div className="flex flex-wrap items-center gap-4">
          {/* Filter by Status */}
          <div className="flex flex-row items-center gap-2">
            <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400 whitespace-nowrap">Status:</span>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="border border-[#E5E5E5] rounded-[8px] bg-white px-3 py-2 text-xs font-bold uppercase tracking-wider text-lift-dark focus:outline-none focus:border-lift-dark"
            >
              <option value="All">All Statuses</option>
              <option value="Verified">Verified</option>
              <option value="Pending">Pending</option>
              <option value="Suspended">Suspended</option>
            </select>
          </div>

          {/* Filter by Gym */}
          <div className="flex flex-row items-center gap-2">
            <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400 whitespace-nowrap">Gym:</span>
            <select
              value={gymFilter}
              onChange={(e) => setGymFilter(e.target.value)}
              className="border border-[#E5E5E5] rounded-[8px] bg-white px-3 py-2 text-xs font-bold uppercase tracking-wider text-lift-dark focus:outline-none focus:border-lift-dark font-sans"
            >
              {uniqueGyms.map(gym => (
                <option key={gym} value={gym}>{gym === 'All' ? 'All Gyms' : gym}</option>
              ))}
            </select>
          </div>

          {/* Filter by Specialization */}
          <div className="flex flex-row items-center gap-2">
            <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400 whitespace-nowrap">Specialty:</span>
            <select
              value={specFilter}
              onChange={(e) => setSpecFilter(e.target.value)}
              className="border border-[#E5E5E5] rounded-[8px] bg-white px-3 py-2 text-xs font-bold uppercase tracking-wider text-lift-dark focus:outline-none focus:border-lift-dark"
            >
              {uniqueSpecs.map(spec => (
                <option key={spec} value={spec}>{spec === 'All' ? 'All Specialties' : spec}</option>
              ))}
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
              <option value="Experience">Experience</option>
              <option value="Rating">Rating</option>
            </select>
          </div>
        </div>
      </div>

      {/* Bulk Action Controls */}
      {selectedTrainerIds.length > 0 && (
        <div className="flex flex-col items-center justify-between border-2 border-lift-dark bg-lift-accent/15 p-4 rounded-[12px] sm:flex-row gap-4 animate-in fade-in zoom-in-95">
          <span className="text-xs font-bold uppercase tracking-wider text-lift-dark">
            Selected <strong className="font-extrabold">{selectedTrainerIds.length}</strong> trainers for bulk action
          </span>
          <div className="flex items-center space-x-3">
            <Button variant="outline" size="sm" onClick={() => handleBulkStatusChange('Verified')} className="px-4 py-1.5 text-xs font-heading">
              Bulk Verify
            </Button>
            <Button variant="outline" size="sm" onClick={() => handleBulkStatusChange('Suspended')} className="px-4 py-1.5 text-xs font-heading">
              Bulk Suspend
            </Button>
            <Button variant="danger" size="sm" onClick={handleBulkDelete} className="px-4 py-1.5 text-xs font-heading">
              Bulk Delete
            </Button>
            <button onClick={() => setSelectedTrainerIds([])} className="text-lift-dark/50 hover:text-lift-dark ml-2">
              <X className="h-4.5 w-4.5" />
            </button>
          </div>
        </div>
      )}

      {/* 5. Main Listing Table */}
      {filteredTrainers.length > 0 ? (
        <div className="border border-[#E5E5E5] bg-white rounded-[12px] shadow-sm overflow-hidden">
          <Table>
            <Table.Header>
              <Table.Row>
                <Table.HeaderCell className="w-12">
                  <input
                    type="checkbox"
                    checked={selectedTrainerIds.length === filteredTrainers.length && filteredTrainers.length > 0}
                    onChange={handleToggleSelectAll}
                    className="h-4 w-4 border border-[#E5E5E5] rounded-[4px] accent-lift-dark cursor-pointer"
                  />
                </Table.HeaderCell>
                <Table.HeaderCell>Trainer Info</Table.HeaderCell>
                <Table.HeaderCell>Assigned Gym</Table.HeaderCell>
                <Table.HeaderCell>Specialization</Table.HeaderCell>
                <Table.HeaderCell>Experience</Table.HeaderCell>
                <Table.HeaderCell>Rating</Table.HeaderCell>
                <Table.HeaderCell>Verification Status</Table.HeaderCell>
                <Table.HeaderCell align="right">Actions</Table.HeaderCell>
              </Table.Row>
            </Table.Header>
            <Table.Body>
              {filteredTrainers.map((trainer) => {
                const isSelected = selectedTrainerIds.includes(trainer.id);
                return (
                  <Table.Row key={trainer.id} className={isSelected ? 'bg-gray-50/50' : ''}>
                    {/* Checkbox */}
                    <Table.Cell>
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() => handleToggleSelectTrainer(trainer.id)}
                        className="h-4 w-4 border border-[#E5E5E5] rounded-[4px] accent-lift-dark cursor-pointer"
                      />
                    </Table.Cell>
                    {/* Profile Initials + Email Info */}
                    <Table.Cell>
                      <div className="flex items-center space-x-3.5">
                        <div className="flex h-9 w-9 items-center justify-center font-heading font-extrabold text-sm border border-[#FF6B35]/20 bg-[#FF6B35] text-white rounded-[8px]">
                          {trainer.logo}
                        </div>
                        <div>
                          <p className="font-bold text-lift-dark">{trainer.name}</p>
                          <p className="text-xs text-gray-400 font-light mt-0.5">{trainer.email}</p>
                        </div>
                      </div>
                    </Table.Cell>
                    {/* Assigned Gym */}
                    <Table.Cell className="font-semibold text-lift-dark">{trainer.gymName}</Table.Cell>
                    {/* Specialization */}
                    <Table.Cell className="font-medium text-gray-600">{trainer.specialization}</Table.Cell>
                    {/* Experience (Years) */}
                    <Table.Cell className="text-gray-500 font-semibold">{trainer.experience} Years</Table.Cell>
                    {/* Client Rating */}
                    <Table.Cell>
                      <div className="flex items-center space-x-1 font-bold text-xs">
                        <Star className="h-3.5 w-3.5 fill-amber-400 stroke-amber-400" />
                        <span>{trainer.rating.toFixed(1)}</span>
                      </div>
                    </Table.Cell>
                    {/* Status Badge */}
                    <Table.Cell>
                      <Badge variant={
                        trainer.status === 'Verified' ? 'success' :
                        trainer.status === 'Pending' ? 'warning' : 'error'
                      }>
                        {trainer.status}
                      </Badge>
                    </Table.Cell>
                    {/* Actions Dropdown Trigger */}
                    <Table.Cell align="right" className="relative">
                      <button
                        onClick={() => setActiveActionMenuId(activeActionMenuId === trainer.id ? null : trainer.id)}
                        className="border border-[#E5E5E5] p-1.5 hover:bg-gray-50 rounded-[8px]"
                      >
                        <MoreVertical className="h-4 w-4 text-gray-500" />
                      </button>

                      {/* Dropdown popup overlay options */}
                      {activeActionMenuId === trainer.id && (
                        <div
                          ref={actionMenuRef}
                          className="absolute right-6 mt-1 w-44 border border-[#E5E5E5] bg-white py-1.5 shadow-xl rounded-[12px] z-20 text-left animate-in fade-in slide-in-from-top-1"
                        >
                          {/* View Profile */}
                          <button
                            onClick={() => {
                              setSelectedTrainerDetails(trainer);
                              setActiveActionMenuId(null);
                            }}
                            className="flex w-full items-center px-4 py-2 text-xs font-bold uppercase tracking-wider text-lift-dark hover:bg-gray-50"
                          >
                            <Eye className="mr-2 h-3.5 w-3.5 text-gray-400" />
                            <span>View Profile</span>
                          </button>
                          {/* Edit */}
                          <button
                            onClick={() => {
                              setEditTrainerTarget(trainer);
                              setShowEditModal(true);
                              setActiveActionMenuId(null);
                            }}
                            className="flex w-full items-center px-4 py-2 text-xs font-bold uppercase tracking-wider text-lift-dark hover:bg-gray-50"
                          >
                            <FileText className="mr-2 h-3.5 w-3.5 text-gray-400" />
                            <span>Edit Trainer</span>
                          </button>
                          {/* Verify */}
                          {trainer.status !== 'Verified' && (
                            <button
                              onClick={() => handleUpdateStatus(trainer.id, 'Verified')}
                              className="flex w-full items-center px-4 py-2 text-xs font-bold uppercase tracking-wider text-emerald-600 hover:bg-gray-50 border-t border-gray-100 pt-1"
                            >
                              <ShieldCheck className="mr-2 h-3.5 w-3.5 text-emerald-500" />
                              <span>Verify Coach</span>
                            </button>
                          )}
                          {/* Suspend / Reactivate */}
                          {trainer.status === 'Verified' ? (
                            <button
                              onClick={() => handleUpdateStatus(trainer.id, 'Suspended')}
                              className="flex w-full items-center px-4 py-2 text-xs font-bold uppercase tracking-wider text-amber-600 hover:bg-gray-50"
                            >
                              <ShieldAlert className="mr-2 h-3.5 w-3.5 text-amber-500" />
                              <span>Suspend</span>
                            </button>
                          ) : (
                            trainer.status === 'Suspended' && (
                              <button
                                onClick={() => handleUpdateStatus(trainer.id, 'Verified')}
                                className="flex w-full items-center px-4 py-2 text-xs font-bold uppercase tracking-wider text-emerald-600 hover:bg-gray-50"
                              >
                                <UserCheck className="mr-2 h-3.5 w-3.5 text-emerald-500" />
                                <span>Reactivate</span>
                              </button>
                            )
                          )}
                          {/* Delete */}
                          <button
                            onClick={() => handleDeleteTrainer(trainer.id)}
                            className="flex w-full items-center px-4 py-2 text-xs font-bold uppercase tracking-wider text-red-600 hover:bg-red-50 border-t border-gray-100 mt-1 pt-2"
                          >
                            <Trash2 className="mr-2 h-3.5 w-3.5 text-red-500" />
                            <span>Delete</span>
                          </button>
                        </div>
                      )}
                    </Table.Cell>
                  </Table.Row>
                );
              })}
            </Table.Body>
          </Table>

          {/* Pagination */}
          <div className="flex items-center justify-between border-t border-[#E5E5E5] px-6 py-4 bg-gray-50/20">
            <span className="text-xs font-medium text-gray-500">
              Showing <strong className="text-lift-dark">{filteredTrainers.length}</strong> of {totalTrainers} trainers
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
        /* Empty State */
        <EmptyState
          title="No Trainers Discovered"
          description="We couldn't find any registered fitness coaches matching your criteria. Try adjusting your search filters."
          actionLabel="Clear Filters"
          onActionClick={() => {
            setSearchQuery('');
            setStatusFilter('All');
            setGymFilter('All');
            setSpecFilter('All');
          }}
        />
      )}

      {/* 6. TRAINER DETAILS DRAWER */}
      {selectedTrainerDetails && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 z-40 bg-lift-dark/30 backdrop-blur-sm"
            onClick={() => setSelectedTrainerDetails(null)}
          />
          {/* Drawer Panel */}
          <aside className="fixed inset-y-0 right-0 z-50 w-full max-w-sm border-l border-[#E5E5E5] bg-white p-6 shadow-2xl overflow-y-auto animate-in slide-in-from-right duration-200">
            
            {/* Header close trigger */}
            <div className="flex items-center justify-between border-b border-[#E5E5E5] pb-4 mb-6">
              <h3 className="text-2xl font-heading tracking-widest text-lift-dark uppercase">
                Trainer Credentials Profile
              </h3>
              <button
                onClick={() => setSelectedTrainerDetails(null)}
                className="border border-[#E5E5E5] p-1.5 rounded-[8px] text-lift-dark/50 hover:text-lift-dark hover:bg-gray-50"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Profile Avatar Card */}
            <div className="flex flex-col items-center text-center pb-6 border-b border-gray-100 mb-6">
              <div className="flex h-20 w-20 items-center justify-center font-heading font-extrabold text-3xl border-2 border-[#FF6B35]/20 bg-[#FF6B35] text-white rounded-[16px] mb-3">
                {selectedTrainerDetails.logo}
              </div>
              <h4 className="text-xl font-bold text-lift-dark">{selectedTrainerDetails.name}</h4>
              <p className="text-xs text-gray-400 font-light mt-0.5">Gym: {selectedTrainerDetails.gymName}</p>
              
              <div className="mt-4 flex items-center space-x-2.5">
                <Badge variant={
                  selectedTrainerDetails.status === 'Verified' ? 'success' :
                  selectedTrainerDetails.status === 'Pending' ? 'warning' : 'error'
                }>
                  {selectedTrainerDetails.status}
                </Badge>
                <div className="flex items-center space-x-1 font-bold text-xs bg-gray-50 border border-[#E5E5E5] px-2.5 py-0.5 rounded-[6px]">
                  <Star className="h-3.5 w-3.5 fill-amber-400 stroke-amber-400" />
                  <span>{selectedTrainerDetails.rating.toFixed(1)} Rating</span>
                </div>
              </div>
            </div>

            {/* Specifications Lists */}
            <div className="space-y-5 text-left text-xs font-sans text-lift-dark">
              
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Assigned Gym Location</p>
                <p className="font-semibold mt-1 text-sm">{selectedTrainerDetails.gymName}</p>
              </div>

              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Contact Details</p>
                <div className="mt-1 space-y-1 text-sm font-semibold">
                  <p className="flex items-center">
                    <Mail className="h-4 w-4 text-gray-400 mr-1.5 flex-shrink-0" />
                    <span>{selectedTrainerDetails.email}</span>
                  </p>
                  <p className="flex items-center">
                    <Smartphone className="h-4 w-4 text-gray-400 mr-1.5 flex-shrink-0" />
                    <span>{selectedTrainerDetails.phone}</span>
                  </p>
                </div>
              </div>

              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Certifications & Licenses</p>
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {selectedTrainerDetails.certs.map((c, i) => (
                    <span key={i} className="bg-gray-100 text-lift-dark border border-[#E5E5E5] px-2.5 py-1 text-[10px] font-semibold rounded-[6px] tracking-wide">
                      {c}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Areas of Expertise</p>
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {selectedTrainerDetails.expertise.map((e, i) => (
                    <span key={i} className="bg-gray-100 text-lift-dark border border-[#E5E5E5] px-2.5 py-1 text-[10px] font-semibold rounded-[6px] tracking-wide">
                      {e}
                    </span>
                  ))}
                </div>
              </div>

              {/* Clients Summary Telemetry */}
              <div className="grid grid-cols-2 gap-4 border-t border-b border-gray-100 py-4">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Experience</p>
                  <p className="text-xl font-heading tracking-widest text-lift-dark mt-0.5">{selectedTrainerDetails.experience} Years</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Active Clients</p>
                  <p className="text-xl font-heading tracking-widest text-lift-dark mt-0.5">{selectedTrainerDetails.clients} Members</p>
                </div>
              </div>

              {/* Status Action Buttons directly inside Drawer */}
              <div className="border-t border-gray-100 pt-5 mt-6 space-y-3">
                {selectedTrainerDetails.status === 'Pending' && (
                  <div className="flex gap-2.5">
                    <Button
                      variant="primary"
                      className="w-full flex items-center justify-center space-x-1"
                      onClick={() => handleUpdateStatus(selectedTrainerDetails.id, 'Verified')}
                    >
                      <Check className="h-3.5 w-3.5" />
                      <span>Verify Coach</span>
                    </Button>
                    <Button
                      variant="outline"
                      className="w-full text-red-600 border-red-200 hover:bg-red-50"
                      onClick={() => handleUpdateStatus(selectedTrainerDetails.id, 'Rejected')}
                    >
                      Reject
                    </Button>
                  </div>
                )}

                {selectedTrainerDetails.status === 'Verified' && (
                  <Button
                    variant="outline"
                    className="w-full text-amber-600 border-amber-200 hover:bg-amber-50"
                    onClick={() => handleUpdateStatus(selectedTrainerDetails.id, 'Suspended')}
                  >
                    Suspend Coach Listing
                  </Button>
                )}

                {selectedTrainerDetails.status === 'Suspended' && (
                  <Button
                    variant="outline"
                    className="w-full text-emerald-600 border-emerald-200 hover:bg-emerald-50"
                    onClick={() => handleUpdateStatus(selectedTrainerDetails.id, 'Verified')}
                  >
                    Reactivate Account
                  </Button>
                )}

                <Button
                  variant="danger"
                  className="w-full"
                  onClick={() => handleDeleteTrainer(selectedTrainerDetails.id)}
                >
                  Delete Profile
                </Button>
              </div>

            </div>

          </aside>
        </>
      )}

      {/* Add Trainer Modal */}
      <Modal isOpen={showAddModal} onClose={() => setShowAddModal(false)} title="Register Platform Fitness Coach" size="md">
        <form onSubmit={handleCreateTrainer} className="space-y-4">
          <Input
            label="Trainer Full Name"
            type="text"
            required
            value={newTrainerName}
            onChange={(e) => setNewTrainerName(e.target.value)}
            placeholder="Liam Carter"
          />
          <Input
            label="Assigned Gym Club"
            type="text"
            value={newTrainerGym}
            onChange={(e) => setNewTrainerGym(e.target.value)}
            placeholder="e.g. Iron Forge Club"
          />
          <Input
            label="Specialization Tier"
            type="text"
            value={newTrainerSpec}
            onChange={(e) => setNewTrainerSpec(e.target.value)}
            placeholder="e.g. Strength & Conditioning"
          />
          <Input
            label="Years of Experience"
            type="number"
            value={newTrainerExp}
            onChange={(e) => setNewTrainerExp(e.target.value)}
            placeholder="e.g. 8"
          />
          <Input
            label="Email Address"
            type="email"
            required
            value={newTrainerEmail}
            onChange={(e) => setNewTrainerEmail(e.target.value)}
            placeholder="liam@carterfit.com"
          />
          <Input
            label="Phone Contact"
            type="text"
            value={newTrainerPhone}
            onChange={(e) => setNewTrainerPhone(e.target.value)}
            placeholder="e.g. +39 06 991122"
          />
          <Input
            label="Certifications (Comma Separated)"
            type="text"
            value={newTrainerCerts}
            onChange={(e) => setNewTrainerCerts(e.target.value)}
            placeholder="e.g. NASM-CPT, USA-W Weightlifting L1"
          />
          <Input
            label="Expertise Areas (Comma Separated)"
            type="text"
            value={newTrainerExpertise}
            onChange={(e) => setNewTrainerExpertise(e.target.value)}
            placeholder="e.g. Olympic Lifts, Powerlifting, Mobility"
          />

          <div className="flex justify-end space-x-3 pt-4 border-t border-gray-100">
            <Button variant="outline" type="button" onClick={() => setShowAddModal(false)}>Cancel</Button>
            <Button variant="primary" type="submit">Submit Registration</Button>
          </div>
        </form>
      </Modal>

      {/* Edit Trainer Modal */}
      <Modal isOpen={showEditModal} onClose={() => setShowEditModal(false)} title="Modify Trainer Records" size="md">
        {editTrainerTarget && (
          <form onSubmit={handleEditTrainer} className="space-y-4">
            <Input
              label="Trainer Name"
              type="text"
              required
              value={editTrainerTarget.name}
              onChange={(e) => setEditTrainerTarget({ ...editTrainerTarget, name: e.target.value })}
            />
            <Input
              label="Assigned Gym"
              type="text"
              value={editTrainerTarget.gymName}
              onChange={(e) => setEditTrainerTarget({ ...editTrainerTarget, gymName: e.target.value })}
            />
            <Input
              label="Specialization"
              type="text"
              value={editTrainerTarget.specialization}
              onChange={(e) => setEditTrainerTarget({ ...editTrainerTarget, specialization: e.target.value })}
            />
            <Input
              label="Experience (Years)"
              type="number"
              value={editTrainerTarget.experience}
              onChange={(e) => setEditTrainerTarget({ ...editTrainerTarget, experience: parseInt(e.target.value) || 0 })}
            />
            <Input
              label="Contact Email"
              type="email"
              required
              value={editTrainerTarget.email}
              onChange={(e) => setEditTrainerTarget({ ...editTrainerTarget, email: e.target.value })}
            />
            <Input
              label="Phone Number"
              type="text"
              value={editTrainerTarget.phone}
              onChange={(e) => setEditTrainerTarget({ ...editTrainerTarget, phone: e.target.value })}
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

export default TrainerManagement;