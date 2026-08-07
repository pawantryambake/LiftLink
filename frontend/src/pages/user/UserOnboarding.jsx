import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowRight, 
  ArrowLeft, 
  Sparkles, 
  Check, 
  Camera, 
  Flame, 
  Dumbbell, 
  Zap, 
  Compass, 
  Heart, 
  Trophy,
  CheckCircle2
} from 'lucide-react';
import { Button, Input } from '../../components/common';

export const UserOnboarding = () => {
  const [step, setStep] = useState(1);

  // Form State Values
  const [goal, setGoal] = useState('');
  const [level, setLevel] = useState('');
  const [styles, setStyles] = useState([]);
  const [partnerGender, setPartnerGender] = useState('');
  const [partnerTime, setPartnerTime] = useState('');
  const [partnerGoal, setPartnerGoal] = useState('');
  const [partnerAge, setPartnerAge] = useState(25);
  
  // Profile info
  const [city, setCity] = useState('');
  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');
  const [targetWeight, setTargetWeight] = useState('');
  const [gymPref, setGymPref] = useState('');
  const [profilePic, setProfilePic] = useState(null);

  // Toggle multi-select styles
  const handleToggleStyle = (styleId) => {
    setStyles(prev => 
      prev.includes(styleId) ? prev.filter(s => s !== styleId) : [...prev, styleId]
    );
  };

  const handleNextStep = () => {
    if (step < 7) {
      setStep(prev => prev + 1);
    } else {
      alert("Redirecting to your dashboard...");
      window.location.href = '/user/dashboard';
    }
  };

  const handlePrevStep = () => {
    if (step > 1) {
      setStep(prev => prev - 1);
    }
  };

  // Check if current step is valid to continue
  const isStepValid = () => {
    if (step === 1) return true;
    if (step === 2) return goal !== '';
    if (step === 3) return level !== '';
    if (step === 4) return styles.length > 0;
    if (step === 5) return partnerGender !== '' && partnerTime !== '' && partnerGoal !== '';
    if (step === 6) return city !== '' && height !== '' && weight !== '' && targetWeight !== '';
    return true;
  };

  // Framer Motion Animation Variants
  const slideVariants = {
    enter: { x: 80, opacity: 0, scale: 0.98 },
    center: { x: 0, opacity: 1, scale: 1 },
    exit: { x: -80, opacity: 0, scale: 0.98 }
  };

  return (
    <div className="h-screen w-screen bg-[#FFFFFF] text-[#242428] font-sans selection:bg-[#FF6B35] selection:text-[#242428] overflow-hidden flex flex-col justify-between p-4 sm:p-8 xl:p-10 relative">
      
      {/* 1. TOP PROGRESS TRACKER (Omitted on step 1 & final screen) */}
      <div className="w-full flex flex-col items-center flex-shrink-0">
        {step > 1 && step < 7 && (
          <div className="w-full max-w-lg space-y-2 text-center animate-in fade-in duration-200">
            <div className="flex justify-between items-center text-[9px] font-extrabold uppercase tracking-widest text-gray-400 font-mono">
              <span>STEP {step - 1} OF 5</span>
              <span>{Math.round(((step - 1) / 5) * 100)}% COMPLETE</span>
            </div>
            
            {/* Animated progress bar track */}
            <div className="w-full h-1.5 bg-gray-200 rounded-full overflow-hidden border border-gray-200/40">
              <div 
                className="h-full bg-[#242428] rounded-full transition-all duration-300 ease-out"
                style={{ width: `${((step - 1) / 5) * 100}%` }}
              />
            </div>
          </div>
        )}
      </div>

      {/* 2. CENTER CONTENT WINDOW */}
      <div className="flex-grow flex items-center justify-center max-w-4xl w-full mx-auto overflow-hidden my-4 relative">
        <AnimatePresence mode="wait" initial={false}>
          
          {/* STEP 1: WELCOME SCREEN */}
          {step === 1 && (
            <motion.div 
              key="step-1"
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.3 }}
              className="w-full max-w-xl text-center space-y-6 flex flex-col items-center justify-center h-full"
            >
              <div className="flex items-center space-x-2 text-[#FF6B35] bg-[#242428] rounded-full px-4 py-1.5 text-[9px] font-extrabold uppercase tracking-widest font-mono">
                <Sparkles className="h-3.5 w-3.5 animate-pulse text-[#FF6B35]" />
                <span>ONBOARDING PORTAL</span>
              </div>
              
              <h1 className="text-7xl sm:text-8xl font-black tracking-tight leading-none uppercase font-heading text-[#242428]">
                WELCOME TO<br />
                LIFTLINK<span className="text-[#FF6B35]">.</span>
              </h1>
              
              <p className="text-xs sm:text-sm text-gray-500 font-medium max-w-md mx-auto leading-relaxed">
                Let's personalize your fitness journey in under one minute. Tell us your goals and we'll handle the matching splits.
              </p>

              {/* Minimal SVG Graphic */}
              <div className="h-32 w-48 flex items-center justify-center relative">
                <div className="absolute inset-0 bg-[#FF6B35]/10 rounded-full blur-2xl" />
                <div className="relative flex items-center space-x-4">
                  <div className="h-12 w-12 rounded-full border-2 border-[#242428] bg-white flex items-center justify-center font-bold shadow-sm">
                    🤝
                  </div>
                  <div className="h-16 w-16 rounded-full border-2 border-[#242428] bg-[#FF6B35] flex items-center justify-center font-bold text-lg shadow-sm">
                    🏋️
                  </div>
                  <div className="h-12 w-12 rounded-full border-2 border-[#242428] bg-white flex items-center justify-center font-bold shadow-sm">
                    💪
                  </div>
                </div>
              </div>

              <Button
                onClick={handleNextStep}
                className="bg-[#FF6B35] hover:bg-[#E85C27] text-white border border-[#FF6B35] hover:border-[#E85C27] font-heading text-xs font-bold uppercase tracking-widest h-11 px-8 rounded-[6px] transition-all duration-300"
              >
                <span>Begin Journey</span>
                <ArrowRight className="h-4 w-4 ml-1" />
              </Button>
            </motion.div>
          )}

          {/* STEP 2: FITNESS GOAL */}
          {step === 2 && (
            <motion.div 
              key="step-2"
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.3 }}
              className="w-full max-w-2xl text-center space-y-6"
            >
              <div className="space-y-1">
                <span className="text-[9px] font-extrabold uppercase tracking-widest text-gray-400 font-mono block">Preference mapping</span>
                <h2 className="text-4xl font-black uppercase tracking-tight text-[#242428] font-heading">
                  What's your primary fitness goal?
                </h2>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-3.5 max-w-xl mx-auto text-left font-heading text-[10px]">
                {[
                  { id: 'lose-weight', label: 'Lose Weight', icon: <Flame className="h-4 w-4" /> },
                  { id: 'build-muscle', label: 'Build Muscle', icon: <Dumbbell className="h-4 w-4" /> },
                  { id: 'gain-strength', label: 'Gain Strength', icon: <Zap className="h-4 w-4" /> },
                  { id: 'improve-endurance', label: 'Improve Endurance', icon: <Compass className="h-4 w-4" /> },
                  { id: 'stay-healthy', label: 'Stay Healthy', icon: <Heart className="h-4 w-4" /> },
                  { id: 'sports-performance', label: 'Sports Performance', icon: <Trophy className="h-4 w-4" /> }
                ].map((item) => {
                  const isSelected = goal === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => setGoal(item.id)}
                      className={`flex items-center space-x-3 p-4 border rounded-[12px] text-left transition-all uppercase tracking-wider font-bold ${
                        isSelected 
                          ? 'border-[#242428] bg-[#242428] text-white' 
                          : 'border-[#E5E5E5] bg-white hover:border-black text-[#242428]'
                      }`}
                    >
                      <span className={`${isSelected ? 'text-[#FF6B35]' : 'text-gray-400'}`}>{item.icon}</span>
                      <span>{item.label}</span>
                      {isSelected && <Check className="h-3.5 w-3.5 ml-auto text-[#FF6B35]" />}
                    </button>
                  );
                })}
              </div>
            </motion.div>
          )}

          {/* STEP 3: FITNESS LEVEL */}
          {step === 3 && (
            <motion.div 
              key="step-3"
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.3 }}
              className="w-full max-w-2xl text-center space-y-6"
            >
              <div className="space-y-1">
                <span className="text-[9px] font-extrabold uppercase tracking-widest text-gray-400 font-mono block">Capability assessment</span>
                <h2 className="text-4xl font-black uppercase tracking-tight text-[#242428] font-heading">
                  How experienced are you?
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-2xl mx-auto text-left font-sans">
                {[
                  { id: 'beginner', label: 'Beginner', badgeColor: 'bg-emerald-500', desc: 'Starting out or returning after a long break.', rec: '2-3 workouts/week' },
                  { id: 'intermediate', label: 'Intermediate', badgeColor: 'bg-amber-500', desc: 'Consistently lifting for over 6 months.', rec: '3-4 workouts/week' },
                  { id: 'advanced', label: 'Advanced', badgeColor: 'bg-red-500', desc: 'Years of strength training experience.', rec: '4-6 workouts/week' }
                ].map((item) => {
                  const isSelected = level === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => setLevel(item.id)}
                      className={`p-5 border rounded-[16px] text-left transition-all relative flex flex-col justify-between h-40 ${
                        isSelected 
                          ? 'border-[#242428] bg-[#242428] text-white shadow-md' 
                          : 'border-[#E5E5E5] bg-white hover:border-black text-[#242428]'
                      }`}
                    >
                      <div className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="text-xs font-mono font-bold uppercase flex items-center space-x-1.5">
                            <span className={`h-2.5 w-2.5 rounded-full ${item.badgeColor}`} />
                            <span>{item.label}</span>
                          </span>
                          {isSelected && <Check className="h-4 w-4 text-[#FF6B35]" />}
                        </div>
                        <p className={`text-[11px] leading-relaxed ${isSelected ? 'text-gray-300' : 'text-gray-500'}`}>
                          {item.desc}
                        </p>
                      </div>
                      <div className={`text-[10px] font-bold uppercase tracking-wider ${isSelected ? 'text-[#FF6B35]' : 'text-gray-400'}`}>
                        {item.rec}
                      </div>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          )}

          {/* STEP 4: WORKOUT STYLE */}
          {step === 4 && (
            <motion.div 
              key="step-4"
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.3 }}
              className="w-full max-w-2xl text-center space-y-6"
            >
              <div className="space-y-1">
                <span className="text-[9px] font-extrabold uppercase tracking-widest text-gray-400 font-mono block">Station locations</span>
                <h2 className="text-4xl font-black uppercase tracking-tight text-[#242428] font-heading">
                  Where do you usually train?
                </h2>
                <p className="text-[10px] text-gray-400 uppercase tracking-widest font-mono font-bold">(Select all that apply)</p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-xl mx-auto text-left font-heading text-[10px]">
                {[
                  { id: 'gym', label: 'Gym', emoji: '🏋️' },
                  { id: 'home', label: 'Home', emoji: '🏠' },
                  { id: 'yoga', label: 'Yoga', emoji: '🧘' },
                  { id: 'running', label: 'Running', emoji: '🏃' },
                  { id: 'cycling', label: 'Cycling', emoji: '🚴' },
                  { id: 'boxing', label: 'Boxing', emoji: '🥊' },
                  { id: 'swimming', label: 'Swimming', emoji: '🏊' },
                  { id: 'sports', label: 'Sports', emoji: '🏀' }
                ].map((item) => {
                  const isSelected = styles.includes(item.id);
                  return (
                    <button
                      key={item.id}
                      onClick={() => handleToggleStyle(item.id)}
                      className={`flex items-center space-x-2.5 p-3.5 border rounded-[10px] text-left transition-all uppercase tracking-wider font-bold ${
                        isSelected 
                          ? 'border-[#242428] bg-[#242428] text-white' 
                          : 'border-[#E5E5E5] bg-white hover:border-black text-[#242428]'
                      }`}
                    >
                      <span className="text-sm">{item.emoji}</span>
                      <span>{item.label}</span>
                      {isSelected && <Check className="h-3 w-3 ml-auto text-[#FF6B35]" />}
                    </button>
                  );
                })}
              </div>
            </motion.div>
          )}

          {/* STEP 5: AI PARTNER PREFERENCES */}
          {step === 5 && (
            <motion.div 
              key="step-5"
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.3 }}
              className="w-full max-w-2xl text-center space-y-5"
            >
              <div className="space-y-1">
                <span className="text-[9px] font-extrabold uppercase tracking-widest text-gray-400 font-mono block">Matching filters</span>
                <h2 className="text-4xl font-black uppercase tracking-tight text-[#242428] font-heading">
                  Workout Partner Preferences
                </h2>
              </div>

              <div className="max-w-xl mx-auto space-y-4 text-left font-sans text-xs">
                
                {/* 1. Partner Gender */}
                <div className="space-y-1.5">
                  <span className="text-[9px] font-bold uppercase tracking-wider text-gray-400 font-mono">Who would you like to work out with?</span>
                  <div className="grid grid-cols-3 gap-2 text-[10px] font-heading font-bold uppercase tracking-wider">
                    {[
                      { id: 'male', label: 'Male' },
                      { id: 'female', label: 'Female' },
                      { id: 'any', label: 'Doesn\'t Matter' }
                    ].map((g) => (
                      <button
                        key={g.id}
                        type="button"
                        onClick={() => setPartnerGender(g.id)}
                        className={`p-2.5 border rounded-[6px] transition-colors ${
                          partnerGender === g.id ? 'border-[#242428] bg-[#242428] text-white' : 'border-[#E5E5E5] hover:border-black bg-white'
                        }`}
                      >
                        {g.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* 2. Preferred time & Goal */}
                <div className="grid grid-cols-2 gap-4">
                  
                  <div className="space-y-1.5">
                    <span className="text-[9px] font-bold uppercase tracking-wider text-gray-400 font-mono block">Preferred Time</span>
                    <select
                      value={partnerTime}
                      onChange={(e) => setPartnerTime(e.target.value)}
                      className="w-full border border-[#E5E5E5] rounded-[6px] h-9 text-xs px-2.5 bg-white outline-none cursor-pointer"
                    >
                      <option value="">Select Time</option>
                      <option value="morning">Morning</option>
                      <option value="afternoon">Afternoon</option>
                      <option value="evening">Evening</option>
                      <option value="night">Night</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <span className="text-[9px] font-bold uppercase tracking-wider text-gray-400 font-mono block">Partner Goal</span>
                    <select
                      value={partnerGoal}
                      onChange={(e) => setPartnerGoal(e.target.value)}
                      className="w-full border border-[#E5E5E5] rounded-[6px] h-9 text-xs px-2.5 bg-white outline-none cursor-pointer"
                    >
                      <option value="">Select Goal</option>
                      <option value="lose">Lose Weight</option>
                      <option value="gain">Muscle Gain</option>
                      <option value="general">General Fitness</option>
                    </select>
                  </div>

                </div>

                {/* 3. Preferred Age Slider */}
                <div className="space-y-2 border-t border-gray-150 pt-3">
                  <div className="flex justify-between items-center text-[9px] font-bold uppercase tracking-wider text-gray-400 font-mono">
                    <span>Preferred Partner Age</span>
                    <span className="text-[#242428] text-[11px] font-black">{partnerAge} Years</span>
                  </div>
                  <div className="flex items-center space-x-4">
                    <span className="text-[10px] text-gray-400 font-bold">18</span>
                    <input 
                      type="range" 
                      min="18" 
                      max="45" 
                      value={partnerAge}
                      onChange={(e) => setPartnerAge(parseInt(e.target.value))}
                      className="w-full h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#242428]"
                    />
                    <span className="text-[10px] text-gray-400 font-bold">45</span>
                  </div>
                </div>

              </div>
            </motion.div>
          )}

          {/* STEP 6: PROFILE DETAILS */}
          {step === 6 && (
            <motion.div 
              key="step-6"
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.3 }}
              className="w-full max-w-2xl text-center space-y-4"
            >
              <div className="space-y-1">
                <span className="text-[9px] font-extrabold uppercase tracking-widest text-gray-400 font-mono block">Verification details</span>
                <h2 className="text-4xl font-black uppercase tracking-tight text-[#242428] font-heading">
                  Set Up Your Profile
                </h2>
              </div>

              <div className="max-w-xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-4 text-left items-center font-sans">
                
                {/* Photo Upload slot (4/12 span) */}
                <div className="md:col-span-4 flex flex-col items-center space-y-2">
                  <div className="h-20 w-20 rounded-full border border-dashed border-[#E5E5E5] bg-gray-50 flex items-center justify-center relative overflow-hidden group">
                    {profilePic ? (
                      <img src={profilePic} alt="User Avatar" className="h-full w-full object-cover" />
                    ) : (
                      <Camera className="h-6 w-6 text-gray-400" />
                    )}
                    <button 
                      type="button"
                      onClick={() => setProfilePic('https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150&q=80')}
                      className="absolute inset-0 bg-black/60 text-[8.5px] font-bold text-white uppercase opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center"
                    >
                      Upload
                    </button>
                  </div>
                  <span className="text-[9px] font-bold uppercase tracking-wider text-gray-400 font-mono">Avatar Image</span>
                </div>

                {/* Form fields (8/12 span) */}
                <div className="md:col-span-8 grid grid-cols-2 gap-3 text-xs">
                  <div className="col-span-2">
                    <Input 
                      label="Current City" 
                      value={city} 
                      onChange={(e) => setCity(e.target.value)} 
                      placeholder="e.g. New Delhi"
                      className="h-8.5 rounded-[5px] text-[11px]"
                      required
                    />
                  </div>

                  <Input 
                    label="Height (cm)" 
                    value={height} 
                    onChange={(e) => setHeight(e.target.value)} 
                    placeholder="e.g. 175"
                    className="h-8.5 rounded-[5px] text-[11px]"
                    required
                  />

                  <Input 
                    label="Weight (kg)" 
                    value={weight} 
                    onChange={(e) => setWeight(e.target.value)} 
                    placeholder="e.g. 72"
                    className="h-8.5 rounded-[5px] text-[11px]"
                    required
                  />

                  <Input 
                    label="Target Weight (kg)" 
                    value={targetWeight} 
                    onChange={(e) => setTargetWeight(e.target.value)} 
                    placeholder="e.g. 68"
                    className="h-8.5 rounded-[5px] text-[11px]"
                    required
                  />

                  <Input 
                    label="Gym Preference" 
                    value={gymPref} 
                    onChange={(e) => setGymPref(e.target.value)} 
                    placeholder="e.g. Gold's Gym"
                    className="h-8.5 rounded-[5px] text-[11px]"
                  />
                </div>

              </div>
            </motion.div>
          )}

          {/* STEP 7: FINAL SCREEN */}
          {step === 7 && (
            <motion.div 
              key="step-7"
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.3 }}
              className="w-full max-w-md text-center space-y-6 flex flex-col items-center justify-center h-full"
            >
              <div className="h-16 w-16 rounded-full bg-[#FF6B35]/10 text-[#242428] border-2 border-[#242428] flex items-center justify-center shadow-sm">
                <CheckCircle2 className="h-8 w-8 text-[#242428] fill-[#FF6B35]" />
              </div>
              
              <div className="space-y-1.5">
                <h2 className="text-6xl font-black uppercase tracking-tight text-[#242428] font-heading leading-none">
                  YOU'RE READY<span className="text-[#FF6B35]">.</span>
                </h2>
                <p className="text-xs text-gray-500 font-medium max-w-xs mx-auto leading-relaxed">
                  We're preparing your personalized LiftLink experience. All partner configurations have been updated.
                </p>
              </div>

              {/* Animated Loading Bar split */}
              <div className="w-40 h-1 bg-gray-100 rounded-full overflow-hidden relative">
                <motion.div 
                  className="h-full bg-[#242428] absolute left-0 top-0 rounded-full"
                  initial={{ width: '0%' }}
                  animate={{ width: '100%' }}
                  transition={{ duration: 2, ease: 'easeInOut' }}
                />
              </div>

              <Button
                onClick={handleNextStep}
                className="bg-[#FF6B35] hover:bg-[#E85C27] text-white border border-[#FF6B35] hover:border-[#E85C27] font-heading text-xs font-bold uppercase tracking-widest h-11 px-8 rounded-[6px] transition-all duration-300"
              >
                <span>Go To Dashboard</span>
                <ArrowRight className="h-4 w-4 ml-1" />
              </Button>
            </motion.div>
          )}

        </AnimatePresence>
      </div>

      {/* 3. BOTTOM BUTTONS ACTION BAR */}
      <div className="w-full flex justify-between items-center max-w-lg mx-auto flex-shrink-0 pt-4 border-t border-gray-100">
        {step > 1 && step < 7 ? (
          <button
            onClick={handlePrevStep}
            className="flex items-center space-x-2 text-xs font-bold uppercase tracking-widest text-gray-400 hover:text-[#242428] transition-colors font-heading"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back</span>
          </button>
        ) : (
          <div className="w-10" /> // spacer
        )}

        {step > 1 && step < 7 && (
          <Button
            onClick={handleNextStep}
            disabled={!isStepValid()}
            className={`flex items-center space-x-1.5 font-heading text-xs font-bold uppercase tracking-widest h-10 px-6 rounded-[6px] transition-all duration-300 ${
              isStepValid() 
                ? 'bg-[#242428] text-white border border-[#242428] hover:bg-[#FF6B35] hover:text-[#242428] hover:border-[#242428]' 
                : 'bg-gray-100 text-gray-300 border border-gray-200 cursor-not-allowed'
            }`}
          >
            <span>Continue</span>
            <ArrowRight className="h-4 w-4" />
          </Button>
        )}
      </div>

    </div>
  );
};

export default UserOnboarding;
