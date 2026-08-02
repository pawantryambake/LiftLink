import React, { useState } from 'react';
import { Button, Card, Badge, Input } from '../../components/common';
import {
  User,
  Mail,
  Phone,
  Building,
  MapPin,
  ShieldCheck,
  Key,
  Smartphone,
  Laptop,
  LogOut,
  Clock,
  Globe,
  Camera,
  Bell,
  Lock,
  Calendar,
  CheckCircle,
  AlertCircle,
  Eye,
  EyeOff
} from 'lucide-react';

export const AdminProfile = () => {
  // 1. Edit State Management
  const [isEditing, setIsEditing] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  // 2. Personal Information Form Data
  const [formData, setFormData] = useState({
    fullName: 'Alexander Pierce',
    email: 'a.pierce@liftlink.com',
    phone: '+39 333 456 7890',
    employeeId: 'LL-EMP-8820',
    department: 'Platform Operations & Security',
    location: 'Rome, Italy',
  });

  // Keep a backup of data to restore on cancel
  const [tempFormData, setTempFormData] = useState({ ...formData });

  // 3. Security Credentials Form Data
  const [showPasswordSection, setShowPasswordSection] = useState(false);
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });

  // 4. Two Factor & Sessions Data
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(true);
  const [activeSessions, setActiveSessions] = useState([
    { id: 'sess-1', device: 'Chrome, Windows 11', ip: '93.34.12.188', location: 'Rome, Italy', isCurrent: true },
    { id: 'sess-2', device: 'Safari, iPhone 15 Pro', ip: '37.112.4.99', location: 'Milan, Italy', isCurrent: false },
    { id: 'sess-3', device: 'Firefox, MacOS Sonoma', ip: '185.22.45.10', location: 'Paris, France', isCurrent: false },
  ]);

  // 5. Account Preferences States
  const [preferences, setPreferences] = useState({
    language: 'English (US)',
    theme: 'System Default',
    emailAlerts: true,
    pushNotifications: false,
    weeklyDigest: true,
  });

  // 6. Recent Activity Log
  const [activities, setActivities] = useState([
    { id: 'act-1', event: 'Password updated successfully', time: '2 hours ago', icon: <Key className="h-3.5 w-3.5 text-lift-dark" /> },
    { id: 'act-2', event: 'Authorized new session from Safari on iPhone 15 Pro', time: '1 day ago', icon: <Smartphone className="h-3.5 w-3.5 text-lift-dark" /> },
    { id: 'act-3', event: 'Modified global routing gateway security parameters', time: '3 days ago', icon: <ShieldCheck className="h-3.5 w-3.5 text-lift-dark" /> },
    { id: 'act-4', event: 'Updated department profile context configuration', time: '5 days ago', icon: <User className="h-3.5 w-3.5 text-lift-dark" /> },
  ]);

  // Handle main form input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setTempFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Toggle Edit mode
  const handleEditClick = () => {
    setTempFormData({ ...formData });
    setIsEditing(true);
    setSuccessMessage('');
    setErrorMessage('');
  };

  // Save changes handler
  const handleSaveChanges = (e) => {
    e.preventDefault();
    if (!tempFormData.fullName || !tempFormData.email) {
      setErrorMessage('Full Name and Email are required.');
      return;
    }
    setFormData({ ...tempFormData });
    setIsEditing(false);
    setSuccessMessage('Profile information saved successfully.');
    // Append to activities
    setActivities((prev) => [
      { id: `act-${Date.now()}`, event: 'Updated personal profile information', time: 'Just now', icon: <User className="h-3.5 w-3.5 text-lift-dark" /> },
      ...prev
    ]);
    setTimeout(() => setSuccessMessage(''), 4000);
  };

  // Cancel edit handler
  const handleCancelEdit = () => {
    setTempFormData({ ...formData });
    setIsEditing(false);
    setErrorMessage('');
  };

  // Change Password form submit handler
  const handlePasswordChange = (e) => {
    e.preventDefault();
    if (!passwordForm.currentPassword || !passwordForm.newPassword || !passwordForm.confirmPassword) {
      setErrorMessage('Please fill in all password fields.');
      return;
    }
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      setErrorMessage('New passwords do not match.');
      return;
    }
    setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
    setShowPasswordSection(false);
    setSuccessMessage('Password changed successfully.');
    setActivities((prev) => [
      { id: `act-${Date.now()}`, event: 'User credential credentials rotated successfully', time: 'Just now', icon: <Key className="h-3.5 w-3.5 text-lift-dark" /> },
      ...prev
    ]);
    setTimeout(() => setSuccessMessage(''), 4000);
  };

  // Terminate active sessions
  const terminateSessions = () => {
    setActiveSessions((prev) => prev.filter(s => s.isCurrent));
    setSuccessMessage('Terminated all other active remote sessions.');
    setActivities((prev) => [
      { id: `act-${Date.now()}`, event: 'Revoked access from all external remote sessions', time: 'Just now', icon: <LogOut className="h-3.5 w-3.5 text-lift-dark" /> },
      ...prev
    ]);
    setTimeout(() => setSuccessMessage(''), 4000);
  };

  // Toggle general preferences
  const handlePreferenceChange = (key, value) => {
    setPreferences(prev => ({ ...prev, [key]: value }));
  };

  return (
    <div className="space-y-8 font-sans text-left max-w-7xl mx-auto pb-24">

      {/* 1. Page Title & Subtitle */}
      <div className="flex flex-col justify-between border-b border-[#DADADA] pb-6 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-4xl font-extrabold tracking-wide text-lift-dark font-heading">
            Admin Profile
          </h2>
          <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mt-1">
            Manage your administrator account, security settings and personal information.
          </p>
        </div>
        {isEditing && (
          <div className="mt-4 flex items-center space-x-2.5 sm:mt-0 font-heading">
            <Button variant="outline" size="sm" onClick={handleCancelEdit}>
              Cancel
            </Button>
            <Button variant="primary" size="sm" onClick={handleSaveChanges}>
              Save Changes
            </Button>
          </div>
        )}
      </div>

      {/* Feedback Alerts */}
      {successMessage && (
        <div className="flex items-center space-x-2 border border-emerald-200 bg-emerald-50 px-4 py-3.5 text-xs font-bold uppercase tracking-wider text-emerald-700 rounded-[12px] shadow-sm animate-fade-in">
          <CheckCircle className="h-4.5 w-4.5 text-emerald-600" />
          <span>{successMessage}</span>
        </div>
      )}
      {errorMessage && (
        <div className="flex items-center space-x-2 border border-red-200 bg-red-50 px-4 py-3.5 text-xs font-bold uppercase tracking-wider text-red-600 rounded-[12px] shadow-sm">
          <AlertCircle className="h-4.5 w-4.5 text-red-600" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* 2. PROFILE HEADER HERO CARD */}
      <div className="border border-[#DADADA] bg-white rounded-[12px] p-6 shadow-sm">
        <div className="flex flex-col items-center justify-between space-y-6 sm:flex-row sm:space-y-0 sm:space-x-8">
          <div className="flex flex-col items-center text-center sm:flex-row sm:text-left sm:space-x-6">
            
            {/* Avatar Circle with Camera Overlay */}
            <div className="relative group">
              <div className="h-24 w-24 overflow-hidden rounded-full border-2 border-lift-dark bg-gray-100 flex items-center justify-center">
                <img
                  src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=256&h=256&q=80"
                  alt="Admin Portrait"
                  className="h-full w-full object-cover"
                />
              </div>
              <button 
                type="button"
                className="absolute bottom-0 right-0 p-2 bg-lift-dark text-white rounded-full border border-[#DADADA] hover:bg-black transition-colors"
                title="Change Avatar Profile"
              >
                <Camera className="h-4 w-4" />
              </button>
            </div>

            {/* Profile context */}
            <div className="mt-4 sm:mt-0 space-y-1.5">
              <div className="flex flex-wrap items-center justify-center gap-2 sm:justify-start">
                <h3 className="text-3xl font-extrabold tracking-wide text-lift-dark font-heading">
                  {formData.fullName}
                </h3>
                <Badge variant="accent">Super Administrator</Badge>
              </div>
              
              <div className="text-xs font-medium text-gray-500 font-sans space-y-1">
                <p className="flex items-center justify-center sm:justify-start">
                  <span className="font-bold text-lift-dark uppercase mr-1">Admin ID:</span>
                  <span className="font-mono">{formData.employeeId}</span>
                </p>
                <p className="flex items-center justify-center sm:justify-start">
                  <Calendar className="h-3.5 w-3.5 mr-1 text-gray-400" />
                  <span>Joined System: June 15, 2024</span>
                </p>
              </div>
            </div>

          </div>

          {/* Edit/Controls Quick button */}
          {!isEditing && (
            <Button
              variant="outline"
              size="sm"
              onClick={handleEditClick}
              className="border border-lift-dark w-full sm:w-auto"
            >
              Edit Profile
            </Button>
          )}
        </div>
      </div>

      {/* 3. MAIN SPLIT GRID LAYOUT */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        
        {/* Left 2 Columns: Personal Info & Security */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* PERSONAL INFORMATION CARD */}
          <div className="border border-[#DADADA] bg-white rounded-[12px] p-6 shadow-sm text-left">
            <h4 className="text-2xl font-bold tracking-wider font-heading text-lift-dark uppercase border-b border-gray-100 pb-3 mb-6 flex items-center">
              <User className="h-5 w-5 mr-2 text-gray-400" />
              <span>Personal Information</span>
            </h4>
            
            <form onSubmit={handleSaveChanges} className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              
              <Input
                label="Full Name"
                type="text"
                name="fullName"
                disabled={!isEditing}
                value={isEditing ? tempFormData.fullName : formData.fullName}
                onChange={handleInputChange}
                className={!isEditing ? "bg-gray-50 text-gray-500 border-dashed" : ""}
              />

              <Input
                label="Email Address"
                type="email"
                name="email"
                disabled={!isEditing}
                value={isEditing ? tempFormData.email : formData.email}
                onChange={handleInputChange}
                className={!isEditing ? "bg-gray-50 text-gray-500 border-dashed" : ""}
              />

              <Input
                label="Phone Number"
                type="tel"
                name="phone"
                disabled={!isEditing}
                value={isEditing ? tempFormData.phone : formData.phone}
                onChange={handleInputChange}
                className={!isEditing ? "bg-gray-50 text-gray-500 border-dashed" : ""}
              />

              <Input
                label="Employee ID"
                type="text"
                name="employeeId"
                disabled
                value={formData.employeeId}
                className="bg-gray-100 text-gray-400"
              />

              <Input
                label="Department"
                type="text"
                name="department"
                disabled={!isEditing}
                value={isEditing ? tempFormData.department : formData.department}
                onChange={handleInputChange}
                className={!isEditing ? "bg-gray-50 text-gray-500 border-dashed" : ""}
              />

              <Input
                label="Office Location"
                type="text"
                name="location"
                disabled={!isEditing}
                value={isEditing ? tempFormData.location : formData.location}
                onChange={handleInputChange}
                className={!isEditing ? "bg-gray-50 text-gray-500 border-dashed" : ""}
              />

            </form>
          </div>

          {/* SECURITY & CREDENTIAL MANAGEMENT CARD */}
          <div className="border border-[#DADADA] bg-white rounded-[12px] p-6 shadow-sm text-left">
            <h4 className="text-2xl font-bold tracking-wider font-heading text-lift-dark uppercase border-b border-gray-100 pb-3 mb-6 flex items-center">
              <Lock className="h-5 w-5 mr-2 text-gray-400" />
              <span>Security & Password Credentials</span>
            </h4>

            <div className="space-y-6">
              
              {/* Change Password toggle button/form */}
              <div className="border-b border-gray-100 pb-5">
                <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
                  <div>
                    <h5 className="text-sm font-bold text-lift-dark uppercase">Rotational Access Credentials</h5>
                    <p className="text-xs text-gray-500 font-sans mt-0.5">Regularly updating your password prevents unauthorised administrative clearance.</p>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    className="border border-lift-dark text-xs py-1.5 font-bold tracking-wide"
                    onClick={() => {
                      setShowPasswordSection(!showPasswordSection);
                      setErrorMessage('');
                    }}
                  >
                    {showPasswordSection ? 'Cancel Form' : 'Rotate Password'}
                  </Button>
                </div>

                {showPasswordSection && (
                  <form onSubmit={handlePasswordChange} className="space-y-4 pt-4 border-t border-dashed border-gray-200 mt-4 animate-fade-in">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                      <div className="relative">
                        <Input
                          label="Current Password"
                          type={showCurrentPassword ? "text" : "password"}
                          required
                          value={passwordForm.currentPassword}
                          onChange={(e) => setPasswordForm(prev => ({ ...prev, currentPassword: e.target.value }))}
                          placeholder="••••••••••••"
                        />
                        <button
                          type="button"
                          className="absolute right-3 top-[32px] text-gray-400 hover:text-lift-dark transition-colors"
                          onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                        >
                          {showCurrentPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </button>
                      </div>

                      <div className="relative">
                        <Input
                          label="New Password"
                          type={showNewPassword ? "text" : "password"}
                          required
                          value={passwordForm.newPassword}
                          onChange={(e) => setPasswordForm(prev => ({ ...prev, newPassword: e.target.value }))}
                          placeholder="••••••••••••"
                        />
                        <button
                          type="button"
                          className="absolute right-3 top-[32px] text-gray-400 hover:text-lift-dark transition-colors"
                          onClick={() => setShowNewPassword(!showNewPassword)}
                        >
                          {showNewPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </button>
                      </div>

                      <Input
                        label="Confirm New Password"
                        type="password"
                        required
                        value={passwordForm.confirmPassword}
                        onChange={(e) => setPasswordForm(prev => ({ ...prev, confirmPassword: e.target.value }))}
                        placeholder="••••••••••••"
                      />
                    </div>
                    <div className="flex justify-end">
                      <Button variant="dark" size="sm" type="submit">
                        Confirm Password Change
                      </Button>
                    </div>
                  </form>
                )}
              </div>

              {/* Two Factor Authentication */}
              <div className="border-b border-gray-100 pb-5 flex items-center justify-between flex-wrap gap-4">
                <div>
                  <h5 className="text-sm font-bold text-lift-dark uppercase flex items-center">
                    <span>Two-Factor Authentication (2FA)</span>
                    <Badge variant={twoFactorEnabled ? "success" : "warning"} className="ml-2 py-0">
                      {twoFactorEnabled ? "Enabled" : "Disabled"}
                    </Badge>
                  </h5>
                  <p className="text-xs text-gray-500 font-sans mt-0.5">Secure your admin credentials with a secondary mobile device security verification.</p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setTwoFactorEnabled(!twoFactorEnabled);
                    setSuccessMessage(`Two-Factor Authentication (2FA) has been ${!twoFactorEnabled ? 'enabled' : 'disabled'}.`);
                    setTimeout(() => setSuccessMessage(''), 4000);
                  }}
                  className={`relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                    twoFactorEnabled ? 'bg-lift-dark' : 'bg-gray-200'
                  }`}
                >
                  <span
                    className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-lift-accent shadow ring-0 transition duration-200 ease-in-out ${
                      twoFactorEnabled ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>

              {/* Active Device Sessions */}
              <div>
                <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
                  <div>
                    <h5 className="text-sm font-bold text-lift-dark uppercase">Active Device Sessions</h5>
                    <p className="text-xs text-gray-500 font-sans mt-0.5">These web browsers have cleared authorization checks within the last 15 days.</p>
                  </div>
                  {activeSessions.length > 1 && (
                    <Button
                      variant="danger"
                      size="sm"
                      onClick={terminateSessions}
                      className="text-xs font-bold py-1.5 px-3 rounded-[8px]"
                    >
                      Logout Other Devices
                    </Button>
                  )}
                </div>

                <div className="border border-[#DADADA] rounded-[12px] overflow-hidden bg-gray-50 font-sans text-xs text-lift-dark">
                  <div className="divide-y divide-[#DADADA]">
                    {activeSessions.map((session) => (
                      <div key={session.id} className="flex items-center justify-between p-4 bg-white hover:bg-gray-50/50">
                        <div className="flex items-center space-x-3.5">
                          <div className="border border-[#DADADA] p-2 bg-gray-50 text-gray-500">
                            {session.device.includes('iPhone') ? <Smartphone className="h-4.5 w-4.5" /> : <Laptop className="h-4.5 w-4.5" />}
                          </div>
                          <div>
                            <div className="flex items-center space-x-1.5">
                              <span className="font-bold">{session.device}</span>
                              {session.isCurrent && (
                                <Badge variant="accent" className="py-0 px-1 text-[8px] font-sans">Current</Badge>
                              )}
                            </div>
                            <div className="text-[10px] text-gray-400 font-light flex items-center space-x-2 mt-0.5">
                              <span className="font-mono">{session.ip}</span>
                              <span>&bull;</span>
                              <span>{session.location}</span>
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <span className="text-[10px] font-bold text-gray-400 flex items-center justify-end">
                            <Clock className="h-3 w-3 mr-1" />
                            {session.isCurrent ? 'Active Now' : 'Active 4h ago'}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>

        {/* Right 1 Column: Preferences & Recent Activity */}
        <div className="space-y-6">
          
          {/* ACCOUNT PREFERENCES CARD */}
          <div className="border border-[#DADADA] bg-white rounded-[12px] p-6 shadow-sm text-left">
            <h4 className="text-2xl font-bold tracking-wider font-heading text-lift-dark uppercase border-b border-gray-100 pb-3 mb-6 flex items-center">
              <Globe className="h-5 w-5 mr-2 text-gray-400" />
              <span>Preferences</span>
            </h4>

            <div className="space-y-5 font-sans">
              
              {/* Language Selection */}
              <div className="space-y-1.5">
                <label className="block text-[11px] font-bold uppercase tracking-widest text-lift-dark">Interface Language</label>
                <select
                  value={preferences.language}
                  onChange={(e) => handlePreferenceChange('language', e.target.value)}
                  className="w-full border border-[#DADADA] rounded-[12px] bg-white px-4 py-3 text-sm text-lift-dark focus:outline-none focus:border-lift-dark"
                >
                  <option value="English (US)">English (US)</option>
                  <option value="Italiano (IT)">Italiano (IT)</option>
                  <option value="Español (ES)">Español (ES)</option>
                  <option value="Deutsch (DE)">Deutsch (DE)</option>
                </select>
              </div>

              {/* Theme Settings */}
              <div className="space-y-1.5">
                <label className="block text-[11px] font-bold uppercase tracking-widest text-lift-dark">Layout Theme</label>
                <select
                  value={preferences.theme}
                  onChange={(e) => handlePreferenceChange('theme', e.target.value)}
                  className="w-full border border-[#DADADA] rounded-[12px] bg-white px-4 py-3 text-sm text-lift-dark focus:outline-none focus:border-lift-dark"
                >
                  <option value="System Default">System Default (Minimalist)</option>
                  <option value="Light Mode">Light Mode</option>
                  <option value="Dark Mode">Dark Mode (Coming Soon)</option>
                </select>
              </div>

              <div className="border-t border-gray-100 pt-4 mt-5 space-y-3.5">
                <h5 className="text-xs font-bold text-lift-dark uppercase flex items-center">
                  <Bell className="h-3.5 w-3.5 mr-1 text-gray-400" />
                  <span>Notification Options</span>
                </h5>

                {/* Email Alert Toggle */}
                <label className="flex items-center justify-between text-xs font-semibold text-lift-dark hover:text-gray-500 cursor-pointer">
                  <span>Security Email Alerts</span>
                  <input
                    type="checkbox"
                    checked={preferences.emailAlerts}
                    onChange={(e) => handlePreferenceChange('emailAlerts', e.target.checked)}
                    className="h-4 w-4 border-2 border-lift-dark rounded-[4px] accent-lift-dark cursor-pointer"
                  />
                </label>

                {/* Push Notifications Toggle */}
                <label className="flex items-center justify-between text-xs font-semibold text-lift-dark hover:text-gray-500 cursor-pointer">
                  <span>Dashboard Push Notifications</span>
                  <input
                    type="checkbox"
                    checked={preferences.pushNotifications}
                    onChange={(e) => handlePreferenceChange('pushNotifications', e.target.checked)}
                    className="h-4 w-4 border-2 border-lift-dark rounded-[4px] accent-lift-dark cursor-pointer"
                  />
                </label>

                {/* Weekly digest */}
                <label className="flex items-center justify-between text-xs font-semibold text-lift-dark hover:text-gray-500 cursor-pointer">
                  <span>Weekly Summary Digest</span>
                  <input
                    type="checkbox"
                    checked={preferences.weeklyDigest}
                    onChange={(e) => handlePreferenceChange('weeklyDigest', e.target.checked)}
                    className="h-4 w-4 border-2 border-lift-dark rounded-[4px] accent-lift-dark cursor-pointer"
                  />
                </label>
              </div>

            </div>
          </div>

          {/* RECENT OPERATIONS LOG CARD */}
          <div className="border border-[#DADADA] bg-white rounded-[12px] p-6 shadow-sm text-left">
            <h4 className="text-2xl font-bold tracking-wider font-heading text-lift-dark uppercase border-b border-gray-100 pb-3 mb-6 flex items-center">
              <Clock className="h-5 w-5 mr-2 text-gray-400" />
              <span>Recent Admin Activity</span>
            </h4>

            <div className="relative border-l border-lift-dark/10 pl-5 space-y-5">
              {activities.map((act) => (
                <div key={act.id} className="relative group text-left">
                  {/* Timeline icon dot */}
                  <div className="absolute left-[-29px] top-0 bg-white border border-[#DADADA] p-1 rounded-full z-10">
                    {act.icon}
                  </div>
                  <div>
                    <h5 className="text-[11px] font-bold uppercase tracking-wider text-lift-dark">
                      {act.event}
                    </h5>
                    <span className="text-[9px] font-bold text-gray-400 uppercase mt-0.5 block">
                      {act.time}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

      {/* 4. BOTTOM PERSISTENT ACTION FOOTER */}
      {isEditing && (
        <div className="border border-[#DADADA] bg-white rounded-[12px] p-4 flex flex-col justify-between items-center sm:flex-row shadow-md gap-4">
          <div className="text-left font-sans text-xs text-gray-400">
            ⚠️ You have unsaved profile changes. Confirm or cancel values to update your directory profile.
          </div>
          <div className="flex items-center space-x-3 w-full sm:w-auto font-heading">
            <Button variant="outline" className="w-full sm:w-auto px-6 py-2.5" onClick={handleCancelEdit}>
              Cancel Changes
            </Button>
            <Button variant="primary" className="w-full sm:w-auto px-6 py-2.5" onClick={handleSaveChanges}>
              Save Profile
            </Button>
          </div>
        </div>
      )}

    </div>
  );
};

export default AdminProfile;
