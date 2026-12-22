'use client';

import React from 'react';
import Link from 'next/link';
import {
  MapPin,
  TrendingUp,
  Cpu,
  Wallet,
  ArrowRight,
  LogIn,
  UserPlus,
  CheckCircle2,
  Truck,
  ClipboardCheck,
  Sparkles,
  Quote,
} from 'lucide-react';
import CustomerHeader from '@/components/CustomerHeader';
import CustomerFooter from '@/components/CustomerFooter';

const WHY_PILLARS = [
  {
    icon: MapPin,
    title: 'Get leads from the locations you choose',
    desc: 'Over 3.5K+ verified Sell, Buy & Repair leads generated on the SellMobix marketplace every week in your selected PIN codes.',
  },
  {
    icon: TrendingUp,
    title: 'Grow your inventory & Accelerate profit',
    desc: 'Access a wide range of smartphones, laptops, tablets, smartwatches & cameras and choose the exact devices you want.',
  },
  {
    icon: Cpu,
    title: 'We do everything for you',
    desc: 'Our smart pricing engine generates device condition reports & calculates instant quotes automatically. All you need is to pick up the device.',
  },
  {
    icon: Wallet,
    title: 'Pay less, earn more & Get more',
    desc: 'Hassle-free payouts with minimal platform commission and instant wallet settlements on every completed order.',
  },
];

const HOW_IT_WORKS_STEPS = [
  {
    step: '01',
    title: 'Customer places an order on SellMobix',
    desc: 'Customer places an order to sell, buy, or repair their device on SellMobix & chooses a convenient doorstep pickup date and time slot.',
    badge: 'PICKUP PENDING',
    icon: ClipboardCheck,
  },
  {
    step: '02',
    title: 'Instant device details & quote shared with you',
    desc: 'SellMobix shares the complete device diagnostic details and quoted price on the Partner Panel & App with you. You can accept or manage the lead in one tap.',
    badge: 'PARTNER LEAD ALERT',
    icon: Sparkles,
  },
  {
    step: '03',
    title: 'Connect via Masked IVR & dispatch your rider',
    desc: 'After accepting the order, connect securely with the customer via ZegoCloud Masked IVR, track your rider live on GPS, and pick up the device on time.',
    badge: 'LIVE RIDER TRACKING',
    icon: Truck,
  },
  {
    step: '04',
    title: 'Instant payout & re-sell for maximum margin',
    desc: 'Upon 45-point doorstep verification, SellMobix processes instant UPI / IMPS payout to the customer. The device is now yours to re-sell & earn profit.',
    badge: 'INSTANT SETTLEMENT',
    icon: CheckCircle2,
  },
];

const PARTNER_TESTIMONIALS = [
  {
    name: 'Mr. Jitin Jacob',
    since: 'SellMobix Partner since 2022',
    quote:
      'In the beginning, I got 100 leads per month. Now, this has increased to 500+ leads every month. This has been an incredible journey to scale my store.',
  },
  {
    name: 'Mr. Jamshed Ali',
    since: 'SellMobix Partner for 3 years',
    quote:
      'My business has grown manifolds. Earlier I had 2 executives to help me, now my store has scaled so much that even 8 riders are busy daily.',
  },
  {
    name: 'Mr. Sayed Saif',
    since: 'SellMobix Partner since 2023',
    quote:
      'My leads have increased with every passing day because of the wide reach of SellMobix. Online UPI/IMPS payouts make transactions effortless.',
  },
  {
    name: 'Mr. Piyush Sharma',
    since: 'SellMobix Partner for 2 years',
    quote:
      'Live rider tracking and transparent device condition reports have made doorstep pickups super smooth for both our riders and customers.',
  },
];

