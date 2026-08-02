import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Button, Badge } from '../../components/common';
import {
  Sparkles,
  ShieldCheck,
  Award,
  Users,
  Compass,
  MessageSquare,
  Menu,
  X,
  MapPin,
  RefreshCw
} from 'lucide-react';

// Custom Premium Logo (Layered Diamond representing overloading splits and connection)
const LogoIcon = ({ className = "h-5 w-5" }) => (
  <svg 
    className={className} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2.5" 
    strokeLinecap="round" 
    strokeLinejoin="round"
  >
    <path d="M12 2L2 7l10 5 10-5-10-5Z" />
    <path d="M2 17l10 5 10-5" />
    <path d="M2 12l10 5 10-5" />
  </svg>
);

const partnersPool = {
  Strength: [
    { name: 'Karan Malhotra', age: 26, location: 'Gold\'s Gym, Delhi', focus: 'Heavy Squats & Deadlifts', score: '98%', trainer: 'Liam Carter (Level 3 Cert)', frequency: '4x / week' },
    { name: 'Marcus Aurelius', age: 29, location: 'Iron Forge, Rome', focus: 'Hypertrophy Splits', score: '95%', trainer: 'Emma Watson (Pro Coach)', frequency: '5x / week' }
  ],
  Cardio: [
    { name: 'Sarah Jenkins', age: 24, location: 'Vantage Fitness, Mumbai', focus: 'HIIT & Endurance Circuits', score: '97%', trainer: 'Mia Toretto (HIIT Spec)', frequency: '3x / week' },
    { name: 'Jane Doe', age: 28, location: 'Peak Gym, Bangalore', focus: 'Conditioning & Mobility', score: '92%', trainer: 'Liam Carter (Level 3 Cert)', frequency: '4x / week' }
  ],
  Hybrid: [
    { name: 'Rohan Gupta', age: 28, location: 'Colosseum, Delhi', focus: 'Olympic Lifts & Runs', score: '96%', trainer: 'Emma Watson (Pro Coach)', frequency: '4x / week' },
    { name: 'Clara Oswald', age: 25, location: 'Iron Forge, Rome', focus: 'Calisthenics Split', score: '93%', trainer: 'Mia Toretto (HIIT Spec)', frequency: '3x / week' }
  ]
};

