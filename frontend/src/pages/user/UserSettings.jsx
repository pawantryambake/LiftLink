import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { 
  Trash2,
  Lock,
  Key,
  CheckCircle,
  X
} from 'lucide-react';

export const UserSettings = () => {
  // Active settings tab menu
  const [activeMenuTab, setActiveMenuTab] = useState('general');

  // General settings state
  const [lang, setLang] = useState('en');
  const [timezone, setTimezone] = useState('IST');
  const [weightUnit, setWeightUnit] = useState('kg');
  const [distUnit, setDistUnit] = useState('km');

  const { user } = useAuth();

  // Account settings state
  const [email, setEmail] = useState(user?.email || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [username, setUsername] = useState(user?.email ? user.email.split('@')[0] : (user?.name ? user.name.toLowerCase().replace(/\s+/g, '_') : ''));

  // Privacy settings state
  const [profileVis, setProfileVis] = useState('public');
  const [showHistory, setShowHistory] = useState(true);
  const [showPhotos, setShowPhotos] = useState(true);
  const [allowRequests, setAllowRequests] = useState(true);
  const [messagePolicy, setMessagePolicy] = useState('friends');

  // Notifications settings state
  const [workoutRem, setWorkoutRem] = useState(true);
  const [partnerReqs, setPartnerReqs] = useState(true);
  const [msgNotifs, setMsgNotifs] = useState(true);
  const [challengeUpdates, setChallengeUpdates] = useState(true);
  const [gymOffers, setGymOffers] = useState(false);
  const [pushEnabled, setPushEnabled] = useState(true);
  const [emailEnabled, setEmailEnabled] = useState(true);

  // Workout preferences
  const [prefGoal, setPrefGoal] = useState('muscle');
  const [prefTime, setPrefTime] = useState('06:30 PM');
  const [prefGym, setPrefGym] = useState('Alpha Power Fitness');

  // Appearance state
  const [theme, setTheme] = useState('light'); // light, dark, system

  // Connected accounts
  const [connectedServices, setConnectedServices] = useState({
    google: true,
    fitbit: false,
    appleHealth: false
  });

  const [toastMessage, setToastMessage] = useState(null);
  const [isResetConfirmOpen, setIsResetConfirmOpen] = useState(false);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const handleSave = () => {
    showToast("Settings saved successfully!");
  };

  const handleResetConfirmed = () => {
    setLang('en');
    setWeightUnit('kg');
    setTheme('light');
    setIsResetConfirmOpen(false);
    showToast("Settings reset to defaults.");
  };

  return (
    <div className="space-y-8 text-[#242428] font-sans selection:bg-[#FF6B35] selection:text-white pb-12 text-left">
      
      {/* Toast notification overlay */}
      {toastMessage && (
        <div className="fixed top-5 right-5 z-50 bg-[#242428] text-white px-4 py-3 rounded-[12px] shadow-lg border border-[#E5E5E5] flex items-center space-x-2 text-xs font-semibold animate-in fade-in slide-in-from-top-2">
          <CheckCircle className="h-4 w-4 text-[#FF6B35]" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* HEADER SECTION */}
      <div className="mb-8">
        <h2 className="text-5xl font-black tracking-tight uppercase font-heading text-[#242428] leading-none">
          Settings
        </h2>
        <p className="text-xs text-gray-500 font-medium tracking-wide mt-1">
          Customize your LiftLink experience.
        </p>
      </div>

      {/* TWO-COLUMN LAYOUT */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* LEFT COLUMN: SETTINGS TABS MENU */}
        <div className="lg:col-span-3 bg-white border border-[#E5E5E5] rounded-[12px] p-3 shadow-sm space-y-1">
          {[
            { id: 'general', label: 'General Parameters' },
            { id: 'account', label: 'Account Information' },
            { id: 'privacy', label: 'Privacy & Visibility' },
            { id: 'notifications', label: 'Notification Settings' },
            { id: 'workout', label: 'Workout Preferences' },
            { id: 'appearance', label: 'Appearance & UI' },
            { id: 'security', label: 'Security & Password' },
            { id: 'connected', label: 'Connected Integrations' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveMenuTab(tab.id)}
              className={`w-full text-left px-4 py-2.5 rounded-[6px] text-[10px] font-heading font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                activeMenuTab === tab.id 
                  ? 'bg-[#FF6B35] text-white' 
                  : 'hover:bg-gray-50 text-gray-600'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* RIGHT COLUMN: ACTIVE TAB OPTIONS BLOCK */}
        <div className="lg:col-span-9 space-y-6">
          
          <div className="bg-white border border-[#E5E5E5] rounded-[12px] p-6 shadow-sm min-h-[420px] flex flex-col justify-between">
            
            {/* GENERAL PREFERENCES TAB */}
            {activeMenuTab === 'general' && (
              <div className="space-y-6 font-sans text-xs">
                <div className="border-b border-gray-150 pb-3">
                  <h4 className="text-base font-bold text-[#242428]">General Configurations</h4>
                  <p className="text-[10px] text-gray-400">Configure language, timezones, and metrics preferences.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[9px] font-mono font-bold uppercase text-gray-400">Display Language</label>
                    <select value={lang} onChange={(e) => setLang(e.target.value)} className="w-full border border-[#E5E5E5] rounded-[12px] h-9 px-3 bg-white outline-none focus:border-black font-semibold">
                      <option value="en">English (US)</option>
                      <option value="hi">Hindi (हिंदी)</option>
                      <option value="mr">Marathi (मराठी)</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[9px] font-mono font-bold uppercase text-gray-400">Weight Metric System</label>
                    <select value={weightUnit} onChange={(e) => setWeightUnit(e.target.value)} className="w-full border border-[#E5E5E5] rounded-[12px] h-9 px-3 bg-white outline-none focus:border-black font-semibold">
                      <option value="kg">Kilograms (kg)</option>
                      <option value="lbs">Pounds (lbs)</option>
                    </select>
                  </div>
                </div>
              </div>
            )}

            {/* ACCOUNT TAB */}
            {activeMenuTab === 'account' && (
              <div className="space-y-6 font-sans text-xs">
                <div className="border-b border-gray-150 pb-3">
                  <h4 className="text-base font-bold text-[#242428]">Account Information</h4>
                  <p className="text-[10px] text-gray-400">Update your email, phone, and unique handle.</p>
                </div>

                <div className="space-y-3">
                  <div>
                    <label className="text-[9px] font-mono font-bold uppercase text-gray-400">Email Address</label>
                    <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full border border-[#E5E5E5] rounded-[12px] h-9 px-3 bg-white outline-none focus:border-black font-semibold" />
                  </div>
                  <div>
                    <label className="text-[9px] font-mono font-bold uppercase text-gray-400">Phone Number</label>
                    <input type="text" value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full border border-[#E5E5E5] rounded-[12px] h-9 px-3 bg-white outline-none focus:border-black font-semibold" />
                  </div>
                </div>
              </div>
            )}

            {/* PRIVACY TAB */}
            {activeMenuTab === 'privacy' && (
              <div className="space-y-6 font-sans text-xs">
                <div className="border-b border-gray-150 pb-3">
                  <h4 className="text-base font-bold text-[#242428]">Privacy & Visibility</h4>
                  <p className="text-[10px] text-gray-400">Control who can see your workout logs and profile.</p>
                </div>

                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <div>
                      <div className="font-bold text-[#242428]">Public Workout Logs</div>
                      <div className="text-[10px] text-gray-400">Allow community members to view workout logs</div>
                    </div>
                    <input type="checkbox" checked={showHistory} onChange={(e) => setShowHistory(e.target.checked)} className="h-4 w-4 accent-[#FF6B35]" />
                  </div>
                </div>
              </div>
            )}

            {/* NOTIFICATIONS TAB */}
            {activeMenuTab === 'notifications' && (
              <div className="space-y-6 font-sans text-xs">
                <div className="border-b border-gray-150 pb-3">
                  <h4 className="text-base font-bold text-[#242428]">Notification Settings</h4>
                  <p className="text-[10px] text-gray-400">Manage push notifications and email digests.</p>
                </div>

                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-[#242428]">Workout Schedule Reminders</span>
                    <input type="checkbox" checked={workoutRem} onChange={(e) => setWorkoutRem(e.target.checked)} className="h-4 w-4 accent-[#FF6B35]" />
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-[#242428]">Partner Request Alerts</span>
                    <input type="checkbox" checked={partnerReqs} onChange={(e) => setPartnerReqs(e.target.checked)} className="h-4 w-4 accent-[#FF6B35]" />
                  </div>
                </div>
              </div>
            )}

            {/* WORKOUT PREFERENCES */}
            {activeMenuTab === 'workout' && (
              <div className="space-y-6 font-sans text-xs">
                <div className="border-b border-gray-150 pb-3">
                  <h4 className="text-base font-bold text-[#242428]">Workout Preferences</h4>
                  <p className="text-[10px] text-gray-400">Define default goal, time, and gym branch.</p>
                </div>

                <div className="space-y-3">
                  <div>
                    <label className="text-[9px] font-mono font-bold uppercase text-gray-400">Primary Goal</label>
                    <input type="text" value={prefGoal} onChange={(e) => setPrefGoal(e.target.value)} className="w-full border border-[#E5E5E5] rounded-[12px] h-9 px-3 bg-white outline-none focus:border-black font-semibold" />
                  </div>
                </div>
              </div>
            )}

            {/* APPEARANCE */}
            {activeMenuTab === 'appearance' && (
              <div className="space-y-6 font-sans text-xs">
                <div className="border-b border-gray-150 pb-3">
                  <h4 className="text-base font-bold text-[#242428]">Appearance & Theme</h4>
                  <p className="text-[10px] text-gray-400">Personalize dashboard layout and theme.</p>
                </div>

                <div className="flex space-x-3">
                  {['light', 'dark', 'system'].map(t => (
                    <button 
                      key={t}
                      onClick={() => setTheme(t)}
                      className={`px-4 py-2 rounded-[6px] border text-xs font-bold uppercase font-heading cursor-pointer ${
                        theme === t ? 'border-[#FF6B35] bg-[#FF6B35] text-white' : 'border-[#E5E5E5] bg-white text-gray-600'
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* SECURITY */}
            {activeMenuTab === 'security' && (
              <div className="space-y-6 font-sans text-xs">
                <div className="border-b border-gray-150 pb-3">
                  <h4 className="text-base font-bold text-[#242428]">Security & Password</h4>
                  <p className="text-[10px] text-gray-400">Update account password and active sessions.</p>
                </div>

                <button onClick={() => showToast("Password reset link sent to your email!")} className="border border-[#E5E5E5] hover:border-black px-4 py-2 rounded-[12px] font-heading text-[10px] uppercase font-bold tracking-widest cursor-pointer">
                  Change Password
                </button>
              </div>
            )}

            {/* CONNECTED SERVICES */}
            {activeMenuTab === 'connected' && (
              <div className="space-y-6 font-sans text-xs">
                <div className="border-b border-gray-150 pb-3">
                  <h4 className="text-base font-bold text-[#242428]">Connected Integrations</h4>
                  <p className="text-[10px] text-gray-400">Sync with fitness trackers and health apps.</p>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between items-center p-3 border border-[#E5E5E5] rounded-[12px]">
                    <span className="font-bold text-[#242428]">Google Fit</span>
                    <button onClick={() => showToast("Google Fit sync toggled.")} className="text-xs font-bold font-heading uppercase text-gray-500 hover:text-black cursor-pointer">
                      Connected
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* BOTTOM CARD ACTIONS BAR */}
            <div className="flex justify-between items-center border-t border-[#E5E5E5] pt-5 mt-6 text-[10px] font-heading font-bold uppercase tracking-widest">
              <button 
                onClick={() => setIsResetConfirmOpen(true)}
                className="text-gray-400 hover:text-black transition-colors cursor-pointer"
              >
                Reset Default Settings
              </button>

              <div className="flex space-x-2">
                <button 
                  onClick={() => showToast("Changes discarded.")}
                  className="border border-[#E5E5E5] hover:border-black text-[#242428] bg-white h-10 px-4.5 rounded-[12px] transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button 
                  onClick={handleSave}
                  className="bg-[#FF6B35] hover:bg-[#E85C27] text-white border border-[#FF6B35] h-10 px-5.5 rounded-[12px] transition-colors cursor-pointer"
                >
                  Save Changes
                </button>
              </div>
            </div>

          </div>

        </div>

      </div>

      {/* RESET CONFIRMATION MODAL */}
      {isResetConfirmOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 font-sans">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-xs" onClick={() => setIsResetConfirmOpen(false)} />
          
          <div className="bg-white border border-[#E5E5E5] rounded-[12px] max-w-sm w-full p-6 relative z-10 shadow-lg text-left space-y-4 animate-in fade-in zoom-in-95 duration-200">
            <div className="flex justify-between items-center border-b border-gray-150 pb-3">
              <h3 className="text-lg font-black font-heading uppercase text-[#242428] leading-none">Reset Settings</h3>
              <button onClick={() => setIsResetConfirmOpen(false)} className="p-1 rounded-[6px] border border-[#E5E5E5] text-gray-500 hover:text-black cursor-pointer">
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="text-xs text-gray-600">Are you sure you want to reset all preferences to default values?</p>

            <div className="flex space-x-2 pt-2 text-[10px] font-heading font-bold uppercase tracking-widest">
              <button onClick={() => setIsResetConfirmOpen(false)} className="w-1/2 border border-[#E5E5E5] h-9 rounded-[12px] cursor-pointer">
                Cancel
              </button>
              <button onClick={handleResetConfirmed} className="w-1/2 bg-red-600 text-white h-9 rounded-[12px] cursor-pointer">
                Reset All
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default UserSettings;
