import React, { useState } from 'react';
import { Button, Card, Badge, Input } from '../../components/common';
import {
  Settings,
  Shield,
  Bell,
  Users,
  Activity,
  Award,
  MessageSquare,
  HardDrive,
  Database,
  RefreshCw,
  Cpu,
  Link as LinkIcon,
  CheckCircle,
  AlertCircle,
  ToggleLeft,
  ToggleRight,
  Info,
  Clock,
  Cloud,
  ChevronRight,
  Menu
} from 'lucide-react';

export const AdminSettings = () => {
  // 1. Navigation State
  const [activeTab, setActiveTab] = useState('General');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  // 2. Settings Core States
  // General settings state
  const [general, setGeneral] = useState({
    platformName: 'LiftLink Ecosystem',
    supportEmail: 'support@liftlink.com',
    supportPhone: '+39 06 123 4567',
    timezone: 'UTC +2 (Central European Time)',
    language: 'English (US)',
    maintenanceMode: false,
  });

  // Security settings state
  const [security, setSecurity] = useState({
    passwordPolicy: 'Strong (Min 10 chars, mixed case, number, symbol)',
    twoFactorRequirement: 'For Admins and Gym Owners',
    sessionTimeout: '60 minutes',
    loginAttempts: 5,
    ipWhitelist: false,
  });

  // Notifications settings state
  const [notifications, setNotifications] = useState({
    emailNotifications: true,
    pushNotifications: true,
    systemAlerts: true,
    reportAlerts: true,
    gymApprovalAlerts: true,
    trainerVerificationAlerts: true,
  });

  // User Settings state
  const [userSettings, setUserSettings] = useState({
    defaultMembership: 'Free Standard',
    defaultPrivacy: 'Matching Active',
    accountVerification: true,
    autoSuspendSpam: true,
  });

  // Gym settings state
  const [gymSettings, setGymSettings] = useState({
    gymApprovalRequired: true,
    maxTrainersPerGym: 20,
    membershipVerification: 'QR Token Validation',
    autoApproval: false,
  });

  // Trainer settings state
  const [trainerSettings, setTrainerSettings] = useState({
    trainerVerification: 'Manual Document Audit',
    certificateRequired: true,
    minExperience: '2 Years',
    autoVerification: false,
  });

  // Community settings state
  const [community, setCommunity] = useState({
    allowPosts: true,
    allowComments: true,
    contentModeration: 'AI Flagging & Manual Review',
    autoSpamDetection: true,
  });

  // System stats (telemetry)
  const systemStatus = {
    database: 'Healthy',
    databaseLatency: '8ms',
    api: 'Operational',
    apiLatency: '42ms',
    storageUsage: '124.5 GB / 500 GB (24.9%)',
    cacheStatus: 'Redis Active',
  };

  // Backup state
  const [backup, setBackup] = useState({
    lastBackup: 'August 01, 2026 at 04:30 AM (Automated)',
    backingUp: false,
  });

  // Integrations API Keys
  const [integrations, setIntegrations] = useState({
    googleMapsApi: 'AIzaSyC2_GoogleMapsApiKeyMockVal',
    geminiApi: 'AIzaSyA_GeminiModelApiKeyMockVal',
    cloudinary: 'cloudinary://liftlink_storage_assets',
    emailService: 'Resend AWS SES Node Gateway',
    paymentGateway: 'Stripe Connect API V3',
  });

  // Backup handlers
  const handleBackupNow = () => {
    setBackup(prev => ({ ...prev, backingUp: true }));
    setTimeout(() => {
      setBackup({
        lastBackup: 'August 01, 2026 at 05:13 PM (Manual)',
        backingUp: false,
      });
      setSuccessMessage('System database backup compiled and uploaded safely.');
      setTimeout(() => setSuccessMessage(''), 4000);
    }, 2000);
  };

  // General Form submission
  const handleSaveAllSettings = (e) => {
    e.preventDefault();
    setSuccessMessage('All system configuration registers updated successfully.');
    setTimeout(() => setSuccessMessage(''), 4000);
  };

  // Reset defaults handler
  const handleResetDefaults = () => {
    if (window.confirm('Reset all platform settings to LiftLink system factory defaults?')) {
      setSuccessMessage('All configurations reset to platform factory defaults.');
      setTimeout(() => setSuccessMessage(''), 4000);
    }
  };

  const tabs = [
    { name: 'General', icon: Settings },
    { name: 'Security', icon: Shield },
    { name: 'Notifications', icon: Bell },
    { name: 'User Management', icon: Users },
    { name: 'Gym Settings', icon: Activity },
    { name: 'Trainer Settings', icon: Award },
    { name: 'Community', icon: MessageSquare },
    { name: 'System', icon: Cpu },
    { name: 'Backup', icon: Database },
    { name: 'Integrations', icon: LinkIcon },
  ];

  return (
    <div className="space-y-8 font-sans text-left max-w-7xl mx-auto pb-24 relative">

      {/* 1. Page Title & Subtitle */}
      <div className="flex flex-col justify-between border-b border-[#E5E5E5] pb-6 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-4xl font-extrabold tracking-wide text-lift-dark font-heading">
            Platform Settings
          </h2>
          <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mt-1">
            Configure platform preferences, security policies and system-wide settings.
          </p>
        </div>

        {/* Mobile menu trigger */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="flex sm:hidden mt-4 items-center space-x-2 border border-[#E5E5E5] bg-white px-4 py-2.5 text-xs font-bold uppercase tracking-wider rounded-[8px]"
        >
          <Menu className="h-4 w-4" />
          <span>Menu: {activeTab}</span>
        </button>
      </div>

      {/* Action alerts */}
      {successMessage && (
        <div className="flex items-center space-x-2 border border-emerald-200 bg-emerald-50 px-4 py-3.5 text-xs font-bold uppercase tracking-wider text-emerald-700 rounded-[12px] shadow-sm animate-fade-in">
          <CheckCircle className="h-4.5 w-4.5 text-emerald-600" />
          <span>{successMessage}</span>
        </div>
      )}

      {/* 2. TAB LAYOUT - GRID */}
      <div className="grid grid-cols-1 gap-8 md:grid-cols-4 items-start">
        
        {/* LEFT SETTINGS MENU - Sidebar */}
        <div className={`md:block ${mobileMenuOpen ? 'block' : 'hidden md:block'} md:col-span-1`}>
          <div className="border border-[#E5E5E5] bg-white rounded-[12px] p-3 shadow-sm space-y-1">
            <div className="px-3 py-2 border-b border-gray-100 mb-2">
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-gray-400">Settings Panels</span>
            </div>
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.name;
              return (
                <button
                  key={tab.name}
                  type="button"
                  onClick={() => {
                    setActiveTab(tab.name);
                    setMobileMenuOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-[8px] text-xs font-bold uppercase tracking-wider transition-all text-left ${
                    isActive
                      ? 'bg-[#FF6B35] text-white border border-[#FF6B35] shadow-xs'
                      : 'text-lift-dark hover:bg-gray-50 border border-transparent'
                  }`}
                >
                  <div className="flex items-center space-x-2.5">
                    <Icon className="h-4 w-4" />
                    <span>{tab.name}</span>
                  </div>
                  <ChevronRight className={`h-3 w-3 ${isActive ? 'text-lift-dark' : 'text-gray-300'}`} />
                </button>
              );
            })}
          </div>
        </div>

        {/* RIGHT CONTENT PANEL (3 Cols) */}
        <div className="md:col-span-3">
          
          <form onSubmit={handleSaveAllSettings} className="space-y-6">
            
            {/* GENERAL TAB */}
            {activeTab === 'General' && (
              <Card className="border border-[#E5E5E5] p-6 shadow-sm">
                <Card.Body className="p-0 text-left space-y-6">
                  <h4 className="text-2xl font-bold tracking-wider font-heading text-lift-dark uppercase border-b border-gray-100 pb-3 flex items-center">
                    <Settings className="h-5 w-5 mr-2 text-gray-400" />
                    <span>General Configuration</span>
                  </h4>

                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <Input
                      label="Platform Name"
                      type="text"
                      value={general.platformName}
                      onChange={(e) => setGeneral({ ...general, platformName: e.target.value })}
                    />
                    <Input
                      label="Platform Logo File Context"
                      type="text"
                      disabled
                      value="/assets/logo-vector-neon.svg"
                      className="bg-gray-50 text-gray-400 border-dashed"
                    />
                    <Input
                      label="Support Email"
                      type="email"
                      value={general.supportEmail}
                      onChange={(e) => setGeneral({ ...general, supportEmail: e.target.value })}
                    />
                    <Input
                      label="Support Phone Line"
                      type="text"
                      value={general.supportPhone}
                      onChange={(e) => setGeneral({ ...general, supportPhone: e.target.value })}
                    />
                    
                    <div className="space-y-1.5 text-left">
                      <label className="block text-[11px] font-bold uppercase tracking-widest text-lift-dark">Global Timezone</label>
                      <select
                        value={general.timezone}
                        onChange={(e) => setGeneral({ ...general, timezone: e.target.value })}
                        className="w-full border border-[#E5E5E5] rounded-[12px] bg-white px-4 py-3 text-sm text-lift-dark focus:outline-none focus:border-lift-dark"
                      >
                        <option value="UTC +2 (Central European Time)">UTC +2 (Central European Time)</option>
                        <option value="UTC +0 (Greenwich Mean Time)">UTC +0 (Greenwich Mean Time)</option>
                        <option value="UTC -4 (Eastern Standard Time)">UTC -4 (Eastern Standard Time)</option>
                        <option value="UTC +5:30 (Indian Standard Time)">UTC +5:30 (Indian Standard Time)</option>
                      </select>
                    </div>

                    <div className="space-y-1.5 text-left">
                      <label className="block text-[11px] font-bold uppercase tracking-widest text-lift-dark">Default Language</label>
                      <select
                        value={general.language}
                        onChange={(e) => setGeneral({ ...general, language: e.target.value })}
                        className="w-full border border-[#E5E5E5] rounded-[12px] bg-white px-4 py-3 text-sm text-lift-dark focus:outline-none focus:border-lift-dark"
                      >
                        <option value="English (US)">English (US)</option>
                        <option value="Italiano (IT)">Italiano (IT)</option>
                        <option value="Español (ES)">Español (ES)</option>
                      </select>
                    </div>
                  </div>

                  <div className="border-t border-gray-100 pt-5 mt-5 flex items-center justify-between bg-gray-50/50 p-4 rounded-[12px]">
                    <div>
                      <h5 className="text-sm font-bold text-lift-dark uppercase flex items-center">
                        Platform Maintenance Mode
                        {general.maintenanceMode && <Badge variant="warning" className="ml-2">Active</Badge>}
                      </h5>
                      <p className="text-xs text-gray-500 font-sans mt-0.5">Enabling maintenance mode blocks public requests with a static countdown banner.</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setGeneral({ ...general, maintenanceMode: !general.maintenanceMode })}
                      className={`relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                        general.maintenanceMode ? 'bg-lift-dark' : 'bg-gray-200'
                      }`}
                    >
                      <span
                        className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-lift-accent shadow ring-0 transition duration-200 ease-in-out ${
                          general.maintenanceMode ? 'translate-x-5' : 'translate-x-0'
                        }`}
                      />
                    </button>
                  </div>
                </Card.Body>
              </Card>
            )}

            {/* SECURITY TAB */}
            {activeTab === 'Security' && (
              <Card className="border border-[#E5E5E5] p-6 shadow-sm">
                <Card.Body className="p-0 text-left space-y-6">
                  <h4 className="text-2xl font-bold tracking-wider font-heading text-lift-dark uppercase border-b border-gray-100 pb-3 flex items-center">
                    <Shield className="h-5 w-5 mr-2 text-gray-400" />
                    <span>Security & Access Control Policies</span>
                  </h4>

                  <div className="space-y-5">
                    <div className="space-y-1.5 text-left">
                      <label className="block text-[11px] font-bold uppercase tracking-widest text-lift-dark">Password Complexity Rule</label>
                      <select
                        value={security.passwordPolicy}
                        onChange={(e) => setSecurity({ ...security, passwordPolicy: e.target.value })}
                        className="w-full border border-[#E5E5E5] rounded-[12px] bg-white px-4 py-3 text-sm text-lift-dark focus:outline-none focus:border-lift-dark"
                      >
                        <option value="Strong (Min 10 chars, mixed case, number, symbol)">Strong (Min 10 chars, mixed case, number, symbol)</option>
                        <option value="Medium (Min 8 chars, alphanumeric)">Medium (Min 8 chars, alphanumeric)</option>
                        <option value="Legacy (Min 6 chars, any case)">Legacy (Min 6 chars, any case)</option>
                      </select>
                    </div>

                    <div className="space-y-1.5 text-left">
                      <label className="block text-[11px] font-bold uppercase tracking-widest text-lift-dark">Two Factor Authentication (2FA) policy</label>
                      <select
                        value={security.twoFactorRequirement}
                        onChange={(e) => setSecurity({ ...security, twoFactorRequirement: e.target.value })}
                        className="w-full border border-[#E5E5E5] rounded-[12px] bg-white px-4 py-3 text-sm text-lift-dark focus:outline-none focus:border-lift-dark"
                      >
                        <option value="For Admins and Gym Owners">For Admins and Gym Owners (Strongly Recommended)</option>
                        <option value="Required for All Users">Required for All Users (Enterprise Access)</option>
                        <option value="Optional for All">Optional for All (Unsecure)</option>
                      </select>
                    </div>

                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                      <div className="space-y-1.5 text-left">
                        <label className="block text-[11px] font-bold uppercase tracking-widest text-lift-dark">Session Expiry Timeout</label>
                        <select
                          value={security.sessionTimeout}
                          onChange={(e) => setSecurity({ ...security, sessionTimeout: e.target.value })}
                          className="w-full border border-[#E5E5E5] rounded-[12px] bg-white px-4 py-3 text-sm text-lift-dark focus:outline-none focus:border-lift-dark"
                        >
                          <option value="60 minutes">60 minutes</option>
                          <option value="15 minutes">15 minutes</option>
                          <option value="24 hours">24 hours</option>
                        </select>
                      </div>

                      <Input
                        label="Maximum Login Attempts"
                        type="number"
                        min="3"
                        max="10"
                        value={security.loginAttempts}
                        onChange={(e) => setSecurity({ ...security, loginAttempts: parseInt(e.target.value) })}
                      />
                    </div>

                    <div className="border-t border-gray-100 pt-5 mt-5 flex items-center justify-between bg-gray-50/50 p-4 rounded-[12px]">
                      <div>
                        <h5 className="text-sm font-bold text-lift-dark uppercase flex items-center">
                          Enable IP Whitelisting
                          {security.ipWhitelist && <Badge variant="accent" className="ml-2">Active</Badge>}
                        </h5>
                        <p className="text-xs text-gray-500 font-sans mt-0.5">Restrict admin workspace logins to designated enterprise office IP blocks.</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setSecurity({ ...security, ipWhitelist: !security.ipWhitelist })}
                        className={`relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                          security.ipWhitelist ? 'bg-lift-dark' : 'bg-gray-200'
                        }`}
                      >
                        <span
                          className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-lift-accent shadow ring-0 transition duration-200 ease-in-out ${
                            security.ipWhitelist ? 'translate-x-5' : 'translate-x-0'
                          }`}
                        />
                      </button>
                    </div>

                  </div>
                </Card.Body>
              </Card>
            )}

            {/* NOTIFICATIONS TAB */}
            {activeTab === 'Notifications' && (
              <Card className="border border-[#E5E5E5] p-6 shadow-sm">
                <Card.Body className="p-0 text-left space-y-6">
                  <h4 className="text-2xl font-bold tracking-wider font-heading text-lift-dark uppercase border-b border-gray-100 pb-3 flex items-center">
                    <Bell className="h-5 w-5 mr-2 text-gray-400" />
                    <span>Global Notification Dispatch Preferences</span>
                  </h4>

                  <div className="space-y-4 font-sans text-xs text-lift-dark">
                    <p className="text-xs text-gray-400 font-sans mb-4">Toggle automated communication alerts dispatched across email, push endpoints, or system alerts.</p>
                    
                    {[
                      { key: 'emailNotifications', title: 'Global Email Notifications', desc: 'Dispatches automated platform transaction records.' },
                      { key: 'pushNotifications', title: 'Mobile Device Push Notifications', desc: 'Alerts workout matching status and direct communications.' },
                      { key: 'systemAlerts', title: 'Telemetry Critical System Alerts', desc: 'Alerts operations when server nodes or latency exceed thresholds.' },
                      { key: 'reportAlerts', title: 'User Harassment & Report Alerts', desc: 'Dispatches instant alert to moderators when thread flags exceed limit.' },
                      { key: 'gymApprovalAlerts', title: 'Gym Partner Registration Alerts', desc: 'Triggers notification upon new gym document submissions.' },
                      { key: 'trainerVerificationAlerts', title: 'Trainer Credentials Verification Alerts', desc: 'Triggers review task when a fitness coach requests authentication.' },
                    ].map((notif) => (
                      <label key={notif.key} className="flex items-center justify-between p-4 border border-[#E5E5E5] rounded-[12px] bg-white hover:bg-gray-50/50 cursor-pointer transition-colors">
                        <div className="pr-4">
                          <span className="font-bold text-lift-dark block uppercase tracking-wider text-[11px]">{notif.title}</span>
                          <span className="text-[10px] text-gray-400 font-light font-sans block mt-0.5">{notif.desc}</span>
                        </div>
                        <input
                          type="checkbox"
                          checked={notifications[notif.key]}
                          onChange={(e) => setNotifications({ ...notifications, [notif.key]: e.target.checked })}
                          className="h-4 w-4 border-2 border-lift-dark rounded-[4px] accent-lift-dark cursor-pointer"
                        />
                      </label>
                    ))}
                  </div>
                </Card.Body>
              </Card>
            )}

            {/* USER MANAGEMENT TAB */}
            {activeTab === 'User Management' && (
              <Card className="border border-[#E5E5E5] p-6 shadow-sm">
                <Card.Body className="p-0 text-left space-y-6">
                  <h4 className="text-2xl font-bold tracking-wider font-heading text-lift-dark uppercase border-b border-gray-100 pb-3 flex items-center">
                    <Users className="h-5 w-5 mr-2 text-gray-400" />
                    <span>Global User Directory Configurations</span>
                  </h4>

                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div className="space-y-1.5 text-left">
                      <label className="block text-[11px] font-bold uppercase tracking-widest text-lift-dark">Default Registration Membership</label>
                      <select
                        value={userSettings.defaultMembership}
                        onChange={(e) => setUserSettings({ ...userSettings, defaultMembership: e.target.value })}
                        className="w-full border border-[#E5E5E5] rounded-[12px] bg-white px-4 py-3 text-sm text-lift-dark focus:outline-none focus:border-lift-dark"
                      >
                        <option value="Free Standard">Free Standard Tier</option>
                        <option value="Premium Matchmaker Trial">Premium Matchmaker Trial (7 Days)</option>
                        <option value="Trainer Starter Tier">Trainer Starter Tier</option>
                      </select>
                    </div>

                    <div className="space-y-1.5 text-left">
                      <label className="block text-[11px] font-bold uppercase tracking-widest text-lift-dark">Default Registration Privacy</label>
                      <select
                        value={userSettings.defaultPrivacy}
                        onChange={(e) => setUserSettings({ ...userSettings, defaultPrivacy: e.target.value })}
                        className="w-full border border-[#E5E5E5] rounded-[12px] bg-white px-4 py-3 text-sm text-lift-dark focus:outline-none focus:border-lift-dark"
                      >
                        <option value="Matching Active">Matching Active (Searchable & Connectable)</option>
                        <option value="Private Only">Private Only (Hidden from matchmaking)</option>
                        <option value="Gym Terminal Sync">Gym Terminal Sync only</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-4 pt-4 border-t border-gray-100">
                    <label className="flex items-center justify-between p-4 border border-[#E5E5E5] rounded-[12px] bg-white hover:bg-gray-50/50 cursor-pointer transition-colors">
                      <div>
                        <span className="font-bold text-lift-dark block uppercase tracking-wider text-[11px]">Enforce Account Email Verification</span>
                        <span className="text-[10px] text-gray-400 font-light font-sans block mt-0.5">Disallows workout scheduling or community chat access before address confirmation.</span>
                      </div>
                      <input
                        type="checkbox"
                        checked={userSettings.accountVerification}
                        onChange={(e) => setUserSettings({ ...userSettings, accountVerification: e.target.checked })}
                        className="h-4 w-4 border-2 border-lift-dark rounded-[4px] accent-lift-dark cursor-pointer"
                      />
                    </label>

                    <label className="flex items-center justify-between p-4 border border-[#E5E5E5] rounded-[12px] bg-white hover:bg-gray-50/50 cursor-pointer transition-colors">
                      <div>
                        <span className="font-bold text-lift-dark block uppercase tracking-wider text-[11px]">Auto Suspend Flagged Spam Profiles</span>
                        <span className="text-[10px] text-gray-400 font-light font-sans block mt-0.5">Automatically isolates user access when AI flags community thread posts as fraudulent.</span>
                      </div>
                      <input
                        type="checkbox"
                        checked={userSettings.autoSuspendSpam}
                        onChange={(e) => setUserSettings({ ...userSettings, autoSuspendSpam: e.target.checked })}
                        className="h-4 w-4 border-2 border-lift-dark rounded-[4px] accent-lift-dark cursor-pointer"
                      />
                    </label>
                  </div>
                </Card.Body>
              </Card>
            )}

            {/* GYM SETTINGS TAB */}
            {activeTab === 'Gym Settings' && (
              <Card className="border border-[#E5E5E5] p-6 shadow-sm">
                <Card.Body className="p-0 text-left space-y-6">
                  <h4 className="text-2xl font-bold tracking-wider font-heading text-lift-dark uppercase border-b border-gray-100 pb-3 flex items-center">
                    <Activity className="h-5 w-5 mr-2 text-gray-400" />
                    <span>Global Gym Partner Directory Parameters</span>
                  </h4>

                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <Input
                      label="Maximum Affiliated Coaches Per Gym"
                      type="number"
                      value={gymSettings.maxTrainersPerGym}
                      onChange={(e) => setGymSettings({ ...gymSettings, maxTrainersPerGym: parseInt(e.target.value) })}
                    />

                    <div className="space-y-1.5 text-left">
                      <label className="block text-[11px] font-bold uppercase tracking-widest text-lift-dark">Gym Membership Verification System</label>
                      <select
                        value={gymSettings.membershipVerification}
                        onChange={(e) => setGymSettings({ ...gymSettings, membershipVerification: e.target.value })}
                        className="w-full border border-[#E5E5E5] rounded-[12px] bg-white px-4 py-3 text-sm text-lift-dark focus:outline-none focus:border-lift-dark"
                      >
                        <option value="QR Token Validation">QR Token Validation (Instant Scan)</option>
                        <option value="Manual List Audit">Manual List Audit (Register Check)</option>
                        <option value="Third-Party SSO Link">Third-Party SSO API Link</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-4 pt-4 border-t border-gray-100">
                    <label className="flex items-center justify-between p-4 border border-[#E5E5E5] rounded-[12px] bg-white hover:bg-gray-50/50 cursor-pointer transition-colors">
                      <div>
                        <span className="font-bold text-lift-dark block uppercase tracking-wider text-[11px]">Enforce Administrative Gym Document Review</span>
                        <span className="text-[10px] text-gray-400 font-light font-sans block mt-0.5">Gym business listings remain private until certificates and credentials are audited by admins.</span>
                      </div>
                      <input
                        type="checkbox"
                        checked={gymSettings.gymApprovalRequired}
                        onChange={(e) => setGymSettings({ ...gymSettings, gymApprovalRequired: e.target.checked })}
                        className="h-4 w-4 border-2 border-lift-dark rounded-[4px] accent-lift-dark cursor-pointer"
                      />
                    </label>

                    <label className="flex items-center justify-between p-4 border border-[#E5E5E5] rounded-[12px] bg-white hover:bg-gray-50/50 cursor-pointer transition-colors">
                      <div>
                        <span className="font-bold text-lift-dark block uppercase tracking-wider text-[11px]">Auto Verification of Franchise Terminals</span>
                        <span className="text-[10px] text-gray-400 font-light font-sans block mt-0.5">Bypasses verification steps for global gyms (Gold's, Anytime Fitness, McFit).</span>
                      </div>
                      <input
                        type="checkbox"
                        checked={gymSettings.autoApproval}
                        onChange={(e) => setGymSettings({ ...gymSettings, autoApproval: e.target.checked })}
                        className="h-4 w-4 border-2 border-lift-dark rounded-[4px] accent-lift-dark cursor-pointer"
                      />
                    </label>
                  </div>
                </Card.Body>
              </Card>
            )}

            {/* TRAINER SETTINGS TAB */}
            {activeTab === 'Trainer Settings' && (
              <Card className="border border-[#E5E5E5] p-6 shadow-sm">
                <Card.Body className="p-0 text-left space-y-6">
                  <h4 className="text-2xl font-bold tracking-wider font-heading text-lift-dark uppercase border-b border-gray-100 pb-3 flex items-center">
                    <Award className="h-5 w-5 mr-2 text-gray-400" />
                    <span>Global Trainer Profile Standards</span>
                  </h4>

                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div className="space-y-1.5 text-left">
                      <label className="block text-[11px] font-bold uppercase tracking-widest text-lift-dark">Verification Flow</label>
                      <select
                        value={trainerSettings.trainerVerification}
                        onChange={(e) => setTrainerSettings({ ...trainerSettings, trainerVerification: e.target.value })}
                        className="w-full border border-[#E5E5E5] rounded-[12px] bg-white px-4 py-3 text-sm text-lift-dark focus:outline-none focus:border-lift-dark"
                      >
                        <option value="Manual Document Audit">Manual Document Audit</option>
                        <option value="Verified Gym Affiliate Only">Verified Gym Affiliate Only (Auto Check)</option>
                        <option value="No Validation Required">No Validation Required (Unsafe)</option>
                      </select>
                    </div>

                    <div className="space-y-1.5 text-left">
                      <label className="block text-[11px] font-bold uppercase tracking-widest text-lift-dark">Minimum Experience Requirement</label>
                      <select
                        value={trainerSettings.minExperience}
                        onChange={(e) => setTrainerSettings({ ...trainerSettings, minExperience: e.target.value })}
                        className="w-full border border-[#E5E5E5] rounded-[12px] bg-white px-4 py-3 text-sm text-lift-dark focus:outline-none focus:border-lift-dark"
                      >
                        <option value="2 Years">2 Years</option>
                        <option value="5 Years">5 Years (Senior Level)</option>
                        <option value="No Minimum">No Minimum Requirement</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-4 pt-4 border-t border-gray-100">
                    <label className="flex items-center justify-between p-4 border border-[#E5E5E5] rounded-[12px] bg-white hover:bg-gray-50/50 cursor-pointer transition-colors">
                      <div>
                        <span className="font-bold text-lift-dark block uppercase tracking-wider text-[11px]">Enforce Fitness Certification Upload</span>
                        <span className="text-[10px] text-gray-400 font-light font-sans block mt-0.5">Trainers must upload a valid personal training cert (CONI, NASM, REPs) to clear registration.</span>
                      </div>
                      <input
                        type="checkbox"
                        checked={trainerSettings.certificateRequired}
                        onChange={(e) => setTrainerSettings({ ...trainerSettings, certificateRequired: e.target.checked })}
                        className="h-4 w-4 border-2 border-lift-dark rounded-[4px] accent-lift-dark cursor-pointer"
                      />
                    </label>

                    <label className="flex items-center justify-between p-4 border border-[#E5E5E5] rounded-[12px] bg-white hover:bg-gray-50/50 cursor-pointer transition-colors">
                      <div>
                        <span className="font-bold text-lift-dark block uppercase tracking-wider text-[11px]">Auto Verify Gym-Endorsed Coaches</span>
                        <span className="text-[10px] text-gray-400 font-light font-sans block mt-0.5">Automatically clear coach profile reviews when verified partner gym managers endorse the trainer.</span>
                      </div>
                      <input
                        type="checkbox"
                        checked={trainerSettings.autoVerification}
                        onChange={(e) => setTrainerSettings({ ...trainerSettings, autoVerification: e.target.checked })}
                        className="h-4 w-4 border-2 border-lift-dark rounded-[4px] accent-lift-dark cursor-pointer"
                      />
                    </label>
                  </div>
                </Card.Body>
              </Card>
            )}

            {/* COMMUNITY TAB */}
            {activeTab === 'Community' && (
              <Card className="border border-[#E5E5E5] p-6 shadow-sm">
                <Card.Body className="p-0 text-left space-y-6">
                  <h4 className="text-2xl font-bold tracking-wider font-heading text-lift-dark uppercase border-b border-gray-100 pb-3 flex items-center">
                    <MessageSquare className="h-5 w-5 mr-2 text-gray-400" />
                    <span>Global Feed & Chat Moderation Policies</span>
                  </h4>

                  <div className="space-y-4">
                    <label className="flex items-center justify-between p-4 border border-[#E5E5E5] rounded-[12px] bg-white hover:bg-gray-50/50 cursor-pointer transition-colors">
                      <div>
                        <span className="font-bold text-lift-dark block uppercase tracking-wider text-[11px]">Allow User Posts in Community Feed</span>
                        <span className="text-[10px] text-gray-400 font-light font-sans block mt-0.5">Allows general members to publish matching logs and text threads.</span>
                      </div>
                      <input
                        type="checkbox"
                        checked={community.allowPosts}
                        onChange={(e) => setCommunity({ ...community, allowPosts: e.target.checked })}
                        className="h-4 w-4 border-2 border-lift-dark rounded-[4px] accent-lift-dark cursor-pointer"
                      />
                    </label>

                    <label className="flex items-center justify-between p-4 border border-[#E5E5E5] rounded-[12px] bg-white hover:bg-gray-50/50 cursor-pointer transition-colors">
                      <div>
                        <span className="font-bold text-lift-dark block uppercase tracking-wider text-[11px]">Allow Community Comments and Replies</span>
                        <span className="text-[10px] text-gray-400 font-light font-sans block mt-0.5">Enables general thread conversation feeds.</span>
                      </div>
                      <input
                        type="checkbox"
                        checked={community.allowComments}
                        onChange={(e) => setCommunity({ ...community, allowComments: e.target.checked })}
                        className="h-4 w-4 border-2 border-lift-dark rounded-[4px] accent-lift-dark cursor-pointer"
                      />
                    </label>

                    <div className="space-y-1.5 text-left pt-2">
                      <label className="block text-[11px] font-bold uppercase tracking-widest text-lift-dark">Content Moderation Standard</label>
                      <select
                        value={community.contentModeration}
                        onChange={(e) => setCommunity({ ...community, contentModeration: e.target.value })}
                        className="w-full border border-[#E5E5E5] rounded-[12px] bg-white px-4 py-3 text-sm text-lift-dark focus:outline-none focus:border-lift-dark"
                      >
                        <option value="AI Flagging & Manual Review">AI Flagging & Manual Review (Recommended)</option>
                        <option value="Strict Manual Admin Pre-Approve">Strict Manual Admin Pre-Approve (High Overhead)</option>
                        <option value="Unrestricted Postings">Unrestricted Postings (Public Hazard)</option>
                      </select>
                    </div>

                    <label className="flex items-center justify-between p-4 border border-[#E5E5E5] rounded-[12px] bg-white hover:bg-gray-50/50 cursor-pointer transition-colors">
                      <div>
                        <span className="font-bold text-lift-dark block uppercase tracking-wider text-[11px]">Automated AI Spam & Phishing Isolation</span>
                        <span className="text-[10px] text-gray-400 font-light font-sans block mt-0.5">Integrates model classifiers to prevent advertisement spam.</span>
                      </div>
                      <input
                        type="checkbox"
                        checked={community.autoSpamDetection}
                        onChange={(e) => setCommunity({ ...community, autoSpamDetection: e.target.checked })}
                        className="h-4 w-4 border-2 border-lift-dark rounded-[4px] accent-lift-dark cursor-pointer"
                      />
                    </label>
                  </div>
                </Card.Body>
              </Card>
            )}

            {/* SYSTEM TAB */}
            {activeTab === 'System' && (
              <Card className="border border-[#E5E5E5] p-6 shadow-sm">
                <Card.Body className="p-0 text-left space-y-6">
                  <h4 className="text-2xl font-bold tracking-wider font-heading text-lift-dark uppercase border-b border-gray-100 pb-3 flex items-center">
                    <Cpu className="h-5 w-5 mr-2 text-gray-400" />
                    <span>System Telemetry & Health</span>
                  </h4>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {[
                      { label: 'Postgres Database Cluster', val: systemStatus.database, extra: `Latency: ${systemStatus.databaseLatency}`, ok: true },
                      { label: 'API Gateway Proxy Router', val: systemStatus.api, extra: `Latency: ${systemStatus.apiLatency}`, ok: true },
                      { label: 'S3 Cloud Media Storage', val: systemStatus.storageUsage, extra: 'Capacity: 500GB SSD', ok: true },
                      { label: 'Redis InMemory Session Cache', val: systemStatus.cacheStatus, extra: 'Cluster Sync Ok', ok: true },
                    ].map((stat, i) => (
                      <div key={i} className="border border-[#E5E5E5] bg-gray-50/50 p-4 rounded-[12px] flex items-center justify-between">
                        <div>
                          <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block">{stat.label}</span>
                          <span className="font-heading font-extrabold text-lift-dark text-lg mt-1 block uppercase">{stat.val}</span>
                          <span className="text-[10px] font-mono text-gray-500 block mt-0.5">{stat.extra}</span>
                        </div>
                        <div className="flex h-3 w-3 relative">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                          <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500" />
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="border-t border-gray-100 pt-5 mt-5 text-xs text-gray-400 font-sans flex items-start space-x-2">
                    <Info className="h-4 w-4 text-lift-dark flex-shrink-0 mt-0.5" />
                    <span>Live telemetries sync every 30 seconds. To configure health check hooks or threshold parameters, navigate to the Integrations dashboard.</span>
                  </div>
                </Card.Body>
              </Card>
            )}

            {/* BACKUP TAB */}
            {activeTab === 'Backup' && (
              <Card className="border border-[#E5E5E5] p-6 shadow-sm">
                <Card.Body className="p-0 text-left space-y-6">
                  <h4 className="text-2xl font-bold tracking-wider font-heading text-lift-dark uppercase border-b border-gray-100 pb-3 flex items-center">
                    <Database className="h-5 w-5 mr-2 text-gray-400" />
                    <span>Database Backup & Restoration</span>
                  </h4>

                  <div className="border border-[#E5E5E5] bg-gray-50/50 p-5 rounded-[12px] space-y-4">
                    <div className="flex items-center justify-between flex-wrap gap-2">
                      <div className="flex items-center space-x-3">
                        <Clock className="h-5 w-5 text-lift-dark" />
                        <div>
                          <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block">Last Snapshot Log</span>
                          <span className="font-semibold text-xs mt-0.5 block">{backup.lastBackup}</span>
                        </div>
                      </div>
                      <Badge variant="success">Safe Sync</Badge>
                    </div>

                    <div className="text-xs text-gray-500 font-sans leading-relaxed border-t border-gray-200/60 pt-4">
                      Snapshots store user logs, trainer document audits, gym verification catalogs, and structural community configurations in AWS S3 container vaults.
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2.5 font-heading">
                    <Button
                      type="button"
                      variant="dark"
                      size="sm"
                      isLoading={backup.backingUp}
                      onClick={handleBackupNow}
                      className="flex items-center"
                    >
                      <RefreshCw className="h-3.5 w-3.5 mr-1" />
                      <span>Compile Backup Now</span>
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      disabled={backup.backingUp}
                      onClick={() => setSuccessMessage('Restoring backup ledger snapshot...')}
                      className="border border-lift-dark"
                    >
                      Restore Snapshot
                    </Button>
                  </div>
                </Card.Body>
              </Card>
            )}

            {/* INTEGRATIONS TAB */}
            {activeTab === 'Integrations' && (
              <Card className="border border-[#E5E5E5] p-6 shadow-sm">
                <Card.Body className="p-0 text-left space-y-6">
                  <h4 className="text-2xl font-bold tracking-wider font-heading text-lift-dark uppercase border-b border-gray-100 pb-3 flex items-center">
                    <LinkIcon className="h-5 w-5 mr-2 text-gray-400" />
                    <span>Integrations & API Gateways</span>
                  </h4>

                  <div className="space-y-4">
                    <div className="border border-[#E5E5E5] p-4 rounded-[12px] bg-white text-left space-y-3.5">
                      <div className="flex items-center justify-between border-b border-gray-100 pb-2.5">
                        <div className="flex items-center space-x-2">
                          <Cloud className="h-4.5 w-4.5 text-gray-400" />
                          <span className="text-xs font-bold text-lift-dark uppercase">Google Maps API (Map SDK)</span>
                        </div>
                        <Badge variant="accent">Connected</Badge>
                      </div>
                      <Input
                        type="text"
                        value={integrations.googleMapsApi}
                        onChange={(e) => setIntegrations({ ...integrations, googleMapsApi: e.target.value })}
                        placeholder="Google Maps API Key"
                      />
                    </div>

                    <div className="border border-[#E5E5E5] p-4 rounded-[12px] bg-white text-left space-y-3.5">
                      <div className="flex items-center justify-between border-b border-gray-100 pb-2.5">
                        <div className="flex items-center space-x-2">
                          <Cpu className="h-4.5 w-4.5 text-gray-400" />
                          <span className="text-xs font-bold text-lift-dark uppercase">Gemini AI Model (Matching Engine)</span>
                        </div>
                        <Badge variant="accent">Connected</Badge>
                      </div>
                      <Input
                        type="text"
                        value={integrations.geminiApi}
                        onChange={(e) => setIntegrations({ ...integrations, geminiApi: e.target.value })}
                        placeholder="Gemini API Key"
                      />
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                      <div className="border border-[#E5E5E5] p-4 rounded-[12px] bg-white space-y-3">
                        <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block">Cloud Media Gateway</span>
                        <span className="font-heading font-extrabold text-lift-dark text-base block uppercase">Cloudinary Storage</span>
                        <Badge variant="neutral" className="mt-1">V2 Assets</Badge>
                      </div>

                      <div className="border border-[#E5E5E5] p-4 rounded-[12px] bg-white space-y-3">
                        <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block">Email Dispatch SMTP</span>
                        <span className="font-heading font-extrabold text-lift-dark text-base block uppercase">Resend (AWS SES)</span>
                        <Badge variant="neutral" className="mt-1">Active Gateway</Badge>
                      </div>

                      <div className="border border-[#E5E5E5] p-4 rounded-[12px] bg-white space-y-3">
                        <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block">Payment Merchant</span>
                        <span className="font-heading font-extrabold text-lift-dark text-base block uppercase">Stripe Connect</span>
                        <Badge variant="neutral" className="mt-1">V3 API Sync</Badge>
                      </div>
                    </div>
                  </div>
                </Card.Body>
              </Card>
            )}

            {/* 3. PERSISTENT ACTION FOOTER */}
            <div className="border border-[#E5E5E5] bg-white rounded-[12px] p-4 flex flex-col justify-between items-center sm:flex-row shadow-md gap-4">
              <div className="text-left font-sans text-xs text-gray-400 flex items-center space-x-1.5">
                <Info className="h-4 w-4 text-lift-dark flex-shrink-0" />
                <span>Adjusting these parameters modifies runtime platform variables in the active environment.</span>
              </div>
              <div className="flex items-center space-x-3 w-full sm:w-auto font-heading">
                <Button type="button" variant="outline" onClick={handleResetDefaults} className="w-full sm:w-auto px-6 py-2.5">
                  Reset Defaults
                </Button>
                <Button type="submit" variant="primary" className="w-full sm:w-auto px-6 py-2.5">
                  Save Changes
                </Button>
              </div>
            </div>

          </form>

        </div>

      </div>

    </div>
  );
};

export default AdminSettings;