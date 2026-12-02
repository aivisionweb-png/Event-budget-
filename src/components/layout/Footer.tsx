import React from 'react';
import { Sparkles, ShieldCheck, MapPin, ArrowUpRight } from 'lucide-react';

export const Footer: React.FC = () => (
  <footer className="border-t border-white/[.07] bg-[#060807] pt-16 pb-8 text-[#89918b]">
    <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
      <div className="grid gap-10 lg:grid-cols-[1.4fr_.8fr_.8fr_1fr]">
        <div>
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#d9b56b]/25 bg-[#17130d]"><Sparkles className="h-4 w-4 text-[#e8cb83]" /></div>
            <div><p className="text-lg font-black tracking-[-.04em] text-[#f4f0e7]">Event<span className="text-[#e5c477]">Budget</span></p><p className="text-[8px] font-black uppercase tracking-[.22em] text-[#626b65]">Plan smarter. Celebrate better.</p></div>
          </div>
          <p className="mt-5 max-w-md text-sm leading-7 text-[#858e87]">A smarter operating system for event budgets — from first idea to final vendor quote.</p>
          <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/[.07] bg-white/[.025] px-3 py-2 text-[10px] font-bold text-[#a3aaa4]"><MapPin className="h-3.5 w-3.5 text-[#d9b56b]" /> Ahmedabad pilot · India</div>
        </div>
        <div><p className="text-[10px] font-black uppercase tracking-[.18em] text-[#d9b56b]">Product</p><div className="mt-4 space-y-3 text-xs"><a href="#dashboard-section" className="block hover:text-[#f4d991]">Budget command center</a><a href="#planners-section" className="block hover:text-[#f4d991]">Smart planners</a><a href="#vendors-section" className="block hover:text-[#f4d991]">Vendor marketplace</a></div></div>
        <div><p className="text-[10px] font-black uppercase tracking-[.18em] text-[#d9b56b]">Planning</p><div className="mt-4 space-y-3 text-xs"><a href="#dashboard-section" className="block hover:text-[#f4d991]">Fix my budget</a><a href="#dashboard-section" className="block hover:text-[#f4d991]">Health score</a><a href="#dashboard-section" className="block hover:text-[#f4d991]">Guest simulator</a></div></div>
        <div className="rounded-2xl border border-[#d9b56b]/15 bg-gradient-to-br from-[#17130d] to-[#0d1110] p-5">
          <div className="flex items-center gap-2 text-[#e6cb87]"><ShieldCheck className="h-4 w-4" /><span className="text-[10px] font-black uppercase tracking-[.16em]">Pricing note</span></div>
          <p className="mt-3 text-[11px] leading-6 text-[#858e87]">Market ranges are estimates. Final pricing depends on date, guest count, location and vendor confirmation.</p>
          <a href="#hero-section" className="mt-4 inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-[.14em] text-[#d9b56b]">Back to top <ArrowUpRight className="h-3 w-3" /></a>
        </div>
      </div>
      <div className="mt-12 flex flex-col justify-between gap-3 border-t border-white/[.06] pt-6 text-[10px] text-[#626b65] sm:flex-row"><span>© {new Date().getFullYear()} EventBudget</span><span>Built for people who want the party — not the budget headache.</span></div>
    </div>
  </footer>
);
