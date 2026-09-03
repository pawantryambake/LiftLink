import React, { useState, useRef, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Button, Card, Table, Badge, SearchBar, EmptyState, Modal, Input } from '../../components/common';
import {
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
  MapPin,
  FileText,
  Smartphone,
  Mail,
  UserCheck,
  CheckCircle
} from 'lucide-react';

import adminService from '../../services/adminService';

export const GymOwnerManagement = () => {
  const location = useLocation();

  // Helper for consistent status display
  const formatGymOwnerStatus = (accountStatus, isActive) => {
    if (accountStatus === 'approved') return 'Approved';
    if (accountStatus === 'pending') return 'Awaiting Approval';
    if (accountStatus === 'rejected') return 'Rejected';
    if (accountStatus === 'suspended') return 'Suspended';
    return isActive ? 'Approved' : 'Awaiting Approval';
  };

  // Mock & Real Data State Initialization
  const [ownersList, setOwnersList] = useState([]);

  const fetchGymOwners = async () => {
    try {
      const res = await adminService.getGymOwners();
      if (res && res.success && Array.isArray(res.data)) {
        const formatted = res.data.map(o => {
          const status = formatGymOwnerStatus(o.accountStatus, o.isActive);

          return {
            id: o._id,
            name: o.name,
            gymName: o.gymName || o.gym?.name || 'Partner Gym',
            city: o.city || o.gym?.city || 'Pune',
            email: o.email,
            phone: o.phone || 'N/A',
            status,
            accountStatus: o.accountStatus || (o.isActive ? 'approved' : 'pending'),
            isActive: typeof o.isActive !== 'undefined' ? o.isActive : o.accountStatus === 'approved',
            regDate: o.createdAt ? new Date(o.createdAt).toISOString().split('T')[0] : '2026-01-01',
            logo: o.name ? o.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2) : 'GO',
            license: 'BL-VERIFIED',
            address: o.address || 'Registered Location',
            docPreview: 'license_document.pdf'
          };
        });
        setOwnersList(formatted);
      }
    } catch (err) {
      console.error('Failed to load gym owners API:', err);
    }
  };

  useEffect(() => {
    fetchGymOwners();
  }, []);

  // UI Filter & Order States
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [cityFilter, setCityFilter] = useState('All');
  const [sortBy, setSortBy] = useState('Newest');

  // Interactive Action Selection
  const [selectedOwnerIds, setSelectedOwnerIds] = useState([]);
  const [activeActionMenuId, setActiveActionMenuId] = useState(null);
  const [selectedOwnerDetails, setSelectedOwnerDetails] = useState(null); // Side Drawer Details

  // Add Modal State
  const [showAddModal, setShowAddModal] = useState(false);

  useEffect(() => {
    if (location.state?.openAddOwner) {
      setShowAddModal(true);
    }
  }, [location.state]);
  const [newOwnerName, setNewOwnerName] = useState('');
  const [newGymName, setNewGymName] = useState('');
  const [newOwnerCity, setNewOwnerCity] = useState('');
  const [newOwnerEmail, setNewOwnerEmail] = useState('');
  const [newOwnerPhone, setNewOwnerPhone] = useState('');
  const [newOwnerLicense, setNewOwnerLicense] = useState('');
  const [newOwnerAddress, setNewOwnerAddress] = useState('');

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

  // Summary Metrics calculations
  const totalOwners = ownersList.length;
  const pendingApprovals = ownersList.filter(o => o.status === 'Awaiting Approval' || o.status === 'Pending' || o.accountStatus === 'pending').length;
  const approvedOwners = ownersList.filter(o => o.status === 'Approved' || o.accountStatus === 'approved').length;
  const suspendedOwners = ownersList.filter(o => o.status === 'Suspended' || o.accountStatus === 'suspended').length;

  // Real-time List Handlers
  const handleUpdateStatus = async (id, newStatus) => {
    setActiveActionMenuId(null);

    const targetStatus = (newStatus === 'Approved' || newStatus === 'approved') ? 'approved'
      : (newStatus === 'Suspended' || newStatus === 'suspended') ? 'suspended'
      : (newStatus === 'Rejected' || newStatus === 'rejected') ? 'rejected'
      : 'pending';
    const isActive = targetStatus === 'approved';

    try {
      const res = await adminService.updateGymOwnerStatus(id, { accountStatus: targetStatus, isActive });
      if (res && res.success && res.data) {
        const updatedUser = res.data;
        const displayStatus = formatGymOwnerStatus(updatedUser.accountStatus, updatedUser.isActive);

        setOwnersList(prev => prev.map(o => o.id === id ? {
          ...o,
          status: displayStatus,
          accountStatus: updatedUser.accountStatus,
          isActive: updatedUser.isActive,
        } : o));

        if (selectedOwnerDetails?.id === id) {
          setSelectedOwnerDetails(prev => prev ? {
            ...prev,
            status: displayStatus,
            accountStatus: updatedUser.accountStatus,
            isActive: updatedUser.isActive,
          } : null);
        }
      }
    } catch (err) {
      console.error('Failed to update gym owner status in backend API:', err);
    }
  };

  const handleDeleteOwner = async (id) => {
    setOwnersList(prev => prev.filter(o => o.id !== id));
    if (selectedOwnerDetails?.id === id) {
      setSelectedOwnerDetails(null);
    }
    setSelectedOwnerIds(prev => prev.filter(oId => oId !== id));
    setActiveActionMenuId(null);
  };

  // Checkbox table select toggles
  const handleToggleSelectAll = () => {
    if (selectedOwnerIds.length === filteredOwners.length) {
      setSelectedOwnerIds([]);
    } else {
      setSelectedOwnerIds(filteredOwners.map(o => o.id));
    }
  };

  const handleToggleSelectOwner = (id) => {
    if (selectedOwnerIds.includes(id)) {
      setSelectedOwnerIds(selectedOwnerIds.filter(oId => oId !== id));
    } else {
      setSelectedOwnerIds([...selectedOwnerIds, id]);
    }
  };

  // Bulk Operators
  const handleBulkStatusChange = async (newStatus) => {
    const targetStatus = (newStatus === 'Approved' || newStatus === 'approved') ? 'approved'
      : (newStatus === 'Suspended' || newStatus === 'suspended') ? 'suspended'
      : (newStatus === 'Rejected' || newStatus === 'rejected') ? 'rejected'
      : 'pending';
    const isActive = targetStatus === 'approved';

    for (const id of selectedOwnerIds) {
      try {
        await adminService.updateGymOwnerStatus(id, { accountStatus: targetStatus, isActive });
      } catch (err) {}
    }

    await fetchGymOwners();
    setSelectedOwnerIds([]);
  };

  const handleBulkDelete = () => {
    setOwnersList(prev => prev.filter(o => !selectedOwnerIds.includes(o.id)));
    setSelectedOwnerIds([]);
  };

  // Create Owner Handler via backend API
  const handleCreateOwner = async (e) => {
    e.preventDefault();
    if (!newOwnerName || !newGymName || !newOwnerEmail) return;

    try {
      const res = await adminService.createGymOwner({
        name: newOwnerName,
        gymName: newGymName,
        city: newOwnerCity,
        email: newOwnerEmail,
        phone: newOwnerPhone,
        address: newOwnerAddress,
        license: newOwnerLicense,
        password: 'Password123!',
      });

      if (res && res.success && res.data) {
        const o = res.data;
        const status = formatGymOwnerStatus(o.accountStatus, o.isActive);
        const formatted = {
          id: o._id,
          name: o.name,
          gymName: o.gymName || o.gym?.name || newGymName,
          city: newOwnerCity || o.city || 'Pune',
          email: o.email,
          phone: o.phone || newOwnerPhone || 'N/A',
          status,
          accountStatus: o.accountStatus || 'pending',
          isActive: o.isActive || false,
          regDate: o.createdAt ? new Date(o.createdAt).toISOString().split('T')[0] : new Date().toISOString().split('T')[0],
          logo: o.name ? o.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2) : 'GO',
          license: newOwnerLicense || 'BL-VERIFIED',
          address: newOwnerAddress || 'Registered Location',
          docPreview: 'license_document.pdf'
        };

        setOwnersList(prev => [formatted, ...prev]);
        setShowAddModal(false);

        // Clear forms
        setNewOwnerName('');
        setNewGymName('');
        setNewOwnerCity('');
        setNewOwnerEmail('');
        setNewOwnerPhone('');
        setNewOwnerLicense('');
        setNewOwnerAddress('');
      }
    } catch (err) {
      console.error('Failed to create gym owner:', err);
    }
  };

  // Extract cities for filtering dropdown
  const uniqueCities = ['All', ...new Set(ownersList.map(o => o.city))];

  // Filtering & Sorting Operations
  const filteredOwners = ownersList
    .filter(o => {
      const matchesSearch = o.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            o.gymName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            o.email.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesStatus = statusFilter === 'All' || o.status === statusFilter || (statusFilter === 'Pending' && (o.status === 'Awaiting Approval' || o.status === 'Pending'));
      const matchesCity = cityFilter === 'All' || o.city === cityFilter;

      return matchesSearch && matchesStatus && matchesCity;
    })
    .sort((a, b) => {
      if (sortBy === 'Newest') return new Date(b.regDate) - new Date(a.regDate);
      if (sortBy === 'Name') return a.name.localeCompare(b.name);
      return 0;
    });

  // Pending verification sub-list (only those whose status is 'Pending' or 'Awaiting Approval')
  const pendingAwaitingApproval = ownersList.filter(o => o.status === 'Pending' || o.status === 'Awaiting Approval' || o.accountStatus === 'pending');

  return (
    <div className="space-y-8 font-sans relative pb-12">
      
      {/* 1. Page Title & Subtitle */}
      <div className="flex flex-col justify-between border-b border-[#E5E5E5] pb-6 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-4xl font-extrabold tracking-wide text-lift-dark font-heading">
            Gym Owner Management
          </h2>
          <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mt-1">
            Manage, verify and monitor all registered gym owners across the LiftLink platform.
          </p>
        </div>
        <div className="mt-4 sm:mt-0">
          <Button variant="primary" onClick={() => setShowAddModal(true)} className="flex items-center space-x-1.5 shadow-sm">
            <Plus className="h-4.5 w-4.5" />
            <span>Add Gym Owner</span>
          </Button>
        </div>
      </div>

      {/* 2. Statistics Summary Cards */}
      <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
        {/* Card 1: Total Owners */}
        <Card>
          <Card.Body className="p-5 flex items-center justify-between">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Total Gym Owners</p>
              <h3 className="text-3xl font-extrabold tracking-wider text-lift-dark font-heading mt-1">{totalOwners}</h3>
            </div>
            <div className="border border-[#E5E5E5] p-2 bg-gray-50 text-lift-dark rounded-[8px]">
              <Users className="h-4.5 w-4.5" />
            </div>
          </Card.Body>
        </Card>

        {/* Card 2: Pending Approvals */}
        <Card>
          <Card.Body className="p-5 flex items-center justify-between">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Pending Approvals</p>
              <h3 className="text-3xl font-extrabold tracking-wider text-lift-dark font-heading mt-1">{pendingApprovals}</h3>
            </div>
            <div className="border border-amber-200 p-2 bg-amber-50 text-amber-600 rounded-[8px]">
              <AlertTriangle className="h-4.5 w-4.5" />
            </div>
          </Card.Body>
        </Card>

        {/* Card 3: Approved Owners */}
        <Card>
          <Card.Body className="p-5 flex items-center justify-between">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Approved Owners</p>
              <h3 className="text-3xl font-extrabold tracking-wider text-lift-dark font-heading mt-1">{approvedOwners}</h3>
            </div>
            <div className="border border-emerald-200 p-2 bg-emerald-50 text-emerald-600 rounded-[8px]">
              <ShieldCheck className="h-4.5 w-4.5" />
            </div>
          </Card.Body>
        </Card>

        {/* Card 4: Suspended Owners */}
        <Card>
          <Card.Body className="p-5 flex items-center justify-between">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Suspended Owners</p>
              <h3 className="text-3xl font-extrabold tracking-wider text-lift-dark font-heading mt-1">{suspendedOwners}</h3>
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
              <span>Awaiting Validation Checklists</span>
            </h3>
            <span className="text-xs font-bold uppercase tracking-widest text-amber-700">
              {pendingApprovals} Pending Listings
            </span>
          </div>
          
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {pendingAwaitingApproval.map(owner => (
              <div key={owner.id} className="border border-amber-200 bg-white p-5 rounded-[12px] shadow-sm flex flex-col justify-between">
                <div>
                  <div className="flex items-center space-x-3 mb-3">
                    <div className="flex h-10 w-10 items-center justify-center font-heading font-extrabold text-base border border-amber-200 bg-amber-50 text-amber-800 rounded-[8px]">
                      {owner.logo}
                    </div>
                    <div>
                      <h4 className="font-bold text-lift-dark text-sm">{owner.gymName}</h4>
                      <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mt-0.5">Submitted: {owner.regDate}</p>
                    </div>
                  </div>
                  <div className="space-y-1.5 text-xs text-left mb-5">
                    <p className="text-gray-500"><strong className="font-bold text-lift-dark">Owner:</strong> {owner.name}</p>
                    <p className="text-gray-500"><strong className="font-bold text-lift-dark">City:</strong> {owner.city}</p>
                    <p className="text-gray-500"><strong className="font-bold text-lift-dark">License:</strong> {owner.license}</p>
                  </div>
                </div>
                <div className="flex gap-2.5">
                  <Button
                    variant="primary"
                    size="sm"
                    className="w-full flex items-center justify-center space-x-1 border border-lift-dark/5"
                    onClick={() => handleUpdateStatus(owner.id, 'Approved')}
                  >
                    <Check className="h-3.5 w-3.5" />
                    <span className="font-heading text-xs">Verify</span>
                  </Button>
                  <Button
                    variant="danger"
                    size="sm"
                    className="w-full flex items-center justify-center space-x-1"
                    onClick={() => handleUpdateStatus(owner.id, 'Rejected')}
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

      {/* 4. Top Toolbar */}
      <div className="flex flex-wrap items-center gap-3.5 border border-[#E5E5E5] bg-white p-4 rounded-[12px] shadow-sm overflow-hidden">
        {/* Search */}
        <div className="flex-1 min-w-[240px]">
          <SearchBar
            value={searchQuery}
            onChange={setSearchQuery}
            placeholder="Search gym owners by name, email, or gym name..."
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
            <option value="Pending">Pending</option>
            <option value="Approved">Approved</option>
            <option value="Rejected">Rejected</option>
            <option value="Suspended">Suspended</option>
          </select>
        </div>
        {/* Filter by City */}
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
      {selectedOwnerIds.length > 0 && (
        <div className="flex flex-col items-center justify-between border-2 border-lift-dark bg-lift-accent/15 p-4 rounded-[12px] sm:flex-row gap-4 animate-in fade-in zoom-in-95">
          <span className="text-xs font-bold uppercase tracking-wider text-lift-dark">
            Selected <strong className="font-extrabold">{selectedOwnerIds.length}</strong> owners for bulk action
          </span>
          <div className="flex items-center space-x-3">
            <Button variant="outline" size="sm" onClick={() => handleBulkStatusChange('Approved')} className="px-4 py-1.5 text-xs font-heading">
              Bulk Approve
            </Button>
            <Button variant="outline" size="sm" onClick={() => handleBulkStatusChange('Suspended')} className="px-4 py-1.5 text-xs font-heading">
              Bulk Suspend
            </Button>
            <Button variant="outline" size="sm" onClick={() => handleBulkStatusChange('Rejected')} className="px-4 py-1.5 text-xs font-heading">
              Bulk Reject
            </Button>
            <Button variant="danger" size="sm" onClick={handleBulkDelete} className="px-4 py-1.5 text-xs font-heading">
              Bulk Delete
            </Button>
            <button onClick={() => setSelectedOwnerIds([])} className="text-lift-dark/50 hover:text-lift-dark ml-2">
              <X className="h-4.5 w-4.5" />
            </button>
          </div>
        </div>
      )}

      {/* 5. Main Table list */}
      {filteredOwners.length > 0 ? (
        <div className="border border-[#E5E5E5] bg-white rounded-[12px] shadow-sm overflow-hidden">
          <Table>
            <Table.Header>
              <Table.Row>
                <Table.HeaderCell className="w-12">
                  <input
                    type="checkbox"
                    checked={selectedOwnerIds.length === filteredOwners.length && filteredOwners.length > 0}
                    onChange={handleToggleSelectAll}
                    className="h-4 w-4 border border-[#E5E5E5] rounded-[4px] accent-lift-dark cursor-pointer"
                  />
                </Table.HeaderCell>
                <Table.HeaderCell>Gym Info</Table.HeaderCell>
                <Table.HeaderCell>Owner Name</Table.HeaderCell>
                <Table.HeaderCell>City</Table.HeaderCell>
                <Table.HeaderCell>Contact Email</Table.HeaderCell>
                <Table.HeaderCell>Phone Contact</Table.HeaderCell>
                <Table.HeaderCell>Verification Status</Table.HeaderCell>
                <Table.HeaderCell>Reg Date</Table.HeaderCell>
                <Table.HeaderCell align="right">Actions</Table.HeaderCell>
              </Table.Row>
            </Table.Header>
            <Table.Body>
              {filteredOwners.map((owner) => {
                const isSelected = selectedOwnerIds.includes(owner.id);
                return (
                  <Table.Row key={owner.id} className={isSelected ? 'bg-gray-50/50' : ''}>
                    {/* Checkbox */}
                    <Table.Cell>
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() => handleToggleSelectOwner(owner.id)}
                        className="h-4 w-4 border border-[#E5E5E5] rounded-[4px] accent-lift-dark cursor-pointer"
                      />
                    </Table.Cell>
                    {/* Gym Logo & Name */}
                    <Table.Cell>
                      <div className="flex items-center space-x-3.5">
                        <div className="flex h-9 w-9 items-center justify-center font-heading font-extrabold text-sm border border-[#FF6B35]/20 bg-[#FF6B35] text-white rounded-[8px]">
                          {owner.logo}
                        </div>
                        <span className="font-bold text-lift-dark">{owner.gymName}</span>
                      </div>
                    </Table.Cell>
                    {/* Owner Name */}
                    <Table.Cell className="font-semibold">{owner.name}</Table.Cell>
                    {/* City */}
                    <Table.Cell className="text-gray-500 font-medium">{owner.city}</Table.Cell>
                    {/* Email */}
                    <Table.Cell className="text-xs text-gray-400 font-light">{owner.email}</Table.Cell>
                    {/* Phone */}
                    <Table.Cell className="text-gray-500 font-medium">{owner.phone}</Table.Cell>
                    {/* Status Badge */}
                    <Table.Cell>
                      <Badge variant={
                        owner.status === 'Approved' ? 'success' :
                        owner.status === 'Pending' ? 'warning' :
                        owner.status === 'Rejected' ? 'error' : 'neutral'
                      }>
                        {owner.status}
                      </Badge>
                    </Table.Cell>
                    {/* Registration Date */}
                    <Table.Cell className="text-xs font-medium text-gray-500">{owner.regDate}</Table.Cell>
                    {/* Row Actions menu trigger */}
                    <Table.Cell align="right" className="relative">
                      <button
                        onClick={() => setActiveActionMenuId(activeActionMenuId === owner.id ? null : owner.id)}
                        className="border border-[#E5E5E5] p-1.5 hover:bg-gray-50 rounded-[8px]"
                      >
                        <MoreVertical className="h-4 w-4 text-gray-500" />
                      </button>

                      {/* Dropdown Options overlay */}
                      {activeActionMenuId === owner.id && (
                        <div
                          ref={actionMenuRef}
                          className="absolute right-6 mt-1 w-44 border border-[#E5E5E5] bg-white py-1.5 shadow-xl rounded-[12px] z-20 text-left animate-in fade-in slide-in-from-top-1"
                        >
                          {/* View details */}
                          <button
                            onClick={() => {
                              setSelectedOwnerDetails(owner);
                              setActiveActionMenuId(null);
                            }}
                            className="flex w-full items-center px-4 py-2 text-xs font-bold uppercase tracking-wider text-lift-dark hover:bg-gray-50"
                          >
                            <Eye className="mr-2 h-3.5 w-3.5 text-gray-400" />
                            <span>View Details</span>
                          </button>
                          
                          {/* Verify/Approve */}
                          {owner.status !== 'Approved' && (
                            <button
                              onClick={() => handleUpdateStatus(owner.id, 'Approved')}
                              className="flex w-full items-center px-4 py-2 text-xs font-bold uppercase tracking-wider text-emerald-600 hover:bg-gray-50 border-t border-gray-100 pt-1"
                            >
                              <ShieldCheck className="mr-2 h-3.5 w-3.5 text-emerald-500" />
                              <span>Approve</span>
                            </button>
                          )}

                          {/* Reject */}
                          {(owner.status === 'Pending' || owner.status === 'Awaiting Approval') && (
                            <button
                              onClick={() => handleUpdateStatus(owner.id, 'Rejected')}
                              className="flex w-full items-center px-4 py-2 text-xs font-bold uppercase tracking-wider text-amber-600 hover:bg-gray-50"
                            >
                              <X className="mr-2 h-3.5 w-3.5 text-amber-500" />
                              <span>Reject</span>
                            </button>
                          )}

                          {/* Suspend / Reactivate */}
                          {owner.status === 'Approved' ? (
                            <button
                              onClick={() => handleUpdateStatus(owner.id, 'Suspended')}
                              className="flex w-full items-center px-4 py-2 text-xs font-bold uppercase tracking-wider text-amber-600 hover:bg-gray-50"
                            >
                              <ShieldAlert className="mr-2 h-3.5 w-3.5 text-amber-500" />
                              <span>Suspend</span>
                            </button>
                          ) : (
                            owner.status === 'Suspended' && (
                              <button
                                onClick={() => handleUpdateStatus(owner.id, 'Approved')}
                                className="flex w-full items-center px-4 py-2 text-xs font-bold uppercase tracking-wider text-emerald-600 hover:bg-gray-50"
                              >
                                <UserCheck className="mr-2 h-3.5 w-3.5 text-emerald-500" />
                                <span>Reactivate</span>
                              </button>
                            )
                          )}

                          {/* Delete */}
                          <button
                            onClick={() => handleDeleteOwner(owner.id)}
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
              Showing <strong className="text-lift-dark">{filteredOwners.length}</strong> of {totalOwners} gym owners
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
        /* Empty State */
        <EmptyState
          title="No Gym Owners Discovered"
          description="We couldn't find any registered gym owners matching your search criteria. Try modifying your search filters."
          actionLabel="Clear Filters"
          onActionClick={() => {
            setSearchQuery('');
            setStatusFilter('All');
            setCityFilter('All');
          }}
        />
      )}

      {/* 6. OWNER DETAILS DRAWER */}
      {selectedOwnerDetails && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 z-40 bg-lift-dark/30 backdrop-blur-sm"
            onClick={() => setSelectedOwnerDetails(null)}
          />
          {/* Drawer Wrapper */}
          <aside className="fixed inset-y-0 right-0 z-50 w-full max-w-sm border-l border-[#E5E5E5] bg-white p-6 shadow-2xl overflow-y-auto animate-in slide-in-from-right duration-200">
            
            {/* Header close trigger */}
            <div className="flex items-center justify-between border-b border-[#E5E5E5] pb-4 mb-6">
              <h3 className="text-2xl font-heading tracking-widest text-lift-dark uppercase">
                Owner Credentials Details
              </h3>
              <button
                onClick={() => setSelectedOwnerDetails(null)}
                className="border border-[#E5E5E5] p-1.5 rounded-[8px] text-lift-dark/50 hover:text-lift-dark hover:bg-gray-50"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Profile Avatar & Gym Title */}
            <div className="flex flex-col items-center text-center pb-6 border-b border-gray-100 mb-6">
              <div className="flex h-20 w-20 items-center justify-center font-heading font-extrabold text-3xl border-2 border-[#FF6B35]/20 bg-[#FF6B35] text-white rounded-[16px] mb-3">
                {selectedOwnerDetails.logo}
              </div>
              <h4 className="text-xl font-bold text-lift-dark">{selectedOwnerDetails.gymName}</h4>
              <p className="text-xs text-gray-400 font-light mt-0.5">Owner: {selectedOwnerDetails.name}</p>
              
              <div className="mt-4 flex items-center space-x-2.5">
                <Badge variant={
                  selectedOwnerDetails.status === 'Approved' ? 'success' :
                  selectedOwnerDetails.status === 'Pending' ? 'warning' :
                  selectedOwnerDetails.status === 'Rejected' ? 'error' : 'neutral'
                }>
                  {selectedOwnerDetails.status}
                </Badge>
              </div>
            </div>

            {/* Specifications Lists */}
            <div className="space-y-5 text-left text-xs font-sans text-lift-dark">
              
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Gym Address Location</p>
                <p className="font-semibold mt-1 text-sm flex items-start">
                  <MapPin className="h-4 w-4 text-gray-400 mr-1.5 flex-shrink-0 mt-0.5" />
                  <span>{selectedOwnerDetails.address}</span>
                </p>
              </div>

              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Owner Contact info</p>
                <div className="mt-1 space-y-1 text-sm font-semibold">
                  <p className="flex items-center">
                    <Mail className="h-4 w-4 text-gray-400 mr-1.5 flex-shrink-0" />
                    <span>{selectedOwnerDetails.email}</span>
                  </p>
                  <p className="flex items-center">
                    <Smartphone className="h-4 w-4 text-gray-400 mr-1.5 flex-shrink-0" />
                    <span>{selectedOwnerDetails.phone}</span>
                  </p>
                </div>
              </div>

              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Business License Number</p>
                <p className="font-semibold mt-1 text-sm tracking-wider font-mono">{selectedOwnerDetails.license}</p>
              </div>

              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Verification Document</p>
                <div className="mt-1.5 border border-[#E5E5E5] bg-gray-50 p-3.5 flex items-center justify-between rounded-[8px]">
                  <div className="flex items-center space-x-2">
                    <FileText className="h-5 w-5 text-gray-500" />
                    <div>
                      <p className="font-semibold text-xs text-lift-dark truncate max-w-[160px]">{selectedOwnerDetails.docPreview}</p>
                      <p className="text-[9px] font-bold text-gray-400 uppercase">PDF Document &bull; 2.4 MB</p>
                    </div>
                  </div>
                  <a href="#preview" className="text-[10px] font-bold uppercase tracking-widest text-lift-dark hover:underline">
                    Open
                  </a>
                </div>
              </div>

              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Registration Date</p>
                <p className="font-semibold mt-1 text-sm">{selectedOwnerDetails.regDate}</p>
              </div>

              {/* Status Action Buttons directly inside Drawer */}
              <div className="border-t border-gray-100 pt-5 mt-6 space-y-3">
                {(selectedOwnerDetails.status === 'Pending' || selectedOwnerDetails.status === 'Awaiting Approval') && (
                  <div className="flex gap-2.5">
                    <Button
                      variant="primary"
                      className="w-full flex items-center justify-center space-x-1"
                      onClick={() => handleUpdateStatus(selectedOwnerDetails.id, 'Approved')}
                    >
                      <Check className="h-3.5 w-3.5" />
                      <span>Approve</span>
                    </Button>
                    <Button
                      variant="outline"
                      className="w-full text-red-600 border-red-200 hover:bg-red-50"
                      onClick={() => handleUpdateStatus(selectedOwnerDetails.id, 'Rejected')}
                    >
                      Reject
                    </Button>
                  </div>
                )}

                {selectedOwnerDetails.status === 'Approved' && (
                  <Button
                    variant="outline"
                    className="w-full text-amber-600 border-amber-200 hover:bg-amber-50"
                    onClick={() => handleUpdateStatus(selectedOwnerDetails.id, 'Suspended')}
                  >
                    Suspend Gym Owner
                  </Button>
                )}

                {selectedOwnerDetails.status === 'Suspended' && (
                  <Button
                    variant="outline"
                    className="w-full text-emerald-600 border-emerald-200 hover:bg-emerald-50"
                    onClick={() => handleUpdateStatus(selectedOwnerDetails.id, 'Approved')}
                  >
                    Reactivate Account
                  </Button>
                )}

                <Button
                  variant="danger"
                  className="w-full"
                  onClick={() => handleDeleteOwner(selectedOwnerDetails.id)}
                >
                  Delete Record
                </Button>
              </div>

            </div>

          </aside>
        </>
      )}

      {/* Add Gym Owner Modal */}
      <Modal isOpen={showAddModal} onClose={() => setShowAddModal(false)} title="Register Gym Owner Account" size="md">
        <form onSubmit={handleCreateOwner} className="space-y-4">
          <Input
            label="Owner Full Name"
            type="text"
            required
            value={newOwnerName}
            onChange={(e) => setNewOwnerName(e.target.value)}
            placeholder="Dwayne Johnson"
          />
          <Input
            label="Gym Club Name"
            type="text"
            required
            value={newGymName}
            onChange={(e) => setNewGymName(e.target.value)}
            placeholder="e.g. Iron Paradise"
          />
          <Input
            label="Operating City"
            type="text"
            required
            value={newOwnerCity}
            onChange={(e) => setNewOwnerCity(e.target.value)}
            placeholder="e.g. Miami"
          />
          <Input
            label="Email Address"
            type="email"
            required
            value={newOwnerEmail}
            onChange={(e) => setNewOwnerEmail(e.target.value)}
            placeholder="dwayne@ironparadise.com"
          />
          <Input
            label="Phone Contact"
            type="text"
            value={newOwnerPhone}
            onChange={(e) => setNewOwnerPhone(e.target.value)}
            placeholder="+1 (305) 555-9000"
          />
          <Input
            label="Business License Code"
            type="text"
            value={newOwnerLicense}
            onChange={(e) => setNewOwnerLicense(e.target.value)}
            placeholder="e.g. BL-114400-FL"
          />
          <Input
            label="Complete Gym Address"
            type="text"
            value={newOwnerAddress}
            onChange={(e) => setNewOwnerAddress(e.target.value)}
            placeholder="800 Ocean Dr, Miami, FL 33139"
          />

          <div className="flex justify-end space-x-3 pt-4 border-t border-gray-100">
            <Button variant="outline" type="button" onClick={() => setShowAddModal(false)}>Cancel</Button>
            <Button variant="primary" type="submit">Submit Registration</Button>
          </div>
        </form>
      </Modal>

    </div>
  );
};

export default GymOwnerManagement;