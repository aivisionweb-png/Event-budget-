import React from 'react';
import {
  ArrowRight,
  Sparkles,
  ShieldCheck,
  TrendingUp,
  MessageCircle,
  Zap,
  LayoutDashboard,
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
}) => {
  return (
    <section id="hero-section" className="relative overflow-hidden py-20 sm:py-28 lg:py-32">
      
      {/* Luxury background glow */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 left-1/2 h-[420px] w-[700px] -translate-x-1/2 rounded-full bg-[#d8b97b]/20 blur-[120px]" />
        
        <div className="absolute right-[-120px] top-32 h-[320px] w-[320px] rounded-full bg-emerald-500/10 blur-[100px]" />
        
        <div className="absolute bottom-[-160px] left-[-100px] h-[360px] w-[360px] rounded-full bg-[#b88732]/10 blur-[110px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Tagline */}
        <div className="mb-8 flex justify-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#9b7228]/40 bg-[#211b15] px-5 py-2.5 shadow-lg shadow-[#211b15]/15">
            
            <Sparkles className="h-4 w-4 text-[#e0bd69]" />
            
            <span className="text-xs font-extrabold tracking-wide text-[#f7e7bd] sm:text-sm">
              You set the budget. We plan the celebration.
            </span>

          </div>
        </div>

        {/* Hero Content */}
        <div className="mx-auto max-w-6xl text-center">
          <div className="mx-auto mb-7 flex max-w-fit items-center gap-2 rounded-full border border-[#d6b36a]/20 bg-white/[0.035] px-3 py-1.5 text-[10px] font-black uppercase tracking-[0.22em] text-[#d6b36a] shadow-[0_12px_40px_rgba(0,0,0,.18)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#d6b36a] shadow-[0_0_12px_rgba(214,179,106,.8)]" />
            Intelligent event planning · Ahmedabad
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl font-black leading-[0.98] tracking-[-0.055em] text-[#f4f0e7] sm:text-6xl lg:text-[88px]">
            
            PLAN THE EVENT.

            <span className="mt-2 block bg-gradient-to-r from-[#a67c3d] via-[#f1d38a] to-[#b78c4d] bg-clip-text text-transparent">
              NOT THE OVERSPENDING.
            </span>

          </h1>

          {/* Description */}
          <p className="mx-auto mt-7 max-w-3xl text-base font-medium leading-relaxed text-[#aeb1a9] sm:text-lg lg:text-xl">
            
            Give us your budget and guest list.{' '}
            
            <span className="font-black text-[#f1d38a]">
              EventBudget
            </span>{' '}
            
            turns it into a realistic, itemized event plan with smart
            category allocations and local Ahmedabad vendor connections.

          </p>

          {/* Buttons */}
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <button
              onClick={onOpenCreateModal}
              className="group inline-flex min-w-[235px] items-center justify-center gap-3 rounded-2xl border border-[#d6b36a]/50 bg-gradient-to-r from-[#b7832b] via-[#e0bd69] to-[#b7832b] px-7 py-4 text-sm font-black tracking-wide text-[#15120d] shadow-[0_16px_45px_rgba(214,179,106,.16)] transition-all duration-300 hover:-translate-y-1 hover:scale-[1.02] hover:shadow-[0_20px_60px_rgba(214,179,106,.24)]"
            >
              PLAN MY EVENT
              <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
            </button>

            <button
              onClick={onLoadDemo}
              className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/[0.045] px-4 py-3 text-xs font-black uppercase tracking-[0.18em] text-[#d9dcd5] transition hover:border-[#d6b36a]/40 hover:bg-white/[0.07]"
            >
              <Zap className="h-4 w-4 text-[#e0bd69]" />
              Try Demo
            </button>
          </div>

          {/* Active Event */}
          {hasActiveEvent && (
            <div className="mt-6 flex justify-center">

              <button
                onClick={onScrollToDashboard}
                className="inline-flex items-center gap-2 rounded-full border border-emerald-700/30 bg-emerald-50 px-5 py-2.5 text-xs font-black text-emerald-900 shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-700/50 hover:bg-emerald-400/10"
              >
                
                <LayoutDashboard className="h-4 w-4 text-emerald-700" />

                Active Event Loaded! — Jump to Dashboard

                <ArrowRight className="h-3.5 w-3.5" />

              </button>

            </div>
          )}

          {/* Feature Points */}
          <div className="mt-14 grid grid-cols-1 gap-3 sm:grid-cols-3">

            {/* Overspending */}
            <div className="flex items-center justify-center gap-2.5 rounded-2xl border border-white/[0.07] bg-white/[0.025] px-4 py-3 text-xs font-bold text-[#b8bbb3] sm:justify-start">
              
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-100">
                <ShieldCheck className="h-4.5 w-4.5 text-emerald-300" />
              </div>

              Zero Silent Overspending

            </div>

            {/* Market Prices */}
            <div className="flex items-center gap-2.5 text-sm font-bold text-[#51473d]">
              
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#d6b36a]/10">
                <TrendingUp className="h-4.5 w-4.5 text-[#d6b36a]" />
              </div>

              Real Market Price Ranges

            </div>

            {/* WhatsApp */}
            <div className="flex items-center gap-2.5 text-sm font-bold text-[#51473d]">
              
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-100">
                <MessageCircle className="h-4.5 w-4.5 text-emerald-800" />
              </div>

              Direct WhatsApp Quotes

            </div>

          </div>

        </div>

        {/* Bottom separator */}
        <div className="mx-auto mt-16 max-w-5xl">

          <div className="h-px bg-gradient-to-r from-transparent via-[#d6b36a]/35 to-transparent" />

          <p className="mt-5 text-center text-[10px] font-black uppercase tracking-[0.28em] text-[#777c74] sm:text-xs">
            Everything you need to plan smarter & celebrate better
          </p>

        </div>

      </div>
    </section>
  );
};

export { HeroSection };