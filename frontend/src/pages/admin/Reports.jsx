import React, { useState, useRef, useEffect } from 'react';
import { Button, Card, Table, Badge, SearchBar, EmptyState, Modal } from '../../components/common';
import {
  CheckCircle,
  XCircle,
  Eye,
  MoreVertical,
  Trash2,
  ChevronLeft,
  ChevronRight,
  ShieldAlert,
  UserX,
  Building,
  Flag,
  Calendar,
  User,
  Clock,
  Check,
  X,
} from 'lucide-react';

import adminService from '../../services/adminService';

export const ReportsManagement = () => {
  // Mock & Real Data State Initialization
  const [reportsList, setReportsList] = useState([
    { id: 'REP-102', reportedUser: 'Liam Gallagher', reportedBy: 'Noel Gallagher', category: 'Harassment', priority: 'High', date: '2026-07-31', status: 'Pending', reason: 'Abusive language and personal threats in trainer chat channel.', evidence: 'Chat Log snippet: "Liam: Noel you are garbage... Noel: reported"', reporterEmail: 'noel@oasis.com', reportedEmail: 'liam@oasis.com', userType: 'User', notes: '' },
    { id: 'REP-098', reportedUser: 'Iron Forge Club', reportedBy: 'Inspector Lee', category: 'Fake Gym', priority: 'Critical', date: '2026-07-30', status: 'Investigating', reason: 'Using fake location credentials and duplicate business licenses.', evidence: 'Document check: Uploaded business license BL-992384-IT matches Marcus Aurelius registration.', reporterEmail: 'lee@verification.gov', reportedEmail: 'marcus@ironcore.it', userType: 'Gym', notes: 'Need to cross-reference with Gym Owner register.' },
    { id: 'REP-095', reportedUser: 'Spammy Trainer', reportedBy: 'Alice Cooper', category: 'Spam', priority: 'Low', date: '2026-07-29', status: 'Pending', reason: 'Promoting unverified weight-loss supplements in community feed.', evidence: 'Post: "Buy these magic diet pills for 50% off code MAGIC50"', reporterEmail: 'alice@rock.com', reportedEmail: 'spammy@trainers.com', userType: 'Trainer', notes: '' },
    { id: 'REP-088', reportedUser: 'Sarah Connor', reportedBy: 'Cyberdyne T-800', category: 'Fake Account', priority: 'Medium', date: '2026-07-27', status: 'Resolved', reason: 'Profile uses name and details of existing users, duplicate registration.', evidence: 'Verification check: IP address matches user Sarah Connor session from 2 hours ago.', reporterEmail: 't800@skynet.com', reportedEmail: 's.connor@cyberdyne.com', userType: 'User', notes: 'Account verified. Suspended duplicate profile.' },
    { id: 'REP-074', reportedUser: 'Dwayne Johnson', reportedBy: 'Mark Wahlberg', category: 'Inappropriate Content', priority: 'Medium', date: '2026-07-25', status: 'Pending', reason: 'Inappropriate commercial advertisement posted inside gym activity wall.', evidence: 'Upload: Dwayne_f7.jpg - promotional supplement banner with link.', reporterEmail: 'mark@f45.com', reportedEmail: 'dwayne@ironparadise.com', userType: 'Trainer', notes: '' },
  ]);

  useEffect(() => {
    const fetchReports = async () => {
      try {
        const res = await adminService.getReports();
        if (res.success && res.data && res.data.length > 0) {
          const formatted = res.data.map(r => ({
            id: r._id ? `REP-${r._id.slice(-3).toUpperCase()}` : r.id,
            reportedUser: r.targetName || r.reportedUser || 'System Account',
            reportedBy: r.reporterName || r.reportedBy || 'Platform Auditor',
            category: r.category || 'Compliance',
            priority: r.priority || 'Medium',
            date: r.createdAt ? new Date(r.createdAt).toISOString().split('T')[0] : '2026-07-31',
            status: r.status || 'Pending',
            reason: r.reason || 'Flagged for administrator review.',
            evidence: r.evidence || 'Recorded in system audit log.',
            reporterEmail: r.reporterEmail || 'reporter@liftlink.com',
            reportedEmail: r.reportedEmail || 'user@liftlink.com',
            userType: r.userType || 'User',
            notes: r.adminNotes || ''
          }));
          setReportsList(formatted);
        }
      } catch (err) {
        console.error('Failed to load reports API, using demo register:', err);
      }
    };
    fetchReports();
  }, []);

  // UI Filter & Sort States
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [sortBy, setSortBy] = useState('Newest');

  // Interactive selectors
  const [activeActionMenuId, setActiveActionMenuId] = useState(null);
  const [selectedReportDetails, setSelectedReportDetails] = useState(null); // Details Side Panel

  // Moderator assigning modal
  const [showAssignModal, setShowAssignModal] = useState(false);
  const [assignTargetReport, setAssignTargetReport] = useState(null);
  const [selectedModerator, setSelectedModerator] = useState('Mod Alice');

  const actionMenuRef = useRef(null);

  // Close menus on outside click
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
  const totalReports = reportsList.length;
  const pendingReports = reportsList.filter(r => r.status === 'Pending').length;
  const resolvedToday = reportsList.filter(r => r.status === 'Resolved').length; // mock solved metric
  const criticalReports = reportsList.filter(r => r.priority === 'Critical' && r.status !== 'Resolved').length;

  // Single updates handlers
  const handleUpdateStatus = (id, newStatus) => {
    setReportsList(reportsList.map(r => r.id === id ? { ...r, status: newStatus } : r));
    if (selectedReportDetails?.id === id) {
      setSelectedReportDetails({ ...selectedReportDetails, status: newStatus });
    }
    setActiveActionMenuId(null);
  };

  const handleDeleteReport = (id) => {
    setReportsList(reportsList.filter(r => r.id !== id));
    if (selectedReportDetails?.id === id) {
      setSelectedReportDetails(null);
    }
    setActiveActionMenuId(null);
  };

  // Moderator Notes Update handler
  const handleSaveNotes = (id, notesText) => {
    setReportsList(reportsList.map(r => r.id === id ? { ...r, notes: notesText } : r));
    if (selectedReportDetails?.id === id) {
      setSelectedReportDetails({ ...selectedReportDetails, notes: notesText });
    }
  };

  const handleAssignModerator = (e) => {
    e.preventDefault();
    if (!assignTargetReport) return;
    
    // update report notes with assigned logs
    const assignmentLog = `Assigned to ${selectedModerator} on ${new Date().toLocaleDateString()}.\n` + (assignTargetReport.notes || '');
    setReportsList(reportsList.map(r => r.id === assignTargetReport.id ? { ...r, notes: assignmentLog, status: 'Investigating' } : r));
    
    if (selectedReportDetails?.id === assignTargetReport.id) {
      setSelectedReportDetails({ ...selectedReportDetails, notes: assignmentLog, status: 'Investigating' });
    }
    
    setShowAssignModal(false);
  };

  // Categories list
  const categories = [
    'All',
    'Fake Account',
    'Spam',
    'Harassment',
    'Inappropriate Content',
    'Fake Gym',
    'Fake Trainer',
    'Other'
  ];

  // Filtering & Sorting Operations
  const filteredReports = reportsList
    .filter(r => {
      const matchesSearch = r.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            r.reportedUser.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            r.category.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesStatus = statusFilter === 'All' || r.status === statusFilter;
      const matchesCategory = categoryFilter === 'All' || r.category === categoryFilter;

      return matchesSearch && matchesStatus && matchesCategory;
    })
    .sort((a, b) => {
      if (sortBy === 'Newest') return new Date(b.date) - new Date(a.date);
      if (sortBy === 'Oldest') return new Date(a.date) - new Date(b.date);
      if (sortBy === 'Highest Priority') {
        const priorityVal = { Critical: 3, High: 2, Medium: 1, Low: 0 };
        return priorityVal[b.priority] - priorityVal[a.priority];
      }
      return 0;
    });

  // Critical/High reports that are NOT resolved (for Priority Section)
  const urgentReports = reportsList.filter(r => (r.priority === 'Critical' || r.priority === 'High') && r.status !== 'Resolved');

  // Recent activity timelines
  const recentTimeline = [
    { id: 't-1', action: 'Resolved Spam Thread', detail: 'Bulk removed 12 supplement promotion posts on trainer board.', time: '10 mins ago' },
    { id: 't-2', action: 'Banned Fake Profile', detail: 'Suspended duplicate account targeting user Sarah Connor.', time: '1 hour ago' },
    { id: 't-3', action: 'Approved User Appeal', detail: 'Re-activated gym owner Marcus Aurelius location after license check.', time: '3 hours ago' },
    { id: 't-4', action: 'Suspended Gym Listing', detail: 'Temporarily disabled Vantage Cardio Center pending contract verify.', time: '12 hours ago' },
  ];

  return (
    <div className="space-y-8 font-sans relative pb-12">
      
      {/* 1. Page Title & Subtitle */}
      <div className="flex flex-col justify-between border-b border-[#E5E5E5] pb-6 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-4xl font-extrabold tracking-wide text-lift-dark font-heading">
            Reports & Moderation
          </h2>
          <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mt-1">
            Review user reports, community violations, fake profiles and platform abuse from one centralized moderation dashboard.
          </p>
        </div>
      </div>

      {/* 2. Summary Cards Grid */}
      <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
        {/* Card 1: Total Reports */}
        <Card>
          <Card.Body className="p-5 flex items-center justify-between">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Total Reports</p>
              <h3 className="text-3xl font-extrabold tracking-wider text-lift-dark font-heading mt-1">{totalReports}</h3>
            </div>
            <div className="border border-[#E5E5E5] p-2 bg-gray-50 text-lift-dark rounded-[8px]">
              <Flag className="h-4.5 w-4.5" />
            </div>
          </Card.Body>
        </Card>

        {/* Card 2: Pending Reports */}
        <Card>
          <Card.Body className="p-5 flex items-center justify-between">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Pending Reports</p>
              <h3 className="text-3xl font-extrabold tracking-wider text-lift-dark font-heading mt-1">{pendingReports}</h3>
            </div>
            <div className="border border-amber-200 p-2 bg-amber-50 text-amber-600 rounded-[8px]">
              <Clock className="h-4.5 w-4.5" />
            </div>
          </Card.Body>
        </Card>

        {/* Card 3: Resolved Today */}
        <Card>
          <Card.Body className="p-5 flex items-center justify-between">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Resolved Today</p>
              <h3 className="text-3xl font-extrabold tracking-wider text-lift-dark font-heading mt-1">{resolvedToday}</h3>
            </div>
            <div className="border border-emerald-200 p-2 bg-emerald-50 text-emerald-600 rounded-[8px]">
              <CheckCircle className="h-4.5 w-4.5" />
            </div>
          </Card.Body>
        </Card>

        {/* Card 4: Critical Reports */}
        <Card>
          <Card.Body className="p-5 flex items-center justify-between">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Critical Reports</p>
              <h3 className="text-3xl font-extrabold tracking-wider text-lift-dark font-heading mt-1">{criticalReports}</h3>
            </div>
            <div className="border border-red-200 p-2 bg-red-50 text-red-500 rounded-[8px]">
              <ShieldAlert className="h-4.5 w-4.5" />
            </div>
          </Card.Body>
        </Card>
      </div>

      {/* 3. PRIORITY SECTION (Critical Reports) */}
      {urgentReports.length > 0 && (
        <div className="space-y-4">
          <h3 className="text-2xl font-bold tracking-wider font-heading text-red-600 uppercase flex items-center space-x-2">
            <ShieldAlert className="h-5.5 w-5.5 stroke-[2.5]" />
            <span>High-Priority Moderation Queue</span>
          </h3>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {urgentReports.map(rep => (
              <div
                key={rep.id}
                className="border border-[#E5E5E5] border-l-4 border-l-red-500 bg-white p-5 rounded-[12px] shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3.5">
                    <span className="text-[10px] font-extrabold uppercase tracking-widest text-gray-400">ID: {rep.id}</span>
                    <Badge variant="error" className="text-[9px]">{rep.priority} Priority</Badge>
                  </div>
                  <h4 className="font-bold text-lift-dark text-sm mb-1">
                    Target: <strong className="font-extrabold text-red-600">{rep.reportedUser}</strong> ({rep.userType})
                  </h4>
                  <p className="text-xs text-gray-500 leading-relaxed font-sans mb-4">{rep.reason}</p>
                </div>
                <div className="flex justify-between items-center border-t border-gray-100 pt-3 mt-2">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400 flex items-center">
                    <Calendar className="h-3.5 w-3.5 mr-1" />
                    {rep.date}
                  </span>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      className="px-3.5 py-1 text-xs border border-lift-dark font-heading"
                      onClick={() => setSelectedReportDetails(rep)}
                    >
                      Audit Report
                    </Button>
                    <Button
                      variant="primary"
                      size="sm"
                      className="px-3.5 py-1 text-xs border border-lift-dark/5 font-heading"
                      onClick={() => handleUpdateStatus(rep.id, 'Resolved')}
                    >
                      Resolve
                    </Button>
                  </div>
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
            placeholder="Search reports by ID, reported user, or category..."
            className="shadow-none border border-[#E5E5E5]"
          />
        </div>

        {/* Filters Group wrapper */}
        <div className="flex flex-wrap items-center gap-4">
          {/* Status */}
          <div className="flex flex-row items-center gap-2">
            <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400 whitespace-nowrap">Status:</span>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="border border-[#E5E5E5] rounded-[8px] bg-white px-3 py-2 text-xs font-bold uppercase tracking-wider text-lift-dark focus:outline-none focus:border-lift-dark font-sans"
            >
              <option value="All">All Statuses</option>
              <option value="Pending">Pending</option>
              <option value="Investigating">Investigating</option>
              <option value="Resolved">Resolved</option>
              <option value="Rejected">Rejected</option>
            </select>
          </div>

          {/* Type Category */}
          <div className="flex flex-row items-center gap-2">
            <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400 whitespace-nowrap">Category:</span>
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="border border-[#E5E5E5] rounded-[8px] bg-white px-3 py-2 text-xs font-bold uppercase tracking-wider text-lift-dark focus:outline-none focus:border-lift-dark font-sans"
            >
              {categories.map(c => (
                <option key={c} value={c}>{c === 'All' ? 'All Categories' : c}</option>
              ))}
            </select>
          </div>

          {/* Sort order */}
          <div className="flex flex-row items-center gap-2">
            <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400 whitespace-nowrap">Sort:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="border border-[#E5E5E5] rounded-[8px] bg-white px-3 py-2 text-xs font-bold uppercase tracking-wider text-lift-dark focus:outline-none focus:border-lift-dark font-sans"
            >
              <option value="Newest">Newest</option>
              <option value="Oldest">Oldest</option>
              <option value="Highest Priority">Priority</option>
            </select>
          </div>
        </div>
      </div>

      {/* 5. Main Report Table */}
      {filteredReports.length > 0 ? (
        <div className="border border-[#E5E5E5] bg-white rounded-[12px] shadow-sm overflow-hidden">
          <Table>
            <Table.Header>
              <Table.Row>
                <Table.HeaderCell>Report ID</Table.HeaderCell>
                <Table.HeaderCell>Reported Target</Table.HeaderCell>
                <Table.HeaderCell>Reporter Name</Table.HeaderCell>
                <Table.HeaderCell>Category</Table.HeaderCell>
                <Table.HeaderCell>Priority</Table.HeaderCell>
                <Table.HeaderCell>Submitted On</Table.HeaderCell>
                <Table.HeaderCell>Status</Table.HeaderCell>
                <Table.HeaderCell align="right">Actions</Table.HeaderCell>
              </Table.Row>
            </Table.Header>
            <Table.Body>
              {filteredReports.map((rep) => (
                <Table.Row key={rep.id}>
                  {/* ID */}
                  <Table.Cell className="font-bold text-lift-dark">{rep.id}</Table.Cell>
                  {/* Reported User */}
                  <Table.Cell>
                    <div>
                      <p className="font-bold text-lift-dark">{rep.reportedUser}</p>
                      <p className="text-[10px] font-bold text-gray-400 uppercase">{rep.userType}</p>
                    </div>
                  </Table.Cell>
                  {/* Reported By */}
                  <Table.Cell className="font-semibold text-gray-600">{rep.reportedBy}</Table.Cell>
                  {/* Category */}
                  <Table.Cell className="text-gray-500 font-medium">{rep.category}</Table.Cell>
                  {/* Priority Badge */}
                  <Table.Cell>
                    <Badge variant={
                      rep.priority === 'Critical' || rep.priority === 'High' ? 'error' :
                      rep.priority === 'Medium' ? 'warning' : 'info'
                    }>
                      {rep.priority}
                    </Badge>
                  </Table.Cell>
                  {/* Submitted Date */}
                  <Table.Cell className="text-xs font-semibold text-gray-500">{rep.date}</Table.Cell>
                  {/* Current Status Badge */}
                  <Table.Cell>
                    <Badge variant={
                      rep.status === 'Resolved' ? 'success' :
                      rep.status === 'Pending' ? 'warning' :
                      rep.status === 'Investigating' ? 'neutral' : 'neutral'
                    }>
                      {rep.status}
                    </Badge>
                  </Table.Cell>
                  {/* Row Actions menu */}
                  <Table.Cell align="right" className="relative">
                    <button
                      onClick={() => setActiveActionMenuId(activeActionMenuId === rep.id ? null : rep.id)}
                      className="border border-[#E5E5E5] p-1.5 hover:bg-gray-50 rounded-[8px]"
                    >
                      <MoreVertical className="h-4 w-4 text-gray-500" />
                    </button>

                    {/* Actions dropdown floating overlay */}
                    {activeActionMenuId === rep.id && (
                      <div
                        ref={actionMenuRef}
                        className="absolute right-6 mt-1 w-44 border border-[#E5E5E5] bg-white py-1.5 shadow-xl rounded-[12px] z-20 text-left animate-in fade-in slide-in-from-top-1"
                      >
                        {/* View Details */}
                        <button
                          onClick={() => {
                            setSelectedReportDetails(rep);
                            setActiveActionMenuId(null);
                          }}
                          className="flex w-full items-center px-4 py-2 text-xs font-bold uppercase tracking-wider text-lift-dark hover:bg-gray-50"
                        >
                          <Eye className="mr-2 h-3.5 w-3.5 text-gray-400" />
                          <span>View Details</span>
                        </button>
                        {/* Assign Moderator */}
                        <button
                          onClick={() => {
                            setAssignTargetReport(rep);
                            setShowAssignModal(true);
                            setActiveActionMenuId(null);
                          }}
                          className="flex w-full items-center px-4 py-2 text-xs font-bold uppercase tracking-wider text-lift-dark hover:bg-gray-50 border-b border-gray-100 pb-2"
                        >
                          <User className="mr-2 h-3.5 w-3.5 text-gray-400" />
                          <span>Assign Mod</span>
                        </button>
                        {/* Resolve */}
                        {rep.status !== 'Resolved' && (
                          <button
                            onClick={() => handleUpdateStatus(rep.id, 'Resolved')}
                            className="flex w-full items-center px-4 py-2 text-xs font-bold uppercase tracking-wider text-emerald-600 hover:bg-gray-50 pt-2"
                          >
                            <CheckCircle className="mr-2 h-3.5 w-3.5 text-emerald-500" />
                            <span>Resolve</span>
                          </button>
                        )}
                        {/* Reject */}
                        {rep.status !== 'Rejected' && (
                          <button
                            onClick={() => handleUpdateStatus(rep.id, 'Rejected')}
                            className="flex w-full items-center px-4 py-2 text-xs font-bold uppercase tracking-wider text-amber-600 hover:bg-gray-50"
                          >
                            <XCircle className="mr-2 h-3.5 w-3.5 text-amber-500" />
                            <span>Reject</span>
                          </button>
                        )}
                        {/* Delete */}
                        <button
                          onClick={() => handleDeleteReport(rep.id)}
                          className="flex w-full items-center px-4 py-2 text-xs font-bold uppercase tracking-wider text-red-600 hover:bg-red-50 border-t border-gray-100 mt-1 pt-2"
                        >
                          <Trash2 className="mr-2 h-3.5 w-3.5 text-red-500" />
                          <span>Delete Report</span>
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
              Showing <strong className="text-lift-dark">{filteredReports.length}</strong> of {totalReports} reports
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
        /* Empty State fallback */
        <EmptyState
          title="No Reports Discovered"
          description="We couldn't find any user violation reports matching your search parameters."
          actionLabel="Clear Filters"
          onActionClick={() => {
            setSearchQuery('');
            setStatusFilter('All');
            setCategoryFilter('All');
          }}
        />
      )}

      {/* Bottom Layout block: Recent Moderation Timeline */}
      <div className="border border-[#E5E5E5] bg-white rounded-[12px] p-6 shadow-sm">
        <h3 className="text-2xl font-bold tracking-wider font-heading text-lift-dark uppercase border-b border-gray-100 pb-4 mb-6">
          Recent Moderation Chronology Logs
        </h3>
        <div className="relative border-l border-lift-dark/10 pl-6 space-y-6 text-left">
          {recentTimeline.map((item) => (
            <div key={item.id} className="relative">
              {/* node node */}
              <div className="absolute left-[-32px] top-0.5 bg-white border border-[#E5E5E5] p-1 rounded-full z-10">
                <div className="h-2 w-2 rounded-full bg-lift-accent" />
              </div>
              <div>
                <div className="flex items-center space-x-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-lift-dark">{item.action}</h4>
                  <span className="text-[9px] font-bold text-gray-400 uppercase">&bull; {item.time}</span>
                </div>
                <p className="text-xs text-gray-500 font-sans mt-0.5 leading-relaxed">{item.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 6. REPORT DETAILS DRAWER (Side Drawer panel) */}
      {selectedReportDetails && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 z-40 bg-lift-dark/30 backdrop-blur-sm"
            onClick={() => setSelectedReportDetails(null)}
          />
          {/* Drawer Wrapper */}
          <aside className="fixed inset-y-0 right-0 z-50 w-full max-w-sm border-l border-[#E5E5E5] bg-white p-6 shadow-2xl overflow-y-auto animate-in slide-in-from-right duration-200">
            
            {/* Header close trigger */}
            <div className="flex items-center justify-between border-b border-[#E5E5E5] pb-4 mb-6">
              <h3 className="text-2xl font-heading tracking-widest text-lift-dark uppercase">
                Moderation Audit Ticket
              </h3>
              <button
                onClick={() => setSelectedReportDetails(null)}
                className="border border-[#E5E5E5] p-1.5 rounded-[8px] text-lift-dark/50 hover:text-lift-dark hover:bg-gray-50"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Profile Avatar & Gym Title */}
            <div className="flex flex-col items-start pb-6 border-b border-gray-100 mb-6 text-left space-y-3">
              <div className="flex justify-between items-center w-full">
                <span className="text-xs font-bold uppercase tracking-widest text-gray-400">Ticket: {selectedReportDetails.id}</span>
                <Badge variant={
                  selectedReportDetails.priority === 'Critical' || selectedReportDetails.priority === 'High' ? 'error' : 'warning'
                }>
                  {selectedReportDetails.priority} Priority
                </Badge>
              </div>
              <h4 className="text-xl font-bold text-lift-dark">
                Reported Target: <span className="text-red-600">{selectedReportDetails.reportedUser}</span>
              </h4>
              <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Account Role: {selectedReportDetails.userType}</p>
            </div>

            {/* Report information panels */}
            <div className="space-y-5 text-left text-xs font-sans text-lift-dark">
              
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Violating Category</p>
                <p className="font-semibold mt-1 text-sm">{selectedReportDetails.category}</p>
              </div>

              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Reporter Details</p>
                <div className="mt-1 space-y-0.5 text-sm font-semibold">
                  <p><strong className="font-bold text-lift-dark">Name:</strong> {selectedReportDetails.reportedBy}</p>
                  <p className="text-xs text-gray-400 font-light font-sans">{selectedReportDetails.reporterEmail}</p>
                </div>
              </div>

              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Report Reason Details</p>
                <p className="text-gray-600 mt-1 text-sm leading-relaxed">{selectedReportDetails.reason}</p>
              </div>

              {/* Conversation Log Preview Screenshot */}
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1.5">Conversation / Activity Preview Log</p>
                <div className="border border-[#E5E5E5] bg-gray-50 p-4 rounded-[8px] font-mono text-[10px] leading-relaxed text-gray-600 whitespace-pre-wrap max-h-32 overflow-y-auto">
                  {selectedReportDetails.evidence}
                </div>
              </div>

              {/* Status & Date */}
              <div className="grid grid-cols-2 gap-4 border-t border-b border-gray-100 py-4">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Submitted On</p>
                  <p className="text-sm font-bold text-lift-dark mt-0.5">{selectedReportDetails.date}</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Ticket Status</p>
                  <p className="mt-1">
                    <Badge variant={selectedReportDetails.status === 'Resolved' ? 'success' : 'warning'}>
                      {selectedReportDetails.status}
                    </Badge>
                  </p>
                </div>
              </div>

              {/* Moderator Notes */}
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1.5">Internal Moderator Audit Notes</p>
                <textarea
                  value={selectedReportDetails.notes}
                  onChange={(e) => handleSaveNotes(selectedReportDetails.id, e.target.value)}
                  placeholder="Insert notes, updates, or assigning guidelines..."
                  className="w-full border border-[#E5E5E5] bg-white p-3 rounded-[8px] text-xs font-sans text-lift-dark focus:outline-none focus:border-lift-dark min-h-[72px]"
                />
              </div>

              {/* Action Buttons directly inside Drawer */}
              <div className="border-t border-gray-100 pt-5 mt-6 space-y-3">
                
                {selectedReportDetails.status !== 'Resolved' && (
                  <div className="flex gap-2.5">
                    <Button
                      variant="primary"
                      className="w-full flex items-center justify-center space-x-1"
                      onClick={() => handleUpdateStatus(selectedReportDetails.id, 'Resolved')}
                    >
                      <Check className="h-3.5 w-3.5" />
                      <span>Resolve</span>
                    </Button>
                    <Button
                      variant="outline"
                      className="w-full text-amber-600 border-[#E5E5E5] hover:bg-amber-50"
                      onClick={() => handleUpdateStatus(selectedReportDetails.id, 'Rejected')}
                    >
                      Reject Ticket
                    </Button>
                  </div>
                )}

                {/* Suspension based on role */}
                <div className="border border-red-200 bg-red-50/20 p-3 rounded-[8px] space-y-2">
                  <p className="text-[9px] font-extrabold uppercase tracking-widest text-red-600">Restrict System Privileges</p>
                  <div className="flex flex-col gap-2">
                    {selectedReportDetails.userType === 'User' && (
                      <Button variant="danger" size="sm" className="w-full flex items-center justify-center space-x-1 text-xs py-1.5">
                        <UserX className="h-3.5 w-3.5 mr-1" />
                        <span>Suspend Target User</span>
                      </Button>
                    )}
                    {selectedReportDetails.userType === 'Gym' && (
                      <Button variant="danger" size="sm" className="w-full flex items-center justify-center space-x-1 text-xs py-1.5">
                        <Building className="h-3.5 w-3.5 mr-1" />
                        <span>Suspend Target Gym</span>
                      </Button>
                    )}
                    {selectedReportDetails.userType === 'Trainer' && (
                      <Button variant="danger" size="sm" className="w-full flex items-center justify-center space-x-1 text-xs py-1.5">
                        <ShieldAlert className="h-3.5 w-3.5 mr-1" />
                        <span>Suspend Target Trainer</span>
                      </Button>
                    )}
                  </div>
                </div>

                <Button
                  variant="ghost"
                  className="w-full text-red-500 hover:bg-red-50 border border-transparent"
                  onClick={() => handleDeleteReport(selectedReportDetails.id)}
                >
                  Delete Ticket Log
                </Button>
              </div>

            </div>

          </aside>
        </>
      )}

      {/* Assign Moderator Modal */}
      <Modal isOpen={showAssignModal} onClose={() => setShowAssignModal(false)} title="Assign Moderator Ticket" size="md">
        {assignTargetReport && (
          <form onSubmit={handleAssignModerator} className="space-y-4">
            <div className="text-left font-sans space-y-1">
              <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Selected Ticket</p>
              <p className="text-sm font-bold text-lift-dark">{assignTargetReport.id} - {assignTargetReport.category}</p>
            </div>
            
            <div className="text-left font-sans">
              <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-widest text-lift-dark">Select Moderator Officer</label>
              <select
                value={selectedModerator}
                onChange={(e) => setSelectedModerator(e.target.value)}
                className="w-full border border-[#E5E5E5] rounded-[12px] bg-white px-4 py-3 text-sm text-lift-dark focus:outline-none focus:border-lift-dark font-sans font-semibold uppercase tracking-wider"
              >
                <option value="Mod Alice">Mod Officer Alice</option>
                <option value="Mod Bob">Mod Officer Bob</option>
                <option value="Mod Charlie">Mod Officer Charlie</option>
              </select>
            </div>

            <div className="flex justify-end space-x-3 pt-4 border-t border-gray-100">
              <Button variant="outline" type="button" onClick={() => setShowAssignModal(false)}>Cancel</Button>
              <Button variant="primary" type="submit">Assign & Investigate</Button>
            </div>
          </form>
        )}
      </Modal>

    </div>
  );
};

export default ReportsManagement;