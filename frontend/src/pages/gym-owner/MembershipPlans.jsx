import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { 
  Plus, 
  FileText, 
  Users, 
  Check, 
  Trash2, 
  Copy, 
  X, 
  TrendingUp, 
  Activity,
  Award,
  CheckCircle
} from 'lucide-react';
import { Button, Input, Card, Badge } from '../../components/common';

// Custom Checkbox SVG to prevent standard form component browser inconsistencies
const CheckboxField = ({ label, checked, onChange }) => (
  <label className="flex items-center space-x-2.5 text-xs font-bold uppercase tracking-wider text-[#242428] hover:text-[#242428] cursor-pointer">
    <input 
      type="checkbox" 
      checked={checked} 
      onChange={(e) => onChange(e.target.checked)}
      className="h-4.5 w-4.5 border border-[#E5E5E5] rounded-[4px] accent-[#242428] cursor-pointer"
    />
    <span>{label}</span>
  </label>
);

export const MembershipPlans = () => {
  const location = useLocation();
  const [toastMessage, setToastMessage] = useState(null);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  useEffect(() => {
    if (location.state?.openAddPlan) {
      setIsModalOpen(true);
    }
  }, [location.state]);

  // Mock Plans List
  const [plans, setPlans] = useState([
    {
      id: 'p-1',
      name: 'Standard Monthly',
      price: '₹2,500',
      duration: '1 Month',
      features: ['Unlimited Gym Access', 'Personal Locker Included', 'Hydration Station Access'],
      maxMembers: 150,
      status: 'Active',
      enrolled: 42
    },
    {
      id: 'p-2',
      name: 'Quarterly Pro',
      price: '₹6,500',
      duration: '3 Months',
      features: ['Unlimited Gym Access', '1 Session with Personal Trainer', 'Custom Diet Chart', 'Locker Included'],
      maxMembers: 100,
      status: 'Active',
      enrolled: 78
    },
    {
      id: 'p-3',
      name: 'Annual Elite Legacy',
      price: '₹18,000',
      duration: '12 Months',
      features: ['24/7 VIP Gym Access', 'Monthly Trainer Consultation', 'Free Merchandise Kit', 'Sauna & Steam Bath Pass'],
      maxMembers: 50,
      status: 'Active',
      enrolled: 31
    }
  ]);

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Form Fields State
  const [newPlanName, setNewPlanName] = useState('');
  const [newPlanPrice, setNewPlanPrice] = useState('');
  const [newPlanDuration, setNewPlanDuration] = useState('1 Month');
  const [newPlanDesc, setNewPlanDesc] = useState('');
  const [newPlanMaxMembers, setNewPlanMaxMembers] = useState('');
  const [newPlanStatus, setNewPlanStatus] = useState('Active');

  // Benefit Toggles
  const [trainerIncluded, setTrainerIncluded] = useState(false);
  const [dietIncluded, setDietIncluded] = useState(false);
  const [lockerIncluded, setLockerIncluded] = useState(false);
  const [parkingIncluded, setParkingIncluded] = useState(false);

  // Submit Handler for New Plan
  const handleSavePlan = (e) => {
    e.preventDefault();
    if (!newPlanName || !newPlanPrice) {
      showToast("Please fill in Plan Name and Price.");
      return;
    }

    const benefits = ['Unlimited Gym Access'];
    if (trainerIncluded) benefits.push('Personal Trainer');
    if (dietIncluded) benefits.push('Diet Plan');
    if (lockerIncluded) benefits.push('Locker Included');
    if (parkingIncluded) benefits.push('Parking slot');

    const createdPlan = {
      id: `p-${Date.now()}`,
      name: newPlanName,
      price: newPlanPrice,
      duration: newPlanDuration,
      features: benefits,
      maxMembers: newPlanMaxMembers ? parseInt(newPlanMaxMembers) : null,
      status: newPlanStatus,
      enrolled: 0
    };

    setPlans(prev => [createdPlan, ...prev]);
    showToast(`New membership plan "${newPlanName}" created!`);
    
    // Reset States & Close Modal
    setNewPlanName('');
    setNewPlanPrice('');
    setNewPlanDesc('');
    setNewPlanMaxMembers('');
    setTrainerIncluded(false);
    setDietIncluded(false);
    setLockerIncluded(false);
    setParkingIncluded(false);
    setIsModalOpen(false);
  };

  // Plan actions
  const handleDeletePlan = (id) => {
    setPlans(prev => prev.filter(plan => plan.id !== id));
    showToast("Membership plan removed.");
  };

  const handleToggleStatus = (id) => {
    setPlans(prev => prev.map(plan => {
      if (plan.id === id) {
        return { ...plan, status: plan.status === 'Active' ? 'Inactive' : 'Active' };
      }
      return plan;
    }));
    showToast("Plan status updated.");
  };

  const handleDuplicatePlan = (planToCopy) => {
    const duplicated = {
      ...planToCopy,
      id: `p-${Date.now()}`,
      name: `${planToCopy.name} (Copy)`,
      enrolled: 0
    };
    setPlans(prev => [duplicated, ...prev]);
    showToast(`Duplicated plan: ${duplicated.name}`);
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

      
      {/* 1. HEADER & TOP ACTIONS */}
      <div className="flex flex-col justify-between items-start gap-4 border-b border-gray-200 pb-8 sm:flex-row sm:items-center">
        <div className="text-left space-y-1">
          <span className="text-[10px] font-extrabold uppercase tracking-widest text-gray-400 font-mono">Monetization split</span>
          <h1 className="text-6xl font-black tracking-tighter uppercase font-heading leading-none">
            MEMBERSHIP PLANS
          </h1>
          <p className="text-xs text-gray-500 font-medium">
            Create, manage and monitor all membership plans offered by your gym.
          </p>
        </div>
        
        <div className="flex gap-3 font-heading">
          <Button 
            onClick={() => setIsModalOpen(true)}
            className="flex items-center space-x-1.5 bg-[#FF6B35] hover:bg-[#E85C27] text-white border border-[#FF6B35] hover:border-[#E85C27] text-xs font-bold uppercase tracking-wider h-10 px-4.5 rounded-[12px] transition-all duration-300 shadow-sm cursor-pointer whitespace-nowrap"
          >
            <Plus className="h-4 w-4" />
            <span>Create New Plan</span>
          </Button>
          <Button 
            onClick={() => showToast("Exporting plan spreadsheets...")}
            className="flex items-center space-x-1.5 bg-white hover:bg-gray-50 text-[#242428] border border-[#E5E5E5] text-xs font-bold uppercase tracking-wider h-10 px-4.5 rounded-[12px] transition-all duration-300 shadow-sm cursor-pointer whitespace-nowrap"
          >
            <FileText className="h-4 w-4" />
            <span>Export Plans</span>
          </Button>
        </div>
      </div>

      {/* 2. SUMMARY CARDS */}
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {[
          { label: 'Total Active Plans', count: plans.length, sub: 'All splits active', icon: <Award className="h-4 w-4" /> },
          { label: 'Total Enrolled members', count: '1,247', sub: 'Active sync nodes', icon: <Users className="h-4 w-4" /> },
          { label: 'Plan Retention splits', count: '82%', sub: 'Renewal rate', icon: <TrendingUp className="h-4 w-4" /> },
          { label: 'Platform Status', count: 'ONLINE', sub: 'API channels active', icon: <Activity className="h-4 w-4 text-emerald-500" /> }
        ].map((stat, idx) => (
          <div key={idx} className="border border-[#E5E5E5] bg-white rounded-[16px] p-5 text-left transition-all duration-300 hover:-translate-y-1 hover:shadow-md hover:border-[#242428] shadow-sm flex flex-col justify-between">
            <div className="flex justify-between items-center text-gray-400 mb-2">
              <span className="text-[9px] font-extrabold uppercase tracking-widest font-mono text-gray-500">{stat.label}</span>
              <div className="p-2 bg-[#FF6B35]/10 border border-[#FF6B35]/20 text-[#FF6B35] rounded-[8px] flex items-center justify-center">
                {stat.icon}
              </div>
            </div>
            <h3 className="text-3xl font-black font-heading text-[#242428] tracking-wide">{stat.count}</h3>
            <span className="text-[10px] text-gray-400 font-mono block mt-1">{stat.sub}</span>
          </div>
        ))}
      </div>

      {/* 3. PLAN PERFORMANCE (Analytics Highlights) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
        {[
          { title: "Most Popular Plan", value: "Quarterly Pro", desc: "428 active contracts & 35% of share" },
          { title: "Highest Revenue Plan", value: "Annual Legacy", desc: "Yields ₹7.7L total volume billing" },
          { title: "Renewal Rate Target", value: "82% Retention", desc: "Goal: 85% before next billing cycle" }
        ].map((item, idx) => (
          <Card key={idx} className="bg-white border border-[#E5E5E5] rounded-[16px] p-5 flex flex-col justify-between shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md hover:border-[#242428]">
            <div>
              <span className="text-[9px] font-extrabold uppercase tracking-widest text-gray-400 font-mono">{item.title}</span>
              <h4 className="text-2xl font-bold font-heading uppercase text-[#242428] mt-1">{item.value}</h4>
            </div>
            <p className="text-[10px] text-gray-400 font-mono uppercase tracking-wider mt-3">{item.desc}</p>
          </Card>
        ))}
      </div>

      {/* 4. PLANS LIST (Grid of Cards) */}
      <div className="space-y-6 text-left">
        <h3 className="text-2xl font-bold font-heading uppercase text-[#242428]">Active Offering Grid</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 lg:gap-8 items-stretch">
          {plans.map((plan) => (
            <div 
              key={plan.id}
              className={`border rounded-[20px] p-6 sm:p-7 text-left flex flex-col justify-between h-full shadow-sm relative transition-all duration-300 hover:-translate-y-1 hover:shadow-md ${
                plan.status === 'Active' 
                  ? 'border-[#E5E5E5] bg-white hover:border-[#242428]' 
                  : 'border-dashed border-gray-200 bg-gray-50/50 opacity-60'
              }`}
            >
              {/* Badge & Name row */}
              <div className="flex-1 flex flex-col">
                <div className="flex justify-between items-center mb-4 pb-1">
                  <Badge 
                    variant={plan.status === 'Active' ? 'accent' : 'outline'}
                    className={`text-[9px] uppercase tracking-widest font-mono font-bold px-2.5 py-1 rounded-[6px] ${
                      plan.status === 'Active' ? 'bg-[#FF6B35] text-white border-transparent' : 'text-gray-400 bg-gray-100 border-gray-200'
                    }`}
                  >
                    {plan.status}
                  </Badge>
                  <span className="text-[10px] font-mono font-bold text-gray-500 bg-gray-100 px-2.5 py-1 rounded-[6px]">{plan.enrolled} Enrolled</span>
                </div>
                
                <h4 className="text-2xl font-black font-heading tracking-wide uppercase text-[#242428] leading-tight mb-1">{plan.name}</h4>
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-gray-400 font-mono block mb-4">Duration: {plan.duration}</span>
                
                {/* Benefits lists */}
                <div className="my-3 flex-1">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400 font-mono mb-2.5">Features Included:</p>
                  <ul className="space-y-2.5 text-xs font-sans text-[#555555]">
                    {plan.features.map((feature, fIdx) => (
                      <li key={fIdx} className="flex items-start space-x-2.5 leading-snug">
                        <Check className="h-4 w-4 text-[#FF6B35] mt-0.5 flex-shrink-0" />
                        <span className="break-words font-medium">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Price & Actions Row */}
              <div className="border-t border-gray-100 pt-5 mt-auto">
                <div className="mb-5">
                  <span className="text-3xl font-black font-heading text-[#242428]">₹{parseInt(plan.price).toLocaleString()}</span>
                  <span className="text-[10px] font-mono text-gray-400 uppercase tracking-widest block mt-0.5">Max Nodes: {plan.maxMembers || 'No Limit'}</span>
                </div>
                
                {/* CTA Action Buttons */}
                <div className="grid grid-cols-2 gap-2.5 text-center text-xs font-bold uppercase tracking-wider font-heading">
                  <button 
                    onClick={() => handleToggleStatus(plan.id)}
                    className="border border-[#E5E5E5] hover:border-[#242428] hover:bg-gray-50 text-[#242428] h-9 px-2 text-[11px] rounded-[6px] transition-colors flex items-center justify-center truncate"
                  >
                    {plan.status === 'Active' ? 'Deactivate' : 'Activate'}
                  </button>
                  <button 
                    onClick={() => handleDuplicatePlan(plan)}
                    className="border border-[#E5E5E5] hover:border-[#242428] hover:bg-gray-50 text-[#242428] h-9 px-2 text-[11px] rounded-[6px] transition-colors flex items-center justify-center space-x-1"
                  >
                    <Copy className="h-3.5 w-3.5 flex-shrink-0" />
                    <span className="truncate">Duplicate</span>
                  </button>
                  <button 
                    onClick={() => showToast(`Plan details for: ${plan.name}`)}
                    className="border border-[#E5E5E5] hover:border-[#242428] hover:bg-gray-50 text-[#242428] h-9 px-2 text-[11px] rounded-[6px] transition-colors flex items-center justify-center truncate"
                  >
                    View Details
                  </button>
                  <button 
                    onClick={() => handleDeletePlan(plan.id)}
                    className="border border-red-200 bg-red-50 hover:bg-red-100 text-red-600 h-9 px-2 text-[11px] rounded-[6px] transition-colors flex items-center justify-center space-x-1"
                  >
                    <Trash2 className="h-3.5 w-3.5 flex-shrink-0" />
                    <span className="truncate">Delete</span>
                  </button>
                </div>
              </div>

            </div>
          ))}
        </div>
      </div>

      {/* 5. RECENT PURCHASES LOGS */}
      <div className="bg-white border border-[#E5E5E5] rounded-[24px] p-6 text-left shadow-sm">
        <div className="flex justify-between items-center mb-6">
          <div>
            <span className="text-[9px] font-extrabold uppercase tracking-widest text-gray-400 font-mono">Billing terminal</span>
            <h4 className="text-2xl font-bold font-heading uppercase text-[#242428]">Recent Purchase Logs</h4>
          </div>
          <span className="text-[9px] font-mono text-gray-400 uppercase tracking-widest">Active Channels Synchronized</span>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left border-collapse">
            <thead>
              <tr className="border-b border-gray-100 text-gray-400 font-mono uppercase text-[9px] tracking-widest">
                <th className="py-3 font-extrabold">Member Name</th>
                <th className="py-3 font-extrabold">Plan Purchased</th>
                <th className="py-3 font-extrabold">Billing Amount</th>
                <th className="py-3 font-extrabold">Purchase Date</th>
                <th className="py-3 font-extrabold">Expiry Date</th>
                <th className="py-3 font-extrabold text-right">Transaction Status</th>
              </tr>
            </thead>
            <tbody>
              {[
                { name: 'Kunal Sen', plan: 'Quarterly Pro', amt: '₹6,500', date: 'Aug 2, 2026', exp: 'Nov 2, 2026', status: 'Success' },
                { name: 'Neeta Roy', plan: 'Annual Legacy', amt: '₹18,000', date: 'Jul 30, 2026', exp: 'Jul 30, 2027', status: 'Success' },
                { name: 'Rohan Puri', plan: 'Monthly Standard', amt: '₹2,500', date: 'Jul 28, 2026', exp: 'Aug 28, 2026', status: 'Success' }
              ].map((log, idx) => (
                <tr key={idx} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                  <td className="py-3.5 font-bold text-[#242428]">{log.name}</td>
                  <td className="py-3.5 font-medium text-gray-500">{log.plan}</td>
                  <td className="py-3.5 font-bold text-[#242428]">{log.amt}</td>
                  <td className="py-3.5 font-mono text-gray-400 text-[10px]">{log.date}</td>
                  <td className="py-3.5 font-mono text-gray-400 text-[10px]">{log.exp}</td>
                  <td className="py-3.5 text-right">
                    <Badge variant="accent" className="bg-[#FF6B35] text-[#242428] border-transparent font-bold text-[9px] uppercase tracking-wider">
                      {log.status}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* 6. CREATE PLAN DIALOG MODAL OVERLAY */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-white border border-[#E5E5E5] rounded-[24px] max-w-[620px] w-full max-h-[90vh] overflow-y-auto p-8 shadow-2xl relative text-left animate-in fade-in zoom-in-95 duration-200">
            
            {/* Top Indicator bar */}
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-[#FF6B35]" />

            {/* Close trigger */}
            <button 
              onClick={() => setIsModalOpen(false)}
              className="absolute top-6 right-6 p-1.5 border border-gray-200 hover:border-black rounded-[6px] text-gray-400 hover:text-black transition-colors"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Modal Header */}
            <div className="mb-6">
              <span className="text-[9px] font-extrabold uppercase tracking-widest text-gray-400 font-mono">Terminal Command</span>
              <h3 className="text-3xl font-black font-heading uppercase text-[#242428]">Create New Plan</h3>
            </div>

            {/* Modal Form */}
            <form onSubmit={handleSavePlan} className="space-y-6">
              
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Input 
                  label="Plan Name" 
                  value={newPlanName} 
                  onChange={(e) => setNewPlanName(e.target.value)} 
                  placeholder="e.g. Premium Gold Monthly"
                  required
                  className="h-10.5 rounded-[6px]"
                />
                <Input 
                  label="Billing Price (INR)" 
                  type="number" 
                  value={newPlanPrice} 
                  onChange={(e) => setNewPlanPrice(e.target.value)} 
                  placeholder="e.g. 3500"
                  required
                  className="h-10.5 rounded-[6px]"
                />
                
                {/* Select Duration */}
                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-gray-500 block">Billing Period</label>
                  <select 
                    value={newPlanDuration}
                    onChange={(e) => setNewPlanDuration(e.target.value)}
                    className="w-full h-10.5 border border-[#E5E5E5] focus:border-[#242428] focus:ring-1 focus:ring-[#242428] px-3.5 rounded-[6px] text-xs font-sans outline-none bg-white font-medium"
                  >
                    <option value="1 Month">1 Month (Monthly)</option>
                    <option value="3 Months">3 Months (Quarterly)</option>
                    <option value="6 Months">6 Months (Half-Yearly)</option>
                    <option value="12 Months">12 Months (Annual)</option>
                  </select>
                </div>

                <Input 
                  label="Max Members Capacity (Optional)" 
                  type="number" 
                  value={newPlanMaxMembers} 
                  onChange={(e) => setNewPlanMaxMembers(e.target.value)} 
                  placeholder="Leave blank for unlimited"
                  className="h-10.5 rounded-[6px]"
                />
              </div>

              {/* Text Description */}
              <div className="space-y-1">
                <label className="text-[10px] font-bold uppercase tracking-wider text-gray-500 block">Plan Description</label>
                <textarea 
                  rows="3" 
                  value={newPlanDesc} 
                  onChange={(e) => setNewPlanDesc(e.target.value)} 
                  placeholder="Write a brief overview of the plan inclusions..."
                  className="w-full border border-[#E5E5E5] focus:border-[#242428] p-3 rounded-[6px] text-xs font-sans outline-none"
                />
              </div>

              {/* Benefit Toggles */}
              <div className="space-y-3">
                <label className="text-[10px] font-bold uppercase tracking-wider text-gray-500 block">Benefit Split Matrix</label>
                <div className="grid grid-cols-2 gap-4">
                  <CheckboxField label="Personal Trainer" checked={trainerIncluded} onChange={setTrainerIncluded} />
                  <CheckboxField label="Diet Plan" checked={dietIncluded} onChange={setDietIncluded} />
                  <CheckboxField label="Locker Facility" checked={lockerIncluded} onChange={setLockerIncluded} />
                  <CheckboxField label="Parking Space" checked={parkingIncluded} onChange={setParkingIncluded} />
                </div>
              </div>

              {/* Status Select */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-gray-500 block">Initial Deployment Status</label>
                  <select 
                    value={newPlanStatus}
                    onChange={(e) => setNewPlanStatus(e.target.value)}
                    className="w-full h-10 border border-[#E5E5E5] px-3 rounded-[6px] text-xs outline-none bg-white"
                  >
                    <option value="Active">Active (Publish Live)</option>
                    <option value="Inactive">Inactive (Draft)</option>
                  </select>
                </div>
              </div>

              {/* Modal Actions */}
              <div className="border-t border-gray-100 pt-5 flex justify-end gap-3 font-heading">
                <Button 
                  type="button" 
                  onClick={() => setIsModalOpen(false)}
                  className="bg-white hover:bg-gray-50 text-[#242428] border border-[#E5E5E5] text-xs font-bold uppercase tracking-widest h-10 px-6 rounded-[6px] transition-colors"
                >
                  Cancel
                </Button>
                <Button 
                  type="submit"
                  className="bg-[#FF6B35] hover:bg-[#E85C27] text-white border border-[#FF6B35] hover:border-[#E85C27] text-xs font-bold uppercase tracking-widest h-10 px-8 rounded-[6px] transition-colors"
                >
                  Save Plan
                </Button>
              </div>

            </form>

          </div>
        </div>
      )}

    </div>
  );
};

export default MembershipPlans;