export default function BecomePartnerPage() {
  return (
    <main className="min-h-screen bg-white flex flex-col">
      <CustomerHeader />

      {/* 1. Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#f0fdf4] via-white to-[#dcfce7]/50 py-14 sm:py-20 border-b border-slate-100">
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-100 text-emerald-800 text-xs font-extrabold uppercase tracking-wider">
              <Sparkles size={13} /> SellMobix Business Partner Program
            </div>
            <h1 className="text-3xl sm:text-5xl font-black text-[#0B2545] tracking-tight leading-tight">
              Grow your business profits by <span className="text-[#16a34a]">10X</span>
            </h1>
            <p className="text-slate-600 text-base sm:text-lg max-w-xl leading-relaxed">
              Join our growing network of 600+ verified device partners across India and start expanding your profit margins with daily Sell, Buy &amp; Repair leads.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="/partner/login?mode=signup"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[#16a34a] hover:bg-[#15803d] text-white font-black text-sm shadow-lg shadow-emerald-600/25 transition-all hover:-translate-y-0.5"
              >
                <UserPlus size={16} />
                <span>Become a Partner (Register)</span>
                <ArrowRight size={16} />
              </Link>
              <Link
                href="/partner/login"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl border-2 border-[#0B2545] text-[#0B2545] hover:bg-[#0B2545] hover:text-white font-black text-sm transition-all"
              >
                <LogIn size={16} />
                <span>Partner Sign In</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="card-3d relative rounded-3xl bg-gradient-to-br from-[#0B2545] to-[#15803d] p-7 text-white shadow-2xl overflow-hidden">
              <div className="absolute -right-8 -top-8 w-40 h-40 rounded-full bg-emerald-400/20 blur-2xl" />
              <div className="relative z-10 space-y-5">
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full bg-white/15 text-xs font-bold">
                    600+ Active Partners
                  </span>
                  <span className="text-2xl font-black text-emerald-300">10X ROI</span>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-4 rounded-2xl bg-white/10 border border-white/15">
                    <p className="text-2xl font-black text-emerald-300">3,500+</p>
                    <p className="text-xs text-slate-200 mt-0.5">Daily Marketplace Leads</p>
                  </div>
                  <div className="p-4 rounded-2xl bg-white/10 border border-white/15">
                    <p className="text-2xl font-black text-emerald-300">20+ Cities</p>
                    <p className="text-xs text-slate-200 mt-0.5">Serviceable PIN Network</p>
                  </div>
                </div>
                <div className="p-4 rounded-2xl bg-white/10 border border-white/15 flex items-center gap-3">
                  <CheckCircle2 size={20} className="text-emerald-300 shrink-0" />
                  <p className="text-xs text-slate-100 font-medium">
                    Instant partner onboarding, live rider GPS tracking &amp; zero hidden charges.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Why Become a SellMobix Business Partner? */}
      <section className="py-14 sm:py-16 bg-slate-50/70">
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <h2 className="text-2xl sm:text-3xl font-black text-[#0B2545]">
              Why Become a SellMobix Business Partner?
            </h2>
            <div className="w-16 h-1 bg-[#16a34a] rounded-full mt-3" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {WHY_PILLARS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="card-3d bg-white rounded-2xl border border-slate-200 p-6 shadow-xs hover:shadow-lg transition-all"
                >
                  <div className="w-12 h-12 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-[#16a34a] mb-4">
                    <Icon size={24} />
                  </div>
                  <h3 className="font-extrabold text-[#0B2545] text-base mb-2">{item.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. How does this work? */}
      <section className="py-14 sm:py-16 bg-white">
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <h2 className="text-2xl sm:text-3xl font-black text-[#0B2545]">How does this work?</h2>
            <div className="w-16 h-1 bg-[#16a34a] rounded-full mt-3" />
          </div>

          <div className="space-y-8">
            {HOW_IT_WORKS_STEPS.map((s, idx) => {
              const Icon = s.icon;
              const isEven = idx % 2 === 1;
              return (
                <div
                  key={s.step}
                  className={`grid grid-cols-1 md:grid-cols-12 gap-6 items-center p-6 sm:p-8 rounded-3xl border border-slate-200 bg-slate-50/50 ${
                    isEven ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  <div className={`md:col-span-7 space-y-2 ${isEven ? 'md:order-2' : ''}`}>
                    <span className="inline-block px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-black">
                      STEP {s.step} · {s.badge}
                    </span>
                    <h3 className="text-lg sm:text-xl font-black text-[#0B2545]">{s.title}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{s.desc}</p>
                  </div>
                  <div className={`md:col-span-5 flex justify-center ${isEven ? 'md:order-1' : ''}`}>
                    <div className="w-32 h-32 rounded-3xl bg-gradient-to-br from-emerald-50 to-emerald-100 border border-emerald-200 flex flex-col items-center justify-center text-[#16a34a] shadow-inner float-3d">
                      <Icon size={44} />
                      <span className="text-[10px] font-black uppercase tracking-wider mt-2 text-emerald-800">
                        Step {s.step}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. What Our Partners Say About Us? */}
      <section className="py-14 sm:py-16 bg-slate-50">
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <h2 className="text-2xl sm:text-3xl font-black text-[#0B2545]">
              What Our Partners Say About Us?
            </h2>
            <div className="w-16 h-1 bg-[#16a34a] rounded-full mt-3" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {PARTNER_TESTIMONIALS.map((t) => (
              <div
                key={t.name}
                className="card-3d bg-white rounded-2xl border border-slate-200 p-6 flex flex-col justify-between shadow-xs"
              >
                <div>
                  <Quote size={24} className="text-emerald-200 mb-3" />
                  <p className="text-xs text-slate-600 leading-relaxed mb-5">{t.quote}</p>
                </div>
                <div className="flex items-center gap-3 pt-4 border-t border-slate-100">
                  <div className="w-10 h-10 rounded-full bg-[#0B2545] text-white flex items-center justify-center font-black text-sm shrink-0">
                    {t.name.replace(/^Mr\.\s*/i, '').charAt(0)}
                  </div>
                  <div>
                    <p className="text-xs font-black text-[#0B2545]">{t.name}</p>
                    <p className="text-[11px] text-slate-500">{t.since}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Bottom CTA Banner */}
      <section className="py-12 bg-white">
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-[#0B2545] text-white p-8 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl">
            <div>
              <h2 className="text-2xl sm:text-3xl font-black tracking-tight">
                Excited to take your business to newer heights?
              </h2>
              <p className="text-slate-300 text-sm mt-1">
                Register your store in 2 minutes or sign in to your existing Partner Dashboard.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                href="/partner/login?mode=signup"
                className="px-6 py-3.5 rounded-xl bg-[#16a34a] hover:bg-[#15803d] text-white font-black text-sm transition-all"
              >
                Become a Partner
              </Link>
              <Link
                href="/partner/login"
                className="px-6 py-3.5 rounded-xl bg-white text-[#0B2545] hover:bg-slate-100 font-black text-sm transition-all"
              >
                Sign In
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CustomerFooter />
    </main>
  );
}
