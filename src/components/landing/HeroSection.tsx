import React from 'react';
import { ArrowRight, Sparkles, ShieldCheck, TrendingUp, MessageCircle, Zap, LayoutDashboard, Users, Wallet, ScanLine } from 'lucide-react';

interface HeroSectionProps {
  onOpenCreateModal: () => void;
  onLoadDemo: () => void;
  hasActiveEvent: boolean;
  onScrollToDashboard: () => void;
}

const HeroSection: React.FC<HeroSectionProps> = ({ onOpenCreateModal, onLoadDemo, hasActiveEvent, onScrollToDashboard }) => (
  <section id="hero-section" className="relative overflow-hidden py-12 sm:py-16 lg:py-20">
    <div className="pointer-events-none absolute inset-0">
      <div className="hero-orbit absolute left-[8%] top-20 h-40 w-40 rounded-full border border-[#d9b56b]/10 bg-[#d9b56b]/[.025] blur-[.2px]" />
      <div className="absolute -top-40 left-1/2 h-[600px] w-[850px] -translate-x-1/2 rounded-full bg-[#d9b56b]/[.08] blur-[130px]" />
      <div className="absolute right-[-12%] top-[35%] h-[420px] w-[420px] rounded-full bg-emerald-500/[.035] blur-[120px]" />
    </div>

    <div className="relative mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
      <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_.95fr] lg:gap-16">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-[#d9b56b]/20 bg-[#d9b56b]/[.055] px-3 py-1.5 text-[9px] font-black uppercase tracking-[.2em] text-[#e6cb87]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#e8ca7e] shadow-[0_0_14px_rgba(232,202,126,.8)]" />
            Intelligent event planning · Ahmedabad
          </div>

          <h1 className="mt-7 max-w-4xl text-[46px] font-black leading-[.94] tracking-[-.065em] text-[#f5f1e8] sm:text-[68px] lg:text-[86px]">
            Your budget.
            <span className="block gold-gradient-text">Your celebration.</span>
            <span className="block text-[#767e78]">Zero chaos.</span>
          </h1>

          <p className="mt-7 max-w-2xl text-sm leading-7 text-[#929a94] sm:text-base">
            EventBudget turns a single number into a practical event plan — categories, guest impact, safety buffer, planners and vendor-ready decisions.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <button onClick={onOpenCreateModal} className="group inline-flex items-center justify-center gap-3 rounded-2xl border border-[#e5c77d]/50 bg-[#e1bd69] px-6 py-4 text-xs font-black uppercase tracking-[.14em] text-[#17130d] shadow-[0_18px_50px_rgba(217,181,107,.13)] hover:-translate-y-1 hover:bg-[#f0d38b]">
              Build my event <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </button>
            <button onClick={onLoadDemo} className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/[.09] bg-white/[.035] px-6 py-4 text-xs font-black uppercase tracking-[.14em] text-[#d9ddd6] hover:-translate-y-1 hover:border-[#d9b56b]/30 hover:bg-white/[.06]">
              <Zap className="h-4 w-4 text-[#e5c77c]" /> Explore demo
            </button>
          </div>

          {hasActiveEvent && <button onClick={onScrollToDashboard} className="mt-4 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/[.045] px-4 py-2 text-[10px] font-black uppercase tracking-[.12em] text-emerald-300 hover:bg-emerald-400/[.08]"><LayoutDashboard className="h-3.5 w-3.5" /> Active plan · Open command center <ArrowRight className="h-3 w-3" /></button>}

          <div className="mt-9 flex flex-wrap gap-5 text-[10px] font-bold text-[#747d77]">
            <span className="inline-flex items-center gap-2"><ShieldCheck className="h-3.5 w-3.5 text-[#8fb998]" /> No silent overspending</span>
            <span className="inline-flex items-center gap-2"><TrendingUp className="h-3.5 w-3.5 text-[#d9b56b]" /> Realistic price ranges</span>
            <span className="inline-flex items-center gap-2"><MessageCircle className="h-3.5 w-3.5 text-[#8fb998]" /> Vendor-ready quotes</span>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[590px] lg:mx-0 lg:ml-auto">
          <div className="absolute -inset-5 rounded-[38px] bg-[#d9b56b]/[.045] blur-2xl" />
          <div className="relative overflow-hidden rounded-[30px] border border-white/[.09] bg-[#0d1210]/90 shadow-[0_35px_100px_rgba(0,0,0,.42)]">
            <div className="flex items-center justify-between border-b border-white/[.07] px-5 py-4">
              <div className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-emerald-400" /><span className="text-[10px] font-black uppercase tracking-[.18em] text-[#87918a]">Live planning workspace</span></div>
              <span className="rounded-full border border-[#d9b56b]/20 bg-[#d9b56b]/[.06] px-2.5 py-1 text-[9px] font-black text-[#dfc57f]">SMART ENGINE</span>
            </div>
            <div className="p-5 sm:p-6">
              <div className="rounded-2xl border border-white/[.07] bg-white/[.025] p-5">
                <div className="flex items-end justify-between gap-4">
                  <div><p className="text-[9px] font-black uppercase tracking-[.16em] text-[#69736d]">Event budget</p><p className="mt-1 font-mono-num text-3xl font-black text-[#f4f0e7]">₹50,000</p></div>
                  <div className="text-right"><p className="text-[9px] font-black uppercase tracking-[.16em] text-[#69736d]">50 guests</p><p className="mt-1 text-xs font-bold text-[#8fb998]">₹1,000 / guest</p></div>
                </div>
                <div className="mt-5 h-2 overflow-hidden rounded-full bg-white/[.06]"><div className="h-full w-[74%] rounded-full bg-gradient-to-r from-[#9c773f] via-[#e2c27a] to-[#f1d991]" /></div>
                <div className="mt-2 flex justify-between text-[9px] font-bold text-[#68716b]"><span>74% allocated</span><span>26% buffer / flexibility</span></div>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3">
                <div className="hero-grid-card rounded-2xl border border-white/[.07] bg-white/[.025] p-4"><div className="flex items-center justify-between"><Wallet className="h-4 w-4 text-[#d9b56b]" /><span className="text-[9px] font-black uppercase tracking-[.14em] text-[#69736d]">Planned</span></div><p className="mt-3 font-mono-num text-xl font-black text-[#eee9df]">₹37.2k</p><p className="mt-1 text-[9px] text-[#69736d]">Across 6 categories</p></div>
                <div className="hero-grid-card rounded-2xl border border-white/[.07] bg-white/[.025] p-4"><div className="flex items-center justify-between"><Users className="h-4 w-4 text-[#91bb98]" /><span className="text-[9px] font-black uppercase tracking-[.14em] text-[#69736d]">Guests</span></div><p className="mt-3 font-mono-num text-xl font-black text-[#eee9df]">50</p><p className="mt-1 text-[9px] text-[#69736d]">Live cost impact</p></div>
                <div className="hero-grid-card rounded-2xl border border-white/[.07] bg-white/[.025] p-4"><div className="flex items-center justify-between"><ScanLine className="h-4 w-4 text-[#d9b56b]" /><span className="text-[9px] font-black uppercase tracking-[.14em] text-[#69736d]">Health</span></div><p className="mt-3 font-mono-num text-xl font-black text-[#91bb98]">92<span className="text-xs text-[#66716a]">/100</span></p><p className="mt-1 text-[9px] text-[#69736d]">Plan looks healthy</p></div>
                <div className="hero-grid-card rounded-2xl border border-[#d9b56b]/15 bg-[#d9b56b]/[.045] p-4"><div className="flex items-center justify-between"><Sparkles className="h-4 w-4 text-[#e6ca83]" /><span className="text-[9px] font-black uppercase tracking-[.14em] text-[#8b7a57]">Insight</span></div><p className="mt-3 text-sm font-black text-[#e8dcc3]">Food is your priority</p><p className="mt-1 text-[9px] text-[#8b8170]">Allocation adjusted automatically</p></div>
              </div>

              <div className="mt-4 flex items-center justify-between rounded-2xl border border-emerald-400/15 bg-emerald-400/[.035] px-4 py-3">
                <div className="flex items-center gap-2"><span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" /><span className="text-[10px] font-bold text-[#a2b5a5]">Budget intelligence active</span></div>
                <span className="text-[9px] font-black uppercase tracking-[.13em] text-[#7fae87]">Ready</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-14 border-t border-white/[.06] pt-7">
        <div className="grid gap-3 sm:grid-cols-3">
          <div className="rounded-2xl border border-white/[.06] bg-white/[.02] p-4"><p className="text-[9px] font-black uppercase tracking-[.18em] text-[#69726c]">01 · Allocate</p><p className="mt-1 text-xs font-bold text-[#c6cbc5]">Split the budget intelligently.</p></div>
          <div className="rounded-2xl border border-white/[.06] bg-white/[.02] p-4"><p className="text-[9px] font-black uppercase tracking-[.18em] text-[#69726c]">02 · Simulate</p><p className="mt-1 text-xs font-bold text-[#c6cbc5]">See what guests and upgrades cost.</p></div>
          <div className="rounded-2xl border border-white/[.06] bg-white/[.02] p-4"><p className="text-[9px] font-black uppercase tracking-[.18em] text-[#69726c]">03 · Execute</p><p className="mt-1 text-xs font-bold text-[#c6cbc5]">Compare vendors before you commit.</p></div>
        </div>
      </div>
    </div>
  </section>
);

export { HeroSection };
