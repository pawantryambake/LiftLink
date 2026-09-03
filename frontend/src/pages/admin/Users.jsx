import React, { useState, useRef, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Button, Card, Table, Badge, SearchBar, EmptyState, Modal, Input } from '../../components/common';
import adminService from '../../services/adminService';
import {
  Users as UsersIcon,
  UserCheck,
  UserX,
  Award,
  MoreVertical,
  Plus,
  Eye,
  Edit2,
  Trash2,
  ChevronLeft,
  ChevronRight,
  X,
  CheckCircle
} from 'lucide-react';

export const UsersManagement = () => {
  const location = useLocation();

  // Initial Default Users Data (Fallback for Preview/Empty DB)
  const defaultUsers = [
    { id: '1', name: 'Alex Johnson', email: 'alex.j@gmail.com', phone: '+1 (555) 234-5678', membership: 'Premium', partner: 'Siddharth V.', status: 'Active', regDate: '2026-02-14', avatar: 'AJ', fitnessGoal: 'Hypertrophy & Strength', preferredGym: 'Gold\'s Venice', workoutHistory: '16 workouts logged this month' },
    { id: '2', name: 'Sophia Martinez', email: 'sophia.m@outlook.com', phone: '+1 (555) 876-5432', membership: 'Basic', partner: 'Elena R.', status: 'Active', regDate: '2026-03-01', avatar: 'SM', fitnessGoal: 'Fat Loss & Endurance', preferredGym: 'Iron Forge Club', workoutHistory: '12 workouts logged this month' },
    { id: '3', name: 'David Kim', email: 'dkim99@yahoo.com', phone: '+1 (555) 345-6789', membership: 'Free', partner: 'None', status: 'Suspended', regDate: '2026-01-20', avatar: 'DK', fitnessGoal: 'General Fitness', preferredGym: 'Peak Performance Miami', workoutHistory: '2 workouts logged this month' },
    { id: '4', name: 'Emma Watson', email: 'emma.w@fitlife.org', phone: '+1 (555) 987-6543', membership: 'Premium', partner: 'Marcus A.', status: 'Active', regDate: '2026-04-10', avatar: 'EW', fitnessGoal: 'Powerlifting & PRs', preferredGym: 'Iron Forge Club', workoutHistory: '22 workouts logged this month' },
    { id: '5', name: 'Lucas Rossi', email: 'lucas.rossi@fit.it', phone: '+39 06 778899', membership: 'Basic', partner: 'None', status: 'Active', regDate: '2026-05-18', avatar: 'LR', fitnessGoal: 'Mobility & Conditioning', preferredGym: 'Iron Core Fitness', workoutHistory: '8 workouts logged this month' },
  ];

  // Data State
  const [usersList, setUsersList] = useState(defaultUsers);
  const [loading, setLoading] = useState(true);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const res = await adminService.getUsers({ role: 'user' });
      if (res.success && res.data && res.data.length > 0) {
        const formatted = res.data.map((u) => ({
          id: u._id,
          name: u.name,
          email: u.email,
          phone: u.phone || 'N/A',
          membership: u.membershipTier || 'Basic',
          partner: u.partner?.name || 'None',
          status: u.isActive !== false ? 'Active' : 'Suspended',
          regDate: u.createdAt ? new Date(u.createdAt).toISOString().split('T')[0] : '2026-01-01',
          avatar: u.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2),
          fitnessGoal: u.fitnessGoals?.join(', ') || 'Fitness & Health',
          preferredGym: u.gym?.name || 'General Gym',
          workoutHistory: 'Active Member',
        }));
        setUsersList(formatted);
      }
    } catch (err) {
      console.error('Failed to fetch users, utilizing demo register:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // UI Control States
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [membershipFilter, setMembershipFilter] = useState('All');
  const [sortBy, setSortBy] = useState('Newest');
  
  // Selection & Actions State
  const [selectedUserIds, setSelectedUserIds] = useState([]);
  const [activeActionMenuId, setActiveActionMenuId] = useState(null);
  const [selectedUserProfile, setSelectedUserProfile] = useState(null); // Side Drawer target
  
  // Modal States
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editUserTarget, setEditUserTarget] = useState(null);

  useEffect(() => {
    if (location.state?.openAddUser) {
      setShowAddModal(true);
    }
  }, [location.state]);

  // New User Form States
  const [newUserName, setNewUserName] = useState('');
  const [newUserEmail, setNewUserEmail] = useState('');
  const [newUserPhone, setNewUserPhone] = useState('');
  const [newUserMembership, setNewUserMembership] = useState('Free');
  const [newUserGoal, setNewUserGoal] = useState('');
  const [newUserGym, setNewUserGym] = useState('');

  const actionMenuRef = useRef(null);

  // Close actions dropdown on click outside
  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (actionMenuRef.current && !actionMenuRef.current.contains(e.target)) {
        setActiveActionMenuId(null);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  // Total Statistics Calculations
  const totalUsers = usersList.length;
  const activeUsers = usersList.filter(u => u.status === 'Active').length;
  const suspendedUsers = usersList.filter(u => u.status === 'Suspended').length;
  const premiumMembers = usersList.filter(u => u.membership === 'Premium').length;

  // Handler Functions
  const handleToggleSelectAll = () => {
    if (selectedUserIds.length === filteredUsers.length) {
      setSelectedUserIds([]);
    } else {
      setSelectedUserIds(filteredUsers.map(u => u.id));
    }
  };

  const handleToggleSelectUser = (id) => {
    if (selectedUserIds.includes(id)) {
      setSelectedUserIds(selectedUserIds.filter(userId => userId !== id));
    } else {
      setSelectedUserIds([...selectedUserIds, id]);
    }
  };

  // Status Action Shifters
  const handleUpdateStatus = (id, newStatus) => {
    setUsersList(usersList.map(u => u.id === id ? { ...u, status: newStatus } : u));
    if (selectedUserProfile?.id === id) {
      setSelectedUserProfile({ ...selectedUserProfile, status: newStatus });
    }
    setActiveActionMenuId(null);
  };

  const handleDeleteUser = (id) => {
    setUsersList(usersList.filter(u => u.id !== id));
    if (selectedUserProfile?.id === id) {
      setSelectedUserProfile(null);
    }
    setSelectedUserIds(selectedUserIds.filter(userId => userId !== id));
    setActiveActionMenuId(null);
  };

  // Bulk Handlers
  const handleBulkStatusChange = (newStatus) => {
    setUsersList(usersList.map(u => selectedUserIds.includes(u.id) ? { ...u, status: newStatus } : u));
    setSelectedUserIds([]);
  };

  const handleBulkDelete = () => {
    setUsersList(usersList.filter(u => !selectedUserIds.includes(u.id)));
    setSelectedUserIds([]);
  };

  // Create User Handler
  const handleCreateUser = (e) => {
    e.preventDefault();
    if (!newUserName || !newUserEmail) return;

    const newUser = {
      id: `user-${Math.random().toString(36).substring(2, 9)}`,
      name: newUserName,
      email: newUserEmail,
      phone: newUserPhone || 'N/A',
      membership: newUserMembership,
      partner: 'None',
      status: 'Active',
      regDate: new Date().toISOString().split('T')[0],
      avatar: newUserName.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2),
      fitnessGoal: newUserGoal || 'General Fitness',
      preferredGym: newUserGym || 'None Preferred',
      workoutHistory: '0 workouts logged this month',
    };

    setUsersList([newUser, ...usersList]);
    setShowAddModal(false);
    
    // Clear forms
    setNewUserName('');
    setNewUserEmail('');
    setNewUserPhone('');
    setNewUserGoal('');
    setNewUserGym('');
  };

  // Edit User Handler
  const handleEditUser = (e) => {
    e.preventDefault();
    if (!editUserTarget) return;

    setUsersList(usersList.map(u => u.id === editUserTarget.id ? editUserTarget : u));
    if (selectedUserProfile?.id === editUserTarget.id) {
      setSelectedUserProfile(editUserTarget);
    }
    setShowEditModal(false);
  };

  // Filtering & Sorting Operations
  const filteredUsers = usersList
    .filter(u => {
      const matchesSearch = u.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            u.email.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesStatus = statusFilter === 'All' || u.status === statusFilter;
      const matchesMembership = membershipFilter === 'All' || u.membership === membershipFilter;

      return matchesSearch && matchesStatus && matchesMembership;
    })
    .sort((a, b) => {
      if (sortBy === 'Newest') return new Date(b.regDate) - new Date(a.regDate);
      if (sortBy === 'Name') return a.name.localeCompare(b.name);
      return 0;
    });

  return (
    <div className="space-y-8 font-sans relative pb-12">
      
      {/* 1. Page Title & Subtitle */}
      <div className="flex flex-col justify-between border-b border-[#E5E5E5] pb-6 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-4xl font-extrabold tracking-wide text-lift-dark font-heading">
            User Management
          </h2>
          <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mt-1">
            Manage all registered LiftLink users from one secure interface.
          </p>
        </div>
        <div className="mt-4 sm:mt-0">
          <Button variant="primary" onClick={() => setShowAddModal(true)} className="flex items-center space-x-1.5 shadow-sm">
            <Plus className="h-4.5 w-4.5" />
            <span>Add User</span>
          </Button>
        </div>
      </div>

      {/* 2. Statistics Grid (4 Cards) */}
      <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
        {/* Card 1: Total Users */}
        <Card>
          <Card.Body className="p-5 flex items-center justify-between">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Total Users</p>
              <h3 className="text-3xl font-extrabold tracking-wider text-lift-dark font-heading mt-1">{totalUsers}</h3>
            </div>
            <div className="border border-[#E5E5E5] p-2 bg-gray-50 text-lift-dark rounded-[8px]">
              <UsersIcon className="h-4.5 w-4.5" />
            </div>
          </Card.Body>
        </Card>

        {/* Card 2: Active Users */}
        <Card>
          <Card.Body className="p-5 flex items-center justify-between">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Active Users</p>
              <h3 className="text-3xl font-extrabold tracking-wider text-lift-dark font-heading mt-1">{activeUsers}</h3>
            </div>
            <div className="border border-emerald-200 p-2 bg-emerald-50 text-emerald-600 rounded-[8px]">
              <UserCheck className="h-4.5 w-4.5" />
            </div>
          </Card.Body>
        </Card>

        {/* Card 3: Suspended Users */}
        <Card>
          <Card.Body className="p-5 flex items-center justify-between">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Suspended Users</p>
              <h3 className="text-3xl font-extrabold tracking-wider text-lift-dark font-heading mt-1">{suspendedUsers}</h3>
            </div>
            <div className="border border-red-200 p-2 bg-red-50 text-red-500 rounded-[8px]">
              <UserX className="h-4.5 w-4.5" />
            </div>
          </Card.Body>
        </Card>

        {/* Card 4: Premium Members */}
        <Card>
          <Card.Body className="p-5 flex items-center justify-between">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Premium Members</p>
              <h3 className="text-3xl font-extrabold tracking-wider text-lift-dark font-heading mt-1">{premiumMembers}</h3>
            </div>
            <div className="border border-lift-accent/30 p-2 bg-lift-accent/10 text-lift-dark rounded-[8px]">
              <Award className="h-4.5 w-4.5" />
            </div>
          </Card.Body>
        </Card>
      </div>

      {/* 3. Top Toolbar */}
      <div className="flex flex-wrap items-center gap-3.5 border border-[#E5E5E5] bg-white p-4 rounded-[12px] shadow-sm overflow-hidden">
        {/* Search */}
        <div className="flex-1 min-w-[240px]">
          <SearchBar
            value={searchQuery}
            onChange={setSearchQuery}
            placeholder="Search users by name or email..."
            className="shadow-none border border-[#E5E5E5]"
          />
        </div>
        {/* Filter by Status */}
        <div className="flex flex-row items-center gap-2">
          <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400 whitespace-nowrap">Status:</span>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="border border-[#E5E5E5] rounded-[8px] bg-white px-3 py-2 text-xs font-bold uppercase tracking-wider text-lift-dark focus:outline-none focus:border-lift-dark"
          >
            <option value="All">All Statuses</option>
            <option value="Active">Active</option>
            <option value="Suspended">Suspended</option>
            <option value="Pending">Pending</option>
          </select>
        </div>
        {/* Filter by Membership */}
        <div className="flex flex-row items-center gap-2">
          <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400 whitespace-nowrap">Tier:</span>
          <select
            value={membershipFilter}
            onChange={(e) => setMembershipFilter(e.target.value)}
            className="border border-[#E5E5E5] rounded-[8px] bg-white px-3 py-2 text-xs font-bold uppercase tracking-wider text-lift-dark focus:outline-none focus:border-lift-dark"
          >
            <option value="All">All Tiers</option>
            <option value="Premium">Premium</option>
            <option value="Basic">Basic</option>
            <option value="Free">Free</option>
          </select>
        </div>
        {/* Sort order */}
        <div className="flex flex-row items-center gap-2">
          <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400 whitespace-nowrap">Sort:</span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="border border-[#E5E5E5] rounded-[8px] bg-white px-3 py-2 text-xs font-bold uppercase tracking-wider text-lift-dark focus:outline-none focus:border-lift-dark"
          >
            <option value="Newest">Newest</option>
            <option value="Name">Name</option>
          </select>
        </div>
      </div>

      {/* Bulk Action Controls */}
      {selectedUserIds.length > 0 && (
        <div className="flex flex-col items-center justify-between border-2 border-lift-dark bg-lift-accent/15 p-4 rounded-[12px] sm:flex-row gap-4 animate-in fade-in zoom-in-95">
          <span className="text-xs font-bold uppercase tracking-wider text-lift-dark">
            Selected <strong className="font-extrabold">{selectedUserIds.length}</strong> users for bulk action
          </span>
          <div className="flex items-center space-x-3">
            <Button variant="outline" size="sm" onClick={() => handleBulkStatusChange('Active')} className="px-4 py-1.5 text-xs font-heading">
              Bulk Activate
            </Button>
            <Button variant="outline" size="sm" onClick={() => handleBulkStatusChange('Suspended')} className="px-4 py-1.5 text-xs font-heading">
              Bulk Suspend
            </Button>
            <Button variant="danger" size="sm" onClick={handleBulkDelete} className="px-4 py-1.5 text-xs font-heading">
              Bulk Delete
            </Button>
            <button onClick={() => setSelectedUserIds([])} className="text-lift-dark/50 hover:text-lift-dark ml-2">
              <X className="h-4.5 w-4.5" />
            </button>
          </div>
        </div>
      )}

      {/* 4. Main User Table */}
      {filteredUsers.length > 0 ? (
        <div className="border border-[#E5E5E5] bg-white rounded-[12px] shadow-sm overflow-hidden">
          <Table>
            <Table.Header>
              <Table.Row>
                <Table.HeaderCell className="w-12">
                  <input
                    type="checkbox"
                    checked={selectedUserIds.length === filteredUsers.length && filteredUsers.length > 0}
                    onChange={handleToggleSelectAll}
                    className="h-4 w-4 border border-[#E5E5E5] rounded-[4px] accent-lift-dark cursor-pointer"
                  />
                </Table.HeaderCell>
                <Table.HeaderCell>User Info</Table.HeaderCell>
                <Table.HeaderCell>Contact</Table.HeaderCell>
                <Table.HeaderCell>Membership</Table.HeaderCell>
                <Table.HeaderCell>Workout Partner</Table.HeaderCell>
                <Table.HeaderCell>Account Status</Table.HeaderCell>
                <Table.HeaderCell>Reg Date</Table.HeaderCell>
                <Table.HeaderCell align="right">Actions</Table.HeaderCell>
              </Table.Row>
            </Table.Header>
            <Table.Body>
              {filteredUsers.map((user) => {
                const isSelected = selectedUserIds.includes(user.id);
                return (
                  <Table.Row key={user.id} className={isSelected ? 'bg-gray-50/50' : ''}>
                    {/* Checkbox */}
                    <Table.Cell>
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() => handleToggleSelectUser(user.id)}
                        className="h-4 w-4 border border-[#E5E5E5] rounded-[4px] accent-lift-dark cursor-pointer"
                      />
                    </Table.Cell>
                    {/* Info (Avatar + Name) */}
                    <Table.Cell>
                      <div className="flex items-center space-x-3.5">
                        <div className="flex h-9 w-9 items-center justify-center font-heading font-extrabold text-sm border border-[#FF6B35]/20 bg-[#FF6B35] text-white rounded-[8px]">
                          {user.avatar}
                        </div>
                        <div>
                          <p className="font-bold text-lift-dark">{user.name}</p>
                          <p className="text-xs text-gray-400 font-light mt-0.5">{user.email}</p>
                        </div>
                      </div>
                    </Table.Cell>
                    {/* Phone */}
                    <Table.Cell className="text-gray-500 font-medium">{user.phone}</Table.Cell>
                    {/* Membership Tier */}
                    <Table.Cell>
                      <Badge variant={user.membership === 'Premium' ? 'accent' : user.membership === 'Basic' ? 'info' : 'neutral'}>
                        {user.membership}
                      </Badge>
                    </Table.Cell>
                    {/* Workout Partner */}
                    <Table.Cell>
                      <span className={`text-xs font-semibold ${user.partner !== 'None' ? 'text-lift-dark font-bold' : 'text-gray-400 font-light'}`}>
                        {user.partner !== 'None' ? `🤝 ${user.partner}` : 'None'}
                      </span>
                    </Table.Cell>
                    {/* Account Status */}
                    <Table.Cell>
                      <Badge variant={user.status === 'Active' ? 'success' : user.status === 'Suspended' ? 'error' : 'warning'}>
                        {user.status}
                      </Badge>
                    </Table.Cell>
                    {/* Registration Date */}
                    <Table.Cell className="text-xs font-medium text-gray-500">{user.regDate}</Table.Cell>
                    {/* Actions Menu Trigger */}
                    <Table.Cell align="right" className="relative">
                      <button
                        onClick={() => setActiveActionMenuId(activeActionMenuId === user.id ? null : user.id)}
                        className="border border-[#E5E5E5] p-1.5 hover:bg-gray-50 rounded-[8px]"
                      >
                        <MoreVertical className="h-4 w-4 text-gray-500" />
                      </button>

                      {/* Floating Actions Menu Dropdown */}
                      {activeActionMenuId === user.id && (
                        <div
                          ref={actionMenuRef}
                          className="absolute right-6 mt-1 w-44 border border-[#E5E5E5] bg-white py-1.5 shadow-xl rounded-[12px] z-20 text-left animate-in fade-in slide-in-from-top-1"
                        >
                          {/* View Profile */}
                          <button
                            onClick={() => {
                              setSelectedUserProfile(user);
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
                              setEditUserTarget(user);
                              setShowEditModal(true);
                              setActiveActionMenuId(null);
                            }}
                            className="flex w-full items-center px-4 py-2 text-xs font-bold uppercase tracking-wider text-lift-dark hover:bg-gray-50"
                          >
                            <Edit2 className="mr-2 h-3.5 w-3.5 text-gray-400" />
                            <span>Edit User</span>
                          </button>
                          {/* Suspend / Activate Toggle */}
                          {user.status === 'Active' ? (
                            <button
                              onClick={() => handleUpdateStatus(user.id, 'Suspended')}
                              className="flex w-full items-center px-4 py-2 text-xs font-bold uppercase tracking-wider text-amber-600 hover:bg-gray-50"
                            >
                              <UserX className="mr-2 h-3.5 w-3.5 text-amber-500" />
                              <span>Suspend</span>
                            </button>
                          ) : (
                            <button
                              onClick={() => handleUpdateStatus(user.id, 'Active')}
                              className="flex w-full items-center px-4 py-2 text-xs font-bold uppercase tracking-wider text-emerald-600 hover:bg-gray-50"
                            >
                              <UserCheck className="mr-2 h-3.5 w-3.5 text-emerald-500" />
                              <span>Activate</span>
                            </button>
                          )}
                          {/* Delete */}
                          <button
                            onClick={() => handleDeleteUser(user.id)}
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

          {/* 5. Pagination Bottom controls */}
          <div className="flex items-center justify-between border-t border-[#E5E5E5] px-6 py-4 bg-gray-50/20">
            <span className="text-xs font-medium text-gray-500">
              Showing <strong className="text-lift-dark">{filteredUsers.length}</strong> of {totalUsers} users
            </span>
            <div className="flex items-center space-x-2 font-heading">
              <Button variant="outline" size="sm" className="px-3.5 py-1.5 text-xs flex items-center space-x-1">
                <ChevronLeft className="h-3.5 w-3.5" />
                <span>Prev</span>
              </Button>
              <span className="text-xs font-bold px-3 py-1 border border-[#FF6B35] bg-[#FF6B35] text-white rounded-[6px]">1</span>
              <Button variant="outline" size="sm" className="px-3.5 py-1.5 text-xs flex items-center space-x-1">
                <span>Next</span>
                <ChevronRight className="h-3.5 w-3.5" />
              </Button>
            </div>
          </div>
        </div>
      ) : (
        /* 6. Empty State component if no users fit search query */
        <EmptyState
          title="No Users Discovered"
          description="We couldn't find any registered LiftLink users matching your search filters. Adjust inputs or try adding a new member."
          actionLabel="Clear Filters"
          onActionClick={() => {
            setSearchQuery('');
            setStatusFilter('All');
            setMembershipFilter('All');
          }}
        />
      )}

      {/* 7. Slide-Out SIDE DRAWER (Profile Overview) */}
      {selectedUserProfile && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 z-40 bg-lift-dark/30 backdrop-blur-sm"
            onClick={() => setSelectedUserProfile(null)}
          />
          {/* Drawer container */}
          <aside className="fixed inset-y-0 right-0 z-50 w-full max-w-sm border-l border-[#E5E5E5] bg-white p-6 shadow-2xl overflow-y-auto animate-in slide-in-from-right duration-200">
            
            {/* Header close trigger */}
            <div className="flex items-center justify-between border-b border-[#E5E5E5] pb-4 mb-6">
              <h3 className="text-2xl font-heading tracking-widest text-lift-dark uppercase">
                User Profile Details
              </h3>
              <button
                onClick={() => setSelectedUserProfile(null)}
                className="border border-[#E5E5E5] p-1.5 rounded-[8px] text-lift-dark/50 hover:text-lift-dark hover:bg-gray-50"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Profile Avatar Card */}
            <div className="flex flex-col items-center text-center pb-6 border-b border-gray-100 mb-6">
              <div className="flex h-20 w-20 items-center justify-center font-heading font-extrabold text-3xl border-2 border-[#FF6B35]/20 bg-[#FF6B35] text-white rounded-[16px] mb-3">
                {selectedUserProfile.avatar}
              </div>
              <h4 className="text-xl font-bold text-lift-dark">{selectedUserProfile.name}</h4>
              <p className="text-xs text-gray-400 font-light mt-0.5">{selectedUserProfile.email}</p>
              
              <div className="mt-4 flex items-center space-x-2.5">
                <Badge variant={selectedUserProfile.status === 'Active' ? 'success' : selectedUserProfile.status === 'Suspended' ? 'error' : 'warning'}>
                  {selectedUserProfile.status}
                </Badge>
                <Badge variant={selectedUserProfile.membership === 'Premium' ? 'accent' : 'neutral'}>
                  {selectedUserProfile.membership} Tier
                </Badge>
              </div>
            </div>

            {/* Basic Info details section */}
            <div className="space-y-5 text-left text-xs font-sans text-lift-dark">
              
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Phone Contact</p>
                <p className="font-semibold mt-1 text-sm">{selectedUserProfile.phone}</p>
              </div>

              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Fitness Goal</p>
                <p className="font-semibold mt-1 text-sm">{selectedUserProfile.fitnessGoal}</p>
              </div>

              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Preferred Gym</p>
                <p className="font-semibold mt-1 text-sm">{selectedUserProfile.preferredGym}</p>
              </div>

              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Current Workout Partner</p>
                <p className="font-semibold mt-1 text-sm">
                  {selectedUserProfile.partner !== 'None' ? `🤝 ${selectedUserProfile.partner}` : 'No active workout partner'}
                </p>
              </div>

              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Workout History</p>
                <p className="font-semibold mt-1 text-sm">{selectedUserProfile.workoutHistory}</p>
              </div>

              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Registration Date</p>
                <p className="font-semibold mt-1 text-sm">{selectedUserProfile.regDate}</p>
              </div>

              {/* Toggle Status Actions directly in Drawer */}
              <div className="border-t border-gray-100 pt-5 mt-6 flex justify-between gap-3">
                {selectedUserProfile.status === 'Active' ? (
                  <Button
                    variant="outline"
                    className="w-full text-amber-600 border-amber-200 hover:bg-amber-50"
                    onClick={() => handleUpdateStatus(selectedUserProfile.id, 'Suspended')}
                  >
                    Suspend User
                  </Button>
                ) : (
                  <Button
                    variant="outline"
                    className="w-full text-emerald-600 border-emerald-200 hover:bg-emerald-50"
                    onClick={() => handleUpdateStatus(selectedUserProfile.id, 'Active')}
                  >
                    Activate User
                  </Button>
                )}
                <Button
                  variant="danger"
                  className="w-full"
                  onClick={() => handleDeleteUser(selectedUserProfile.id)}
                >
                  Delete User
                </Button>
              </div>

            </div>

          </aside>
        </>
      )}

      {/* 8. Add User Modal */}
      <Modal isOpen={showAddModal} onClose={() => setShowAddModal(false)} title="Create New Platform User" size="md">
        <form onSubmit={handleCreateUser} className="space-y-4">
          <Input
            label="Full Name"
            type="text"
            required
            value={newUserName}
            onChange={(e) => setNewUserName(e.target.value)}
            placeholder="John Miller"
          />
          <Input
            label="Email Address"
            type="email"
            required
            value={newUserEmail}
            onChange={(e) => setNewUserEmail(e.target.value)}
            placeholder="john.miller@liftlink.com"
          />
          <Input
            label="Phone Number"
            type="text"
            value={newUserPhone}
            onChange={(e) => setNewUserPhone(e.target.value)}
            placeholder="+1 (555) 019-2834"
          />
          
          <div className="text-left font-sans">
            <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-widest text-lift-dark">Membership Tier</label>
            <select
              value={newUserMembership}
              onChange={(e) => setNewUserMembership(e.target.value)}
              className="w-full border border-[#E5E5E5] rounded-[12px] bg-white px-4 py-3 text-sm text-lift-dark focus:outline-none focus:border-lift-dark"
            >
              <option value="Free">Free</option>
              <option value="Basic">Basic</option>
              <option value="Premium">Premium</option>
            </select>
          </div>

          <Input
            label="Fitness Goal"
            type="text"
            value={newUserGoal}
            onChange={(e) => setNewUserGoal(e.target.value)}
            placeholder="e.g. Core Stability & Strength"
          />
          <Input
            label="Preferred Gym"
            type="text"
            value={newUserGym}
            onChange={(e) => setNewUserGym(e.target.value)}
            placeholder="e.g. Gold's Gym - Downtown"
          />

          <div className="flex justify-end space-x-3 pt-4 border-t border-gray-100">
            <Button variant="outline" type="button" onClick={() => setShowAddModal(false)}>Cancel</Button>
            <Button variant="primary" type="submit">Create User</Button>
          </div>
        </form>
      </Modal>

      {/* 9. Edit User Modal */}
      <Modal isOpen={showEditModal} onClose={() => setShowEditModal(false)} title="Modify User Records" size="md">
        {editUserTarget && (
          <form onSubmit={handleEditUser} className="space-y-4">
            <Input
              label="Full Name"
              type="text"
              required
              value={editUserTarget.name}
              onChange={(e) => setEditUserTarget({ ...editUserTarget, name: e.target.value })}
            />
            <Input
              label="Email Address"
              type="email"
              required
              value={editUserTarget.email}
              onChange={(e) => setEditUserTarget({ ...editUserTarget, email: e.target.value })}
            />
            <Input
              label="Phone Number"
              type="text"
              value={editUserTarget.phone}
              onChange={(e) => setEditUserTarget({ ...editUserTarget, phone: e.target.value })}
            />
            
            <div className="text-left font-sans">
              <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-widest text-lift-dark">Membership Tier</label>
              <select
                value={editUserTarget.membership}
                onChange={(e) => setEditUserTarget({ ...editUserTarget, membership: e.target.value })}
                className="w-full border border-[#E5E5E5] rounded-[12px] bg-white px-4 py-3 text-sm text-lift-dark focus:outline-none focus:border-lift-dark"
              >
                <option value="Free">Free</option>
                <option value="Basic">Basic</option>
                <option value="Premium">Premium</option>
              </select>
            </div>

            <Input
              label="Fitness Goal"
              type="text"
              value={editUserTarget.fitnessGoal}
              onChange={(e) => setEditUserTarget({ ...editUserTarget, fitnessGoal: e.target.value })}
            />
            <Input
              label="Preferred Gym"
              type="text"
              value={editUserTarget.preferredGym}
              onChange={(e) => setEditUserTarget({ ...editUserTarget, preferredGym: e.target.value })}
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

export default UsersManagement;