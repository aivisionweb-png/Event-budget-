import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BrainCircuit,
  CloudRain,
  Coins,
  GitCompareArrows,
  Lightbulb,
  ShieldAlert,
  Sparkles,
  Users,
  Utensils,
  Wallet,
  Zap,
} from 'lucide-react';
import { EventState, CategoryKey } from '../../types';
import { calculateCategoryTotals, calculateTotalPlanned } from '../../utils/budgetCalculations';
import { formatINR } from '../../utils/currencyFormatter';

type LabMode = 'twin' | 'opportunity' | 'hidden' | 'chaos' | 'journey';

interface Props { event: EventState; }

const categories: Array<{ key: Exclude<CategoryKey, 'buffer'>; label: string; icon: React.ReactNode }> = [
  { key: 'food', label: 'Food', icon: <Utensils className="h-4 w-4" /> },
  { key: 'venue', label: 'Venue', icon: <Wallet className="h-4 w-4" /> },
  { key: 'decoration', label: 'Decor', icon: <Sparkles className="h-4 w-4" /> },
  { key: 'dj', label: 'Entertainment', icon: <Zap className="h-4 w-4" /> },
  { key: 'photography', label: 'Photography', icon: <GitCompareArrows className="h-4 w-4" /> },
  { key: 'misc', label: 'Misc', icon: <Coins className="h-4 w-4" /> },
];

