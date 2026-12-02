import React, { useState } from 'react';
import { Sparkles, Plus, RotateCcw, Save, Menu, X, Store, Wallet, Building2, Activity } from 'lucide-react';
import { EventState } from '../../types';
import { formatINR } from '../../utils/currencyFormatter';
import { calculateTotalPlanned } from '../../utils/budgetCalculations';

interface NavbarProps {
  event: EventState | null;
  onOpenCreateModal: () => void;
  onOpenVendorOnboarding: () => void;
  onLoadDemo: () => void;
  onResetEvent: () => void;
  onSaveEvent: () => void;
  activeSection: string;
  setActiveSection: (section: string) => void;
  hasSavedChanges: boolean;
  isProActive: boolean;
  onUpgradeClick: () => void;
}

export const Navbar: React.FC<NavbarProps> = (props) => {
  const [open, setOpen] = useState(false);
  const { event, onOpenCreateModal, onOpenVendorOnboarding, onLoadDemo, onResetEvent, onSaveEvent, activeSection, setActiveSection, hasSavedChanges, isProActive, onUpgradeClick } = props;
  const planned = event ? calculateTotalPlanned(event) + (event.allocations.buffer || 0) : 0;
  const over = !!event && planned > event.totalBudget;

  const go = (id: string) => {
    setActiveSection(id);
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const items = [
    { id: 'hero-section', label: 'Overview', icon: Sparkles },
    { id: 'dashboard-section', label: 'Command center', icon: Wallet },
    { id: 'planners-section', label: 'Planners', icon: Activity },
    { id: 'vendors-section', label: 'Marketplace', icon: Store },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-white/[.07] bg-[#080b0a]/80 backdrop-blur-2xl">
      <div className="mx-auto flex h-[74px] max-w-[1440px] items-center gap-4 px-4 sm:px-6 lg:px-8">
        <button onClick={() => go('hero-section')} className="group flex shrink-0 items-center gap-3 text-left">
          <span className="relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-[13px] border border-[#d9b56b]/30 bg-[#17130d]">
            <span className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(244,217,145,.3),transparent_45%)]" />
            <Sparkles className="relative h-4.5 w-4.5 text-[#f4d991]" />
          </span>
          <span className="hidden sm:block">
            <span className="block text-[17px] font-black tracking-[-.04em] text-[#f4f0e7]">Event<span className="text-[#e5c477]">Budget</span></span>
            <span className="block text-[8px] font-black uppercase tracking-[.24em] text-[#707a73]">Intelligent event planning</span>
          </span>
        </button>

        <nav className="mx-auto hidden items-center gap-1 rounded-2xl border border-white/[.06] bg-white/[.025] p-1 lg:flex">
          {items.map(item => {
            const Icon = item.icon;
            const active = activeSection === item.id;
            return <button key={item.id} onClick={() => go(item.id)} className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-[11px] font-bold transition ${active ? 'bg-white/[.08] text-[#f4d991] shadow-[inset_0_1px_0_rgba(255,255,255,.05)]' : 'text-[#8e9790] hover:bg-white/[.045] hover:text-[#e9e4d9]'}`}>
              <Icon className="h-3.5 w-3.5" />{item.label}
            </button>;
          })}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          {event && <div className={`hidden xl:flex items-center gap-2 rounded-xl border px-3 py-2 text-[10px] font-bold ${over ? 'border-red-400/20 bg-red-400/[.06] text-red-300' : 'border-emerald-400/20 bg-emerald-400/[.05] text-emerald-300'}`}>
            <span className={`h-1.5 w-1.5 rounded-full ${over ? 'bg-red-400' : 'bg-emerald-400'}`} />
            {formatINR(event.totalBudget)}
          </div>}
          <button onClick={onOpenCreateModal} className="group inline-flex items-center gap-2 rounded-xl border border-[#d9b56b]/45 bg-[#e0bc69] px-3.5 py-2.5 text-[10px] font-black uppercase tracking-[.13em] text-[#17130d] shadow-[0_10px_30px_rgba(217,181,107,.12)] hover:-translate-y-0.5 hover:bg-[#f0d38b]">
            <Plus className="h-3.5 w-3.5" /> <span className="hidden sm:inline">New event</span><span className="sm:hidden">New</span>
          </button>
          <button onClick={() => setOpen(!open)} className="rounded-xl border border-white/[.09] bg-white/[.035] p-2.5 text-[#d9ddd6] lg:hidden">
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {open && <div className="border-t border-white/[.06] bg-[#090c0b] px-4 py-4 lg:hidden">
        <div className="grid gap-2">
          {items.map(item => <button key={item.id} onClick={() => go(item.id)} className="flex items-center gap-3 rounded-xl border border-white/[.06] bg-white/[.025] px-3 py-3 text-left text-xs font-bold text-[#dfe3dc]"><item.icon className="h-4 w-4 text-[#d9b56b]" />{item.label}</button>)}
          <button onClick={onOpenVendorOnboarding} className="flex items-center gap-3 rounded-xl border border-white/[.06] bg-white/[.025] px-3 py-3 text-left text-xs font-bold text-[#dfe3dc]"><Building2 className="h-4 w-4 text-[#d9b56b]" />For vendors</button>
          <div className="grid grid-cols-3 gap-2 pt-1">
            <button onClick={onSaveEvent} className="rounded-xl border border-white/[.08] bg-white/[.03] py-2.5 text-[10px] font-bold text-[#cfd5ce]"><Save className="mx-auto mb-1 h-3.5 w-3.5 text-[#d9b56b]" />{hasSavedChanges ? 'Save' : 'Saved'}</button>
            <button onClick={onLoadDemo} className="rounded-xl border border-white/[.08] bg-white/[.03] py-2.5 text-[10px] font-bold text-[#cfd5ce]"><Sparkles className="mx-auto mb-1 h-3.5 w-3.5 text-[#d9b56b]" />Demo</button>
            <button onClick={onResetEvent} className="rounded-xl border border-white/[.08] bg-white/[.03] py-2.5 text-[10px] font-bold text-[#cfd5ce]"><RotateCcw className="mx-auto mb-1 h-3.5 w-3.5 text-[#b5a89a]" />Reset</button>
          </div>
        </div>
      </div>}
    </header>
  );
};
