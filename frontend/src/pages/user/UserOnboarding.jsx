import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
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
import userService from '../../services/userService';

export const UserOnboarding = () => {
  const navigate = useNavigate();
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

  const handleNextStep = async () => {
    if (step < 7) {
      setStep(prev => prev + 1);
    } else {
      try {
        await userService.completeOnboarding({
          fitnessLevel: level,
          fitnessGoals: [goal].filter(Boolean),
          preferredWorkoutTypes: styles,
          height: Number(height) || undefined,
          weight: Number(weight) || undefined,
        });
      } catch (e) {
        console.error('Failed to complete onboarding on server', e);
      }
      navigate('/user/dashboard');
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
    <div className="h-screen w-screen bg-[#F9F9F9] text-[#242428] font-sans selection:bg-[#FF6B35] selection:text-white overflow-hidden flex flex-col justify-between p-4 sm:p-8 xl:p-10 relative">
      
      {/* 1. TOP PROGRESS TRACKER */}
      <div className="w-full flex flex-col items-center flex-shrink-0">
        {step > 1 && step < 7 && (
          <div className="w-full max-w-lg space-y-2 text-center animate-in fade-in duration-200">
            <div className="flex justify-between items-center text-[9px] font-extrabold uppercase tracking-widest text-gray-400 font-mono">
              <span>STEP {step - 1} OF 5</span>
              <span>{Math.round(((step - 1) / 5) * 100)}% COMPLETE</span>
            </div>
            
            <div className="w-full h-1.5 bg-gray-200 rounded-full overflow-hidden border border-[#E5E5E5]">
              <div 
                className="h-full bg-[#FF6B35] rounded-full transition-all duration-300 ease-out"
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
              <div className="flex items-center space-x-2 text-[#FF6B35] bg-[#FF6B35]/10 border border-[#FF6B35]/20 rounded-full px-4 py-1.5 text-[9px] font-extrabold uppercase tracking-widest font-mono">
                <Sparkles className="h-3.5 w-3.5 text-[#FF6B35] animate-pulse" />
                <span>ONBOARDING PORTAL</span>
              </div>

              <div className="space-y-2">
                <h2 className="text-6xl font-black uppercase font-heading text-[#242428] tracking-tight leading-none">
                  WELCOME TO LIFTLINK
                </h2>
                <p className="text-xs text-gray-500 font-medium max-w-md mx-auto leading-relaxed">
                  Let's personalize your workout experience and find your ideal workout partners in just 2 minutes.
                </p>
              </div>

              <button 
                onClick={handleNextStep}
                className="bg-[#FF6B35] hover:bg-[#E85C27] text-white border border-[#FF6B35] font-heading text-[11px] font-bold uppercase tracking-widest px-8 py-3.5 rounded-[12px] transition-colors flex items-center space-x-2 cursor-pointer shadow-sm"
              >
                <span>GET STARTED</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </motion.div>
          )}

          {/* STEP 2: GOALS */}
          {step === 2 && (
            <motion.div 
              key="step-2"
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.3 }}
              className="w-full max-w-xl text-center space-y-6"
            >
              <div className="space-y-1">
                <h3 className="text-3xl font-black uppercase font-heading text-[#242428]">What's Your Primary Goal?</h3>
                <p className="text-xs text-gray-400">Select the main milestone you want to achieve.</p>
              </div>

              <div className="grid grid-cols-2 gap-3 text-left">
                {[
                  { id: 'muscle', label: 'Build Muscle', desc: 'Hypertrophy & volume splits', icon: '💪' },
                  { id: 'weight', label: 'Lose Weight', desc: 'Calorie burn & fat loss', icon: '🔥' },
                  { id: 'strength', label: 'Gain Strength', desc: 'Heavy compound powerlifts', icon: '🏋️' },
                  { id: 'endurance', label: 'Endurance & Cardio', desc: 'Stamina & functional fitness', icon: '⚡' }
                ].map(g => (
                  <div 
                    key={g.id}
                    onClick={() => setGoal(g.id)}
                    className={`p-4 rounded-[12px] border cursor-pointer transition-colors space-y-2 ${
                      goal === g.id ? 'border-[#FF6B35] bg-[#FF6B35] text-white' : 'border-[#E5E5E5] bg-white hover:border-black text-[#242428]'
                    }`}
                  >
                    <span className="text-2xl">{g.icon}</span>
                    <div>
                      <div className="font-bold text-sm leading-tight">{g.label}</div>
                      <div className={`text-[10px] ${goal === g.id ? 'text-white/80' : 'text-gray-400'}`}>{g.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* STEP 3: EXPERIENCE LEVEL */}
          {step === 3 && (
            <motion.div 
              key="step-3"
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.3 }}
              className="w-full max-w-xl text-center space-y-6"
            >
              <div className="space-y-1">
                <h3 className="text-3xl font-black uppercase font-heading text-[#242428]">Your Fitness Experience</h3>
                <p className="text-xs text-gray-400">Helps match you with partners at the right skill level.</p>
              </div>

              <div className="space-y-3 text-left">
                {[
                  { id: 'beginner', label: 'Beginner', desc: '0-6 months lifting experience. Learning exercise form.', tag: 'Entry level' },
                  { id: 'intermediate', label: 'Intermediate', desc: '6m-2 yrs lifting experience. Consistent routine logger.', tag: 'Recommended' },
                  { id: 'advanced', label: 'Advanced', desc: '2+ yrs lifting experience. Mastered compound splits.', tag: 'Expert' }
                ].map(l => (
                  <div 
                    key={l.id}
                    onClick={() => setLevel(l.id)}
                    className={`p-4 rounded-[12px] border cursor-pointer transition-colors flex items-center justify-between ${
                      level === l.id ? 'border-[#FF6B35] bg-[#FF6B35] text-white' : 'border-[#E5E5E5] bg-white hover:border-black text-[#242428]'
                    }`}
                  >
                    <div className="space-y-0.5">
                      <div className="font-bold text-sm flex items-center space-x-2">
                        <span>{l.label}</span>
                        <span className={`text-[8px] font-mono font-extrabold px-2 py-0.5 rounded-[4px] uppercase ${
                          level === l.id ? 'bg-white text-[#FF6B35]' : 'bg-gray-100 text-gray-500'
                        }`}>
                          {l.tag}
                        </span>
                      </div>
                      <p className={`text-[10px] ${level === l.id ? 'text-white/80' : 'text-gray-500'}`}>{l.desc}</p>
                    </div>
                    {level === l.id && <Check className="h-5 w-5 text-white" />}
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* STEP 4: STYLES */}
          {step === 4 && (
            <motion.div 
              key="step-4"
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.3 }}
              className="w-full max-w-xl text-center space-y-6"
            >
              <div className="space-y-1">
                <h3 className="text-3xl font-black uppercase font-heading text-[#242428]">Workout Styles You Enjoy</h3>
                <p className="text-xs text-gray-400">Select all workout disciplines that apply.</p>
              </div>

              <div className="grid grid-cols-3 gap-3 text-center">
                {[
                  { id: 'bodybuilding', label: 'Bodybuilding' },
                  { id: 'powerlifting', label: 'Powerlifting' },
                  { id: 'hiit', label: 'HIIT & Cardio' },
                  { id: 'calisthenics', label: 'Calisthenics' },
                  { id: 'crossfit', label: 'CrossFit' },
                  { id: 'yoga', label: 'Yoga & Mobility' }
                ].map(s => {
                  const isSel = styles.includes(s.id);
                  return (
                    <div 
                      key={s.id}
                      onClick={() => handleToggleStyle(s.id)}
                      className={`p-4 rounded-[12px] border cursor-pointer transition-colors font-bold text-xs flex flex-col items-center justify-center space-y-2 h-24 ${
                        isSel ? 'border-[#FF6B35] bg-[#FF6B35] text-white' : 'border-[#E5E5E5] bg-white hover:border-black text-[#242428]'
                      }`}
                    >
                      <span>{s.label}</span>
                      {isSel && <Check className="h-4 w-4 text-white" />}
                    </div>
                  );
                })}
              </div>
            </motion.div>
          )}

          {/* STEP 5: PARTNER PREFERENCES */}
          {step === 5 && (
            <motion.div 
              key="step-5"
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.3 }}
              className="w-full max-w-xl text-center space-y-6"
            >
              <div className="space-y-1">
                <h3 className="text-3xl font-black uppercase font-heading text-[#242428]">Ideal Partner Parameters</h3>
                <p className="text-xs text-gray-400">Set filters for your AI workout matching algorithm.</p>
              </div>

              <div className="space-y-4 text-left font-sans text-xs">
                <div className="space-y-1">
                  <label className="text-[9px] font-mono font-bold uppercase text-gray-400">Preferred Partner Gender</label>
                  <select value={partnerGender} onChange={(e) => setPartnerGender(e.target.value)} className="w-full border border-[#E5E5E5] rounded-[12px] h-10 px-3 bg-white outline-none focus:border-black font-semibold cursor-pointer">
                    <option value="">Select Gender Preference</option>
                    <option value="any">Any Gender</option>
                    <option value="male">Male Only</option>
                    <option value="female">Female Only</option>
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-[9px] font-mono font-bold uppercase text-gray-400">Preferred Workout Time</label>
                    <select value={partnerTime} onChange={(e) => setPartnerTime(e.target.value)} className="w-full border border-[#E5E5E5] rounded-[12px] h-10 px-3 bg-white outline-none focus:border-black font-semibold cursor-pointer">
                      <option value="">Select Time</option>
                      <option value="morning">Morning (6 AM - 10 AM)</option>
                      <option value="afternoon">Afternoon (12 PM - 4 PM)</option>
                      <option value="evening">Evening (5 PM - 9 PM)</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[9px] font-mono font-bold uppercase text-gray-400">Partner Goal Match</label>
                    <select value={partnerGoal} onChange={(e) => setPartnerGoal(e.target.value)} className="w-full border border-[#E5E5E5] rounded-[12px] h-10 px-3 bg-white outline-none focus:border-black font-semibold cursor-pointer">
                      <option value="">Select Goal</option>
                      <option value="same">Same Goal as Me</option>
                      <option value="any">Any Goal</option>
                    </select>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* STEP 6: PHYSICAL STATS */}
          {step === 6 && (
            <motion.div 
              key="step-6"
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.3 }}
              className="w-full max-w-xl text-center space-y-6"
            >
              <div className="space-y-1">
                <h3 className="text-3xl font-black uppercase font-heading text-[#242428]">Physical Parameters & City</h3>
                <p className="text-xs text-gray-400">Required to calculate biometrics and location radius.</p>
              </div>

              <div className="grid grid-cols-2 gap-4 text-left font-sans text-xs">
                <div className="col-span-2 space-y-1">
                  <label className="text-[9px] font-mono font-bold uppercase text-gray-400">Your City / Locality</label>
                  <input type="text" value={city} onChange={(e) => setCity(e.target.value)} placeholder="e.g. New Delhi, NCR" className="w-full border border-[#E5E5E5] rounded-[12px] h-10 px-3 bg-white outline-none focus:border-black font-semibold" />
                </div>

                <div className="space-y-1">
                  <label className="text-[9px] font-mono font-bold uppercase text-gray-400">Height (cm)</label>
                  <input type="number" value={height} onChange={(e) => setHeight(e.target.value)} placeholder="178" className="w-full border border-[#E5E5E5] rounded-[12px] h-10 px-3 bg-white outline-none focus:border-black font-semibold" />
                </div>

                <div className="space-y-1">
                  <label className="text-[9px] font-mono font-bold uppercase text-gray-400">Current Weight (kg)</label>
                  <input type="number" value={weight} onChange={(e) => setWeight(e.target.value)} placeholder="76" className="w-full border border-[#E5E5E5] rounded-[12px] h-10 px-3 bg-white outline-none focus:border-black font-semibold" />
                </div>

                <div className="col-span-2 space-y-1">
                  <label className="text-[9px] font-mono font-bold uppercase text-gray-400">Target Weight Goal (kg)</label>
                  <input type="number" value={targetWeight} onChange={(e) => setTargetWeight(e.target.value)} placeholder="82" className="w-full border border-[#E5E5E5] rounded-[12px] h-10 px-3 bg-white outline-none focus:border-black font-semibold" />
                </div>
              </div>
            </motion.div>
          )}

          {/* STEP 7: COMPLETED READY SCREEN */}
          {step === 7 && (
            <motion.div 
              key="step-7"
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.3 }}
              className="w-full max-w-xl text-center space-y-6 flex flex-col items-center justify-center h-full"
            >
              <div className="h-20 w-20 rounded-full bg-[#FF6B35] text-white border-2 border-black/10 flex items-center justify-center mx-auto text-3xl shadow-sm">
                ⚡
              </div>

              <div className="space-y-2">
                <h2 className="text-5xl font-black uppercase font-heading text-[#242428] leading-none">
                  YOU'RE ALL SET!
                </h2>
                <p className="text-xs text-gray-500 font-medium max-w-md mx-auto leading-relaxed">
                  Your AI partner matching algorithm and workout profile have been configured. Launching your personalized user dashboard.
                </p>
              </div>

              <button 
                onClick={handleNextStep}
                className="bg-[#FF6B35] hover:bg-[#E85C27] text-white border border-[#FF6B35] font-heading text-[11px] font-bold uppercase tracking-widest px-8 py-3.5 rounded-[12px] transition-colors cursor-pointer shadow-sm"
              >
                GO TO DASHBOARD
              </button>
            </motion.div>
          )}

        </AnimatePresence>
      </div>

      {/* 3. BOTTOM CONTROL BAR */}
      <div className="w-full max-w-4xl mx-auto flex justify-between items-center shrink-0 pt-4 border-t border-[#E5E5E5]">
        {step > 1 && step < 7 ? (
          <button 
            onClick={handlePrevStep}
            className="flex items-center space-x-1.5 border border-[#E5E5E5] hover:border-black text-[#242428] font-heading text-[10px] font-bold uppercase tracking-widest h-10 px-5 rounded-[12px] transition-colors cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>BACK</span>
          </button>
        ) : (
          <div />
        )}

        {step > 1 && step < 7 && (
          <button 
            onClick={handleNextStep}
            disabled={!isStepValid()}
            className="bg-[#FF6B35] hover:bg-[#E85C27] text-white border border-[#FF6B35] font-heading text-[10px] font-bold uppercase tracking-widest h-10 px-6 rounded-[12px] transition-colors flex items-center space-x-1.5 cursor-pointer disabled:opacity-50"
          >
            <span>CONTINUE</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        )}
      </div>

    </div>
  );
};

export default UserOnboarding;
