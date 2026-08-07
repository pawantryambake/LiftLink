import React, { useState } from 'react';
import { 
  Trash2,
  Lock,
  Key
} from 'lucide-react';

export const UserSettings = () => {
  // Active settings tab menu
  const [activeMenuTab, setActiveMenuTab] = useState('general');

  // General settings state
  const [lang, setLang] = useState('en');
  const [timezone, setTimezone] = useState('IST');
  const [weightUnit, setWeightUnit] = useState('kg');
  const [distUnit, setDistUnit] = useState('km');

  // Account settings state
  const [email, setEmail] = useState('pawan@liftlink.com');
  const [phone, setPhone] = useState('+91 98765 43210');
  const [username, setUsername] = useState('pawan_lifts');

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

  const handleSave = () => {
    alert("Success: All settings personalization changes locked in.");
  };

  const handleReset = () => {
    if (window.confirm("Reset all settings preferences to factory defaults?")) {
      setLang('en');
      setWeightUnit('kg');
      setTheme('light');
      alert("Settings reset to defaults.");
    }
  };

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#242428] font-sans selection:bg-[#FF6B35] selection:text-[#242428] pb-12 text-left">
      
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
        <div className="lg:col-span-3 bg-white border border-[#E5E5E5] rounded-[20px] p-3 shadow-sm space-y-1">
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
              className={`w-full text-left px-4 py-2.5 rounded-[8px] text-[10px] font-heading font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                activeMenuTab === tab.id 
                  ? 'bg-[#242428] text-white' 
                  : 'hover:bg-gray-50 text-gray-500'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* RIGHT COLUMN: ACTIVE TAB OPTIONS BLOCK */}
        <div className="lg:col-span-9 space-y-6">
          
          <div className="bg-white border border-[#E5E5E5] rounded-[24px] p-6 shadow-sm min-h-[420px] flex flex-col justify-between">
            
            {/* GENERAL PREFERENCES TAB */}
            {activeMenuTab === 'general' && (
              <div className="space-y-6 font-sans text-xs">
                <div className="border-b border-gray-150 pb-3">
                  <h4 className="text-base font-bold text-[#242428]">General Configurations</h4>
                  <p className="text-[10px] text-gray-400">Configure language, timezones, and metrics preferences.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-1.5">
                    <label className="font-bold text-gray-500 uppercase tracking-wider text-[9px] font-mono block">Display Language</label>
                    <select 
                      value={lang} 
                      onChange={(e) => setLang(e.target.value)}
                      className="w-full border border-[#E5E5E5] rounded-[6px] h-9.5 px-3 bg-white outline-none focus:border-black font-semibold cursor-pointer"
                    >
                      <option value="en">English (US)</option>
                      <option value="es">Español</option>
                      <option value="hi">Hindi</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="font-bold text-gray-500 uppercase tracking-wider text-[9px] font-mono block">System Timezone</label>
                    <select 
                      value={timezone} 
                      onChange={(e) => setTimezone(e.target.value)}
                      className="w-full border border-[#E5E5E5] rounded-[6px] h-9.5 px-3 bg-white outline-none focus:border-black font-semibold cursor-pointer"
                    >
                      <option value="IST">Indian Standard Time (IST)</option>
                      <option value="GMT">Greenwich Mean Time (GMT)</option>
                      <option value="PST">Pacific Standard Time (PST)</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="font-bold text-gray-500 uppercase tracking-wider text-[9px] font-mono block">Measurement Units</label>
                    <div className="flex border border-[#E5E5E5] rounded-[6px] overflow-hidden bg-white h-9.5 text-[9px] font-heading font-bold uppercase tracking-wider w-full">
                      <button onClick={() => setWeightUnit('kg')} className={`w-1/2 h-full transition-colors cursor-pointer ${weightUnit === 'kg' ? 'bg-[#242428] text-white' : 'hover:bg-gray-50 text-gray-400'}`}>KG</button>
                      <button onClick={() => setWeightUnit('lbs')} className={`w-1/2 h-full transition-colors cursor-pointer ${weightUnit === 'lbs' ? 'bg-[#242428] text-white' : 'hover:bg-gray-50 text-gray-400'}`}>LBS</button>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="font-bold text-gray-500 uppercase tracking-wider text-[9px] font-mono block">Distance Metric</label>
                    <div className="flex border border-[#E5E5E5] rounded-[6px] overflow-hidden bg-white h-9.5 text-[9px] font-heading font-bold uppercase tracking-wider w-full">
                      <button onClick={() => setDistUnit('km')} className={`w-1/2 h-full transition-colors cursor-pointer ${distUnit === 'km' ? 'bg-[#242428] text-white' : 'hover:bg-gray-50 text-gray-400'}`}>Kilometers</button>
                      <button onClick={() => setDistUnit('miles')} className={`w-1/2 h-full transition-colors cursor-pointer ${distUnit === 'miles' ? 'bg-[#242428] text-white' : 'hover:bg-gray-50 text-gray-400'}`}>Miles</button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* ACCOUNT INFO TAB */}
            {activeMenuTab === 'account' && (
              <div className="space-y-6 font-sans text-xs">
                <div className="border-b border-gray-150 pb-3">
                  <h4 className="text-base font-bold text-[#242428]">Account Settings</h4>
                  <p className="text-[10px] text-gray-400">Manage profile registration information credentials.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-1.5">
                    <label className="font-bold text-gray-500 uppercase tracking-wider text-[9px] font-mono block">Primary Email Address</label>
                    <input 
                      type="email" 
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full border border-[#E5E5E5] rounded-[6px] h-9.5 px-3 bg-white outline-none focus:border-black font-semibold"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="font-bold text-gray-500 uppercase tracking-wider text-[9px] font-mono block">Phone Number</label>
                    <input 
                      type="text" 
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full border border-[#E5E5E5] rounded-[6px] h-9.5 px-3 bg-white outline-none focus:border-black font-semibold"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="font-bold text-gray-500 uppercase tracking-wider text-[9px] font-mono block">Unique Username</label>
                    <input 
                      type="text" 
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      className="w-full border border-[#E5E5E5] rounded-[6px] h-9.5 px-3 bg-white outline-none focus:border-black font-semibold"
                    />
                  </div>
                </div>

                {/* DELETE ACCOUNT ACTION */}
                <div className="border-t border-gray-100 pt-5 text-left">
                  <span className="text-[8.5px] font-bold text-gray-400 uppercase font-mono block mb-1">Danger Zone</span>
                  <button 
                    onClick={() => {
                      if (window.confirm("WARNING: Are you absolutely sure you want to permanently delete your account? This action is irreversible.")) {
                        alert("Account deletion sequence initiated.");
                      }
                    }}
                    className="border border-red-200 bg-red-50 text-red-600 hover:bg-red-100 font-heading text-[10px] font-bold uppercase tracking-widest px-4 h-9.5 rounded-[6px] transition-colors cursor-pointer flex items-center space-x-1.5"
                  >
                    <Trash2 className="h-4 w-4" />
                    <span>Delete LiftLink Account</span>
                  </button>
                </div>
              </div>
            )}

            {/* PRIVACY TAB */}
            {activeMenuTab === 'privacy' && (
              <div className="space-y-6 font-sans text-xs">
                <div className="border-b border-gray-150 pb-3">
                  <h4 className="text-base font-bold text-[#242428]">Privacy & Visibility</h4>
                  <p className="text-[10px] text-gray-400">Configure profile visibility rules and partner message policies.</p>
                </div>

                <div className="space-y-4">
                  <div className="flex justify-between items-center py-2.5 border-b border-gray-50">
                    <div>
                      <strong className="text-[#242428] text-xs">Public Profile Visibility</strong>
                      <p className="text-[10px] text-gray-400 mt-0.5">Let nearby workout partners find your fitness profile splits.</p>
                    </div>
                    <button 
                      onClick={() => setAllowRequests(!allowRequests)}
                      className={`h-6 w-11 rounded-full p-0.5 transition-colors cursor-pointer ${allowRequests ? 'bg-[#242428]' : 'bg-gray-200'}`}
                    >
                      <div className={`h-5 w-5 bg-white rounded-full transition-transform transform ${allowRequests ? 'translate-x-5' : 'translate-x-0'}`} />
                    </button>
                  </div>

                  <div className="flex justify-between items-center py-2.5 border-b border-gray-50">
                    <div>
                      <strong className="text-[#242428] text-xs">Show Workout History logs</strong>
                      <p className="text-[10px] text-gray-400 mt-0.5">Allow partners to inspect your logged exercises and consistency streak.</p>
                    </div>
                    <button 
                      onClick={() => setShowHistory(!showHistory)}
                      className={`h-6 w-11 rounded-full p-0.5 transition-colors cursor-pointer ${showHistory ? 'bg-[#242428]' : 'bg-gray-200'}`}
                    >
                      <div className={`h-5 w-5 bg-white rounded-full transition-transform transform ${showHistory ? 'translate-x-5' : 'translate-x-0'}`} />
                    </button>
                  </div>

                  <div className="flex justify-between items-center py-2.5 border-b border-gray-50">
                    <div>
                      <strong className="text-[#242428] text-xs">Show Body progress photos</strong>
                      <p className="text-[10px] text-gray-400 mt-0.5">Share transformation gallery updates on your public community timeline.</p>
                    </div>
                    <button 
                      onClick={() => setShowPhotos(!showPhotos)}
                      className={`h-6 w-11 rounded-full p-0.5 transition-colors cursor-pointer ${showPhotos ? 'bg-[#242428]' : 'bg-gray-200'}`}
                    >
                      <div className={`h-5 w-5 bg-white rounded-full transition-transform transform ${showPhotos ? 'translate-x-5' : 'translate-x-0'}`} />
                    </button>
                  </div>

                  <div className="space-y-2 pt-2 text-left">
                    <label className="font-bold text-gray-500 uppercase tracking-wider text-[9px] font-mono block">Allow direct messages from</label>
                    <div className="flex border border-[#E5E5E5] rounded-[6px] overflow-hidden bg-white h-9.5 text-[9px] font-heading font-bold uppercase tracking-wider w-full sm:w-[320px]">
                      <button onClick={() => setMessagePolicy('everyone')} className={`w-1/3 h-full transition-colors cursor-pointer ${messagePolicy === 'everyone' ? 'bg-[#242428] text-white' : 'hover:bg-gray-50 text-gray-400'}`}>Everyone</button>
                      <button onClick={() => setMessagePolicy('friends')} className={`w-1/3 h-full transition-colors cursor-pointer ${messagePolicy === 'friends' ? 'bg-[#242428] text-white' : 'hover:bg-gray-50 text-gray-400'}`}>Buddies</button>
                      <button onClick={() => setMessagePolicy('nobody')} className={`w-1/3 h-full transition-colors cursor-pointer ${messagePolicy === 'nobody' ? 'bg-[#242428] text-white' : 'hover:bg-gray-50 text-gray-400'}`}>Nobody</button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* NOTIFICATION PREFERENCES TAB */}
            {activeMenuTab === 'notifications' && (
              <div className="space-y-6 font-sans text-xs">
                <div className="border-b border-gray-150 pb-3">
                  <h4 className="text-base font-bold text-[#242428]">Notification Preferences</h4>
                  <p className="text-[10px] text-gray-400">Configure alert rules for fitness streak logging accountability.</p>
                </div>

                <div className="space-y-4">
                  <div className="flex justify-between items-center py-2 border-b border-gray-50">
                    <div>
                      <strong className="text-[#242428]">Workout Reminders</strong>
                      <p className="text-[10px] text-gray-400 mt-0.5">Daily smart coach notifications to keep your streak alive.</p>
                    </div>
                    <button onClick={() => setWorkoutRem(!workoutRem)} className={`h-6 w-11 rounded-full p-0.5 transition-colors cursor-pointer ${workoutRem ? 'bg-[#242428]' : 'bg-gray-200'}`}><div className={`h-5 w-5 bg-white rounded-full transition-transform transform ${workoutRem ? 'translate-x-5' : 'translate-x-0'}`} /></button>
                  </div>

                  <div className="flex justify-between items-center py-2 border-b border-gray-50">
                    <div>
                      <strong className="text-[#242428]">Partner request alerts</strong>
                      <p className="text-[10px] text-gray-400 mt-0.5">Get notified instantly when nearby partners match splits with you.</p>
                    </div>
                    <button onClick={() => setPartnerReqs(!partnerReqs)} className={`h-6 w-11 rounded-full p-0.5 transition-colors cursor-pointer ${partnerReqs ? 'bg-[#242428]' : 'bg-gray-200'}`}><div className={`h-5 w-5 bg-white rounded-full transition-transform transform ${partnerReqs ? 'translate-x-5' : 'translate-x-0'}`} /></button>
                  </div>

                  <div className="flex justify-between items-center py-2 border-b border-gray-50">
                    <div>
                      <strong className="text-[#242428]">Direct Chat Messages</strong>
                      <p className="text-[10px] text-gray-400 mt-0.5">Inbox notifications from buddies and fitness trainers.</p>
                    </div>
                    <button onClick={() => setMsgNotifs(!msgNotifs)} className={`h-6 w-11 rounded-full p-0.5 transition-colors cursor-pointer ${msgNotifs ? 'bg-[#242428]' : 'bg-gray-200'}`}><div className={`h-5 w-5 bg-white rounded-full transition-transform transform ${msgNotifs ? 'translate-x-5' : 'translate-x-0'}`} /></button>
                  </div>

                  <div className="flex justify-between items-center py-2 border-b border-gray-50">
                    <div>
                      <strong className="text-[#242428]">Challenge & Community updates</strong>
                      <p className="text-[10px] text-gray-400 mt-0.5">Standings standings updates, milestones, and streak scores.</p>
                    </div>
                    <button onClick={() => setChallengeUpdates(!challengeUpdates)} className={`h-6 w-11 rounded-full p-0.5 transition-colors cursor-pointer ${challengeUpdates ? 'bg-[#242428]' : 'bg-gray-200'}`}><div className={`h-5 w-5 bg-white rounded-full transition-transform transform ${challengeUpdates ? 'translate-x-5' : 'translate-x-0'}`} /></button>
                  </div>
                </div>
              </div>
            )}

            {/* WORKOUT STYLE PREFERENCES */}
            {activeMenuTab === 'workout' && (
              <div className="space-y-6 font-sans text-xs">
                <div className="border-b border-gray-150 pb-3">
                  <h4 className="text-base font-bold text-[#242428]">Workout Settings</h4>
                  <p className="text-[10px] text-gray-400">Configure target timings, splits, and partner goals.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-1.5">
                    <label className="font-bold text-gray-500 uppercase tracking-wider text-[9px] font-mono block">Primary Fitness Goal</label>
                    <select 
                      value={prefGoal} 
                      onChange={(e) => setPrefGoal(e.target.value)}
                      className="w-full border border-[#E5E5E5] rounded-[6px] h-9.5 px-3 bg-white outline-none focus:border-black font-semibold cursor-pointer"
                    >
                      <option value="muscle">Muscle Building & Hypertrophy</option>
                      <option value="weightloss">Weight Loss & Cardio Splits</option>
                      <option value="strength">Powerlifting & Strength Meet</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="font-bold text-gray-500 uppercase tracking-wider text-[9px] font-mono block">Preferred Gym Station</label>
                    <select 
                      value={prefGym} 
                      onChange={(e) => setPrefGym(e.target.value)}
                      className="w-full border border-[#E5E5E5] rounded-[6px] h-9.5 px-3 bg-white outline-none focus:border-black font-semibold cursor-pointer"
                    >
                      <option value="Alpha Power Fitness">Alpha Power Fitness (Okhla)</option>
                      <option value="Ozone Saket">Ozone Gym (Saket)</option>
                      <option value="Golds Gym">Gold's Gym (GK2)</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="font-bold text-gray-500 uppercase tracking-wider text-[9px] font-mono block">Workout Timing preference</label>
                    <input 
                      type="text" 
                      value={prefTime}
                      onChange={(e) => setPrefTime(e.target.value)}
                      className="w-full border border-[#E5E5E5] rounded-[6px] h-9.5 px-3 bg-white outline-none focus:border-black font-semibold"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* APPEARANCE AND THEME PREVIEW */}
            {activeMenuTab === 'appearance' && (
              <div className="space-y-6 font-sans text-xs">
                <div className="border-b border-gray-150 pb-3">
                  <h4 className="text-base font-bold text-[#242428]">Appearance Settings</h4>
                  <p className="text-[10px] text-gray-400">Personalize themes and accent colors on your user terminal dashboard.</p>
                </div>

                <div className="space-y-4 text-left">
                  <span className="text-[9px] font-extrabold uppercase tracking-wider text-gray-400 font-mono block">Color Palette Theme</span>
                  
                  <div className="grid grid-cols-3 gap-4">
                    {[
                      { id: 'light', label: 'Light Mode', icon: '☀️' },
                      { id: 'dark', label: 'Dark Mode', icon: '🌙' },
                      { id: 'system', label: 'System Match', icon: '🖥️' }
                    ].map(t => (
                      <div 
                        key={t.id}
                        onClick={() => setTheme(t.id)}
                        className={`p-4 border rounded-[12px] flex flex-col items-center justify-between h-28 cursor-pointer select-none transition-colors ${
                          theme === t.id ? 'border-[#242428] bg-gray-50' : 'border-gray-200 bg-white hover:border-black'
                        }`}
                      >
                        <span className="text-2xl leading-none">{t.icon}</span>
                        <span className="font-bold text-[10.5px] uppercase tracking-wider">{t.label}</span>
                      </div>
                    ))}
                  </div>

                  <div className="p-3 bg-gray-50 border border-gray-150 rounded-[12px] text-xs leading-relaxed space-y-1.5 mt-4">
                    <span className="font-bold text-[#242428] uppercase tracking-wide text-[8.5px] block font-mono">Accent Preview Colors</span>
                    <div className="flex items-center space-x-2">
                      <div className="h-6 w-6 rounded-full bg-[#FF6B35] border border-black/10" />
                      <span className="font-semibold text-gray-500">LiftLink Accent Highlight (#FF6B35)</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* SECURITY TAB */}
            {activeMenuTab === 'security' && (
              <div className="space-y-6 font-sans text-xs">
                <div className="border-b border-gray-150 pb-3">
                  <h4 className="text-base font-bold text-[#242428]">Security Settings</h4>
                  <p className="text-[10px] text-gray-400">Update password settings and configure two-factor splits.</p>
                </div>

                <div className="space-y-4">
                  <button 
                    onClick={() => alert("Launching change password module...")}
                    className="border border-[#E5E5E5] hover:border-black text-[#242428] font-heading text-[10px] font-bold uppercase tracking-widest px-4.5 h-9.5 rounded-[6px] bg-white transition-colors cursor-pointer flex items-center space-x-1.5"
                  >
                    <Key className="h-4 w-4" />
                    <span>Change System Password</span>
                  </button>

                  <button 
                    onClick={() => alert("Configuring two factor splits credentials...")}
                    className="border border-[#E5E5E5] hover:border-black text-[#242428] font-heading text-[10px] font-bold uppercase tracking-widest px-4.5 h-9.5 rounded-[6px] bg-white transition-colors cursor-pointer flex items-center space-x-1.5"
                  >
                    <Lock className="h-4 w-4" />
                    <span>Configure Two-Factor Auth</span>
                  </button>

                  <div className="p-4 bg-gray-50 border border-gray-150 rounded-[16px] text-left space-y-2 mt-4">
                    <span className="text-[8.5px] font-bold text-gray-400 uppercase font-mono block">Logged devices history</span>
                    <div className="space-y-1.5">
                      <div className="font-bold text-[#242428]">iPhone 15 Pro &bull; New Delhi</div>
                      <p className="text-[10.5px] text-gray-400 leading-none">Last active: Online now</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* CONNECTED ACCOUNTS INTEGRATION */}
            {activeMenuTab === 'connected' && (
              <div className="space-y-6 font-sans text-xs">
                <div className="border-b border-gray-150 pb-3">
                  <h4 className="text-base font-bold text-[#242428]">Connected Integrations</h4>
                  <p className="text-[10px] text-gray-400">Link your account to fitness tracking wearables.</p>
                </div>

                <div className="space-y-3 text-left">
                  {/* Google */}
                  <div className="flex items-center justify-between p-3.5 border border-gray-150 rounded-[12px] bg-white hover:border-black transition-colors">
                    <div className="flex items-center space-x-3">
                      <span className="text-xl select-none">🌐</span>
                      <div className="space-y-0.5">
                        <strong className="text-xs text-[#242428]">Google Fit split sync</strong>
                        <p className="text-[10px] text-gray-400">Sync workout sessions and daily calories burned automatically.</p>
                      </div>
                    </div>

                    <button 
                      onClick={() => setConnectedServices(prev => ({ ...prev, google: !prev.google }))}
                      className={`text-[9.5px] font-heading font-bold uppercase tracking-wider px-3.5 h-8.5 rounded-[4px] border transition-colors cursor-pointer ${
                        connectedServices.google ? 'bg-red-50 text-red-600 border-red-200' : 'bg-white border-[#E5E5E5] text-[#242428]'
                      }`}
                    >
                      {connectedServices.google ? 'Disconnect' : 'Connect'}
                    </button>
                  </div>

                  {/* Fitbit */}
                  <div className="flex items-center justify-between p-3.5 border border-gray-150 rounded-[12px] bg-white hover:border-black transition-colors">
                    <div className="flex items-center space-x-3">
                      <span className="text-xl select-none">⌚</span>
                      <div className="space-y-0.5">
                        <strong className="text-xs text-[#242428]">Fitbit Device sync</strong>
                        <p className="text-[10px] text-gray-400">Import real-time step trackers and daily activity minutes.</p>
                      </div>
                    </div>

                    <button 
                      onClick={() => setConnectedServices(prev => ({ ...prev, fitbit: !prev.fitbit }))}
                      className={`text-[9.5px] font-heading font-bold uppercase tracking-wider px-3.5 h-8.5 rounded-[4px] border transition-colors cursor-pointer ${
                        connectedServices.fitbit ? 'bg-red-50 text-red-600 border-red-200' : 'bg-white border-[#E5E5E5] text-[#242428]'
                      }`}
                    >
                      {connectedServices.fitbit ? 'Disconnect' : 'Connect'}
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* BOTTOM CARD ACTIONS BAR */}
            <div className="flex justify-between items-center border-t border-gray-150 pt-5 mt-6 text-[10px] font-heading font-bold uppercase tracking-widest">
              <button 
                onClick={handleReset}
                className="text-gray-400 hover:text-black transition-colors cursor-pointer"
              >
                Reset Default Settings
              </button>

              <div className="flex space-x-2">
                <button 
                  onClick={() => alert("Changes discarded.")}
                  className="border border-[#E5E5E5] hover:border-black text-[#242428] bg-white h-10 px-4.5 rounded-[6px] transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button 
                  onClick={handleSave}
                  className="bg-[#FF6B35] hover:bg-[#E85C27] text-white border border-[#FF6B35] hover:border-[#E85C27] h-10 px-5.5 rounded-[6px] transition-colors cursor-pointer"
                >
                  Save Changes
                </button>
              </div>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
};

export default UserSettings;
