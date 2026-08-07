import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Sparkles, 
  ArrowRight, 
  Target, 
  Eye, 
  ShieldCheck, 
  TrendingUp, 
  HeartHandshake, 
  Zap, 
  Building2, 
  Users, 
  Calendar,
  Compass,
  Milestone,
  CheckCircle2,
  Award
} from 'lucide-react';
import { Button } from '../../components/common';

export default function AboutPage() {
  const coreValues = [
    {
      icon: <ShieldCheck className="h-5 w-5 text-[#FF6B35]" />,
      title: "Verified Integrity",
      description: "Every gym facility, trainer profile, and credential undergoes strict auditing before verification badges are issued."
    },
    {
      icon: <HeartHandshake className="h-5 w-5 text-[#2563EB]" />,
      title: "Radical Connection",
      description: "We design software to connect people in the real world, eliminating isolation from modern strength training."
    },
    {
      icon: <TrendingUp className="h-5 w-5 text-[#FF6B35]" />,
      title: "Continuous Progress",
      description: "From performance tracking to personalized planner routines, our toolsets are built to measure athletic growth."
    },
    {
      icon: <Users className="h-5 w-5 text-[#2563EB]" />,
      title: "Inclusivity First",
      description: "Supporting fitness journeys across all skill tiers—from powerlifters to recovery-focused physical training."
    }
  ];

  const features = [
    {
      icon: <Zap className="h-6 w-6 text-[#FF6B35]" />,
      title: "AI-Driven Partner Matching",
      description: "Sophisticated telemetry engine matches you with local workout partners based on lifts, frequency, and fitness goals."
    },
    {
      icon: <Building2 className="h-6 w-6 text-[#2563EB]" />,
      title: "Verified Gym Networks",
      description: "Browse premium, audited gym facilities with high-fidelity reviews and digital check-ins."
    },
    {
      icon: <Users className="h-6 w-6 text-[#FF6B35]" />,
      title: "Pro Coaching Marketplace",
      description: "Hire certified personal trainers and coaches to guide your programming, form execution, and dietary schedules."
    },
    {
      icon: <Calendar className="h-6 w-6 text-[#2563EB]" />,
      title: "Structured Workout Planner",
      description: "Plan, schedule, and archive your routines. Share schedules directly with partners to sync gym visits."
    }
  ];

  const roadmapItems = [
    {
      period: "Q3 2026",
      title: "Mobile App Beta Release",
      description: "Launching native iOS and Android apps with offline workout tracking, real-time push matching, and geolocation map pins."
    },
    {
      period: "Q4 2026",
      title: "AI Workout Generation Engine",
      description: "Deploying deep-learning custom models to generate workout routines calibrated by historical performance."
    },
    {
      period: "Q1 2027",
      title: "National Gym Pass Integration",
      description: "Consolidating gym check-ins into a unified multi-gym pass system, allowing flexible entries across partner facilities."
    },
    {
      period: "Q2 2027",
      title: "Global Athletic Challenges",
      description: "Introducing community-wide fitness challenges with physical merchandise rewards and verified digital badges."
    }
  ];

  const statistics = [
    { value: "50K+", label: "Active Partner Matches" },
    { value: "450+", label: "Verified Partner Gyms" },
    { value: "1.2K+", label: "Certified Personal Coaches" },
    { value: "98%", label: "Connection Satisfaction" }
  ];

  return (
    <div className="bg-[#FFFFFF] text-[#242428] font-sans selection:bg-[#FF6B35] selection:text-[#242428] min-h-screen relative overflow-hidden">
      
      {/* Immersive radial glows */}
      <div className="absolute top-20 left-1/4 -translate-x-1/2 w-[500px] h-[500px] bg-[#FF6B35] rounded-full filter blur-[150px] opacity-10 pointer-events-none" />
      <div className="absolute top-[40%] right-1/4 translate-x-1/2 w-[450px] h-[450px] bg-[#2563EB] rounded-full filter blur-[160px] opacity-5 pointer-events-none" />
      <div className="absolute bottom-20 left-1/3 w-[600px] h-[600px] bg-[#FF6B35] rounded-full filter blur-[180px] opacity-[0.07] pointer-events-none" />

      {/* 1. HERO SECTION */}
      <section className="relative pt-24 pb-16 md:pt-32 md:pb-24">
        <div className="max-w-4xl mx-auto px-6 text-center space-y-8">
          <div className="inline-flex items-center space-x-2 bg-white border border-[#E5E5E5] rounded-full px-4 py-1.5 shadow-sm">
            <Sparkles className="h-4 w-4 text-[#FF6B35]" />
            <span className="font-mono text-[10px] font-extrabold uppercase tracking-widest text-[#242428]">
              About LiftLink
            </span>
          </div>

          <h1 className="text-5xl md:text-6xl font-black uppercase tracking-tight font-heading leading-[1.05] text-[#242428]">
            We believe fitness should be <br className="hidden md:block"/>
            <span className="text-[#FF6B35]">Collaborative</span>, not solitary.
          </h1>

          <p className="text-base text-gray-500 font-medium max-w-xl mx-auto leading-relaxed">
            LiftLink is the complete infrastructure connecting athletes, gyms, and coaches to foster genuine physical accountability.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link to="/signup">
              <Button className="w-full sm:w-auto bg-[#FF6B35] hover:bg-[#FF6B35]/90 text-white border border-[#FF6B35] font-heading text-xs font-bold uppercase tracking-wider h-11 px-8 rounded-[8px] transition-all shadow-sm">
                Get Started Free
              </Button>
            </Link>
            <Link to="/gyms">
              <Button variant="outline" className="w-full sm:w-auto bg-white hover:bg-gray-50 text-[#242428] border border-[#E5E5E5] font-heading text-xs font-bold uppercase tracking-wider h-11 px-8 rounded-[8px] transition-all shadow-sm">
                Explore Partner Gyms
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* 2. OUR STORY SECTION */}
      <section className="py-16 md:py-24 border-t border-b border-[#E5E5E5] bg-white relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            
            {/* Story Text */}
            <div className="space-y-6">
              <div className="inline-flex items-center space-x-1.5 text-xs font-bold uppercase tracking-widest text-[#FF6B35]">
                <Milestone className="h-4 w-4" />
                <span>Our Origin</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tight font-heading text-[#242428]">
                Born out of a simple frustration: walking into a new gym and lifting alone.
              </h2>
              <p className="text-sm text-gray-500 leading-relaxed font-sans">
                Founded in 2026, LiftLink was born out of a realization that although gym memberships were skyrocketing, the feeling of gym isolation was at an all-time high. Finding a dedicated workout partner who shares your schedule, lifting goals, and intensity remained incredibly difficult.
              </p>
              <p className="text-sm text-gray-500 leading-relaxed font-sans">
                We set out to build a platform that turns fitness from an individual chore into a structured, collaborative social experience. By connecting athletes with validated peers, verified gyms, and certified trainers, we bridge the gap between consistency and isolation.
              </p>

              {/* Quote Component */}
              <div className="border-l-4 border-[#2563EB] pl-5 py-2 my-6 bg-gray-50/50 rounded-r-[8px]">
                <p className="text-sm italic font-medium text-gray-700 leading-relaxed">
                  "LiftLink isn't just about logging sets. It is about creating the real-world athletic connections that keep you showing up."
                </p>
                <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400 mt-2">
                  — Rohan Gupta, CEO & Founder
                </p>
              </div>
            </div>

            {/* Premium Interactive Mockup / Visual Card */}
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-[#FF6B35]/10 to-[#2563EB]/10 rounded-[24px] filter blur-xl opacity-80" />
              <div className="relative border border-[#E5E5E5] bg-white rounded-[24px] p-8 shadow-xl overflow-hidden space-y-6">
                
                {/* Visual Header */}
                <div className="flex items-center justify-between border-b border-gray-100 pb-4">
                  <div className="flex items-center space-x-3">
                    <div className="h-10 w-10 rounded-full bg-gradient-to-tr from-[#FF6B35] to-[#FF7E47] flex items-center justify-center text-white font-bold text-sm">
                      LL
                    </div>
                    <div>
                      <h4 className="text-sm font-bold uppercase tracking-wider text-[#242428]">Platform Architecture</h4>
                      <p className="text-[10px] font-semibold text-gray-400">Verifiably matching local athletes</p>
                    </div>
                  </div>
                  <span className="text-[10px] font-mono font-extrabold uppercase tracking-widest text-[#2563EB] bg-[#2563EB]/5 border border-[#2563EB]/25 px-2.5 py-1 rounded-full">
                    Active Node
                  </span>
                </div>

                {/* Match Card Simulation */}
                <div className="border border-[#E5E5E5] rounded-[16px] p-5 space-y-4 shadow-sm hover:border-black transition-colors duration-300">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2.5">
                      <div className="h-2 w-2 rounded-full bg-[#FF6B35] animate-ping" />
                      <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400">Match recommendation</span>
                    </div>
                    <span className="text-xs font-mono font-bold text-[#FF6B35]">98% Compatibility</span>
                  </div>
                  
                  <div className="flex justify-between items-end">
                    <div>
                      <h5 className="text-base font-bold text-[#242428]">Karan Malhotra, 26</h5>
                      <p className="text-[11px] text-gray-500 font-medium">Gold's Gym — Downtown</p>
                    </div>
                    <span className="text-[9.5px] font-bold uppercase tracking-widest text-white bg-[#242428] px-3 py-1 rounded-[6px]">
                      Strength Split
                    </span>
                  </div>
                </div>

                {/* Quick stats grid inside the mockup */}
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div className="border border-gray-100 rounded-[12px] p-3 bg-gray-50/50">
                    <p className="text-lg font-bold font-mono text-[#FF6B35]">180kg</p>
                    <p className="text-[9px] font-bold uppercase tracking-wider text-gray-400">Deadlift Max</p>
                  </div>
                  <div className="border border-gray-100 rounded-[12px] p-3 bg-gray-50/50">
                    <p className="text-lg font-bold font-mono text-[#2563EB]">4x</p>
                    <p className="text-[9px] font-bold uppercase tracking-wider text-gray-400">Weekly Frequency</p>
                  </div>
                  <div className="border border-gray-100 rounded-[12px] p-3 bg-gray-50/50">
                    <p className="text-lg font-bold font-mono text-[#242428]">19:00</p>
                    <p className="text-[9px] font-bold uppercase tracking-wider text-gray-400">Workout Time</p>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3 & 4. MISSION & VISION GRIDS */}
      <section className="py-16 md:py-24 max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Mission Card */}
          <div className="border border-[#E5E5E5] bg-white rounded-[24px] p-8 md:p-12 shadow-md hover:shadow-lg transition-all duration-300 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="h-12 w-12 border border-[#E5E5E5] bg-[#FF6B35]/5 text-[#FF6B35] rounded-[12px] flex items-center justify-center">
                <Target className="h-6 w-6" />
              </div>
              <h3 className="text-2xl md:text-3xl font-black uppercase tracking-tight font-heading text-[#242428]">
                Our Mission
              </h3>
              <p className="text-sm text-gray-500 leading-relaxed font-sans">
                To build digital and real-world infrastructure that removes social friction from lifting. We aim to enable every single athlete—regardless of their skill level—to discover dedicated training partners and certified coaches, ensuring consistency, safety, and physical progression.
              </p>
            </div>
            <div className="h-1 bg-gradient-to-r from-[#FF6B35] to-[#FF7E47] w-full rounded-full" />
          </div>

          {/* Vision Card */}
          <div className="border border-[#E5E5E5] bg-white rounded-[24px] p-8 md:p-12 shadow-md hover:shadow-lg transition-all duration-300 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="h-12 w-12 border border-[#E5E5E5] bg-[#2563EB]/5 text-[#2563EB] rounded-[12px] flex items-center justify-center">
                <Eye className="h-6 w-6" />
              </div>
              <h3 className="text-2xl md:text-3xl font-black uppercase tracking-tight font-heading text-[#242428]">
                Our Vision
              </h3>
              <p className="text-sm text-gray-500 leading-relaxed font-sans">
                To standardize the global network of gym check-ins, coach assignments, and peer motivation. We envision a future where entering a gym anywhere in the world instantly plugs you into a local supportive ecosystem, turning gym floors into cooperative communities.
              </p>
            </div>
            <div className="h-1 bg-gradient-to-r from-[#2563EB] to-[#60A5FA] w-full rounded-full" />
          </div>

        </div>
      </section>

      {/* 5. CORE VALUES SECTION */}
      <section className="py-16 md:py-24 border-t border-[#E5E5E5] bg-white">
        <div className="max-w-7xl mx-auto px-6 space-y-16">
          <div className="text-center space-y-3">
            <div className="inline-flex items-center space-x-1.5 text-xs font-bold uppercase tracking-widest text-[#FF6B35]">
              <Award className="h-4 w-4" />
              <span>Core Principles</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tight font-heading text-[#242428]">
              The foundations guiding our execution
            </h2>
            <p className="text-xs text-gray-500 font-medium max-w-sm mx-auto leading-relaxed">
              We focus on building functional tools that bring direct utility to the gym floor.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {coreValues.map((value, i) => (
              <div key={i} className="border border-gray-100 bg-[#F7F7FA] rounded-[20px] p-6 shadow-sm hover:border-[#242428] transition-all duration-300 flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <div className="p-2.5 bg-white border border-[#E5E5E5] w-fit rounded-[8px] shadow-sm">
                    {value.icon}
                  </div>
                  <h4 className="text-base font-bold tracking-wider font-heading text-[#242428] uppercase">
                    {value.title}
                  </h4>
                  <p className="text-[11px] text-gray-500 font-sans leading-relaxed">
                    {value.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. WHY LIFTLINK SECTION */}
      <section className="py-16 md:py-24 bg-[#F7F7FA] border-t border-b border-[#E5E5E5]">
        <div className="max-w-7xl mx-auto px-6 space-y-16">
          <div className="text-center space-y-3">
            <span className="text-[10px] font-mono font-extrabold uppercase tracking-widest text-[#2563EB] bg-[#2563EB]/5 border border-[#2563EB]/25 px-3 py-1 rounded-full">
              Platform Features
            </span>
            <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tight font-heading text-[#242428] pt-2">
              Why athletes and owners choose LiftLink
            </h2>
            <p className="text-xs text-gray-500 font-medium max-w-md mx-auto leading-relaxed">
              An all-in-one ecosystem connecting athletic matchmaking, gym schedules, and fitness analytics.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {features.map((feature, i) => (
              <div 
                key={i} 
                className="border border-[#E5E5E5] bg-white rounded-[24px] p-8 shadow-sm hover:shadow-md hover:border-black transition-all duration-300 flex items-start space-x-6"
              >
                <div className="border border-[#E5E5E5] p-3 bg-gray-50 rounded-[12px] shadow-sm shrink-0">
                  {feature.icon}
                </div>
                <div className="space-y-2">
                  <h4 className="text-lg font-bold tracking-wider font-heading text-[#242428] uppercase">
                    {feature.title}
                  </h4>
                  <p className="text-xs text-gray-500 font-sans leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. STATISTICS SECTION */}
      <section className="py-16 md:py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="border border-[#E5E5E5] bg-[#242428] text-white rounded-[32px] p-8 md:p-16 relative overflow-hidden shadow-2xl">
            {/* Background design accents */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-[#FF6B35] rounded-full filter blur-[150px] opacity-10 pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#2563EB] rounded-full filter blur-[150px] opacity-10 pointer-events-none" />

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 relative z-10 text-center">
              {statistics.map((stat, i) => (
                <div key={i} className="space-y-2.5">
                  <p className="text-4xl md:text-5xl lg:text-6xl font-black font-heading text-[#FF6B35] tracking-tight">
                    {stat.value}
                  </p>
                  <div className="w-8 h-0.5 bg-white/20 mx-auto" />
                  <p className="text-[10px] md:text-xs font-bold uppercase tracking-widest text-gray-400">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. FUTURE ROADMAP SECTION */}
      <section className="py-16 md:py-24 border-t border-[#E5E5E5] bg-[#F7F7FA]">
        <div className="max-w-7xl mx-auto px-6 space-y-16">
          
          <div className="text-center space-y-3">
            <div className="inline-flex items-center space-x-1.5 text-xs font-bold uppercase tracking-widest text-[#2563EB]">
              <Compass className="h-4 w-4" />
              <span>Project Growth</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tight font-heading text-[#242428]">
              The Future Roadmap
            </h2>
            <p className="text-xs text-gray-500 font-medium max-w-sm mx-auto leading-relaxed">
              Explore our scheduled timeline for product updates, technology milestones, and global rollouts.
            </p>
          </div>

          {/* Interactive Steps Roadmap */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 relative">
            {roadmapItems.map((item, i) => (
              <div 
                key={i} 
                className="border border-[#E5E5E5] bg-white rounded-[24px] p-6 shadow-sm hover:border-black transition-all duration-300 flex flex-col justify-between h-64 relative overflow-hidden"
              >
                {/* Visual node line */}
                <div className="absolute top-0 right-0 p-4 font-mono text-[9px] font-black text-gray-300 uppercase tracking-widest">
                  STAGE 0{i + 1}
                </div>

                <div className="space-y-4">
                  <span className="text-[10px] font-mono font-extrabold uppercase tracking-widest text-[#FF6B35] bg-[#FF6B35]/5 border border-[#FF6B35]/25 px-2.5 py-1 rounded-full w-fit block">
                    {item.period}
                  </span>
                  
                  <div className="space-y-1.5">
                    <h4 className="text-base font-bold tracking-wider font-heading text-[#242428] uppercase">
                      {item.title}
                    </h4>
                    <p className="text-[10px] text-gray-500 font-sans leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-1 text-[9px] font-bold uppercase tracking-widest text-gray-400">
                  <CheckCircle2 className="h-3.5 w-3.5 text-gray-300" />
                  <span>Scheduled</span>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 9. CTA SECTION */}
      <section className="py-16 md:py-24 bg-white border-t border-[#E5E5E5]">
        <div className="max-w-4xl mx-auto px-6 text-center space-y-8">
          <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tight font-heading leading-none text-[#242428]">
            Ready to transform your <br />
            gym routine<span className="text-[#FF6B35]">?</span>
          </h2>
          <p className="text-sm text-gray-500 font-medium max-w-lg mx-auto leading-relaxed">
            Create a secure account on LiftLink today to connect with local workout partners, schedule workouts, and browse top-rated local gyms.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link to="/signup">
              <Button className="w-full sm:w-auto bg-[#FF6B35] hover:bg-[#FF6B35]/90 text-white font-heading text-xs font-bold uppercase tracking-wider h-11 px-8 rounded-[8px] transition-all shadow-sm">
                Get Started Free
              </Button>
            </Link>
            <Link to="/gyms">
              <Button variant="outline" className="w-full sm:w-auto bg-white hover:bg-gray-50 text-[#242428] border border-[#E5E5E5] font-heading text-xs font-bold uppercase tracking-wider h-11 px-8 rounded-[8px] transition-all shadow-sm flex items-center justify-center space-x-1.5">
                <span>Browse Partner Gyms</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}