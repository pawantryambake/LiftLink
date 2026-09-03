import React, { useState, useEffect } from 'react';
import { 
  Sparkles, 
  MapPin, 
  Check, 
  Share2, 
  Edit3, 
  Download, 
  ShieldCheck,
  CheckCircle,
  Camera,
  Loader2,
  User as UserIcon,
  Flame,
  Award,
  Users
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import userService from '../../services/userService';
import { buildUrl } from '../../services/api';

export const UserProfile = () => {
  const { user: authUser, updateUser } = useAuth();
  const [profileData, setProfileData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [uploadingPhoto, setUploadingPhoto] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);

  // Edit form states
  const [editName, setEditName] = useState('');
  const [editBio, setEditBio] = useState('');
  const [editCity, setEditCity] = useState('');
  const [editLevel, setEditLevel] = useState('intermediate');
  const [editGoals, setEditGoals] = useState('');
  const [editWeight, setEditWeight] = useState('');
  const [editHeight, setEditHeight] = useState('');
  const [editAge, setEditAge] = useState('');
  const [editGender, setEditGender] = useState('');

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const fetchProfile = async () => {
    try {
      setLoading(true);
      const res = await userService.getProfile();
      if (res.success && res.data) {
        setProfileData(res.data);
        populateEditForm(res.data);
      } else if (authUser) {
        setProfileData(authUser);
        populateEditForm(authUser);
      }
    } catch (err) {
      console.error('Failed to load profile:', err);
      if (authUser) {
        setProfileData(authUser);
        populateEditForm(authUser);
      }
    } finally {
      setLoading(false);
    }
  };

  const populateEditForm = (data) => {
    setEditName(data.name || '');
    setEditBio(data.bio || '');
    setEditCity(typeof data.location === 'object' ? data.location?.city || '' : data.location || '');
    setEditLevel(data.fitnessLevel || 'intermediate');
    setEditGoals(Array.isArray(data.fitnessGoals) ? data.fitnessGoals.join(', ') : data.fitnessGoals || '');
    setEditWeight(data.weight || '');
    setEditHeight(data.height || '');
    setEditAge(data.age || '');
    setEditGender(data.gender || '');
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  const handlePhotoUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      showToast('Please select a valid image file (JPEG, PNG, WEBP).');
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      showToast('Image size exceeds 5MB limit.');
      return;
    }

    setUploadingPhoto(true);
    try {
      const formData = new FormData();
      formData.append('photo', file);

      const token = localStorage.getItem('liftlink_token');
      const res = await fetch(buildUrl('/user/profile/photo'), {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });

      const data = await res.json();
      if (data.success && data.user) {
        setProfileData(data.user);
        updateUser(data.user);
        showToast('Profile photo updated successfully!');
      } else {
        showToast(data.message || 'Failed to upload profile photo.');
      }
    } catch (err) {
      console.error('Photo upload error:', err);
      showToast('Server error uploading photo.');
    } finally {
      setUploadingPhoto(false);
    }
  };

  const handleSaveProfile = async () => {
    try {
      const payload = {
        name: editName.trim(),
        bio: editBio.trim(),
        fitnessLevel: editLevel,
        fitnessGoals: editGoals.split(',').map(g => g.trim()).filter(Boolean),
        location: { city: editCity.trim() },
        weight: editWeight ? Number(editWeight) : undefined,
        height: editHeight ? Number(editHeight) : undefined,
        age: editAge ? Number(editAge) : undefined,
        gender: editGender
      };

      const res = await userService.updateProfile(payload);
      if (res.success && res.data) {
        setProfileData(res.data);
        updateUser(res.data);
        setIsEditing(false);
        showToast('Profile modifications saved successfully!');
      } else {
        showToast(res.message || 'Failed to update profile.');
      }
    } catch (err) {
      console.error('Save profile error:', err);
      showToast('Failed to save profile changes.');
    }
  };

  const handleDownloadReport = () => {
    if (!profileData) return;
    const name = profileData.name || 'User';
    const email = profileData.email || 'N/A';
    const level = profileData.fitnessLevel || 'N/A';
    const bio = profileData.bio || 'N/A';
    const reportText = `LIFTLINK USER PROFILE REPORT\n============================\nName: ${name}\nEmail: ${email}\nLevel: ${level}\nBio: ${bio}\nGenerated: ${new Date().toLocaleString()}`;
    const blob = new Blob([reportText], { type: 'text/plain;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `${name.toLowerCase().replace(/\s+/g, '_')}_profile_report.txt`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast("Profile report downloaded!");
  };

  const handleShareProgress = () => {
    navigator.clipboard.writeText(window.location.href);
    showToast("Profile link copied to clipboard!");
  };

  const currentName = profileData?.name || authUser?.name || 'User';
  const getInitials = (nameStr) => {
    if (!nameStr) return 'U';
    const parts = nameStr.trim().split(' ');
    if (parts.length >= 2) {
      return (parts[0][0] + parts[1][0]).toUpperCase();
    }
    return parts[0][0].toUpperCase();
  };
  const userInitials = getInitials(currentName);
  const userHandle = `@${(profileData?.email || currentName).split('@')[0].toLowerCase().replace(/\s+/g, '_')}`;

  if (loading && !profileData) {
    return (
      <div className="h-64 flex flex-col items-center justify-center space-y-4">
        <div className="h-10 w-10 border-4 border-gray-200 border-t-[#FF6B35] rounded-full animate-spin" />
        <span className="text-xs font-bold uppercase tracking-widest text-gray-400 font-mono">Loading Profile...</span>
      </div>
    );
  }

  return (
    <div className="space-y-8 text-[#242428] font-sans selection:bg-[#FF6B35] selection:text-white pb-12">
      
      {/* Toast notification overlay */}
      {toastMessage && (
        <div className="fixed top-5 right-5 z-50 bg-[#242428] text-white px-4 py-3 rounded-[12px] shadow-lg border border-[#E5E5E5] flex items-center space-x-2 text-xs font-semibold animate-in fade-in slide-in-from-top-2">
          <CheckCircle className="h-4 w-4 text-[#FF6B35]" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* HEADER SECTION */}
      <div className="mb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="text-left">
          <h2 className="text-5xl font-black tracking-tight uppercase font-heading text-[#242428] leading-none">
            My Profile
          </h2>
          <p className="text-xs text-gray-500 font-medium tracking-wide mt-1">
            Your complete fitness identity and progress logs.
          </p>
        </div>

        {/* Action controls */}
        <div className="flex items-center space-x-2 text-[10px] font-heading font-bold uppercase tracking-widest w-full md:w-auto shrink-0 pb-1 md:pb-0 overflow-x-auto">
          <button 
            onClick={handleDownloadReport}
            className="flex items-center space-x-1.5 border border-[#E5E5E5] hover:border-black text-[#242428] bg-white h-9 px-3.5 rounded-[12px] transition-colors shrink-0 cursor-pointer"
          >
            <Download className="h-4 w-4 text-[#FF6B35]" />
            <span>Download Report</span>
          </button>
          
          <button 
            onClick={handleShareProgress}
            className="flex items-center space-x-1.5 border border-[#E5E5E5] hover:border-black text-[#242428] bg-white h-9 px-3.5 rounded-[12px] transition-colors shrink-0 cursor-pointer"
          >
            <Share2 className="h-4 w-4" />
            <span>Share Progress</span>
          </button>
        </div>
      </div>

      {/* 1. PROFILE HEADER CARD */}
      <div className="bg-white border border-[#E5E5E5] rounded-[12px] overflow-hidden shadow-sm p-6 mb-8 text-left relative">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 relative z-10 font-sans">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4.5 text-center sm:text-left">
            <div className="h-20 w-20 rounded-full bg-[#242428] border-2 border-[#FF6B35] overflow-hidden shrink-0 shadow-sm relative group">
              {profileData?.avatar ? (
                <img src={profileData.avatar} alt={currentName} className="h-full w-full object-cover" />
              ) : (
                <div className="h-full w-full flex items-center justify-center text-white font-black font-heading text-2xl">
                  {userInitials}
                </div>
              )}
              
              <label 
                htmlFor="profile-photo-upload" 
                className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex flex-col items-center justify-center text-white transition-opacity cursor-pointer"
                title="Upload Profile Photo"
              >
                {uploadingPhoto ? (
                  <Loader2 className="h-5 w-5 animate-spin text-[#FF6B35]" />
                ) : (
                  <>
                    <Camera className="h-5 w-5 text-white" />
                    <span className="text-[9px] font-bold uppercase tracking-wider mt-0.5">Upload</span>
                  </>
                )}
              </label>
              <input 
                id="profile-photo-upload" 
                type="file" 
                accept="image/*" 
                onChange={handlePhotoUpload} 
                className="hidden" 
                disabled={uploadingPhoto}
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex flex-col sm:flex-row sm:items-center gap-2">
                <h3 className="text-2xl font-bold tracking-tight text-[#242428] flex items-center justify-center sm:justify-start space-x-1.5">
                  <span>{currentName}</span>
                  <ShieldCheck className="h-5 w-5 text-emerald-600" />
                </h3>

                <span className="bg-[#FF6B35] text-white font-mono text-[8px] font-extrabold px-2.5 py-0.5 rounded-[4px] uppercase tracking-wider">
                  {profileData?.fitnessLevel || 'Intermediate'}
                </span>
              </div>

              <div className="text-xs text-gray-400 font-bold font-mono">
                {userHandle} &bull; {Array.isArray(profileData?.fitnessGoals) ? profileData.fitnessGoals.join(', ') : profileData?.fitnessGoals || 'Fitness Goals'}
              </div>
              
              <div className="flex items-center space-x-1.5 text-xs text-gray-500 font-medium justify-center sm:justify-start">
                <MapPin className="h-4 w-4 text-gray-400" />
                <span>
                  {typeof profileData?.location === 'object' ? profileData?.location?.city || 'Not provided' : profileData?.location || 'Not provided'} 
                  {profileData?.gymName || profileData?.gym?.name ? ` • ${profileData.gymName || profileData.gym.name}` : ''}
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center space-x-3 w-full md:w-auto text-[10px] font-heading font-bold uppercase tracking-widest shrink-0">
            {isEditing ? (
              <div className="flex gap-2 w-full md:w-auto">
                <button 
                  onClick={handleSaveProfile}
                  className="flex-1 md:w-32 border border-emerald-600 bg-emerald-600 hover:bg-emerald-700 text-white rounded-[12px] h-10 px-4 flex items-center justify-center space-x-1.5 transition-colors cursor-pointer"
                >
                  <Check className="h-4 w-4" />
                  <span>Save</span>
                </button>
                <button 
                  onClick={() => setIsEditing(false)}
                  className="border border-[#E5E5E5] bg-white hover:border-black text-[#242428] rounded-[12px] h-10 px-4 flex items-center justify-center transition-colors cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            ) : (
              <button 
                onClick={() => setIsEditing(true)}
                className="w-full md:w-36 border border-[#FF6B35] bg-[#FF6B35] text-white hover:bg-[#E85C27] rounded-[12px] h-10 px-4.5 flex items-center justify-center space-x-1.5 transition-colors cursor-pointer"
              >
                <Edit3 className="h-4 w-4" />
                <span>Edit Profile</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* 2. PROFILE QUICK STATS */}
      <div className="grid grid-cols-2 md:grid-cols-6 gap-4 mb-8 text-left">
        {[
          { label: 'Workouts Logged', value: profileData?.workoutStats?.workoutsCompleted ?? 0, suffix: ' sessions' },
          { label: 'Workout Streak', value: profileData?.workoutStats?.streakDays ?? 0, suffix: ' days' },
          { label: 'Calories Burned', value: profileData?.workoutStats?.caloriesBurned ?? 0, suffix: ' kcal' },
          { label: 'Active Hours', value: profileData?.workoutStats?.activeHours ?? 0, suffix: ' hrs' },
          { label: 'Fitness Level', value: profileData?.fitnessLevel || 'Intermediate', suffix: '' },
          { label: 'Role', value: (profileData?.role || 'user').toUpperCase(), suffix: '' }
        ].map((stat, idx) => (
          <div key={idx} className="bg-white border border-[#E5E5E5] rounded-[12px] p-4 shadow-sm">
            <span className="text-[8px] font-extrabold uppercase tracking-wider text-gray-400 font-mono block leading-none mb-2">{stat.label}</span>
            <div className="text-xl font-bold text-[#242428] leading-none">{stat.value}</div>
            {stat.suffix && <span className="text-[9px] text-gray-400 font-medium font-sans mt-0.5 inline-block">{stat.suffix}</span>}
          </div>
        ))}
      </div>

      {/* 3. TWO-COLUMN DETAILS GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start font-sans">
        
        {/* LEFT COLUMN */}
        <div className="lg:col-span-8 space-y-8 text-left">
          
          {/* ABOUT ME & BIO SECTION */}
          <div className="bg-white border border-[#E5E5E5] rounded-[12px] p-6 shadow-sm space-y-4">
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-gray-400 font-mono block">Personal Profile Details</span>
            
            <div className="space-y-4 text-xs font-sans">
              {isEditing ? (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-[9px] font-bold uppercase text-gray-400 font-mono block mb-1">Full Name</label>
                      <input 
                        type="text" 
                        value={editName}
                        onChange={(e) => setEditName(e.target.value)}
                        className="w-full border border-[#E5E5E5] rounded-[12px] h-9 px-3 text-xs bg-white outline-none focus:border-black font-semibold"
                      />
                    </div>

                    <div>
                      <label className="text-[9px] font-bold uppercase text-gray-400 font-mono block mb-1">City / Location</label>
                      <input 
                        type="text" 
                        value={editCity}
                        onChange={(e) => setEditCity(e.target.value)}
                        className="w-full border border-[#E5E5E5] rounded-[12px] h-9 px-3 text-xs bg-white outline-none focus:border-black font-semibold"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-[9px] font-bold uppercase text-gray-400 font-mono block mb-1">Bio Description</label>
                    <textarea 
                      value={editBio}
                      onChange={(e) => setEditBio(e.target.value)}
                      className="w-full border border-[#E5E5E5] rounded-[12px] p-3 text-xs bg-white focus:border-black outline-none h-20 resize-none font-semibold"
                      placeholder="Tell the community about your fitness goals..."
                    />
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    <div>
                      <label className="text-[9px] font-bold uppercase text-gray-400 font-mono block mb-1">Age</label>
                      <input 
                        type="number" 
                        value={editAge}
                        onChange={(e) => setEditAge(e.target.value)}
                        className="w-full border border-[#E5E5E5] rounded-[12px] h-9 px-3 text-xs bg-white outline-none focus:border-black font-semibold"
                      />
                    </div>

                    <div>
                      <label className="text-[9px] font-bold uppercase text-gray-400 font-mono block mb-1">Gender</label>
                      <select 
                        value={editGender}
                        onChange={(e) => setEditGender(e.target.value)}
                        className="w-full border border-[#E5E5E5] rounded-[12px] h-9 px-2 text-xs bg-white outline-none focus:border-black font-semibold"
                      >
                        <option value="">Not specified</option>
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>

                    <div>
                      <label className="text-[9px] font-bold uppercase text-gray-400 font-mono block mb-1">Height (cm)</label>
                      <input 
                        type="number" 
                        value={editHeight}
                        onChange={(e) => setEditHeight(e.target.value)}
                        className="w-full border border-[#E5E5E5] rounded-[12px] h-9 px-3 text-xs bg-white outline-none focus:border-black font-semibold"
                      />
                    </div>

                    <div>
                      <label className="text-[9px] font-bold uppercase text-gray-400 font-mono block mb-1">Weight (kg)</label>
                      <input 
                        type="number" 
                        value={editWeight}
                        onChange={(e) => setEditWeight(e.target.value)}
                        className="w-full border border-[#E5E5E5] rounded-[12px] h-9 px-3 text-xs bg-white outline-none focus:border-black font-semibold"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-[9px] font-bold uppercase text-gray-400 font-mono block mb-1">Fitness Goals (comma separated)</label>
                    <input 
                      type="text" 
                      value={editGoals}
                      onChange={(e) => setEditGoals(e.target.value)}
                      placeholder="Muscle Gain, Powerlifting, Endurance"
                      className="w-full border border-[#E5E5E5] rounded-[12px] h-9 px-3 text-xs bg-white outline-none focus:border-black font-semibold"
                    />
                  </div>

                </div>
              ) : (
                <p className="text-gray-600 leading-relaxed font-medium">"{profileData?.bio || 'No bio provided.'}"</p>
              )}

              {!isEditing && (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 border-t border-gray-100 pt-4 text-left">
                  <div>
                    <div className="text-[8.5px] font-bold uppercase text-gray-400 tracking-wider font-mono">Age / Gender</div>
                    <div className="font-bold text-[#242428] mt-0.5 uppercase tracking-wide">
                      {profileData?.age || 'N/A'} &bull; {profileData?.gender || 'Not specified'}
                    </div>
                  </div>
                  
                  <div>
                    <div className="text-[8.5px] font-bold uppercase text-gray-400 tracking-wider font-mono">Height</div>
                    <div className="font-bold text-[#242428] mt-0.5 uppercase tracking-wide">
                      {profileData?.height ? `${profileData.height} cm` : 'Not provided'}
                    </div>
                  </div>

                  <div>
                    <div className="text-[8.5px] font-bold uppercase text-gray-400 tracking-wider font-mono">Weight</div>
                    <div className="font-bold text-[#242428] mt-0.5 uppercase tracking-wide">
                      {profileData?.weight ? `${profileData.weight} kg` : 'Not provided'}
                    </div>
                  </div>

                  <div>
                    <div className="text-[8.5px] font-bold uppercase text-gray-400 tracking-wider font-mono">Location</div>
                    <div className="font-bold text-[#242428] mt-0.5 uppercase tracking-wide">
                      {typeof profileData?.location === 'object' ? profileData?.location?.city || 'Not provided' : profileData?.location || 'Not provided'}
                    </div>
                  </div>
                </div>
              )}

            </div>
          </div>

        </div>

        {/* RIGHT COLUMN */}
        <div className="lg:col-span-4 space-y-8 text-left">
          
          <div className="bg-white border border-[#E5E5E5] rounded-[12px] p-6 shadow-sm space-y-4">
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-gray-400 font-mono block">Account Credentials</span>
            
            <div className="space-y-3 text-xs">
              <div>
                <div className="text-[8.5px] font-bold uppercase text-gray-400 tracking-wider font-mono">Account Name</div>
                <div className="font-bold text-[#242428] mt-0.5">{currentName}</div>
              </div>

              <div>
                <div className="text-[8.5px] font-bold uppercase text-gray-400 tracking-wider font-mono">Email Address</div>
                <div className="font-semibold text-gray-600 mt-0.5">{profileData?.email || 'Not provided'}</div>
              </div>

              <div>
                <div className="text-[8.5px] font-bold uppercase text-gray-400 tracking-wider font-mono">Member Role</div>
                <div className="font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-[4px] inline-block mt-0.5 uppercase text-[10px]">
                  {profileData?.role || 'user'}
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};

export default UserProfile;
