'use client';
import React from 'react';
import Link from 'next/link';
import { Check, X, Sparkles, ShieldCheck, ArrowRight, Store, Users } from 'lucide-react';

const sellMobixPoints = [
  {
    title: 'Objective AI Valuation',
    desc: 'Live market pricing based on hardware diagnostics & battery health — zero haggling.',
  },
  {
    title: 'Instant UPI / IMPS in 2 Mins',
    desc: 'Receive full payment directly in your bank account before handing over your device.',
  },
  {
    title: 'Free Doorstep Pickup & Repair',
    desc: 'Certified technicians visit your home or office across 200+ Indian cities at ₹0 travel fee.',
  },
  {
    title: 'DoD 5220.22-M Data Wipe',
    desc: 'Military-grade factory data sanitization plus digital GST invoice & indemnity certificate.',
  },
  {
    title: '6–12 Months Warranty',
    desc: 'Every refurbished device & doorstep repair is backed by comprehensive replacement coverage.',
  },
];

const offlineShopPoints = [
  'Arbitrary verbal quotes with heavy dealer margins deducted',
  'Delayed cash/cheque payments or forced store credit',
  'Must travel in traffic with expensive phones & laptops',
  'Subjective visual checks used to drop price at the counter',
  'Rarely performs certified data wipe; no formal legal receipt',
];

const classifiedPoints = [
  'Endless lowballers, spam calls, and unpredictable bargaining',
  'High risk of fake payment screenshots or counterfeit cash',
  'Unsafe meetups with strangers in parking lots or at home',
  'Buyers demanding free testing days without security deposit',
  'Zero data-wipe support or legal transfer protection',
];

export default function CompetitiveComparisonTable() {
  return (
    <section className="py-12 lg:py-16 bg-white relative overflow-hidden w-full">
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-green-50 border border-green-200 text-[#15803d] text-xs font-black uppercase tracking-wider mb-3">
            <Sparkles size={13} className="text-[#16a34a]" />
            Honest Market Comparison
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#0B2545] tracking-tight">
            Why Smart Customers Choose{' '}
            <span className="bg-gradient-to-r from-[#15803d] to-[#65a30d] bg-clip-text text-transparent">
              SellMobix
            </span>
          </h2>
          <p className="text-slate-600 mt-2 text-xs sm:text-sm lg:text-base max-w-xl mx-auto">
            See how buying, selling, and repairing tech on SellMobix compares against local offline shops and online classifieds.
          </p>
        </div>

        {/* 3-Column Modern Comparison Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch perspective-1000">
          {/* Card 1: SellMobix (Featured Navy & Green 3D Card) */}
          <div className="card-3d rounded-3xl bg-gradient-to-br from-[#0B2545] via-[#0F3460] to-[#134E4A] text-white p-7 sm:p-8 shadow-2xl shadow-slate-900/20 border-2 border-[#16a34a] flex flex-col justify-between relative overflow-hidden">
            <div className="absolute -top-16 -right-16 w-48 h-48 bg-green-400/15 rounded-full blur-3xl pointer-events-none" />
            <div>
              <div className="flex items-center justify-between gap-2 mb-5">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#16a34a] text-white text-[11px] font-black uppercase tracking-wider">
                  <ShieldCheck size={13} /> Recommended
                </span>
                <span className="text-xs font-bold text-green-300">100% Verified</span>
              </div>

              <h3 className="text-2xl font-black text-white mb-1">SellMobix Platform</h3>
              <p className="text-xs text-slate-300 mb-6">
                AI-powered buyback, certified refurbished store &amp; 60-min doorstep repair.
              </p>

              <ul className="space-y-4">
                {sellMobixPoints.map((pt) => (
                  <li key={pt.title} className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-full bg-[#16a34a]/25 border border-[#4ADE80]/40 text-[#4ADE80] flex items-center justify-center shrink-0 mt-0.5">
                      <Check size={14} strokeWidth={3} />
                    </span>
                    <div>
                      <p className="text-sm font-extrabold text-white">{pt.title}</p>
                      <p className="text-xs text-slate-300 leading-relaxed mt-0.5">{pt.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <Link
              href="/sell-device-get-quote"
              className="mt-8 w-full py-3.5 px-5 rounded-2xl bg-gradient-to-r from-[#15803d] to-[#65a30d] hover:from-[#166534] hover:to-[#4D7C0F] text-white font-extrabold text-sm shadow-lg flex items-center justify-center gap-2 transition-all"
            >
              <span>Get Instant Quote</span>
              <ArrowRight size={16} />
            </Link>
          </div>

          {/* Card 2: Offline Local Shops */}
          <div className="card-3d rounded-3xl bg-slate-50 border border-slate-200 p-7 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-5">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-200 text-slate-700 text-[11px] font-bold uppercase tracking-wider">
                  <Store size={13} /> Traditional
                </span>
              </div>
              <h3 className="text-xl font-black text-[#0B2545] mb-1">Offline Local Shops</h3>
              <p className="text-xs text-slate-500 mb-6">
                Walk-in mobile markets and unverified local repair counters.
              </p>

              <ul className="space-y-4">
                {offlineShopPoints.map((text) => (
                  <li key={text} className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center shrink-0 mt-0.5">
                      <X size={14} strokeWidth={2.5} />
                    </span>
                    <span className="text-xs sm:text-sm text-slate-600 leading-relaxed">{text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Card 3: Online Classifieds */}
          <div className="card-3d rounded-3xl bg-slate-50 border border-slate-200 p-7 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-5">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-200 text-slate-700 text-[11px] font-bold uppercase tracking-wider">
                  <Users size={13} /> Peer-to-Peer
                </span>
              </div>
              <h3 className="text-xl font-black text-[#0B2545] mb-1">Online Classifieds</h3>
              <p className="text-xs text-slate-500 mb-6">
                Unverified listings, random meetups, and zero buyer/seller protection.
              </p>

              <ul className="space-y-4">
                {classifiedPoints.map((text) => (
                  <li key={text} className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center shrink-0 mt-0.5">
                      <X size={14} strokeWidth={2.5} />
                    </span>
                    <span className="text-xs sm:text-sm text-slate-600 leading-relaxed">{text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
