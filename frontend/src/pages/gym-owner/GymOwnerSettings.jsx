import React, { useState } from 'react';
import { 
  Building, 
  CreditCard, 
  Bell, 
  Shield, 
  Eye, 
  Cpu, 
  Globe, 
  Check, 
  FileText, 
  Laptop, 
  Smartphone,
  Upload,
  RefreshCw,
  CheckCircle
} from 'lucide-react';
import { Button, Input, Card, Badge } from '../../components/common';

// Custom toggle component
const SettingsToggle = ({ label, description, checked, onChange }) => (
  <div className="flex items-center justify-between py-3 border-b border-gray-100 last:border-0">
    <div className="space-y-0.5 text-left">
      <p className="text-xs font-bold uppercase tracking-wider text-[#242428]">{label}</p>
      <p className="text-[11px] text-gray-500 font-medium leading-relaxed">{description}</p>
    </div>
    <button
      type="button"
      onClick={() => onChange(!checked)}
      className={`relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
        checked ? 'bg-[#FF6B35]' : 'bg-gray-200'
      }`}
    >
      <span
        className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
          checked ? 'translate-x-5' : 'translate-x-0'
        }`}
      />
    </button>
  </div>
);

// Custom checkbox list component
const SettingsCheckbox = ({ label, checked, onChange }) => (
  <label className="flex items-center space-x-2.5 py-2 text-xs font-bold uppercase tracking-wider text-[#242428] hover:text-[#242428] cursor-pointer">
    <input 
      type="checkbox" 
      checked={checked} 
      onChange={(e) => onChange(e.target.checked)}
      className="h-4.5 w-4.5 border border-[#E5E5E5] rounded-[4px] accent-[#242428] cursor-pointer"
    />
    <span>{label}</span>
  </label>
);

export const GymOwnerSettings = () => {
  const [toastMessage, setToastMessage] = useState(null);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const [activeSection, setActiveSection] = useState('General');

  // Sidebar Menu Config
  const sidebarMenu = [
    { id: 'General', label: 'General Settings', icon: Globe },
    { id: 'GymSettings', label: 'Gym Operations', icon: Building },
    { id: 'Membership', label: 'Membership Plans', icon: FileText },
    { id: 'Notifications', label: 'Notifications', icon: Bell },
    { id: 'Security', label: 'Security & Auth', icon: Shield },
    { id: 'Privacy', label: 'Privacy & Profile', icon: Eye },
    { id: 'Integrations', label: 'Integrations', icon: Cpu },
    { id: 'Billing', label: 'Billing & Plans', icon: CreditCard }
  ];

  // General Settings States
  const [gymName, setGymName] = useState('Alpha Power Fitness');
  const [lang, setLang] = useState('en-US');
  const [timezone, setTimezone] = useState('IST (UTC+5:30)');
  const [dateFormat, setDateFormat] = useState('DD/MM/YYYY');

  // Gym Operations States
  const [workingHours, setWorkingHours] = useState('06:00 AM - 10:00 PM');
  const [maxCapacity, setMaxCapacity] = useState('150');
  const [onlineReg, setOnlineReg] = useState(true);
  const [autoApprove, setAutoApprove] = useState(false);
  const [walkins, setWalkins] = useState(true);

  // Membership Settings States
  const [defaultPlan, setDefaultPlan] = useState('Quarterly Pro');
  const [reminderDays, setReminderDays] = useState('7');
  const [gracePeriod, setGracePeriod] = useState('3');
  const [autoRenew, setAutoRenew] = useState(true);
  const [expiryAlerts, setExpiryAlerts] = useState(true);

  // Notifications preferences states
  const [emailNotif, setEmailNotif] = useState(true);
  const [smsNotif, setSmsNotif] = useState(false);
  const [pushNotif, setPushNotif] = useState(true);
  const [reviewAlert, setReviewAlert] = useState(true);
  const [paymentAlert, setPaymentAlert] = useState(true);
  const [memberAlert, setMemberAlert] = useState(true);
  const [trainerAlert, setTrainerAlert] = useState(false);

  // Security configuration states
  const [currentPass, setCurrentPass] = useState('');
  const [newPass, setNewPass] = useState('');
  const [confirmPass, setConfirmPass] = useState('');
  const [twoFactor, setTwoFactor] = useState(true);

  // Privacy Settings States
  const [publicProfile, setPublicProfile] = useState(true);
  const [displayContact, setDisplayContact] = useState(true);
  const [displayEmail, setDisplayEmail] = useState(false);
  const [displayPricing, setDisplayPricing] = useState(true);

  // Integrations states
  const [mapsKey, setMapsKey] = useState('AIzaSyD-mockGoogleMapsApiKey1129');
  const [cloudinaryKey, setCloudinaryKey] = useState('cloud-preset-alphapower');
  const [_gatewayStatus, _setGatewayStatus] = useState('Connected');
  const [_emailStatus, _setEmailStatus] = useState('Connected');

  // Actions
  const handleSaveChanges = () => {
    showToast("Settings saved successfully!");
  };

  const handleResetSettings = () => {
    showToast("Configuration reset to defaults.");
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

      
      {/* 1. HEADER SECTION & BOTTOM ACTIONS */}
      <div className="flex flex-col justify-between items-start gap-4 border-b border-gray-200 pb-8 sm:flex-row sm:items-center">
        <div className="text-left space-y-1">
          <span className="text-[10px] font-extrabold uppercase tracking-widest text-gray-400 font-mono">Control center</span>
          <h1 className="text-6xl font-black tracking-tighter uppercase font-heading leading-none">
            SETTINGS
          </h1>
          <p className="text-xs text-gray-500 font-medium">
            Manage your account preferences, gym operations and security settings.
          </p>
        </div>

        <div className="flex gap-3 font-heading">
          <Button 
            onClick={handleSaveChanges}
            className="flex items-center space-x-1.5 bg-[#FF6B35] hover:bg-[#E85C27] text-white border border-[#FF6B35] hover:border-[#E85C27] text-xs font-bold uppercase tracking-widest h-10 px-6 rounded-[6px] transition-all duration-300"
          >
            <Check className="h-3.5 w-3.5" />
            <span>Save Changes</span>
          </Button>
          <Button variant="outline" 
            onClick={handleResetSettings}
            className="flex items-center space-x-1.5 bg-white hover:bg-gray-50 text-[#242428] border border-[#E5E5E5] text-xs font-bold uppercase tracking-widest h-10 px-6 rounded-[6px] transition-all"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            <span>Reset Settings</span>
          </Button>
        </div>
      </div>

      {/* 2. MAIN LAYOUT GRID (LEFT: SECTION SIDEBAR / RIGHT: DETAILS SCREEN) */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 text-left items-start">
        
        {/* Left Section Sidebar (3/12 Span) */}
        <div className="lg:col-span-3 space-y-2 border-r border-gray-100 pr-0 lg:pr-4">
          <span className="text-[9px] font-extrabold uppercase tracking-widest text-gray-400 font-mono block px-3 mb-3">Settings Navigation</span>
          
          {/* Menu loops */}
          <div className="flex flex-row lg:flex-col overflow-x-auto lg:overflow-x-visible gap-1 pb-3 lg:pb-0 font-heading">
            {sidebarMenu.map((item) => {
              const Icon = item.icon;
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveSection(item.id)}
                  className={`flex items-center space-x-3 w-full text-left px-3.5 py-3.5 rounded-[8px] transition-all text-xs font-bold uppercase tracking-wider flex-shrink-0 lg:flex-shrink ${
                    isActive 
                      ? 'bg-[#242428] text-white border-l-4 border-[#FF6B35]' 
                      : 'hover:bg-gray-100 text-gray-500 hover:text-[#242428]'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Section Details (9/12 Span) */}
        <div className="lg:col-span-9">
          
          {/* GENERAL SETTINGS PANEL */}
          {activeSection === 'General' && (
            <Card className="bg-white border border-[#E5E5E5] rounded-[24px] p-6 lg:p-8 space-y-6 shadow-sm">
              <div className="border-b border-gray-100 pb-3">
                <span className="text-[9px] font-extrabold uppercase tracking-widest text-gray-400 font-mono">Localization settings</span>
                <h3 className="text-3xl font-black font-heading uppercase text-[#242428]">General Configuration</h3>
              </div>

              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                <Input 
                  label="Gym Name" 
                  value={gymName} 
                  onChange={(e) => setGymName(e.target.value)} 
                  className="h-10.5 rounded-[6px]"
                />
                
                {/* Gym Logo File Selector */}
                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-gray-400 block">Gym Logo Image</label>
                  <div className="flex items-center space-x-4 border border-[#E5E5E5] p-2.5 rounded-[6px] bg-white h-10.5">
                    <span className="text-xs text-gray-500 font-mono">alpha_logo_black.png</span>
                    <button 
                      type="button" 
                      onClick={() => showToast("Select logo media modal active.")}
                      className="ml-auto flex items-center space-x-1 text-[9px] font-bold uppercase tracking-wider border border-gray-200 hover:border-black rounded px-2.5 py-1 text-gray-400 hover:text-black transition-colors"
                    >
                      <Upload className="h-3 w-3" />
                      <span>Upload</span>
                    </button>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-gray-400 block">Default Language</label>
                  <select 
                    value={lang} 
                    onChange={(e) => setLang(e.target.value)}
                    className="w-full border border-[#E5E5E5] rounded-[6px] h-10.5 text-xs px-3 font-medium bg-white outline-none"
                  >
                    <option value="en-US">English (United States)</option>
                    <option value="en-IN">English (India)</option>
                    <option value="hi-IN">Hindi (India)</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-gray-400 block">Timezone</label>
                  <select 
                    value={timezone} 
                    onChange={(e) => setTimezone(e.target.value)}
                    className="w-full border border-[#E5E5E5] rounded-[6px] h-10.5 text-xs px-3 font-medium bg-white outline-none"
                  >
                    <option value="IST (UTC+5:30)">Indian Standard Time (IST)</option>
                    <option value="EST (UTC-5:00)">Eastern Standard Time (EST)</option>
                    <option value="GMT (UTC+0:00)">Greenwich Mean Time (GMT)</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-gray-400 block">Date Format</label>
                  <select 
                    value={dateFormat} 
                    onChange={(e) => setDateFormat(e.target.value)}
                    className="w-full border border-[#E5E5E5] rounded-[6px] h-10.5 text-xs px-3 font-medium bg-white outline-none"
                  >
                    <option value="DD/MM/YYYY">DD/MM/YYYY</option>
                    <option value="MM/DD/YYYY">MM/DD/YYYY</option>
                    <option value="YYYY-MM-DD">YYYY-MM-DD</option>
                  </select>
                </div>
              </div>
            </Card>
          )}

          {/* GYM OPERATIONS PANEL */}
          {activeSection === 'GymSettings' && (
            <Card className="bg-white border border-[#E5E5E5] rounded-[24px] p-6 lg:p-8 space-y-6 shadow-sm">
              <div className="border-b border-gray-100 pb-3">
                <span className="text-[9px] font-extrabold uppercase tracking-widest text-gray-400 font-mono">Facility rules</span>
                <h3 className="text-3xl font-black font-heading uppercase text-[#242428]">Gym Operations</h3>
              </div>

              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                <Input 
                  label="Gym Operating Hours" 
                  value={workingHours} 
                  onChange={(e) => setWorkingHours(e.target.value)} 
                  className="h-10.5 rounded-[6px]"
                />
                <Input 
                  label="Maximum Daily Member Capacity" 
                  value={maxCapacity} 
                  onChange={(e) => setMaxCapacity(e.target.value)} 
                  className="h-10.5 rounded-[6px]"
                />
              </div>

              <div className="space-y-2 border-t border-gray-50 pt-4">
                <SettingsToggle 
                  label="Allow Online Registration" 
                  description="Enables guest members to enroll in plans online from the LiftLink platform."
                  checked={onlineReg} 
                  onChange={setOnlineReg} 
                />
                <SettingsToggle 
                  label="Auto-Approve Online Registrations" 
                  description="Automatically maps newly registered online accounts as active members."
                  checked={autoApprove} 
                  onChange={setAutoApprove} 
                />
                <SettingsToggle 
                  label="Enable Walk-in Requests" 
                  description="Allows guests to request one-day trials directly from the gym's public landing page."
                  checked={walkins} 
                  onChange={setWalkins} 
                />
              </div>
            </Card>
          )}

          {/* MEMBERSHIP SETTINGS PANEL */}
          {activeSection === 'Membership' && (
            <Card className="bg-white border border-[#E5E5E5] rounded-[24px] p-6 lg:p-8 space-y-6 shadow-sm">
              <div className="border-b border-gray-100 pb-3">
                <span className="text-[9px] font-extrabold uppercase tracking-widest text-gray-400 font-mono">Contract configurations</span>
                <h3 className="text-3xl font-black font-heading uppercase text-[#242428]">Membership Settings</h3>
              </div>

              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-gray-400 block">Default Membership Offering</label>
                  <select 
                    value={defaultPlan} 
                    onChange={(e) => setDefaultPlan(e.target.value)}
                    className="w-full border border-[#E5E5E5] rounded-[6px] h-10.5 text-xs px-3 font-medium bg-white outline-none"
                  >
                    <option value="Monthly Standard">Monthly Standard</option>
                    <option value="Quarterly Pro">Quarterly Pro</option>
                    <option value="Annual Legacy">Annual Legacy</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-gray-400 block">Renewal Reminder Threshold (Days)</label>
                  <select 
                    value={reminderDays} 
                    onChange={(e) => setReminderDays(e.target.value)}
                    className="w-full border border-[#E5E5E5] rounded-[6px] h-10.5 text-xs px-3 font-medium bg-white outline-none"
                  >
                    <option value="3">3 Days Before</option>
                    <option value="7">7 Days Before</option>
                    <option value="14">14 Days Before</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-gray-400 block">Grace Period (Days)</label>
                  <select 
                    value={gracePeriod} 
                    onChange={(e) => setGracePeriod(e.target.value)}
                    className="w-full border border-[#E5E5E5] rounded-[6px] h-10.5 text-xs px-3 font-medium bg-white outline-none"
                  >
                    <option value="1">1 Day Grace</option>
                    <option value="3">3 Days Grace</option>
                    <option value="5">5 Days Grace</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2 border-t border-gray-50 pt-4">
                <SettingsToggle 
                  label="Auto-Renewal Toggle" 
                  description="Enables automatic credit card billing prompts for eligible subscription items."
                  checked={autoRenew} 
                  onChange={setAutoRenew} 
                />
                <SettingsToggle 
                  label="Membership Expiry Alerts" 
                  description="Sends push alert reminders to member accounts prior to expiration events."
                  checked={expiryAlerts} 
                  onChange={setExpiryAlerts} 
                />
              </div>
            </Card>
          )}

          {/* NOTIFICATIONS PANEL */}
          {activeSection === 'Notifications' && (
            <Card className="bg-white border border-[#E5E5E5] rounded-[24px] p-6 lg:p-8 space-y-6 shadow-sm">
              <div className="border-b border-gray-100 pb-3">
                <span className="text-[9px] font-extrabold uppercase tracking-widest text-gray-400 font-mono">Communication channels</span>
                <h3 className="text-3xl font-black font-heading uppercase text-[#242428]">Notification Configuration</h3>
              </div>

              <div className="space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#242428] mb-3">Primary Alert Channels</h4>
                <SettingsToggle label="Email Notifications" checked={emailNotif} onChange={setEmailNotif} />
                <SettingsToggle label="SMS Text Notifications" checked={smsNotif} onChange={setSmsNotif} />
                <SettingsToggle label="Browser Push Notifications" checked={pushNotif} onChange={setPushNotif} />
              </div>

              <div className="border-t border-gray-50 pt-5 space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#242428] mb-3">Operational Alerts</h4>
                <SettingsCheckbox label="Notify on customer reviews & feedback uploads" checked={reviewAlert} onChange={setReviewAlert} />
                <SettingsCheckbox label="Notify on payout and payment receipts events" checked={paymentAlert} onChange={setPaymentAlert} />
                <SettingsCheckbox label="Notify on member contract activations/renewals" checked={memberAlert} onChange={setMemberAlert} />
                <SettingsCheckbox label="Notify on trainer schedule booking updates" checked={trainerAlert} onChange={setTrainerAlert} />
              </div>
            </Card>
          )}

          {/* SECURITY PANEL */}
          {activeSection === 'Security' && (
            <Card className="bg-white border border-[#E5E5E5] rounded-[24px] p-6 lg:p-8 space-y-6 shadow-sm">
              <div className="border-b border-gray-100 pb-3">
                <span className="text-[9px] font-extrabold uppercase tracking-widest text-gray-400 font-mono">Access vaults</span>
                <h3 className="text-3xl font-black font-heading uppercase text-[#242428]">Security & Credentials</h3>
              </div>

              <div className="space-y-4">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#242428]">Modify Login Credentials</h4>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <Input 
                    label="Current Password" 
                    type="password" 
                    value={currentPass} 
                    onChange={(e) => setCurrentPass(e.target.value)} 
                    className="h-10 rounded-[6px]"
                  />
                  <Input 
                    label="New Password" 
                    type="password" 
                    value={newPass} 
                    onChange={(e) => setNewPass(e.target.value)} 
                    className="h-10 rounded-[6px]"
                  />
                  <Input 
                    label="Confirm New Password" 
                    type="password" 
                    value={confirmPass} 
                    onChange={(e) => setConfirmPass(e.target.value)} 
                    className="h-10 rounded-[6px]"
                  />
                </div>
              </div>

              <div className="border-t border-gray-50 pt-5">
                <SettingsToggle 
                  label="Two-Factor Authentication (2FA)" 
                  description="Requires secondary authenticator passcode splits on console sign-in triggers."
                  checked={twoFactor} 
                  onChange={setTwoFactor} 
                />
              </div>

              {/* Login Sessions */}
              <div className="border-t border-gray-50 pt-5 space-y-4 text-xs font-sans">
                <div className="flex justify-between items-center">
                  <span className="font-bold text-[#242428] uppercase tracking-wider text-[10px]">Connected Terminals</span>
                  <button 
                    onClick={() => showToast("All other active device sessions revoked.")}
                    className="text-[9px] font-extrabold uppercase tracking-widest text-red-600 hover:text-red-700 transition-colors"
                  >
                    Revoke All Sessions
                  </button>
                </div>

                <div className="space-y-2">
                  <div className="flex items-start space-x-3 bg-gray-50 border border-gray-100 p-3 rounded-[8px]">
                    <Laptop className="h-4.5 w-4.5 text-emerald-500 mt-0.5" />
                    <div>
                      <span className="font-bold text-[#242428] block">Chrome / Windows PC (Active Now)</span>
                      <span className="text-[9.5px] font-mono text-gray-400 block mt-0.5">IP: 182.72.10.84 &bull; Last Active: Just now</span>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3 bg-gray-50 border border-gray-100 p-3 rounded-[8px]">
                    <Smartphone className="h-4.5 w-4.5 text-gray-400 mt-0.5" />
                    <div>
                      <span className="font-bold text-[#242428] block">LiftLink Mobile / iPhone 15</span>
                      <span className="text-[9.5px] font-mono text-gray-400 block mt-0.5">IP: 103.45.12.18 &bull; Last Sync: 3 hours ago</span>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          )}

          {/* PRIVACY PANEL */}
          {activeSection === 'Privacy' && (
            <Card className="bg-white border border-[#E5E5E5] rounded-[24px] p-6 lg:p-8 space-y-6 shadow-sm">
              <div className="border-b border-gray-100 pb-3">
                <span className="text-[9px] font-extrabold uppercase tracking-widest text-gray-400 font-mono">Public ledger scopes</span>
                <h3 className="text-3xl font-black font-heading uppercase text-[#242428]">Privacy Configurations</h3>
              </div>

              <div className="space-y-2">
                <SettingsToggle 
                  label="Public Gym Profile Visibility" 
                  description="Enables the gym to appear in local search recommendations and map splits in LiftLink client apps."
                  checked={publicProfile} 
                  onChange={setPublicProfile} 
                />
                <SettingsToggle 
                  label="Display Customer Support Number" 
                  description="Publishes the verified support phone number on the gym's public profile page."
                  checked={displayContact} 
                  onChange={setDisplayContact} 
                />
                <SettingsToggle 
                  label="Display Support Email Address" 
                  description="Publishes the support email address on the public profile page."
                  checked={displayEmail} 
                  onChange={setDisplayEmail} 
                />
                <SettingsToggle 
                  label="Show Membership Offering Pricing" 
                  description="Shows exact billing values for members on the landing pages instead of 'Request Pricing'."
                  checked={displayPricing} 
                  onChange={setDisplayPricing} 
                />
              </div>
            </Card>
          )}

          {/* INTEGRATIONS PANEL */}
          {activeSection === 'Integrations' && (
            <Card className="bg-white border border-[#E5E5E5] rounded-[24px] p-6 lg:p-8 space-y-6 shadow-sm">
              <div className="border-b border-gray-100 pb-3">
                <span className="text-[9px] font-extrabold uppercase tracking-widest text-gray-400 font-mono">Linked services</span>
                <h3 className="text-3xl font-black font-heading uppercase text-[#242428]">Integrations</h3>
              </div>

              <div className="space-y-4">
                
                {/* Google Maps API */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-bold text-[#242428] uppercase tracking-wider text-[10px]">Google Maps JavaScript API</span>
                    <Badge variant="outline" className="text-gray-400 bg-gray-50 border-gray-200 uppercase font-mono font-bold text-[8.5px]">API Link active</Badge>
                  </div>
                  <Input 
                    type="password"
                    value={mapsKey} 
                    onChange={(e) => setMapsKey(e.target.value)} 
                    className="h-10.5 rounded-[6px]"
                  />
                </div>

                {/* Cloudinary Preset */}
                <div className="space-y-2 border-t border-gray-50 pt-4">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-bold text-[#242428] uppercase tracking-wider text-[10px]">Cloudinary Media Storage Upload Preset</span>
                    <Badge variant="outline" className="text-gray-400 bg-gray-50 border-gray-200 uppercase font-mono font-bold text-[8.5px]">Media Preset loaded</Badge>
                  </div>
                  <Input 
                    value={cloudinaryKey} 
                    onChange={(e) => setCloudinaryKey(e.target.value)} 
                    className="h-10.5 rounded-[6px]"
                  />
                </div>

                {/* Razorpay Gateway Status */}
                <div className="flex justify-between items-center py-4 border-t border-gray-50 text-xs">
                  <div className="space-y-0.5 text-left">
                    <span className="font-bold text-[#242428] uppercase tracking-wider block">Razorpay Payment Gateway</span>
                    <span className="text-[10px] text-gray-400 leading-normal block">Linked payment processor managing membership auto-renew split accounts.</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Badge variant="accent" className="bg-[#FF6B35] text-[#242428] border-transparent font-bold uppercase text-[8.5px] tracking-wider px-2.5 py-0.5 font-mono">
                      Connected
                    </Badge>
                    <button 
                      onClick={() => showToast("Disconnecting payment split credentials...")}
                      className="text-[9px] font-bold text-gray-400 hover:text-red-500 uppercase tracking-widest transition-colors font-heading"
                    >
                      Disconnect
                    </button>
                  </div>
                </div>

                {/* Email Service Status */}
                <div className="flex justify-between items-center py-4 border-t border-gray-50 text-xs">
                  <div className="space-y-0.5 text-left">
                    <span className="font-bold text-[#242428] uppercase tracking-wider block">Transactional Email Sender</span>
                    <span className="text-[10px] text-gray-400 leading-normal block">Connected node transmitting check-in billing alerts to client feeds.</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Badge variant="accent" className="bg-[#FF6B35] text-[#242428] border-transparent font-bold uppercase text-[8.5px] tracking-wider px-2.5 py-0.5 font-mono">
                      Connected
                    </Badge>
                    <button 
                      onClick={() => showToast("Disconnecting SMTP mail configurations...")}
                      className="text-[9px] font-bold text-gray-400 hover:text-red-500 uppercase tracking-widest transition-colors font-heading"
                    >
                      Disconnect
                    </button>
                  </div>
                </div>

              </div>
            </Card>
          )}

          {/* BILLING PANEL */}
          {activeSection === 'Billing' && (
            <Card className="bg-white border border-[#E5E5E5] rounded-[24px] p-6 lg:p-8 space-y-6 shadow-sm">
              <div className="border-b border-gray-100 pb-3">
                <span className="text-[9px] font-extrabold uppercase tracking-widest text-gray-400 font-mono">Pricing ledger</span>
                <h3 className="text-3xl font-black font-heading uppercase text-[#242428]">Billing & Subscriptions</h3>
              </div>

              {/* Current Plan split */}
              <div className="bg-gray-50 border border-gray-100 rounded-[16px] p-5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-xs font-sans">
                <div>
                  <span className="text-[8px] font-extrabold text-gray-400 uppercase tracking-widest font-mono block">Current LiftLink Plan</span>
                  <span className="font-bold text-[#242428] text-base block mt-0.5">Scale Master SaaS License</span>
                  <span className="text-gray-500 mt-1 block leading-normal">Billing: ₹14,999/mo &bull; Next Renewal Date: September 01, 2026</span>
                </div>
                <div className="flex gap-2 font-heading text-[10px]">
                  <Button 
                    onClick={() => showToast("Upgrading billing plan modal...")}
                    className="bg-[#FF6B35] hover:bg-[#E85C27] text-white border border-[#FF6B35] hover:border-[#E85C27] font-bold uppercase tracking-widest h-8 px-4 rounded transition-colors"
                  >
                    Upgrade Plan
                  </Button>
                </div>
              </div>

              {/* Invoices List */}
              <div className="space-y-4">
                <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400 block font-mono">Invoice Ledger</span>
                
                <div className="space-y-2">
                  {[
                    { inv: 'INV-2026-081', desc: 'SaaS License - August 2026', amt: '₹14,999', date: '01 Aug 2026', status: 'Paid' },
                    { inv: 'INV-2026-072', desc: 'SaaS License - July 2026', amt: '₹14,999', date: '01 Jul 2026', status: 'Paid' }
                  ].map((row, idx) => (
                    <div key={idx} className="flex justify-between items-center text-xs font-sans border-b border-gray-50 pb-3">
                      <div>
                        <span className="font-bold text-[#242428] block">{row.inv}</span>
                        <span className="text-[9.5px] font-mono text-gray-400 mt-0.5 block">{row.desc} &bull; {row.date}</span>
                      </div>
                      <div className="flex items-center space-x-3.5">
                        <span className="font-mono font-bold text-[#242428]">{row.amt}</span>
                        <Badge variant="outline" className="text-emerald-600 bg-emerald-50 border-emerald-100 font-bold uppercase text-[8.5px] px-2 py-0.5 font-mono">
                          {row.status}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          )}

        </div>

      </div>

      {/* 3. BOTTOM ACTIONS BAR */}
      <div className="border-t border-gray-200 pt-8 flex justify-end gap-3 font-heading">
        <Button 
          onClick={handleSaveChanges}
          className="flex items-center space-x-1.5 bg-[#FF6B35] hover:bg-[#E85C27] text-white border border-[#FF6B35] hover:border-[#E85C27] text-xs font-bold uppercase tracking-widest h-11 px-8 rounded-[6px] transition-all duration-300"
        >
          <Check className="h-4 w-4" />
          <span>Save Changes</span>
        </Button>
        <Button variant="outline" 
          onClick={handleResetSettings}
          className="flex items-center space-x-1.5 bg-white hover:bg-gray-50 text-[#242428] border border-[#E5E5E5] text-xs font-bold uppercase tracking-widest h-11 px-8 rounded-[6px] transition-all duration-300"
        >
          <RefreshCw className="h-4 w-4" />
          <span>Reset Settings</span>
        </Button>
      </div>

    </div>
  );
};

export default GymOwnerSettings;
