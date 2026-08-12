import React, { useState } from 'react';
import { 
  Users,
  FileText, 
  Upload, 
  Clock, 
  Award, 
  Star, 
  Check, 
  Building, 
  Laptop, 
  Smartphone,
  CheckCircle2,
  Mail,
  Bell,
  User,
  Lock,
  MapPin,
  Globe,
  CheckCircle
} from 'lucide-react';
import { Button, Input, Card, Badge } from '../../components/common';

// Custom Toggle Row template for notification channels
const ToggleRow = ({ label, description, icon: Icon, checked, onChange }) => (
  <div className="flex items-center justify-between p-4 rounded-[16px] border border-[#E5E5E5] hover:border-[#FF6B35]/25 hover:bg-[#FF6B35]/2 transition-all duration-300">
    <div className="flex items-center space-x-3.5">
      <div className="p-2.5 rounded-[12px] bg-gray-50 border border-[#E5E5E5] text-[#242428]">
        <Icon className="h-4 w-4" />
      </div>
      <div className="space-y-0.5 text-left">
        <p className="text-xs font-bold uppercase tracking-wider text-[#242428]">{label}</p>
        <p className="text-[11px] text-gray-500 font-medium leading-relaxed">{description}</p>
      </div>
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

export const GymOwnerProfile = () => {
  const [toastMessage, setToastMessage] = useState(null);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  // State Profile Info
  const [fullName, setFullName] = useState('Vikramaditya Singh');
  const [email, setEmail] = useState('vikram@alphapower.com');
  const [phone, setPhone] = useState('+91 98765 43210');
  const [designation, setDesignation] = useState('Founder & Managing Director');
  const [bio, setBio] = useState('Certified CSCS & former national powerlifting athlete with 12+ years of gym operations experience.');
  
  // Account Preferences State
  const [emailNotif, setEmailNotif] = useState(true);
  const [smsNotif, setSmsNotif] = useState(false);
  const [pushNotif, setPushNotif] = useState(true);
  const [memberAlert, setMemberAlert] = useState(true);
  const [reviewAlert, setReviewAlert] = useState(true);

  // Other States
  const [dob, setDob] = useState('1992-06-15');
  const [_gender, _setGender] = useState('Male');
  const [address, setAddress] = useState('Plot 12, Phase 3, Okhla Industrial Area');
  const [city, setCity] = useState('New Delhi');
  const [state, setState] = useState('Delhi');
  const [country, setCountry] = useState('India');

  // Business Data States
  const [gymName, setGymName] = useState('Alpha Power Fitness');
  const [ownerId] = useState('LL-OWN-8821');
  const [regNumber, setRegNumber] = useState('REG-7712-DL');
  const [gstNumber, setGstNumber] = useState('07AAAAA1111A1Z1');
  const [yearsInBusiness, setYearsInBusiness] = useState('5');

  // Security States
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [twoFactor, setTwoFactor] = useState(true);

  const handleSaveChanges = () => {
    showToast("Gym Owner Profile settings saved successfully!");
  };

  const handleLogoutAllDevices = () => {
    showToast("Logged out from all other active sessions.");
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
          <span className="text-[10px] font-extrabold uppercase tracking-widest text-gray-400 font-mono">Owner settings</span>
          <h1 className="text-6xl font-black tracking-tighter uppercase font-heading leading-none">
            MY PROFILE
          </h1>
          <p className="text-xs text-gray-500 font-medium">
            Manage your personal credentials, verification documents, and notification limits.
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
          <Button 
            variant="outline"
            onClick={() => window.location.reload()}
            className="flex items-center space-x-1.5 bg-white hover:bg-gray-50 text-[#242428] border border-[#E5E5E5] text-xs font-bold uppercase tracking-widest h-10 px-6 rounded-[6px] transition-all"
          >
            <span>Cancel</span>
          </Button>
        </div>
      </div>

      {/* 2. PROFILE BANNER / HEADER BLOCK */}
      <div className="border border-[#E5E5E5] bg-white rounded-[24px] p-6 lg:p-8 shadow-sm flex flex-col md:flex-row justify-between items-center gap-6">
        
        <div className="flex flex-col md:flex-row items-center gap-5 text-center md:text-left">
          {/* Avatar frame */}
          <div className="h-20 w-20 rounded-full overflow-hidden border border-[#E5E5E5] bg-gray-50 relative group">
            <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150&q=80" alt="Gym Owner Avatar" className="h-full w-full object-cover" />
            <button className="absolute inset-0 bg-black/50 text-[10px] font-bold text-white uppercase opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              Upload
            </button>
          </div>
          
          <div className="space-y-1.5 text-left">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-3xl font-black font-heading uppercase text-[#242428] leading-none">{fullName}</h2>
              <Badge variant="accent" className="bg-[#FF6B35] text-[#242428] border-transparent font-bold text-[8px] tracking-widest px-2 font-mono py-0.5">
                GYM OWNER
              </Badge>
              <Badge variant="outline" className="text-emerald-600 bg-emerald-50 border-emerald-100 font-bold text-[8px] tracking-widest px-2 font-mono py-0.5">
                VERIFIED
              </Badge>
            </div>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-gray-500 font-medium">
              <span className="flex items-center">
                <Building className="h-3.5 w-3.5 mr-1 text-gray-400" />
                {gymName}
              </span>
              <span>&bull;</span>
              <span className="flex items-center">
                <Clock className="h-3.5 w-3.5 mr-1 text-gray-400" />
                Joined: Jan 2026
              </span>
            </div>
          </div>
        </div>

        <div className="flex gap-2.5 font-heading text-[10px]">
          <Button 
            variant="outline"
            onClick={() => showToast("Photo editor active.")}
            className="border border-[#E5E5E5] hover:border-black bg-white hover:bg-gray-50 text-[#242428] h-8.5 px-3 rounded-[6px] transition-colors"
          >
            Edit Photo
          </Button>
          <Button 
            variant="outline"
            onClick={() => showToast("Public business profile link copied to clipboard!")}
            className="border border-[#E5E5E5] hover:border-black bg-white hover:bg-gray-50 text-[#242428] h-8.5 px-3 rounded-[6px] transition-colors"
          >
            Share Profile
          </Button>
        </div>

      </div>

      {/* 3. SPLIT PANEL SYSTEM (LEFT: Forms / RIGHT: Documents, Timeline & Stats) */}
      <div className="grid grid-cols-1 gap-8 xl:grid-cols-12 text-left">
        
        {/* Left Column (Forms & Account Security - 7/12 Span) */}
        <div className="xl:col-span-7 space-y-8">
          
          {/* Personal Information */}
          <Card className="bg-white border border-[#E5E5E5] rounded-[24px] p-6 lg:p-8 space-y-6 shadow-sm">
            <div className="border-b border-gray-100 pb-3 flex items-center space-x-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-[12px] bg-[#FF6B35]/8 text-[#FF6B35] shrink-0">
                <User className="h-5 w-5" />
              </div>
              <div className="text-left">
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#FF6B35] block">Roster Registry</span>
                <h3 className="text-2xl font-bold font-heading uppercase text-[#242428] leading-none mt-0.5">Personal Information</h3>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 text-left">
              <Input 
                label="Full Name" 
                placeholder="e.g. Karan Malhotra"
                value={fullName} 
                onChange={(e) => setFullName(e.target.value)} 
                icon={<User className="h-4.5 w-4.5" />}
                className="h-11 rounded-[8px]"
              />
              <Input 
                label="Email Address" 
                type="email" 
                placeholder="e.g. owner@gym.com"
                value={email} 
                onChange={(e) => setEmail(e.target.value)} 
                icon={<Mail className="h-4.5 w-4.5" />}
                className="h-11 rounded-[8px]"
              />
              <Input 
                label="Contact Phone" 
                placeholder="e.g. +91 99999 88888"
                value={phone} 
                onChange={(e) => setPhone(e.target.value)} 
                icon={<Smartphone className="h-4.5 w-4.5" />}
                className="h-11 rounded-[8px]"
              />
              <Input 
                label="Date of Birth" 
                type="date" 
                value={dob} 
                onChange={(e) => setDob(e.target.value)} 
                icon={<Clock className="h-4.5 w-4.5" />}
                className="h-11 rounded-[8px]"
              />
              <div className="md:col-span-2">
                <Input 
                  label="Registered Address" 
                  placeholder="e.g. 102 Active Plaza, Saket"
                  value={address} 
                  onChange={(e) => setAddress(e.target.value)} 
                  icon={<MapPin className="h-4.5 w-4.5" />}
                  className="h-11 rounded-[8px]"
                />
              </div>
              <Input 
                label="City" 
                placeholder="e.g. New Delhi"
                value={city} 
                onChange={(e) => setCity(e.target.value)} 
                icon={<MapPin className="h-4.5 w-4.5" />}
                className="h-11 rounded-[8px]"
              />
              <Input 
                label="State" 
                placeholder="e.g. Delhi"
                value={state} 
                onChange={(e) => setState(e.target.value)} 
                icon={<MapPin className="h-4.5 w-4.5" />}
                className="h-11 rounded-[8px]"
              />
              <Input 
                label="Country" 
                placeholder="e.g. India"
                value={country} 
                onChange={(e) => setCountry(e.target.value)} 
                icon={<Globe className="h-4.5 w-4.5" />}
                className="h-11 rounded-[8px]"
              />
            </div>
          </Card>

          {/* Business Information */}
          <Card className="bg-white border border-[#E5E5E5] rounded-[24px] p-6 lg:p-8 space-y-6 shadow-sm">
            <div className="border-b border-gray-100 pb-3 flex items-center space-x-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-[12px] bg-[#FF6B35]/8 text-[#FF6B35] shrink-0">
                <Building className="h-5 w-5" />
              </div>
              <div className="text-left">
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#FF6B35] block">Entity Profile</span>
                <h3 className="text-2xl font-bold font-heading uppercase text-[#242428] leading-none mt-0.5">Business Details</h3>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 text-left">
              <Input 
                label="Gym Brand Name" 
                placeholder="e.g. Gold's Gym"
                value={gymName} 
                onChange={(e) => setGymName(e.target.value)} 
                icon={<Building className="h-4.5 w-4.5" />}
                className="h-11 rounded-[8px]"
              />
              <Input 
                label="Owner ID Code" 
                value={ownerId} 
                disabled 
                icon={<Laptop className="h-4.5 w-4.5" />}
                className="h-11 rounded-[8px] bg-gray-50 cursor-not-allowed font-mono text-gray-500"
              />
              <Input 
                label="Business Registration Number" 
                placeholder="e.g. REG-12345-DL"
                value={regNumber} 
                onChange={(e) => setRegNumber(e.target.value)} 
                icon={<FileText className="h-4.5 w-4.5" />}
                className="h-11 rounded-[8px]"
              />
              <Input 
                label="GSTIN Number" 
                placeholder="e.g. 07AAAAA1111A1Z1"
                value={gstNumber} 
                onChange={(e) => setGstNumber(e.target.value)} 
                icon={<FileText className="h-4.5 w-4.5" />}
                className="h-11 rounded-[8px]"
              />
              <Input 
                label="Years in Industry" 
                type="number" 
                placeholder="Years active"
                value={yearsInBusiness} 
                onChange={(e) => setYearsInBusiness(e.target.value)} 
                icon={<Clock className="h-4.5 w-4.5" />}
                className="h-11 rounded-[8px]"
              />
            </div>
          </Card>

          {/* Account Security */}
          <Card className="bg-white border border-[#E5E5E5] rounded-[24px] p-6 lg:p-8 space-y-6 shadow-sm">
            <div className="border-b border-gray-100 pb-3 flex items-center space-x-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-[12px] bg-[#FF6B35]/8 text-[#FF6B35] shrink-0">
                <Lock className="h-5 w-5" />
              </div>
              <div className="text-left">
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#FF6B35] block">Vault Terminal</span>
                <h3 className="text-2xl font-bold font-heading uppercase text-[#242428] leading-none mt-0.5">Account Security</h3>
              </div>
            </div>

            {/* Change Password fields */}
            <div className="space-y-4 text-left">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#242428]">Update Password</h4>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <Input 
                  label="Current Password" 
                  type="password" 
                  placeholder="••••••••"
                  value={currentPassword} 
                  onChange={(e) => setCurrentPassword(e.target.value)} 
                  icon={<Lock className="h-4 w-4" />}
                  className="h-11 rounded-[8px]"
                />
                <Input 
                  label="New Password" 
                  type="password" 
                  placeholder="••••••••"
                  value={newPassword} 
                  onChange={(e) => setNewPassword(e.target.value)} 
                  icon={<Lock className="h-4 w-4" />}
                  className="h-11 rounded-[8px]"
                />
                <Input 
                  label="Confirm Password" 
                  type="password" 
                  placeholder="••••••••"
                  value={confirmPassword} 
                  onChange={(e) => setConfirmPassword(e.target.value)} 
                  icon={<Lock className="h-4 w-4" />}
                  className="h-11 rounded-[8px]"
                />
              </div>
            </div>

            {/* 2FA Toggle */}
            <div className="border-t border-gray-50 pt-5 flex justify-between items-center text-xs">
              <div className="flex items-center space-x-3 text-left">
                <div className="flex items-center justify-center h-9 w-9 rounded-[10px] bg-gray-50 border border-gray-150 text-[#FF6B35] shrink-0">
                  <Lock className="h-4.5 w-4.5" />
                </div>
                <div className="space-y-0.5">
                  <span className="font-extrabold text-[#242428] text-xs uppercase tracking-wide block leading-none">Two-Factor Authentication (2FA)</span>
                  <span className="text-[10px] text-gray-500 font-medium block leading-normal mt-0.5">Add extra security check constraints to prevent unauthorized gym data sync splits.</span>
                </div>
              </div>
              
              <button 
                type="button" 
                onClick={() => setTwoFactor(!twoFactor)}
                className={`h-6.5 w-11.5 rounded-full p-0.5 transition-colors duration-300 outline-none cursor-pointer shrink-0 ${
                  twoFactor ? 'bg-[#FF6B35]' : 'bg-gray-200'
                }`}
              >
                <div className={`h-5.5 w-5.5 bg-white rounded-full shadow transition-transform duration-300 ${
                  twoFactor ? 'translate-x-5' : 'translate-x-0'
                }`} />
              </button>
            </div>

            {/* Active Devices lists */}
            <div className="border-t border-gray-50 pt-5 space-y-4 text-xs font-sans text-left">
              <div className="flex justify-between items-center">
                <span className="font-bold text-[#242428] uppercase tracking-wider text-[10px]">Active Login Sessions</span>
                <button 
                  onClick={handleLogoutAllDevices}
                  className="text-[9px] font-extrabold uppercase tracking-widest text-red-600 hover:text-red-700 transition-colors cursor-pointer"
                >
                  Logout From All Other Devices
                </button>
              </div>

              <div className="space-y-2.5">
                {[
                  { device: 'Vite Terminal Client (Delhi, India)', meta: 'Chrome Windows &bull; Last Login: Today, 08:15 AM &bull; CURRENT DEVICE', icon: <Laptop className="h-4.5 w-4.5 text-emerald-500" /> },
                  { device: 'LiftLink Android Manager', meta: 'OnePlus 11 &bull; Active Sync: 2 hours ago', icon: <Smartphone className="h-4.5 w-4.5 text-gray-400" /> }
                ].map((dev, idx) => (
                  <div key={idx} className="flex items-start space-x-3 bg-gray-50 border border-gray-150/60 p-3 rounded-[12px] hover:bg-gray-100/40 transition-colors">
                    <div className="mt-0.5 bg-white p-1.5 rounded-[8px] border border-gray-100 shrink-0">{dev.icon}</div>
                    <div className="space-y-0.5">
                      <span className="font-extrabold text-xs text-[#242428] block">{dev.device}</span>
                      <span className="text-[9.5px] font-mono text-gray-400 block" dangerouslySetInnerHTML={{ __html: dev.meta }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Card>

        </div>

        {/* Right Column (Stats, Docs, and Notifications - 5/12 Span) */}
        <div className="xl:col-span-5 space-y-8">
          
          {/* Quick Stats Panel */}
          <div className="grid grid-cols-2 gap-4">
            {[
              { label: 'Total Clients', count: '1,247', icon: <Users className="h-4 w-4" /> },
              { label: 'Trainers hired', count: '18', icon: <Award className="h-4 w-4" /> },
              { label: 'Overall Rating', count: '4.8★', icon: <Star className="h-4 w-4 text-amber-500 fill-amber-500" /> },
              { label: 'Years Active', count: '5', icon: <Building className="h-4 w-4" /> }
            ].map((stat, idx) => (
              <div key={idx} className="border border-[#E5E5E5] bg-white rounded-[16px] p-4 text-left transition-all duration-300 hover:-translate-y-1 hover:shadow-md hover:border-[#242428] shadow-sm flex flex-col justify-between">
                <div className="flex justify-between items-center text-gray-400 mb-1">
                  <span className="text-[8px] font-extrabold uppercase tracking-widest font-mono text-gray-500">{stat.label}</span>
                  <div className="p-1.5 bg-[#FF6B35]/10 border border-[#FF6B35]/20 text-[#FF6B35] rounded-[6px] flex items-center justify-center">{stat.icon}</div>
                </div>
                <h3 className="text-2xl font-black font-heading text-[#242428] tracking-wide">{stat.count}</h3>
              </div>
            ))}
          </div>

          {/* Documents verification */}
          <Card className="bg-white border border-[#E5E5E5] rounded-[24px] p-6 lg:p-8 space-y-5 shadow-sm">
            <div>
              <span className="text-[9px] font-extrabold uppercase tracking-widest text-gray-400 font-mono">Compliance checks</span>
              <h3 className="text-2xl font-bold font-heading uppercase text-[#242428]">Document Center</h3>
            </div>

            <div className="space-y-3.5 text-xs font-sans">
              {[
                { name: 'Business License', filename: 'business_lic_alpha.pdf', status: 'Approved' },
                { name: 'Identity Proof (Aadhaar)', filename: 'id_karan_malhotra.pdf', status: 'Approved' },
                { name: 'GST Registration Certificate', filename: 'gst_cert_alpha.pdf', status: 'Approved' }
              ].map((doc, idx) => (
                <div key={idx} className="flex justify-between items-center border-b border-gray-50 pb-3">
                  <div className="flex items-start space-x-2.5">
                    <FileText className="h-4.5 w-4.5 text-gray-400 mt-0.5" />
                    <div>
                      <span className="font-bold text-[#242428] block">{doc.name}</span>
                      <span className="text-[9.5px] font-mono text-gray-400 mt-0.5 block">{doc.filename}</span>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2.5">
                    <Badge variant="accent" className="bg-[#FF6B35] text-[#242428] border-transparent font-bold text-[8.5px] px-2 py-0.5 font-mono uppercase">
                      {doc.status}
                    </Badge>
                    <button 
                      onClick={() => showToast(`Replacing document: ${doc.name}`)}
                      className="p-1 border border-gray-200 hover:border-black rounded-[4px] text-gray-400 hover:text-black transition-colors"
                    >
                      <Upload className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Notification Preferences */}
          <Card className="bg-white border border-[#E5E5E5] rounded-[24px] p-6 lg:p-8 space-y-6 shadow-sm">
            <div className="border-b border-gray-100 pb-3 flex items-center space-x-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-[12px] bg-[#FF6B35]/8 text-[#FF6B35] shrink-0">
                <Bell className="h-5 w-5" />
              </div>
              <div className="text-left">
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#FF6B35] block">Roster Alerts</span>
                <h3 className="text-2xl font-bold font-heading uppercase text-[#242428] leading-none mt-0.5">Notification Preferences</h3>
              </div>
            </div>

            <div className="space-y-4 pt-2">
              <ToggleRow 
                label="Send Email notifications" 
                description="Receive summary metrics, invoices, and direct system updates."
                icon={Mail} 
                checked={emailNotif} 
                onChange={setEmailNotif} 
              />
              <ToggleRow 
                label="Send SMS alert codes" 
                description="Emergency security alerts and platform access key codes."
                icon={Smartphone} 
                checked={smsNotif} 
                onChange={setSmsNotif} 
              />
              <ToggleRow 
                label="Enable Push telemetry" 
                description="Instant background notifications in your active portal session."
                icon={Bell} 
                checked={pushNotif} 
                onChange={setPushNotif} 
              />
              <ToggleRow 
                label="Alert on new membership contracts" 
                description="Real-time alerts when clients purchase new gym memberships."
                icon={Users} 
                checked={memberAlert} 
                onChange={setMemberAlert} 
              />
              <ToggleRow 
                label="Alert on new public rating reviews" 
                description="Immediate feedback updates when clients rate your services."
                icon={Star} 
                checked={reviewAlert} 
                onChange={setReviewAlert} 
              />
            </div>
          </Card>

          {/* Recent Activity Timeline */}
          <Card className="bg-white border border-[#E5E5E5] rounded-[24px] p-6 lg:p-8 space-y-5 shadow-sm">
            <div className="text-left">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#FF6B35] block">Activity Index</span>
              <h3 className="text-2xl font-bold font-heading uppercase text-[#242428] leading-none mt-0.5">Recent Activity Timeline</h3>
            </div>

            <div className="space-y-4 text-xs font-sans">
              {[
                { desc: 'Profile registry settings modified', time: 'Today, 08:30 AM' },
                { desc: 'Updated Business GST details', time: 'Yesterday' },
                { desc: 'Licensing compliance checks successfully approved', time: '3 days ago' }
              ].map((act, idx) => (
                <div key={idx} className="flex justify-between items-start">
                  <div className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4.5 w-4.5 text-emerald-500 mt-0.5 flex-shrink-0" />
                    <span className="font-medium text-gray-600">{act.desc}</span>
                  </div>
                  <span className="text-[9.5px] font-mono text-gray-400 whitespace-nowrap ml-4">{act.time}</span>
                </div>
              ))}
            </div>
          </Card>

        </div>

      </div>

      {/* 4. BOTTOM ACTIONS BAR */}
      <div className="border-t border-gray-200 pt-8 flex justify-end gap-3 font-heading">
        <Button 
          onClick={handleSaveChanges}
          className="flex items-center space-x-1.5 bg-[#FF6B35] hover:bg-[#E85C27] text-white border border-[#FF6B35] hover:border-[#E85C27] text-xs font-bold uppercase tracking-widest h-11 px-8 rounded-[6px] transition-all duration-300"
        >
          <Check className="h-4 w-4" />
          <span>Save Changes</span>
        </Button>
        <Button 
          variant="outline"
          onClick={() => window.location.reload()}
          className="flex items-center space-x-1.5 bg-white hover:bg-gray-50 text-[#242428] border border-[#E5E5E5] text-xs font-bold uppercase tracking-widest h-11 px-8 rounded-[6px] transition-all duration-300"
        >
          <span>Cancel</span>
        </Button>
      </div>

    </div>
  );
};

export default GymOwnerProfile;