export const EventIntelligenceLab: React.FC<Props> = ({ event }) => {
  const [mode, setMode] = useState<LabMode>('twin');
  const [amount, setAmount] = useState(10000);
  const [chaos, setChaos] = useState<{ title: string; description: string; hit: number; buffer: number; level: 'safe' | 'tight' | 'risk' } | null>(null);

  const totals = useMemo(() => calculateCategoryTotals(event), [event]);
  const planned = useMemo(() => calculateTotalPlanned(event), [event]);
  const rawBuffer = event.allocations.buffer || 0;
  const buffer = Math.max(0, rawBuffer - Math.max(0, planned - event.totalBudget));
  const headroom = Math.max(0, event.totalBudget - planned - rawBuffer);

  const twin = useMemo(() => {
    const base = { ...event.allocations };
    const lean = { ...base };
    const experience = { ...base };
    const cut = Math.round(((lean.decoration || 0) * 0.15) + ((lean.misc || 0) * 0.2));
    lean.decoration = Math.max(0, (lean.decoration || 0) - Math.round((lean.decoration || 0) * 0.15));
    lean.misc = Math.max(0, (lean.misc || 0) - Math.round((lean.misc || 0) * 0.2));
    lean.buffer = (lean.buffer || 0) + cut;
    const shift = Math.min(experience.buffer || 0, Math.round(event.totalBudget * 0.08));
    experience.buffer = Math.max(0, (experience.buffer || 0) - shift);
    experience.food = (experience.food || 0) + Math.round(shift * 0.45);
    experience.decoration = (experience.decoration || 0) + Math.round(shift * 0.3);
    experience.dj = (experience.dj || 0) + Math.round(shift * 0.25);
    return { lean, base, experience };
  }, [event]);

  const hidden = useMemo(() => {
    const rates: Record<Exclude<CategoryKey, 'buffer'>, number> = {
      food: 0.08, venue: 0.12, decoration: 0.10, dj: 0.05, photography: 0.05, misc: 0.08,
    };
    return categories.map(c => ({
      ...c,
      rate: rates[c.key],
      amount: Math.round((totals[c.key] || event.allocations[c.key] || 0) * rates[c.key]),
    })).filter(x => x.amount > 0).sort((a, b) => b.amount - a.amount);
  }, [event, totals]);

  const hiddenTotal = hidden.reduce((sum, x) => sum + x.amount, 0);

  const journey = useMemo(() => {
    const score = (n: number) => Math.round(Math.max(0, Math.min(100, n)));
    const budget = Math.max(1, event.totalBudget);
    return [
      { label: 'Arrival', score: score(58 + ((totals.venue || event.allocations.venue || 0) / budget) * 90), note: 'Venue, access & first impression' },
      { label: 'Welcome', score: score(55 + (rawBuffer / budget) * 150), note: 'Comfort and contingency headroom' },
      { label: 'Food', score: score(52 + ((totals.food || event.allocations.food || 0) / budget) * 110), note: 'The part guests remember fastest' },
      { label: 'Vibe', score: score(48 + (((totals.decoration || event.allocations.decoration || 0) + (totals.dj || event.allocations.dj || 0)) / budget) * 100), note: 'Decor + entertainment energy' },
      { label: 'Memories', score: score(50 + ((totals.photography || event.allocations.photography || 0) / budget) * 130), note: 'Photography and keepsakes' },
    ];
  }, [event, totals, rawBuffer]);

  const runChaos = () => {
    const scenarios = [
      { title: '12 extra guests arrive', description: 'Food and guest-dependent costs rise before the event starts.', hit: Math.round(Math.max(1, event.guestCount) * ((totals.food || 0) / Math.max(1, event.guestCount)) * 0.24) },
      { title: 'Venue adds a last-minute charge', description: 'Setup, electricity, cleaning or security lands on the final bill.', hit: Math.round(Math.max(3000, event.totalBudget * 0.07)) },
      { title: 'Rain contingency activates', description: 'Covered space, transport or a quick venue adjustment becomes necessary.', hit: Math.round(Math.max(2500, event.totalBudget * 0.09)) },
      { title: 'A vendor raises the final quote', description: 'One major supplier increases the confirmed price at the last moment.', hit: Math.round(Math.max(2500, event.totalBudget * 0.06)) },
    ];
    const s = scenarios[Math.floor(Math.random() * scenarios.length)];
    const remaining = Math.max(0, buffer - s.hit);
    setChaos({ ...s, buffer: remaining, level: remaining >= event.totalBudget * 0.1 ? 'safe' : remaining > 0 ? 'tight' : 'risk' });
  };

  const modes: Array<{ id: LabMode; label: string; description: string }> = [
    { id: 'twin', label: 'Event Twin', description: 'Three versions of the same budget.' },
    { id: 'opportunity', label: 'Opportunity Cost', description: 'See what a spend replaces.' },
    { id: 'hidden', label: 'Hidden Costs', description: 'Surface costs people forget.' },
    { id: 'chaos', label: 'Chaos Test', description: 'Stress-test before reality does.' },
    { id: 'journey', label: 'Guest Journey', description: 'Score the event as a guest.' },
  ];

  return (
    <section className="relative overflow-hidden rounded-[32px] border border-white/10 bg-[#0c110f] shadow-[0_30px_90px_rgba(0,0,0,0.28)]">
      <div className="absolute -right-32 -top-32 h-80 w-80 rounded-full bg-[#d9b56b]/10 blur-3xl" />
      <div className="relative border-b border-white/10 p-5 sm:p-7">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#d9b56b]/25 bg-[#d9b56b]/10 px-3 py-1.5 text-[10px] font-black uppercase tracking-[0.18em] text-[#e7ca8f]">
              <BrainCircuit className="h-3.5 w-3.5" /> Event Intelligence Lab
            </div>
            <h2 className="mt-3 max-w-3xl text-2xl font-black tracking-tight text-[#f5f0e6] sm:text-4xl">
              Stress-test the celebration before you spend another rupee.
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#89938d]">
              Five decision tools built on your live event plan — not generic calculator demos.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:w-[410px]">
            <div className="rounded-2xl border border-white/8 bg-white/[0.035] p-3">
              <p className="text-[9px] font-black uppercase tracking-wider text-[#75807a]">Planned</p>
              <p className="mt-1 font-mono-num text-lg font-black text-[#f1d08f]">{formatINR(planned)}</p>
            </div>
            <div className="rounded-2xl border border-white/8 bg-white/[0.035] p-3">
              <p className="text-[9px] font-black uppercase tracking-wider text-[#75807a]">Buffer</p>
              <p className="mt-1 font-mono-num text-lg font-black text-[#9cc7a0]">{formatINR(buffer)}</p>
            </div>
            <div className="col-span-2 rounded-2xl border border-[#d9b56b]/15 bg-[#d9b56b]/[0.04] p-3 sm:col-span-1">
              <p className="text-[9px] font-black uppercase tracking-wider text-[#75807a]">Guests</p>
              <p className="mt-1 font-mono-num text-lg font-black text-[#f1f0ea]">{event.guestCount}</p>
            </div>
          </div>
        </div>

        <div className="mt-6 grid gap-2 md:grid-cols-5">
          {modes.map(item => (
            <button key={item.id} type="button" onClick={() => setMode(item.id)}
              className={'rounded-2xl border px-3 py-3 text-left transition-all ' + (mode === item.id
                ? 'border-[#d9b56b]/45 bg-[#d9b56b]/10'
                : 'border-white/8 bg-white/[0.025] hover:border-white/15 hover:bg-white/[0.045]')}>
              <p className={'text-[11px] font-black ' + (mode === item.id ? 'text-[#f0d28f]' : 'text-[#d6d9d4]')}>{item.label}</p>
              <p className="mt-1 text-[9px] leading-relaxed text-[#77817b]">{item.description}</p>
            </button>
          ))}
        </div>
      </div>

      <div className="relative p-5 sm:p-7">
        {mode === 'twin' && (
          <div>
            <div className="mb-5 flex items-start gap-3 rounded-2xl border border-[#d9b56b]/15 bg-[#d9b56b]/[0.035] p-4">
              <GitCompareArrows className="mt-0.5 h-5 w-5 shrink-0 text-[#d9b56b]" />
              <div>
                <p className="text-xs font-black text-[#eee7d8]">One budget. Three outcomes.</p>
                <p className="mt-1 text-[11px] leading-relaxed text-[#8d968f]">Event Twin keeps your live plan as the baseline, then shows a leaner version and an experience-heavy version without changing anything.</p>
              </div>
            </div>
            <div className="grid gap-4 lg:grid-cols-3">
              {[
                { label: 'Lean', sub: 'Protect the buffer', data: twin.lean, accent: 'text-[#9cc7a0]' },
                { label: 'Current', sub: 'Your live plan', data: twin.base, accent: 'text-[#f1d08f]' },
                { label: 'Experience', sub: 'Spend for impact', data: twin.experience, accent: 'text-[#d7b6e7]' },
              ].map(plan => {
                const total = Object.values(plan.data).reduce((sum, value) => sum + (value || 0), 0);
                return (
                  <div key={plan.label} className="rounded-[24px] border border-white/8 bg-white/[0.025] p-5">
                    <p className="text-[9px] font-black uppercase tracking-[0.18em] text-[#727c76]">{plan.label}</p>
                    <p className={'mt-1 text-lg font-black ' + plan.accent}>{formatINR(total)}</p>
                    <p className="mt-1 text-[10px] text-[#727c76]">{plan.sub}</p>
                    <div className="mt-5 space-y-3">
                      {categories.slice(0, 5).map(category => {
                        const value = plan.data[category.key] || 0;
                        return (
                          <div key={category.key}>
                            <div className="flex items-center justify-between text-[10px]">
                              <span className="text-[#9aa19c]">{category.label}</span>
                              <span className="font-mono-num font-bold text-[#d9ddd8]">{formatINR(value)}</span>
                            </div>
                            <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
                              <div className="h-full rounded-full bg-[#b99657]" style={{ width: (event.totalBudget ? Math.min(100, (value / event.totalBudget) * 100) : 0) + '%' }} />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {mode === 'opportunity' && (
          <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="rounded-[26px] border border-white/8 bg-white/[0.025] p-5">
              <p className="text-[9px] font-black uppercase tracking-[0.18em] text-[#737d77]">Decision amount</p>
              <div className="mt-4 flex items-center gap-3 rounded-2xl border border-white/10 bg-black/20 px-4 py-3">
                <span className="font-mono-num text-lg font-black text-[#d9b56b]">₹</span>
                <input type="number" min={0} value={amount} onChange={e => setAmount(Math.max(0, Number(e.target.value) || 0))}
                  className="w-full bg-transparent font-mono-num text-2xl font-black text-[#f3efe5] outline-none" />
              </div>
              <p className="mt-3 text-[11px] leading-relaxed text-[#7f8983]">Instead of asking “Can I afford it?”, see what this amount buys elsewhere in your event.</p>
              <div className="mt-5 rounded-2xl border border-[#d9b56b]/15 bg-[#d9b56b]/[0.04] p-4">
                <p className="text-[9px] font-black uppercase tracking-wider text-[#8b806c]">Budget impact</p>
                <p className="mt-1 font-mono-num text-2xl font-black text-[#f1d08f]">{event.totalBudget ? Math.round((amount / event.totalBudget) * 100) : 0}%</p>
                <p className="mt-1 text-[10px] text-[#7e8882]">of your total event budget</p>
              </div>
            </div>
            <div className="space-y-3">
              {[
                { label: 'Guest meals', value: Math.floor(amount / Math.max(1, (totals.food || event.allocations.food || 0) / Math.max(1, event.guestCount))), suffix: 'additional guests', icon: <Users className="h-4 w-4" /> },
                { label: 'Guest cost', value: Math.round(amount / Math.max(1, event.guestCount)), suffix: '₹ per current guest', icon: <Coins className="h-4 w-4" /> },
                { label: 'Buffer trade-off', value: Math.round(amount), suffix: 'buffer rupees', icon: <ShieldAlert className="h-4 w-4" /> },
              ].map(item => (
                <div key={item.label} className="flex items-center justify-between gap-4 rounded-[22px] border border-white/8 bg-white/[0.025] p-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#d9b56b]/10 text-[#d9b56b]">{item.icon}</div>
                    <div><p className="text-xs font-black text-[#e5e6e1]">{item.label}</p><p className="mt-0.5 text-[10px] text-[#77817b]">{item.suffix}</p></div>
                  </div>
                  <p className="font-mono-num text-lg font-black text-[#f0d18f]">{item.value.toLocaleString('en-IN')}</p>
                </div>
              ))}
              <div className="rounded-[22px] border border-[#9cc7a0]/15 bg-[#9cc7a0]/[0.04] p-4">
                <p className="text-xs font-black text-[#a9d1ac]">Decision rule</p>
                <p className="mt-1 text-[11px] leading-relaxed text-[#84908a]">{amount <= buffer + headroom ? 'This spend has room. The trade-off is flexibility, not feasibility.' : 'This spend is bigger than your current cushion. Add it only if you deliberately reduce another category.'}</p>
              </div>
            </div>
          </div>
        )}

        {mode === 'hidden' && (
          <div>
            <div className="flex flex-col justify-between gap-4 rounded-[24px] border border-[#d9b56b]/15 bg-[#d9b56b]/[0.035] p-5 sm:flex-row sm:items-center">
              <div>
                <p className="text-[9px] font-black uppercase tracking-[0.18em] text-[#8a806e]">Estimated forgotten spend</p>
                <p className="mt-1 font-mono-num text-3xl font-black text-[#f1d08f]">{formatINR(hiddenTotal)}</p>
                <p className="mt-1 max-w-xl text-[10px] leading-relaxed text-[#7f8983]">Planning allowance only — not vendor pricing. These are common cost buckets that can appear around the main category.</p>
              </div>
              <AlertTriangle className="h-8 w-8 text-[#d9b56b]" />
            </div>
            <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {hidden.map(item => (
                <div key={item.key} className="rounded-[22px] border border-white/8 bg-white/[0.025] p-4">
                  <div className="flex items-center justify-between"><div className="flex items-center gap-2 text-[#cfd3cf]">{item.icon}<span className="text-xs font-black">{item.label}</span></div><span className="text-[9px] font-bold text-[#7e8882]">{Math.round(item.rate * 100)}%</span></div>
                  <p className="mt-4 font-mono-num text-xl font-black text-[#e8d09a]">{formatINR(item.amount)}</p>
                  <p className="mt-1 text-[10px] text-[#77817b]">suggested contingency allowance</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {mode === 'chaos' && (
          <div className="grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="rounded-[26px] border border-white/8 bg-white/[0.025] p-6">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#d9b56b]/20 bg-[#d9b56b]/10"><CloudRain className="h-5 w-5 text-[#d9b56b]" /></div>
                <div><p className="text-[9px] font-black uppercase tracking-[0.18em] text-[#777f7a]">Chaos simulator</p><h3 className="mt-1 text-xl font-black text-[#f0eee7]">What happens when the plan gets punched?</h3><p className="mt-2 text-[11px] leading-relaxed text-[#7f8983]">One realistic last-minute problem hits the current plan. EventBudget measures whether your buffer survives.</p></div>
              </div>
              <button type="button" onClick={runChaos} className="mt-6 inline-flex items-center gap-2 rounded-2xl bg-[#d9b56b] px-5 py-3 text-xs font-black text-[#0b0e0d] transition hover:-translate-y-0.5 hover:bg-[#edcc86]"><ShieldAlert className="h-4 w-4" /> Throw a problem at my event</button>
            </div>
            <div className="rounded-[26px] border border-white/8 bg-black/15 p-6">
              {chaos ? (
                <>
                  <div className="flex items-center justify-between gap-3">
                    <span className={'rounded-full px-2.5 py-1 text-[9px] font-black uppercase tracking-wider ' + (chaos.level === 'safe' ? 'bg-[#9cc7a0]/10 text-[#a8d0ab]' : chaos.level === 'tight' ? 'bg-[#d9b56b]/10 text-[#e7ca8f]' : 'bg-red-400/10 text-red-300')}>{chaos.level === 'safe' ? 'Survives' : chaos.level === 'tight' ? 'Tight' : 'Breaks'}</span>
                    <span className="font-mono-num text-sm font-black text-[#f1d08f]">−{formatINR(chaos.hit)}</span>
                  </div>
                  <h4 className="mt-4 text-lg font-black text-[#f0eee7]">{chaos.title}</h4>
                  <p className="mt-1 text-[11px] leading-relaxed text-[#7f8983]">{chaos.description}</p>
                  <div className="mt-5 rounded-2xl border border-white/8 bg-white/[0.025] p-4"><p className="text-[9px] font-black uppercase tracking-wider text-[#727c76]">Buffer after impact</p><p className="mt-1 font-mono-num text-2xl font-black text-[#f0d28f]">{formatINR(chaos.buffer)}</p></div>
                </>
              ) : (
                <div className="flex h-full min-h-[190px] items-center justify-center text-center"><div><ShieldAlert className="mx-auto h-7 w-7 text-[#626b65]" /><p className="mt-3 text-xs font-black text-[#b6bbb7]">No stress test yet</p><p className="mt-1 text-[10px] text-[#707a74]">Press the button. Let reality fight back.</p></div></div>
              )}
            </div>
          </div>
        )}

        {mode === 'journey' && (
          <div>
            <div className="mb-5 rounded-[24px] border border-[#d9b56b]/15 bg-[#d9b56b]/[0.035] p-5">
              <p className="text-[9px] font-black uppercase tracking-[0.18em] text-[#8b806d]">Guest perspective</p>
              <h3 className="mt-1 text-xl font-black text-[#f0eee7]">Where does your event actually feel good?</h3>
              <p className="mt-1 text-[11px] text-[#7f8983]">Arrival → comfort → food → vibe → memories.</p>
            </div>
            <div className="grid gap-3 md:grid-cols-5">
              {journey.map((stage, index) => (
                <div key={stage.label} className="relative rounded-[22px] border border-white/8 bg-white/[0.025] p-4">
                  <div className="flex items-center justify-between"><span className="text-[9px] font-black uppercase tracking-wider text-[#666f69]">0{index + 1}</span><span className="font-mono-num text-sm font-black text-[#e9cd90]">{stage.score}</span></div>
                  <div className="mt-4 h-20 rounded-xl bg-white/[0.035] p-2"><div className="flex h-full items-end gap-1">{Array.from({ length: 8 }).map((_, i) => <div key={i} className="flex-1 rounded-t bg-[#b99657]/70" style={{ height: Math.max(10, Math.min(100, stage.score - 45 + i * 5)) + '%' }} />)}</div></div>
                  <p className="mt-4 text-xs font-black text-[#dfe2dd]">{stage.label}</p><p className="mt-1 text-[10px] leading-relaxed text-[#707a74]">{stage.note}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="relative flex flex-col gap-3 border-t border-white/8 bg-black/10 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-7">
        <div className="flex items-center gap-2 text-[10px] text-[#707a74]"><Lightbulb className="h-3.5 w-3.5 text-[#d9b56b]" /><span>Simulations are decision support. Nothing changes automatically.</span></div>
        <div className="inline-flex items-center gap-1.5 text-[10px] font-bold text-[#a7b0aa]">Live plan <ArrowRight className="h-3 w-3 text-[#d9b56b]" /> Intelligence</div>
      </div>
    </section>
  );
};
