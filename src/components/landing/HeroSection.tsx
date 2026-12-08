import React from 'react';
import {
  ArrowRight,
  Sparkles,
  ShieldCheck,
  TrendingUp,
  MessageCircle,
  Zap,
  LayoutDashboard,
  Users,
  Wallet,
  ScanLine,
} from 'lucide-react';

interface HeroSectionProps {
  onOpenCreateModal: () => void;
  onLoadDemo: () => void;
  hasActiveEvent: boolean;
  onScrollToDashboard: () => void;
}

const HeroSection: React.FC<HeroSectionProps> = ({
  onOpenCreateModal,
  onLoadDemo,
  hasActiveEvent,
  onScrollToDashboard,
}) => (
  <section id="hero-section" className="relative isolate overflow-hidden py-14 sm:py-20 lg:py-24">
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="hero-orbit absolute -left-24 top-16 h-64 w-64 rounded-full border border-[#d9b56b]/10 bg-[#d9b56b]/[.025]" />
      <div className="absolute -top-56 left-[48%] h-[650px] w-[850px] -translate-x-1/2 rounded-full bg-[#d9b56b]/[.085] blur-[145px]" />
      <div className="absolute -right-40 top-[42%] h-[420px] w-[420px] rounded-full bg-emerald-500/[.045] blur-[130px]" />
      <div className="absolute bottom-0 left-[28%] h-48 w-48 rounded-full bg-[#d9b56b]/[.035] blur-[100px]" />
    </div>

    <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
      <div className="grid items-center gap-12 lg:grid-cols-[1.04fr_.96fr] lg:gap-16">
        <div className="relative">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#d9b56b]/25 bg-[#d9b56b]/[.065] px-3.5 py-2 text-[9px] font-black uppercase tracking-[.2em] text-[#e8d39f] shadow-[0_8px_30px_rgba(0,0,0,.15)] sm:text-[10px]">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-30" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            A smarter way to celebrate · Ahmedabad
          </div>

          <h1 className="mt-7 max-w-4xl text-[clamp(3.1rem,7vw,6.4rem)] font-black leading-[.94] tracking-[-.075em] text-[#f5f1e8]">
            Big moments.
            <span className="gold-gradient-text block">Smarter budgets.</span>
            <span className="block text-[#7f8981]">No guesswork.</span>
          </h1>

          <p className="mt-7 max-w-xl text-sm leading-7 text-[#a0a79f] sm:text-base sm:leading-8">
            Tell us your budget and guest count. EventBudget turns them into a clear, realistic event plan — with category-wise spending, guest simulations, smart recommendations and vendor comparisons.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <button
              onClick={onOpenCreateModal}
              className="group inline-flex min-h-14 items-center justify-center gap-3 rounded-2xl border border-[#f0d58d]/55 bg-gradient-to-br from-[#f0d58d] via-[#dfbb69] to-[#bd9148] px-7 py-4 text-xs font-black uppercase tracking-[.15em] text-[#17130d] shadow-[0_18px_55px_rgba(217,181,107,.18)] hover:-translate-y-1 hover:shadow-[0_24px_65px_rgba(217,181,107,.23)]"
            >
              Plan my event
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
            <button
              onClick={onLoadDemo}
              className="inline-flex min-h-14 items-center justify-center gap-2 rounded-2xl border border-white/[.11] bg-white/[.035] px-6 py-4 text-xs font-black uppercase tracking-[.15em] text-[#e2e4dd] hover:-translate-y-1 hover:border-[#d9b56b]/35 hover:bg-white/[.06]"
            >
              <Zap className="h-4 w-4 text-[#e5c77c]" />
              Explore live demo
            </button>
          </div>

          {hasActiveEvent && (
            <button
              onClick={onScrollToDashboard}
              className="mt-4 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/[.05] px-4 py-2.5 text-[10px] font-black uppercase tracking-[.12em] text-emerald-200 hover:bg-emerald-400/[.09]"
            >
              <LayoutDashboard className="h-3.5 w-3.5" />
              Your plan is ready · Open command center
              <ArrowRight className="h-3 w-3" />
            </button>
          )}

          <div className="mt-9 flex flex-wrap gap-x-6 gap-y-3 border-t border-white/[.07] pt-6 text-[10px] font-bold text-[#8a948c] sm:text-[11px]">
            <span className="inline-flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-[#91bb98]" /> Spend with clarity</span>
            <span className="inline-flex items-center gap-2"><TrendingUp className="h-4 w-4 text-[#d9b56b]" /> Realistic price ranges</span>
            <span className="inline-flex items-center gap-2"><MessageCircle className="h-4 w-4 text-[#91bb98]" /> Compare vendor quotes</span>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[610px] lg:mx-0 lg:ml-auto">
          <div className="absolute -inset-6 rounded-[42px] bg-[#d9b56b]/[.055] blur-3xl" />
          <div className="relative overflow-hidden rounded-[30px] border border-white/[.10] bg-[#0c110f]/95 shadow-[0_38px_110px_rgba(0,0,0,.48)] ring-1 ring-white/[.025]">
            <div className="flex items-center justify-between border-b border-white/[.07] px-5 py-4 sm:px-6">
              <div className="flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-xl border border-[#d9b56b]/20 bg-[#d9b56b]/[.08]"><Sparkles className="h-4 w-4 text-[#e5c77c]" /></div>
                <div><p className="text-[10px] font-black uppercase tracking-[.17em] text-[#d8ddd5]">Event command center</p><p className="mt-0.5 text-[9px] text-[#68736c]">A clearer view of every rupee</p></div>
              </div>
              <span className="rounded-full border border-emerald-400/20 bg-emerald-400/[.06] px-2.5 py-1 text-[8px] font-black uppercase tracking-[.13em] text-emerald-300">● Engine ready</span>
            </div>

            <div className="p-4 sm:p-6">
              <div className="rounded-2xl border border-white/[.08] bg-gradient-to-br from-white/[.055] to-white/[.015] p-5 sm:p-6">
                <div className="flex items-start justify-between gap-4">
                  <div><p className="text-[9px] font-black uppercase tracking-[.17em] text-[#79837b]">Sample celebration budget</p><p className="mt-2 font-mono-num text-3xl font-black tracking-tight text-[#f5f0e5] sm:text-4xl">₹50,000</p><p className="mt-1 text-[10px] text-[#818b83]">A plan built around your number</p></div>
                  <div className="rounded-xl border border-[#d9b56b]/20 bg-[#d9b56b]/[.07] p-3 text-right"><p className="text-[8px] font-black uppercase tracking-[.14em] text-[#9d895d]">Guests</p><p className="mt-1 font-mono-num text-xl font-black text-[#e8d39f]">50</p></div>
                </div>
                <div className="mt-6 h-2 overflow-hidden rounded-full bg-white/[.07]"><div className="h-full w-[74%] rounded-full bg-gradient-to-r from-[#98733d] via-[#d9b56b] to-[#f1d995]" /></div>
                <div className="mt-2.5 flex items-center justify-between text-[9px] font-bold text-[#7b857d]"><span>74% planned spend</span><span className="text-[#a6c6a7]">26% flexible buffer</span></div>
              </div>

              <div className="mt-3 grid grid-cols-2 gap-3">
                <div className="hero-grid-card rounded-2xl border border-white/[.07] bg-white/[.025] p-4"><div className="flex items-center justify-between"><Wallet className="h-4 w-4 text-[#d9b56b]" /><span className="text-[8px] font-black uppercase tracking-[.14em] text-[#78827a]">Planned spend</span></div><p className="mt-3 font-mono-num text-xl font-black text-[#f0ece2]">₹37.2k</p><p className="mt-1 text-[9px] text-[#758078]">Across 6 categories</p></div>
                <div className="hero-grid-card rounded-2xl border border-white/[.07] bg-white/[.025] p-4"><div className="flex items-center justify-between"><Users className="h-4 w-4 text-[#91bb98]" /><span className="text-[8px] font-black uppercase tracking-[.14em] text-[#78827a]">Guest impact</span></div><p className="mt-3 font-mono-num text-xl font-black text-[#f0ece2]">₹1,000</p><p className="mt-1 text-[9px] text-[#758078]">Estimated per guest</p></div>
                <div className="hero-grid-card rounded-2xl border border-white/[.07] bg-white/[.025] p-4"><div className="flex items-center justify-between"><ScanLine className="h-4 w-4 text-[#d9b56b]" /><span className="text-[8px] font-black uppercase tracking-[.14em] text-[#78827a]">Plan health</span></div><p className="mt-3 font-mono-num text-xl font-black text-[#91bb98]">92<span className="text-xs text-[#78827a]">/100</span></p><p className="mt-1 text-[9px] text-[#758078]">Healthy allocation</p></div>
                <div className="hero-grid-card rounded-2xl border border-[#d9b56b]/20 bg-[#d9b56b]/[.055] p-4"><div className="flex items-center justify-between"><Sparkles className="h-4 w-4 text-[#e6ca83]" /><span className="text-[8px] font-black uppercase tracking-[.14em] text-[#9b875b]">Smart insight</span></div><p className="mt-3 text-sm font-black text-[#e8dcc3]">Food comes first</p><p className="mt-1 text-[9px] text-[#95876e]">Priorities shape the plan</p></div>
              </div>

              <div className="mt-3 flex items-center justify-between rounded-2xl border border-emerald-400/15 bg-emerald-400/[.035] px-4 py-3">
                <div className="flex items-center gap-2"><span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" /><span className="text-[10px] font-bold text-[#a2b5a5]">Your plan. Your decisions.</span></div>
                <span className="text-[8px] font-black uppercase tracking-[.15em] text-[#7fae87]">In control</span>
              </div>
            </div>
          </div>
          <div className="pointer-events-none absolute -bottom-5 -left-5 hidden rounded-2xl border border-white/[.09] bg-[#111815]/95 px-4 py-3 shadow-2xl sm:block">
            <div className="flex items-center gap-2"><span className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-400/10"><ShieldCheck className="h-4 w-4 text-emerald-300" /></span><div><p className="text-[9px] font-black text-[#e4e7df]">No surprise overspend</p><p className="text-[8px] text-[#7e8980]">See the numbers before you book</p></div></div>
          </div>
        </div>
      </div>

      <div className="mt-16 grid gap-3 border-t border-white/[.07] pt-7 sm:grid-cols-3">
        <div className="rounded-2xl border border-white/[.06] bg-white/[.018] p-4 sm:p-5"><p className="text-[9px] font-black uppercase tracking-[.18em] text-[#b99b60]">01 / Plan</p><p className="mt-2 text-sm font-bold text-[#dce0d8]">Start with what you can spend.</p><p className="mt-1 text-xs leading-5 text-[#7d877f]">Build a realistic plan around your budget and guest count.</p></div>
        <div className="rounded-2xl border border-white/[.06] bg-white/[.018] p-4 sm:p-5"><p className="text-[9px] font-black uppercase tracking-[.18em] text-[#b99b60]">02 / Fine-tune</p><p className="mt-2 text-sm font-bold text-[#dce0d8]">Understand every change.</p><p className="mt-1 text-xs leading-5 text-[#7d877f]">Simulate guests, compare options and protect your buffer.</p></div>
        <div className="rounded-2xl border border-white/[.06] bg-white/[.018] p-4 sm:p-5"><p className="text-[9px] font-black uppercase tracking-[.18em] text-[#b99b60]">03 / Celebrate</p><p className="mt-2 text-sm font-bold text-[#dce0d8]">Choose with confidence.</p><p className="mt-1 text-xs leading-5 text-[#7d877f]">Organise planners and compare vendor quotes before booking.</p></div>
      </div>
    </div>
  </section>
);

export { HeroSection };
