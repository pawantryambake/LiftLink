import React, { useState } from 'react';
import { 
  Building2, 
  MapPin, 
  Star, 
  Share2, 
  Edit3, 
  Save, 
  Eye, 
  Clock, 
  Image as ImageIcon, 
  Plus, 
  Mail, 
  Phone, 
  Check, 
  Users, 
  Award, 
  Dumbbell,
  CheckCircle 
} from 'lucide-react';
import { Button, Input, Card, Badge } from '../../components/common';

// Custom Facebook Icon since lucide-react build is missing the export
const FacebookIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

// Custom Instagram Icon since lucide-react build is missing the export
const InstagramIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

// Custom Globe Icon since lucide-react build is missing the export
const GlobeIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <line x1="2" y1="12" x2="22" y2="12" />
    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
  </svg>
);

export const MyGym = () => {
  const [toastMessage, setToastMessage] = useState(null);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  // Mock Data States
  const [gymName, setGymName] = useState("Alpha Power Fitness");
  const [ownerName, setOwnerName] = useState("Karan Malhotra");
  const [email, setEmail] = useState("karan@alphapower.com");
  const [phone, setPhone] = useState("+91 98765 43210");
  const [address, setAddress] = useState("Plot 12, Phase 3, Okhla Industrial Area");
  const [city, setCity] = useState("New Delhi");
  const [state, setState] = useState("Delhi");
  const [pincode, setPincode] = useState("110020");
  const [mapsUrl, setMapsUrl] = useState("https://goo.gl/maps/alphapower");
  const [about, setAbout] = useState(
    "Alpha Power Fitness is New Delhi's premier strength training facility. We host world-class equipment, verified trainers, and build real fitness communities. Spanning over 5,000 sqft, we feature premium lifting platforms, yoga studios, and cardio zones engineered to maximize execution splits."
  );

  // Facilities Toggles
  const [selectedFacilities, setSelectedFacilities] = useState([
    "Air Conditioning", "Locker Room", "Strength Zone", "Wi-Fi", "Shower", "Cardio Zone"
  ]);
  const availableFacilities = [
    "Air Conditioning", "Locker Room", "Parking", "Shower", "Wi-Fi", 
    "Cardio Zone", "Strength Zone", "CrossFit", "Yoga Studio", "Steam Bath"
  ];

  const toggleFacility = (facility) => {
    setSelectedFacilities(prev => 
      prev.includes(facility) 
        ? prev.filter(f => f !== facility) 
        : [...prev, facility]
    );
  };

  // Operating Hours State
  const [hours] = useState({
    weekdays: { open: "06:00 AM", close: "10:00 PM" },
    weekends: { open: "07:00 AM", close: "08:00 PM" }
  });

  // Mock Gallery Images
  const [gallery, setGallery] = useState([
    "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=600&q=80"
  ]);

  const handleUploadImage = () => {
    const newImg = prompt("Enter Unsplash/web image URL:");
    if (newImg) {
      setGallery(prev => [...prev, newImg]);
    }
  };

  // Mock Membership Plans
  const [plans] = useState([
    { id: 'p-1', name: 'Monthly Standard', price: '₹2,500', popular: false },
    { id: 'p-2', name: 'Quarterly Pro', price: '₹6,500', popular: true },
    { id: 'p-3', name: 'Half-Yearly Elite', price: '₹11,000', popular: false },
    { id: 'p-4', name: 'Annual Legacy', price: '₹18,000', popular: false }
  ]);

  const handleSaveChanges = () => {
    showToast("Alpha Power Fitness profile changes saved successfully!");
  };

  const handlePreviewProfile = () => {
    showToast("Redirecting to public user view for Alpha Power Fitness...");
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
      
      {/* HEADER SECTION */}
      <div className="flex flex-col justify-between items-start gap-4 border-b border-gray-200 pb-8 sm:flex-row sm:items-center">
        <div className="text-left space-y-1">
          <span className="text-[10px] font-extrabold uppercase tracking-widest text-gray-400 font-mono">Operations Module</span>
          <h1 className="text-6xl font-black tracking-tighter uppercase font-heading leading-none">
            MY GYM
          </h1>
          <p className="text-xs text-gray-500 font-medium">
            Manage your gym information, facilities and business profile.
          </p>
        </div>
        
        {/* Save & Preview top actions */}
        <div className="flex gap-3 font-heading">
          <Button 
            onClick={handleSaveChanges}
            className="flex items-center space-x-1.5 bg-[#FF6B35] hover:bg-[#E85C27] text-white border border-[#FF6B35] hover:border-[#E85C27] text-xs font-bold uppercase tracking-widest h-10 px-4 rounded-[6px] transition-all duration-300"
          >
            <Save className="h-3.5 w-3.5" />
            <span>Save Changes</span>
          </Button>
          <Button variant="outline" 
            onClick={handlePreviewProfile}
            className="flex items-center space-x-1.5 bg-white hover:bg-gray-50 text-[#242428] border border-[#E5E5E5] text-xs font-bold uppercase tracking-widest h-10 px-4 rounded-[6px] transition-all duration-300"
          >
            <Eye className="h-3.5 w-3.5" />
            <span>Preview Profile</span>
          </Button>
        </div>
      </div>

      {/* GYM BANNER HEADER BLOCK (HERO CARD) */}
      <div className="border border-[#E5E5E5] rounded-[24px] overflow-hidden bg-white shadow-sm transition-all duration-300 hover:shadow-md hover:border-gray-300">
        {/* Banner Cover Picture */}
        <div className="h-[220px] md:h-[240px] w-full bg-black relative">
          <img 
            src="https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&w=1200&q=80" 
            alt="Gym interior banner" 
            className="w-full h-full object-cover opacity-85"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
        </div>

        {/* Profile Info Section Below Cover Image */}
        <div className="p-6 lg:p-8 pt-0 relative z-10 bg-white">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
            
            {/* Logo & Info Group */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 -mt-12 sm:-mt-14">
              {/* Logo box overlapping boundary */}
              <div className="h-20 w-20 sm:h-22 sm:w-22 bg-white border-4 border-white shadow-md rounded-[18px] flex items-center justify-center p-2.5 shrink-0 z-10">
                <div className="h-full w-full bg-[#242428] text-[#FF6B35] flex items-center justify-center rounded-[10px]">
                  <Building2 className="h-8 w-8" />
                </div>
              </div>

              {/* Text Info Row */}
              <div className="text-left space-y-2 pt-2 sm:pt-14">
                <div className="flex flex-wrap items-center gap-3">
                  <h2 className="text-3xl sm:text-[32px] font-black tracking-wide font-heading uppercase text-[#242428] leading-none">
                    {gymName}
                  </h2>
                  <Badge variant="accent" className="font-sans text-[9px] py-1 px-2.5 bg-[#FF6B35] text-[#242428] border-transparent font-extrabold tracking-wider">
                    VERIFIED
                  </Badge>
                </div>

                <div className="flex flex-wrap items-center gap-4 text-xs text-gray-500 font-medium">
                  <span className="flex items-center text-gray-600">
                    <MapPin className="h-4 w-4 mr-1 text-[#FF6B35]" />
                    {city}, India
                  </span>
                  <span className="flex items-center text-amber-600 font-bold">
                    <Star className="h-4 w-4 mr-1 fill-amber-500 text-amber-500" />
                    4.8 Rating
                  </span>
                  <span className="flex items-center text-emerald-600 font-bold bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-100">
                    <span className="h-2 w-2 rounded-full bg-emerald-500 mr-1.5 animate-pulse" />
                    OPERATIONAL
                  </span>
                </div>
              </div>
            </div>

            {/* Action Buttons Right-Aligned */}
            <div className="flex flex-wrap sm:flex-nowrap gap-3 font-heading w-full lg:w-auto justify-start lg:justify-end shrink-0 pt-2 lg:pt-0">
              <Button 
                onClick={() => showToast('Editing banner logo...')}
                className="flex items-center justify-center space-x-2 border border-[#E5E5E5] bg-white hover:bg-gray-50 hover:border-[#242428] text-[#242428] text-xs font-bold uppercase tracking-wider h-10 px-4 rounded-[6px] shadow-sm transition-all whitespace-nowrap"
              >
                <Edit3 className="h-3.5 w-3.5 text-gray-500" />
                <span>EDIT DETAILS</span>
              </Button>
              <Button 
                onClick={() => showToast('Profile link copied to clipboard!')}
                className="flex items-center justify-center space-x-2 border border-[#E5E5E5] bg-white hover:bg-gray-50 hover:border-[#242428] text-[#242428] text-xs font-bold uppercase tracking-wider h-10 px-4 rounded-[6px] shadow-sm transition-all whitespace-nowrap"
              >
                <Share2 className="h-3.5 w-3.5 text-gray-500" />
                <span>SHARE PROFILE</span>
              </Button>
            </div>

          </div>
        </div>
      </div>

      {/* QUICK STATS PANEL */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'MEMBERS REGISTERED', count: '1,480', sub: 'Active sync', icon: <Users className="h-4 w-4" /> },
          { label: 'CERTIFIED TRAINERS', count: '18', sub: 'Audited splits', icon: <Award className="h-4 w-4" /> },
          { label: 'AVAILABLE EQUIPMENT', count: '85+', sub: 'Condition: Excellent', icon: <Dumbbell className="h-4 w-4" /> },
          { label: 'PUBLIC REVIEW RATING', count: '4.8', sub: 'Based on 452 votes', icon: <Star className="h-4 w-4 text-amber-500 fill-amber-500" /> }
        ].map((stat, idx) => (
          <div key={idx} className="border border-[#E5E5E5] bg-white rounded-[16px] p-5 text-left transition-all duration-300 hover:-translate-y-1 hover:shadow-md hover:border-[#242428] shadow-sm flex flex-col justify-between">
            <div className="flex justify-between items-center text-gray-400 mb-2">
              <span className="text-[9px] font-extrabold uppercase tracking-widest font-mono text-gray-500">{stat.label}</span>
              <div className="p-2 bg-[#FF6B35]/10 border border-[#FF6B35]/20 text-[#FF6B35] rounded-[8px] flex items-center justify-center">
                {stat.icon}
              </div>
            </div>
            <div>
              <h3 className="text-3xl font-black font-heading text-[#242428] tracking-wide">{stat.count}</h3>
              <span className="text-[10px] text-gray-400 font-mono block mt-1">{stat.sub}</span>
            </div>
          </div>
        ))}
      </div>

      {/* SPLIT SECTION GRID (LEFT: Forms / RIGHT: Accents & Lists) */}
      <div className="grid grid-cols-1 gap-8 xl:grid-cols-12">
        
        {/* Left Column (Information Forms - 7/12 Span) */}
        <div className="xl:col-span-7 space-y-8">
          
          {/* Section: Basic Information */}
          <Card className="bg-white border border-[#E5E5E5] rounded-[24px] p-6 lg:p-8 text-left shadow-sm space-y-6 transition-all duration-300 hover:shadow-md hover:border-[#242428]">
            <div className="border-b border-gray-100 pb-3">
              <span className="text-[9px] font-extrabold uppercase tracking-widest text-gray-400 font-mono">Registry Details</span>
              <h3 className="text-2xl font-bold font-heading uppercase text-[#242428]">Basic Information</h3>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <Input 
                label="Gym Name" 
                value={gymName} 
                onChange={(e) => setGymName(e.target.value)} 
                className="h-11 rounded-[6px]"
              />
              <Input 
                label="Owner Name" 
                value={ownerName} 
                onChange={(e) => setOwnerName(e.target.value)} 
                className="h-11 rounded-[6px]"
              />
              <Input 
                label="Owner Email" 
                type="email" 
                value={email} 
                onChange={(e) => setEmail(e.target.value)} 
                className="h-11 rounded-[6px]"
              />
              <Input 
                label="Contact Phone" 
                value={phone} 
                onChange={(e) => setPhone(e.target.value)} 
                className="h-11 rounded-[6px]"
              />
              <div className="md:col-span-2">
                <Input 
                  label="Gym Location Address" 
                  value={address} 
                  onChange={(e) => setAddress(e.target.value)} 
                  className="h-11 rounded-[6px]"
                />
              </div>
              <Input 
                label="City" 
                value={city} 
                onChange={(e) => setCity(e.target.value)} 
                className="h-11 rounded-[6px]"
              />
              <Input 
                label="State" 
                value={state} 
                onChange={(e) => setState(e.target.value)} 
                className="h-11 rounded-[6px]"
              />
              <Input 
                label="Pincode" 
                value={pincode} 
                onChange={(e) => setPincode(e.target.value)} 
                className="h-11 rounded-[6px]"
              />
              <Input 
                label="Google Maps URL" 
                value={mapsUrl} 
                onChange={(e) => setMapsUrl(e.target.value)} 
                className="h-11 rounded-[6px]"
              />
            </div>
          </Card>

          {/* Section: About Gym */}
          <Card className="bg-white border border-[#E5E5E5] rounded-[24px] p-6 lg:p-8 text-left shadow-sm space-y-4">
            <div className="border-b border-gray-100 pb-3">
              <span className="text-[9px] font-extrabold uppercase tracking-widest text-gray-400 font-mono">Business Profile</span>
              <h3 className="text-2xl font-bold font-heading uppercase text-[#242428]">About Gym</h3>
            </div>
            
            <div className="space-y-1">
              <label className="text-xs font-bold uppercase tracking-wider text-gray-500 block">Editorial Biography</label>
              <textarea 
                rows="5"
                value={about}
                onChange={(e) => setAbout(e.target.value)}
                className="w-full border border-[#E5E5E5] focus:border-[#242428] focus:ring-1 focus:ring-[#242428] p-3 rounded-[6px] text-xs font-sans leading-relaxed text-[#242428] outline-none"
              />
            </div>
          </Card>

          {/* Section: Gallery Grid */}
          <Card className="bg-white border border-[#E5E5E5] rounded-[24px] p-6 lg:p-8 text-left shadow-sm space-y-6 transition-all duration-300 hover:shadow-md hover:border-[#242428]">
            <div className="flex justify-between items-center border-b border-gray-100 pb-3">
              <div>
                <span className="text-[9px] font-extrabold uppercase tracking-widest text-gray-400 font-mono">Visual Assets</span>
                <h3 className="text-2xl font-bold font-heading uppercase text-[#242428]">Gym Gallery</h3>
              </div>
              <Button 
                onClick={handleUploadImage}
                className="flex items-center space-x-1 border border-gray-200 hover:border-black rounded-[4px] px-2.5 py-1 text-[9px] font-extrabold uppercase tracking-widest text-gray-400 hover:text-black transition-colors"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>Upload New</span>
              </Button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {gallery.map((imgUrl, idx) => (
                <div key={idx} className="group relative h-36 rounded-[12px] overflow-hidden border border-gray-200 bg-black">
                  <img src={imgUrl} alt={`Gallery item ${idx}`} className="w-full h-full object-cover grayscale opacity-75 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-300" />
                  <button 
                    onClick={() => setGallery(prev => prev.filter((_, i) => i !== idx))}
                    className="absolute top-2 right-2 bg-black/80 hover:bg-red-600 text-white p-1 rounded-full text-[9px] font-mono transition-colors"
                  >
                    Delete
                  </button>
                </div>
              ))}
              <div 
                onClick={handleUploadImage}
                className="h-36 rounded-[12px] border-2 border-dashed border-gray-200 hover:border-[#242428] flex flex-col justify-center items-center text-gray-400 hover:text-[#242428] cursor-pointer transition-colors"
              >
                <ImageIcon className="h-6 w-6 mb-1.5" />
                <span className="text-[10px] font-extrabold uppercase tracking-wider">Add Image Node</span>
              </div>
            </div>
          </Card>

        </div>

        {/* Right Column (Facilities, Memberships & Hours - 5/12 Span) */}
        <div className="xl:col-span-5 space-y-8">
          
          {/* Section: Facilities (Togglable cards) */}
          <Card className="bg-white border border-[#E5E5E5] rounded-[24px] p-6 lg:p-8 text-left shadow-sm space-y-5">
            <div>
              <span className="text-[9px] font-extrabold uppercase tracking-widest text-gray-400 font-mono">Equipped Features</span>
              <h3 className="text-2xl font-bold font-heading uppercase text-[#242428]">Gym Facilities</h3>
            </div>
            
            <div className="flex flex-wrap gap-2">
              {availableFacilities.map((facility) => {
                const isSelected = selectedFacilities.includes(facility);
                return (
                  <button
                    key={facility}
                    type="button"
                    onClick={() => toggleFacility(facility)}
                    className={`flex items-center space-x-1.5 px-3 py-2 text-[10px] font-bold uppercase tracking-wider border rounded-[6px] transition-all duration-200 ${
                      isSelected
                        ? 'bg-[#242428] border-[#242428] text-white'
                        : 'bg-white border-[#E5E5E5] text-[#555555] hover:border-gray-400 hover:text-black'
                    }`}
                  >
                    {isSelected && <Check className="h-3.5 w-3.5 text-[#FF6B35]" />}
                    <span>{facility}</span>
                  </button>
                );
              })}
            </div>
          </Card>

          {/* Section: Operating Hours */}
          <Card className="bg-white border border-[#E5E5E5] rounded-[24px] p-6 lg:p-8 text-left shadow-sm space-y-4">
            <div>
              <span className="text-[9px] font-extrabold uppercase tracking-widest text-gray-400 font-mono">Work schedules</span>
              <h3 className="text-2xl font-bold font-heading uppercase text-[#242428]">Operating Hours</h3>
            </div>

            <div className="space-y-3 font-sans text-xs">
              <div className="flex justify-between items-center pb-2 border-b border-gray-50">
                <div className="flex items-center space-x-2">
                  <Clock className="h-4 w-4 text-[#242428]" />
                  <span className="font-bold text-[#242428]">Weekdays (Mon - Fri)</span>
                </div>
                <div className="flex space-x-1.5 font-mono">
                  <span className="bg-gray-100 px-2 py-0.5 rounded text-[10px] font-bold text-gray-700">{hours.weekdays.open}</span>
                  <span className="text-gray-400">-</span>
                  <span className="bg-gray-100 px-2 py-0.5 rounded text-[10px] font-bold text-gray-700">{hours.weekdays.close}</span>
                </div>
              </div>
              
              <div className="flex justify-between items-center">
                <div className="flex items-center space-x-2">
                  <Clock className="h-4 w-4 text-[#242428]" />
                  <span className="font-bold text-[#242428]">Weekends (Sat - Sun)</span>
                </div>
                <div className="flex space-x-1.5 font-mono">
                  <span className="bg-gray-100 px-2 py-0.5 rounded text-[10px] font-bold text-gray-700">{hours.weekends.open}</span>
                  <span className="text-gray-400">-</span>
                  <span className="bg-gray-100 px-2 py-0.5 rounded text-[10px] font-bold text-gray-700">{hours.weekends.close}</span>
                </div>
              </div>
            </div>
          </Card>

          {/* Section: Membership Highlights */}
          <Card className="bg-white border border-[#E5E5E5] rounded-[24px] p-6 lg:p-8 text-left shadow-sm space-y-5">
            <div className="flex justify-between items-center">
              <div>
                <span className="text-[9px] font-extrabold uppercase tracking-widest text-gray-400 font-mono">Member Slots</span>
                <h3 className="text-2xl font-bold font-heading uppercase text-[#242428]">Membership Pricing</h3>
              </div>
              <button 
                onClick={() => showToast('Redirecting to plans creation page...')}
                className="text-[9px] font-extrabold uppercase tracking-widest text-gray-400 hover:text-black flex items-center space-x-1"
              >
                <span>Edit Plans</span>
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {plans.map((plan) => (
                <div 
                  key={plan.id} 
                  className={`border rounded-[12px] p-4 text-left relative flex flex-col justify-between transition-all duration-300 ${
                    plan.popular 
                      ? 'border-[#242428] bg-[#242428] text-white shadow-sm' 
                      : 'border-[#E5E5E5] bg-white text-[#242428]'
                  }`}
                >
                  {plan.popular && (
                    <span className="absolute top-2.5 right-2.5 bg-[#FF6B35] text-[#242428] font-mono font-extrabold tracking-widest text-[7px] px-1.5 py-0.5 rounded">
                      POPULAR
                    </span>
                  )}
                  <div>
                    <span className={`text-[8px] font-extrabold uppercase tracking-widest font-mono block ${plan.popular ? 'text-gray-400' : 'text-gray-400'}`}>PLAN LEVEL</span>
                    <span className="text-sm font-bold block mt-1">{plan.name}</span>
                  </div>
                  <div className="mt-3">
                    <span className="text-lg font-black font-heading tracking-wide uppercase block">{plan.price}</span>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Section: Contact & Social Details */}
          <Card className="bg-white border border-[#E5E5E5] rounded-[24px] p-6 lg:p-8 text-left shadow-sm space-y-4">
            <div className="border-b border-gray-100 pb-3">
              <span className="text-[9px] font-extrabold uppercase tracking-widest text-gray-400 font-mono">Terminal Links</span>
              <h3 className="text-2xl font-bold font-heading uppercase text-[#242428]">Contact Details</h3>
            </div>

            <div className="space-y-3 font-sans text-xs">
              <div className="flex items-center space-x-3 text-[#555555] hover:text-black transition-colors">
                <Mail className="h-4.5 w-4.5 text-gray-400" />
                <span className="font-medium">contact@alphapower.com</span>
              </div>
              <div className="flex items-center space-x-3 text-[#555555] hover:text-black transition-colors">
                <Phone className="h-4.5 w-4.5 text-gray-400" />
                <span className="font-medium">+91 98765 43210</span>
              </div>
              <div className="flex items-center space-x-3 text-[#555555] hover:text-black transition-colors">
                <GlobeIcon className="h-4.5 w-4.5 text-gray-400" />
                <span className="font-medium">www.alphapowerfitness.com</span>
              </div>
              <div className="flex items-center space-x-3 text-[#555555] hover:text-black transition-colors">
                <InstagramIcon className="h-4.5 w-4.5 text-gray-400" />
                <span className="font-medium">@alphapower.fit</span>
              </div>
              <div className="flex items-center space-x-3 text-[#555555] hover:text-black transition-colors">
                <FacebookIcon className="h-4.5 w-4.5 text-gray-400" />
                <span className="font-medium">fb.com/alphapowerfitness</span>
              </div>
            </div>
          </Card>

        </div>

      </div>

      {/* BOTTOM CTA GLOBAL BAR */}
      <div className="border-t border-gray-200 pt-8 flex justify-end gap-3 font-heading">
        <Button 
          onClick={handleSaveChanges}
          className="flex items-center space-x-1.5 bg-[#FF6B35] hover:bg-[#E85C27] text-white border border-[#FF6B35] hover:border-[#E85C27] text-xs font-bold uppercase tracking-widest h-11 px-8 rounded-[6px] transition-all duration-300"
        >
          <Save className="h-4 w-4" />
          <span>Save Changes</span>
        </Button>
        <Button variant="outline" 
          onClick={handlePreviewProfile}
          className="flex items-center space-x-1.5 bg-white hover:bg-gray-50 text-[#242428] border border-[#E5E5E5] text-xs font-bold uppercase tracking-widest h-11 px-8 rounded-[6px] transition-all duration-300"
        >
          <Eye className="h-4 w-4" />
          <span>Preview Profile</span>
        </Button>
      </div>

    </div>
  );
};

export default MyGym;