export const LandingPage = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [simulatorGoal, setSimulatorGoal] = useState('Strength');
  const [simState, setSimState] = useState('idle'); // idle, matching, success
  const [scanningName, setScanningName] = useState('');
  const [simProgress, setSimProgress] = useState(0);
  const [simResult, setSimResult] = useState(null);

  const runSimulator = () => {
    setSimState('matching');
    setSimProgress(0);
    setSimResult(null);
  };

  useEffect(() => {
    let timer;
    if (simState === 'matching') {
      const scanCycle = ['Rahul K.', 'Vikram S.', 'Aman D.', 'Sarah J.', 'Elena R.', 'Rohan P.'];
      timer = setInterval(() => {
        setSimProgress(prev => {
          if (prev >= 100) {
            clearInterval(timer);
            const pool = partnersPool[simulatorGoal];
            setSimResult(pool[Math.floor(Math.random() * pool.length)]);
            setSimState('success');
            return 100;
          }
          setScanningName(scanCycle[Math.floor(Math.random() * scanCycle.length)]);
          return prev + 12;
        });
      }, 150);
    }
    return () => clearInterval(timer);
  }, [simState, simulatorGoal]);

  return (
    <div className="bg-white text-[#111111] font-sans selection:bg-[#C6FF3D] selection:text-[#111111] overflow-x-hidden min-h-screen relative pb-12">
      
      {/* Scoped CSS Override to hide default layout header/footer */}
      <style dangerouslySetInnerHTML={{__html: `
        header.sticky { display: none !important; }
        footer { display: none !important; }
      `}} />

      {/* 1. FLOATING LUXURY BRAND NAVBAR */}
      <header className="fixed top-5 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-4xl bg-white/85 backdrop-blur-md border border-[#DADADA] rounded-[14px] px-6 py-2.5 flex items-center justify-between shadow-sm transition-all duration-300">
        
        {/* Brand Logo with Custom Icon */}
        <Link to="/" className="flex items-center space-x-2.5 text-lg font-bold tracking-tight text-[#111111] group">
          <div className="flex h-7.5 w-7.5 items-center justify-center border border-[#111111] bg-[#C6FF3D] text-[#111111] rounded-[5px] transition-transform duration-300 group-hover:rotate-6">
            <LogoIcon className="h-4.5 w-4.5" />
          </div>
          <span className="font-heading tracking-widest text-xl pt-0.5">
            LIFT<span className="text-[#111111]">LINK</span>
          </span>
        </Link>

        {/* Floating Menu */}
        <nav className="hidden items-center space-x-6 lg:flex font-sans">
          {['Features', 'Find Gym', 'Find Trainer', 'Community', 'About'].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase().replace(' ', '-')}`}
              className="text-[10px] font-bold uppercase tracking-widest text-[#555555] hover:text-[#111111] transition-colors relative after:absolute after:bottom-[-2px] after:left-0 after:h-[1px] after:w-0 after:bg-[#111111] hover:after:w-full after:transition-all"
            >
              {item}
            </a>
          ))}
        </nav>

        {/* CTA Actions */}
        <div className="hidden lg:flex items-center space-x-4 font-sans">
          <Link to="/login" className="text-[10px] font-bold uppercase tracking-widest text-[#111111] hover:text-[#555555] transition-colors py-1.5 px-3">
            Login
          </Link>
          <Link 
            to="/signup" 
            className="text-[10px] font-bold uppercase tracking-widest py-2.5 px-5 bg-[#111111] text-white border border-[#111111] rounded-[6px] hover:bg-[#C6FF3D] hover:text-[#111111] hover:border-[#111111] transition-all duration-300 flex items-center space-x-1.5 h-8.5 shadow-sm"
          >
            <span>Get Started</span>
            <span className="font-sans text-[11px] leading-none">&rarr;</span>
          </Link>
        </div>

        {/* Mobile menu trigger */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden border border-[#DADADA] p-1.5 hover:bg-gray-50 focus:outline-none rounded-[6px] text-[#111111]"
        >
          {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </header>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-white flex flex-col justify-between p-8 pt-28 animate-fade-in font-sans">
          <div className="space-y-6 text-left">
            {['Features', 'Find Gym', 'Find Trainer', 'Community', 'About'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase().replace(' ', '-')}`}
                onClick={() => setMobileMenuOpen(false)}
                className="block text-3xl font-extrabold uppercase tracking-wider text-[#111111] font-heading hover:text-[#555555]"
              >
                {item}
              </a>
            ))}
          </div>
          <div className="flex flex-col gap-3 font-heading">
            <Link to="/login" onClick={() => setMobileMenuOpen(false)}>
              <Button variant="outline" className="w-full py-3.5 text-sm font-bold border-[#111111]">Login</Button>
            </Link>
            <Link to="/signup" onClick={() => setMobileMenuOpen(false)}>
              <Button variant="dark" className="w-full py-3.5 text-sm font-bold bg-[#111111]">Get Started</Button>
            </Link>
          </div>
        </div>
      )}

      {/* 2. HERO SECTION */}
      <section className="relative pt-40 pb-20 lg:pt-52 lg:pb-36 bg-white border-b border-[#DADADA]">
        <div className="mx-auto max-w-7xl px-8 lg:px-16 grid grid-cols-1 gap-12 lg:grid-cols-12 items-center">
          
          {/* Left Text Detail Column */}
          <div className="lg:col-span-7 space-y-12 text-left">
            <div className="inline-flex items-center space-x-2 border border-[#DADADA] px-3 py-1 bg-[#F9F9F9] rounded-full">
              <Sparkles className="h-3.5 w-3.5 text-[#111111]" />
              <span className="text-[9px] font-extrabold uppercase tracking-widest text-[#111111] font-mono">India's Premium Fitness Core</span>
            </div>

            <h1 className="text-8xl font-black tracking-tighter text-[#111111] uppercase leading-[0.82] sm:text-9xl lg:text-[120px] xl:text-[135px] font-heading select-none font-black">
              NEVER<br />
              LIFT<br />
              ALONE<span className="text-[#C6FF3D]">.</span>
            </h1>
            
            <p className="text-lg font-normal text-[#555555] font-sans leading-relaxed max-w-xl">
              LiftLink is an AI-powered fitness ecosystem connecting people with workout partners, verified gyms and certified trainers.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 font-heading pt-2">
              <Link to="/signup" className="w-full sm:w-auto">
                <Button variant="dark" size="lg" className="w-full h-[58px] rounded-[8px] px-10 text-xs tracking-widest bg-[#111111] text-white uppercase hover:bg-black transition-all">
                  Start Your Journey
                </Button>
              </Link>
              <a href="#explore" className="w-full sm:w-auto">
                <Button variant="outline" size="lg" className="w-full h-[58px] rounded-[8px] px-10 text-xs tracking-widest border-[#111111] text-[#111111] uppercase hover:bg-gray-50 transition-all">
                  Explore Gyms
                </Button>
              </a>
            </div>
          </div>
          
          {/* Right Column: Natural Floating Visual Scene (Large AI Match Console) */}
          <div className="lg:col-span-5 flex justify-center items-center">
            <div className="w-full max-w-lg border border-[#111111] bg-white rounded-[24px] p-8 shadow-md text-left flex flex-col justify-between min-h-[490px] relative overflow-hidden transition-all duration-300 hover:shadow-lg">
              
              {/* Simulator Header */}
              <div className="flex items-center justify-between border-b border-gray-100 pb-4 mb-4">
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#555555] font-mono flex items-center">
                  <Compass className="h-4 w-4 mr-1.5 text-[#111111]" />
                  AI Matching Engine
                </span>
                <Badge variant="accent" className="text-[8px] tracking-widest py-0.5 px-2 bg-[#C6FF3D] text-[#111111] border-transparent font-mono">NODE ONLINE</Badge>
              </div>

              {/* SIMULATOR SCREEN CONTENT */}
              <div className="flex-grow flex flex-col justify-center items-center relative my-auto">
                
                {/* STATE 1: IDLE */}
                {simState === 'idle' && (
                  <div className="w-full space-y-5 text-center">
                    
                    {/* Visual Scene containing image and floating connection nodes */}
                    <div className="relative w-full h-[200px] rounded-[16px] overflow-hidden border border-[#DADADA] bg-black">
                      <div 
                        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-60 grayscale contrast-125 transition-transform duration-700 hover:scale-105"
                        style={{ backgroundImage: `url('https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=600&q=80')` }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
                      
                      {/* User Node A */}
                      <div className="absolute top-3 left-3 bg-[#111111]/80 backdrop-blur-sm text-white px-2 py-0.5 rounded-[4px] text-[8px] font-mono border border-white/10 uppercase tracking-widest">
                        Node A: Rahul (Delhi)
                      </div>
                      
                      {/* Match Score Badge */}
                      <div className="absolute top-3 right-3 bg-[#C6FF3D] text-[#111111] px-2 py-0.5 rounded-[4px] text-[8px] font-mono font-bold uppercase tracking-widest">
                        98% Match
                      </div>

                      {/* Connection details */}
                      <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between text-left text-white">
                        <div>
                          <span className="text-[8px] text-gray-400 block font-mono uppercase tracking-wider">Nearby Workout Partner</span>
                          <span className="text-sm font-bold text-white block font-heading tracking-wide uppercase">Karan Malhotra</span>
                        </div>
                        <div className="text-right">
                          <span className="text-[8px] text-gray-400 block font-mono uppercase tracking-wider">Verified Gym Terminal</span>
                          <span className="text-[10px] font-bold text-[#C6FF3D] block font-sans">Gold's Gym, Delhi</span>
                        </div>
                      </div>

                      {/* AI Connection SVG Line Overlay */}
                      <svg className="absolute inset-0 h-full w-full pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none">
                        <path d="M20 15 C50 45, 50 45, 80 15" stroke="#C6FF3D" strokeWidth="2" fill="none" strokeDasharray="4 4" className="animate-pulse" />
                      </svg>
                    </div>

                    <div className="space-y-1">
                      <p className="text-xs font-extrabold uppercase tracking-widest text-[#111111]">Verify Matrix Match</p>
                      <p className="text-[11px] text-[#555555] max-w-xs mx-auto">Select target discipline split below to simulate matches with nearby trainers and partners.</p>
                    </div>

                    <div className="flex justify-center space-x-2 font-heading">
                      {['Strength', 'Cardio', 'Hybrid'].map(goal => (
                        <button
                          key={goal}
                          type="button"
                          onClick={() => setSimulatorGoal(goal)}
                          className={`px-3.5 py-1.5 text-[9px] font-bold uppercase tracking-widest rounded-md border transition-all ${
                            simulatorGoal === goal
                              ? 'bg-[#111111] border-[#111111] text-white'
                              : 'bg-white border-[#DADADA] text-[#111111] hover:bg-gray-50'
                          }`}
                        >
                          {goal}
                        </button>
                      ))}
                    </div>

                    <button
                      onClick={runSimulator}
                      className="w-full py-3 bg-[#111111] text-white font-heading font-extrabold uppercase text-xs tracking-wider rounded-[8px] hover:bg-black transition-colors flex items-center justify-center space-x-2"
                    >
                      <LogoIcon className="h-4.5 w-4.5 text-[#C6FF3D]" />
                      <span>Begin AI Matching</span>
                    </button>
                  </div>
                )}

                {/* STATE 2: MATCHING */}
                {simState === 'matching' && (
                  <div className="w-full text-center space-y-7 py-6">
                    <div className="relative mx-auto h-24 w-24 rounded-full border border-[#DADADA] bg-white flex items-center justify-center overflow-hidden">
                      <div className="absolute inset-0 border border-dashed border-[#111111] rounded-full animate-spin" style={{ animationDuration: '6s' }} />
                      <div className="absolute h-16 w-16 bg-[#C6FF3D]/10 rounded-full animate-ping" />
                      <div className="h-10 w-10 bg-[#111111] rounded-full flex items-center justify-center text-white z-10">
                        <Users className="h-4.5 w-4.5 animate-pulse" />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <p className="text-xs font-bold uppercase tracking-widest text-[#111111] flex items-center justify-center space-x-2">
                        <RefreshCw className="h-3.5 w-3.5 animate-spin" />
                        <span>Querying local database...</span>
                      </p>
                      <p className="text-[10px] font-mono text-[#555555]">Inspecting: {scanningName || 'Nodes...'}</p>
                    </div>

                    <div className="w-full bg-gray-100 h-1.5 rounded-full overflow-hidden max-w-xs mx-auto">
                      <div 
                        className="bg-[#111111] h-full transition-all duration-200"
                        style={{ width: `${simProgress}%` }}
                      />
                    </div>
                  </div>
                )}

                {/* STATE 3: SUCCESS */}
                {simState === 'success' && simResult && (
                  <div className="w-full space-y-5 animate-fade-in py-2">
                    
                    {/* Connection Node */}
                    <div className="border border-[#111111] bg-white rounded-[16px] p-5 text-left space-y-4 shadow-sm">
                      <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                        <div>
                          <span className="text-sm font-extrabold text-[#111111] block uppercase tracking-wide">{simResult.name}</span>
                          <span className="text-[10px] text-[#555555] font-mono block flex items-center mt-0.5">
                            <MapPin className="h-3.5 w-3.5 mr-0.5 text-gray-400" />
                            {simResult.location}
                          </span>
                        </div>
                        <Badge variant="accent" className="font-sans text-[10px] tracking-wide py-0.5 px-2 bg-[#C6FF3D] text-[#111111] border-transparent font-bold">
                          {simResult.score} Compatibility
                        </Badge>
                      </div>

                      <div className="text-xs text-[#555555] font-sans space-y-2.5">
                        <p className="flex justify-between border-b border-gray-50 pb-1">
                          <span className="font-extrabold uppercase text-[9px] text-[#111111] tracking-wider">Discipline focus:</span>
                          <span className="font-medium text-[#111111]">{simResult.focus}</span>
                        </p>
                        <p className="flex justify-between border-b border-gray-50 pb-1">
                          <span className="font-extrabold uppercase text-[9px] text-[#111111] tracking-wider">Weekly Schedule:</span>
                          <span className="font-medium text-[#111111]">{simResult.frequency}</span>
                        </p>
                        <p className="flex justify-between border-b border-gray-50 pb-1">
                          <span className="font-extrabold uppercase text-[9px] text-[#111111] tracking-wider">Audited Trainer:</span>
                          <span className="font-medium text-[#111111]">{simResult.trainer}</span>
                        </p>
                        <p className="leading-relaxed font-light italic mt-3 bg-gray-50/50 p-2.5 rounded-[8px] text-[11px] border border-gray-100">
                          "Hey, I train morning volumes. Looking for a partner to push load thresholds."
                        </p>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="grid grid-cols-2 gap-3 font-heading">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setSimState('idle')}
                        className="border border-[#DADADA] text-xs font-bold text-[#111111] h-[46px] rounded-[8px]"
                      >
                        Reset Queue
                      </Button>
                      <Button
                        variant="dark"
                        size="sm"
                        onClick={() => alert(`Connect request logged to ${simResult.name}`)}
                        className="text-xs font-bold bg-[#111111] text-white flex items-center justify-center space-x-1 h-[46px] rounded-[8px]"
                      >
                        <MessageSquare className="h-4 w-4" />
                        <span>Send Connect</span>
                      </Button>
                    </div>
                  </div>
                )}

              </div>

              {/* Simulator Footer */}
              <div className="border-t border-gray-100 pt-4 mt-4 text-[9px] text-gray-400 font-sans flex justify-between items-center">
                <span className="flex items-center">
                  <span className="h-2 w-2 rounded-full bg-emerald-500 mr-1.5 animate-pulse" />
                  Active matching queue sync
                </span>
                <span>Active local nodes: 1,840</span>
              </div>
            </div>
          </div>
          
        </div>
      </section>

      {/* 3. AFTER HERO: STATS STRIP */}
      <section className="border-b border-[#DADADA] py-16 bg-white select-none">
        <div className="mx-auto max-w-7xl px-8 lg:px-16 flex flex-col justify-between items-center gap-12 md:flex-row text-center md:text-left">
          {[
            { num: '50K+', label: 'Fitness Members' },
            { num: '500+', label: 'Verified Gyms' },
            { num: '2,000+', label: 'Certified Trainers' },
            { num: '1 Million+', label: 'Successful Workouts' }
          ].map((stat, i) => (
            <React.Fragment key={i}>
              <div className="flex-grow space-y-1 px-4">
                <h3 className="text-5xl font-black tracking-tighter font-heading text-[#111111] lg:text-6xl uppercase">
                  {stat.num}
                </h3>
                <p className="text-[10px] font-extrabold uppercase tracking-widest text-[#555555]">
                  {stat.label}
                </p>
              </div>
              {i < 3 && <div className="hidden md:block text-2xl text-[#C6FF3D] font-extrabold select-none font-mono">/</div>}
            </React.Fragment>
          ))}
        </div>
      </section>

      {/* 4. WHY LIFTLINK: EDITORIAL GRID SECTION */}
      <section id="features" className="py-24 lg:py-36 bg-white border-b border-[#DADADA]">
        <div className="mx-auto max-w-7xl px-8 lg:px-16 grid grid-cols-1 gap-16 lg:grid-cols-12 items-start">
          
          {/* Left Column (Huge Title) */}
          <div className="lg:col-span-5 text-left space-y-4">
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-gray-400 font-mono">01 / CAPABILITIES</span>
            <h2 className="text-6xl font-black tracking-tighter text-[#111111] uppercase leading-[0.85] sm:text-7xl lg:text-8xl font-heading">
              WHY<br />
              LIFTLINK
            </h2>
            <div className="h-[2px] w-12 bg-[#111111] my-4" />
            <p className="text-sm text-[#555555] font-sans leading-relaxed max-w-sm pt-2">
              Every detail is engineered to address the disconnect in modern fitness routines, bringing automation, security, and true community into one unified dashboard.
            </p>
          </div>

          {/* Right Column (4 Premium blocks) */}
          <div className="lg:col-span-7 grid grid-cols-1 gap-8 sm:grid-cols-2">
            {[
              { id: 'feat-1', icon: <Sparkles className="h-5 w-5" />, title: 'AI Matching', desc: 'Queries proximity matrices to hook you with workout partners matching your metrics and targets.' },
              { id: 'feat-2', icon: <ShieldCheck className="h-5 w-5" />, title: 'Verified Gyms', desc: 'Platform listing reviews audit security, cleanliness, and QR code access codes.' },
              { id: 'feat-3', icon: <Award className="h-5 w-5" />, title: 'Certified Trainers', desc: 'Credentials verified by administrative audits to ensure valid education and certifications.' },
              { id: 'feat-4', icon: <Users className="h-5 w-5" />, title: 'Community', desc: 'Sync workout logs, compete on regional streaks, and comment on trending milestones.' }
            ].map((block) => (
              <div key={block.id} className="border border-[#DADADA] bg-[#F9F9F9]/20 rounded-[20px] p-8 space-y-5 text-left hover:border-[#111111] hover:border-t-4 hover:border-t-[#C6FF3D] transition-all hover:bg-white duration-300">
                <div className="border border-[#111111] p-3 bg-[#C6FF3D] text-[#111111] w-fit rounded-[8px]">
                  {block.icon}
                </div>
                <div className="space-y-2">
                  <h4 className="text-lg font-bold tracking-wider font-heading text-[#111111] uppercase">{block.title}</h4>
                  <p className="text-xs text-[#555555] font-sans leading-relaxed">
                    {block.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 5. IMMERSIVE SECTION (Full-width Cinematic section with dark overlay) */}
      <section className="relative w-full h-[580px] bg-black overflow-hidden flex items-center justify-center text-center">
        {/* Background Image with Black & White overlay */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-35 grayscale contrast-125 scale-105"
          style={{ backgroundImage: `url('https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=1920&q=80')` }}
        />
        
        {/* Text overlay */}
        <div className="relative z-10 max-w-4xl px-8 space-y-6">
          <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#C6FF3D] font-mono">PHILOSOPHY</span>
          <h2 className="text-5xl font-black tracking-tighter text-white uppercase leading-[0.95] sm:text-7xl lg:text-8xl font-heading">
            YOUR STRONGEST WORKOUT<br />
            BEGINS WITH THE <span className="text-[#C6FF3D]">RIGHT PARTNER.</span>
          </h2>
          <div className="mx-auto h-[1px] w-24 bg-white/20 my-6" />
          <p className="text-xs font-extrabold uppercase tracking-widest text-gray-400 font-mono">
            LIFTLINK EDITORIAL &bull; EST. 2026
          </p>
        </div>
      </section>

      {/* 6. HOW IT WORKS */}
      <section id="about" className="py-24 lg:py-36 bg-white border-b border-[#DADADA]">
        <div className="mx-auto max-w-7xl px-8 lg:px-16 space-y-16">
          
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-gray-400 font-mono">02 / INTERFACE</span>
            <h2 className="text-5xl font-extrabold tracking-tight text-[#111111] uppercase font-heading sm:text-6xl">
              HOW IT WORKS
            </h2>
            <p className="text-sm text-[#555555] font-sans">
              Three streamlined steps to deploy your personalized fitness routine.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {[
              { id: 'step-1', icon: <Users className="h-6 w-6" />, title: 'Create Profile', desc: 'Input training schedules, local gyms, and target strength stats securely.' },
              { id: 'step-2', icon: <Compass className="h-6 w-6" />, title: 'Find Your Match', desc: 'Gemini AI scans local network nodes to match target training splits.' },
              { id: 'step-3', icon: <LogoIcon className="h-6 w-6" />, title: 'Train Together', desc: 'Scan terminal QR codes, sync workout logs, and log milestones.' }
            ].map((step) => (
              <div key={step.id} className="border border-[#DADADA] rounded-[24px] p-8 text-left space-y-6 hover:border-[#111111] hover:border-t-4 hover:border-t-[#C6FF3D] transition-all hover:bg-gray-50/50 duration-300">
                <div className="flex justify-between items-start">
                  <div className="border border-[#DADADA] p-3 bg-white w-fit text-[#111111] rounded-[10px] shadow-sm">
                    {step.icon}
                  </div>
                  <span className="text-sm font-extrabold font-mono text-[#C6FF3D]">0{step.id.split('-')[1]}</span>
                </div>
                <div className="space-y-2">
                  <h4 className="text-2xl font-bold tracking-wider font-heading text-[#111111] uppercase">{step.title}</h4>
                  <p className="text-xs text-[#555555] font-sans leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 7. EXPLORE REGISTRY CARDS WITH CINEMATIC IMAGERY */}
      <section id="explore" className="py-24 lg:py-36 bg-white border-b border-[#DADADA]">
        <div className="mx-auto max-w-7xl px-8 lg:px-16 space-y-16">
          
          <div className="flex flex-col justify-between items-start gap-4 sm:flex-row sm:items-end border-b border-gray-100 pb-6">
            <div className="text-left space-y-2">
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-gray-400 font-mono">03 / REGISTRY</span>
              <h2 className="text-5xl font-extrabold tracking-tight text-[#111111] uppercase font-heading sm:text-6xl">
                OUR ECOSYSTEM
              </h2>
            </div>
            <p className="text-sm text-[#555555] font-sans max-w-xs text-left">
              Browse trusted networks of verified spaces and fitness specialists in your vicinity.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            
            {/* Gyms Card */}
            <div className="group relative h-[400px] rounded-[24px] overflow-hidden border border-[#DADADA] bg-black text-white hover:border-[#C6FF3D] transition-all duration-300 animate-fade-in">
              <div 
                className="absolute inset-0 bg-cover bg-center opacity-65 group-hover:scale-105 transition-transform duration-500"
                style={{ backgroundImage: `url('https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&w=800&q=80')` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-left space-y-2">
                <span className="text-[9px] font-mono uppercase bg-[#C6FF3D] text-[#111111] px-2.5 py-0.5 rounded-[4px] font-bold">500+ Hubs</span>
                <h4 className="text-3xl font-extrabold tracking-wider font-heading uppercase text-white">Find Gym</h4>
                <p className="text-[11px] text-gray-300 font-sans leading-relaxed">
                  Enter audited spaces with secure slots and scan check-ins.
                </p>
              </div>
            </div>

            {/* Trainers Card */}
            <div className="group relative h-[400px] rounded-[24px] overflow-hidden border border-[#DADADA] bg-black text-white hover:border-[#C6FF3D] transition-all duration-300 animate-fade-in">
              <div 
                className="absolute inset-0 bg-cover bg-center opacity-65 group-hover:scale-105 transition-transform duration-500"
                style={{ backgroundImage: `url('https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=800&q=80')` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-left space-y-2">
                <span className="text-[9px] font-mono uppercase bg-[#C6FF3D] text-[#111111] px-2.5 py-0.5 rounded-[4px] font-bold">2000+ Coaches</span>
                <h4 className="text-3xl font-extrabold tracking-wider font-heading uppercase text-white">Find Trainer</h4>
                <p className="text-[11px] text-gray-300 font-sans leading-relaxed">
                  Personal coaches with audited background certificates and real client reviews.
                </p>
              </div>
            </div>

            {/* Community Card */}
            <div className="group relative h-[400px] rounded-[24px] overflow-hidden border border-[#DADADA] bg-black text-white hover:border-[#C6FF3D] transition-all duration-300 animate-fade-in">
              <div 
                className="absolute inset-0 bg-cover bg-center opacity-65 group-hover:scale-105 transition-transform duration-500"
                style={{ backgroundImage: `url('https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&w=800&q=80')` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-left space-y-2">
                <span className="text-[9px] font-mono uppercase bg-[#C6FF3D] text-[#111111] px-2.5 py-0.5 rounded-[4px] font-bold">Live Feed</span>
                <h4 className="text-3xl font-extrabold tracking-wider font-heading uppercase text-white">Community</h4>
                <p className="text-[11px] text-gray-300 font-sans leading-relaxed">
                  Join workout partner pools, comments, and regional streak boards.
                </p>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 8. TESTIMONIALS: EDITORIAL LAYOUT */}
      <section className="py-24 lg:py-36 bg-[#F9F9F9] border-b border-[#DADADA]">
        <div className="mx-auto max-w-4xl px-8 text-center space-y-8">
          <span className="text-[10px] font-extrabold uppercase tracking-widest text-gray-400 font-mono">04 / EXPERIENCE</span>
          
          <h3 className="text-3xl font-light font-sans text-[#111111] leading-relaxed max-w-3xl mx-auto italic">
            "LiftLink transformed how I train. The AI partner matching paired me with someone at my exact strength level, keeping me accountable every single session."
          </h3>

          <div className="flex flex-col items-center justify-center space-y-3">
            <div className="h-12 w-12 overflow-hidden rounded-full border border-[#111111]">
              <img 
                src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=128&h=128&q=80" 
                alt="Marcus Aurelius portrait"
                className="h-full w-full object-cover" 
              />
            </div>
            <div>
              <span className="text-xs font-bold text-[#111111] block uppercase tracking-wider">Marcus Aurelius</span>
              <span className="text-[9px] text-gray-500 font-mono uppercase tracking-widest mt-0.5 block">Powerlifter & Member</span>
            </div>
          </div>
        </div>
      </section>

      {/* 9. FINAL CTA (WHITE BACKDROP WITH GLOW ACCENT) */}
      <section className="py-28 lg:py-40 bg-white relative overflow-hidden text-center">
        {/* Subtle accent color blur in background */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[420px] h-[420px] bg-[#C6FF3D] rounded-full filter blur-[150px] opacity-20 pointer-events-none" />

        <div className="relative z-10 max-w-4xl mx-auto px-8 space-y-10">
          <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#555555] font-mono">DEPLOY PLATFORM</span>
          <h2 className="text-6xl font-black tracking-tighter text-[#111111] uppercase leading-[0.85] sm:text-8xl font-heading">
            JOIN INDIA'S FASTEST-GROWING<br />
            <span className="text-[#C6FF3D] bg-[#111111] px-4 py-1.5 inline-block rounded-[12px] tracking-tight mt-2 select-all">FITNESS ECOSYSTEM.</span>
          </h2>
          <p className="text-sm text-[#555555] max-w-md mx-auto font-sans leading-relaxed">
            Record splits, match proximity nodes, verify credentials, and hit target metrics with workout partners.
          </p>
          <div className="pt-4 font-heading">
            <Link to="/signup">
              <Button variant="primary" size="lg" className="h-[58px] rounded-[8px] px-12 text-sm tracking-widest bg-[#111111] text-white hover:bg-black border border-[#111111] shadow-md hover:shadow-lg transition-shadow uppercase font-bold">
                GET STARTED
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* 10. MINIMAL LUXURY FOOTER */}
      <footer className="py-14 bg-white border-t border-[#DADADA] font-sans">
        <div className="mx-auto max-w-7xl px-8 lg:px-16 flex flex-col justify-between items-center gap-6 sm:flex-row text-xs">
          <div className="flex items-center space-x-2.5">
            <div className="flex h-7 w-7 items-center justify-center border border-[#111111] bg-[#C6FF3D] text-[#111111] rounded-[4px]">
              <LogoIcon className="h-4 w-4" />
            </div>
            <span className="font-heading tracking-widest text-lg pt-0.5">LIFT<span className="text-[#111111]">LINK</span></span>
          </div>
          <p className="text-[9px] font-extrabold uppercase tracking-widest text-gray-400">
            &copy; {new Date().getFullYear()} LIFT LINK platform command matrix. ALL RIGHTS RESERVED.
          </p>
          <div className="flex space-x-6 font-bold uppercase tracking-wider text-[#555555]">
            <a href="#" className="hover:text-[#111111]">Privacy</a>
            <a href="#" className="hover:text-[#111111]">Terms</a>
            <a href="#" className="hover:text-[#111111]">Telemetry</a>
          </div>
        </div>
      </footer>

    </div>
  );
};

export default LandingPage;