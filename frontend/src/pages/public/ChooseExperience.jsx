import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Dumbbell, Building2, ShieldAlert, Sparkles, ArrowRight } from 'lucide-react';
import { Button } from '../../components/common';

export const ChooseExperience = () => {
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  // If already authenticated, redirect to user's portal dashboard
  useEffect(() => {
    if (isAuthenticated && user) {
      if (user.role === 'admin') {
        navigate('/admin/dashboard', { replace: true });
      } else if (user.role === 'gymOwner' || user.role === 'gym-owner') {
        navigate('/owner/dashboard', { replace: true });
      } else {
        navigate('/user/dashboard', { replace: true });
      }
    }
  }, [isAuthenticated, user, navigate]);

  const handleSelectRole = (authUrl) => {
    navigate(authUrl);
  };

  const roles = [
    {
      id: 'user',
      title: 'Workout Partner App',
      description: 'Connect with local partners, book verified gym passes, monitor fitness metrics, and schedule workout planners.',
      icon: <Dumbbell className="h-6 w-6 text-lift-dark" />,
      authUrl: '/user/login',
      color: 'hover:border-lift-accent hover:shadow-lift-accent/10',
    },
    {
      id: 'gym-owner',
      title: 'Gym Owner Workspace',
      description: 'Manage gym memberships, list products, track daily check-in attendance, monitor reviews, and view business analytics.',
      icon: <Building2 className="h-6 w-6 text-lift-dark" />,
      authUrl: '/owner/login',
      color: 'hover:border-lift-accent hover:shadow-lift-accent/10',
    },
    {
      id: 'admin',
      title: 'Admin Command Center',
      description: 'Oversee the ecosystem, approve gym owners, handle telemetry reports, manage users, and inspect global analytics.',
      icon: <ShieldAlert className="h-6 w-6 text-lift-dark" />,
      authUrl: '/admin/login',
      color: 'hover:border-lift-accent hover:shadow-lift-accent/10',
    },
  ];

  return (
    <div className="relative flex h-screen w-screen bg-[#FFFFFF] text-[#242428] font-sans selection:bg-[#FF6B35] selection:text-[#242428] overflow-hidden justify-center items-center p-6 select-none">
      
      {/* Immersive radial glows */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-[#FF6B35] rounded-full filter blur-[120px] opacity-15 pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-80 h-80 bg-[#FF6B35] rounded-full filter blur-[120px] opacity-10 pointer-events-none" />

      <div className="relative z-10 max-w-5xl w-full space-y-10 text-center">
        
        {/* Header Title */}
        <div className="space-y-3">
          <div className="inline-flex items-center space-x-1.5 text-[#242428] font-mono text-[9px] font-extrabold uppercase tracking-widest bg-white border border-[#E5E5E5] px-3.5 py-1.5 rounded-full">
            <Sparkles className="h-3.5 w-3.5 text-[#242428] animate-pulse" />
            <span>Telemetry Access point</span>
          </div>
          
          <h2 className="text-4xl sm:text-5xl font-black uppercase font-heading text-[#242428] tracking-tight leading-none">
            Choose Your Experience<span className="text-[#FF6B35]">.</span>
          </h2>
          <p className="text-xs text-gray-500 font-medium max-w-md mx-auto leading-relaxed">
            Select a tailored dashboard portal to access specific toolkits, telemetry commands, and management dashboards.
          </p>
        </div>

        {/* Roles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {roles.map((role) => (
            <div
              key={role.id}
              className={`bg-white border border-[#E5E5E5] rounded-[24px] p-6 shadow-md hover:border-black text-left flex flex-col justify-between h-72 transition-all duration-300 hover:scale-[1.02] cursor-pointer hover:shadow-lg ${role.color}`}
              onClick={() => handleSelectRole(role.authUrl)}
            >
              <div className="space-y-4">
                {/* Icon Wrapper */}
                <div className="border border-[#E5E5E5] p-3 bg-gray-50 text-lift-dark w-fit rounded-[10px] shadow-sm">
                  {role.icon}
                </div>
                
                <div className="space-y-1.5">
                  <h4 className="text-xl font-bold tracking-wider font-heading text-[#242428] uppercase">
                    {role.title}
                  </h4>
                  <p className="text-[11px] text-gray-500 font-sans leading-relaxed">
                    {role.description}
                  </p>
                </div>
              </div>

              {/* Action Button */}
              <Button
                className="w-full bg-[#FF6B35] hover:bg-[#E85C27] text-white border border-[#FF6B35] hover:border-[#E85C27] font-heading text-[9.5px] font-bold uppercase tracking-widest h-9.5 rounded-[6px] transition-colors flex items-center justify-center space-x-1.5 shrink-0"
              >
                <span>Continue</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Button>
            </div>
          ))}
        </div>

      </div>

    </div>
  );
};

export default ChooseExperience;
