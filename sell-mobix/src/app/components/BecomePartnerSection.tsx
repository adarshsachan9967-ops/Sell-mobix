'use client';

import React from 'react';
import Link from 'next/link';
import { Store, ArrowRight, TrendingUp, ShieldCheck, Truck, Sparkles } from 'lucide-react';

export default function BecomePartnerSection() {
  return (
    <section className="py-10 sm:py-14 bg-white">
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
        <div className="card-3d relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0B2545] via-[#0f3057] to-[#15803d] text-white p-7 sm:p-10 lg:p-12 shadow-2xl border border-emerald-500/20">
          <div className="absolute -right-12 -top-12 w-64 h-64 rounded-full bg-emerald-400/15 blur-3xl pointer-events-none" />
          <div className="absolute -left-12 -bottom-12 w-64 h-64 rounded-full bg-lime-400/10 blur-3xl pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-200 text-xs font-extrabold uppercase tracking-wider">
                <Store size={13} /> Partner With India&apos;s Fastest Tech ReCommerce Network
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight">
                Become a <span className="text-emerald-300">SellMobix Partner</span> &amp; Grow Your Store Revenue
              </h2>
              <p className="text-slate-200 text-sm sm:text-base max-w-2xl leading-relaxed">
                Get pre-verified doorstep Sell, Buy, and Repair orders in your city, manage your own rider fleet with live GPS tracking, and earn guaranteed commissions on every completed order.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                <div className="flex items-center gap-2.5 bg-white/10 border border-white/15 rounded-2xl px-4 py-3 backdrop-blur-xs">
                  <TrendingUp size={18} className="text-emerald-300 shrink-0" />
                  <span className="text-xs font-bold">High Daily Order Flow</span>
                </div>
                <div className="flex items-center gap-2.5 bg-white/10 border border-white/15 rounded-2xl px-4 py-3 backdrop-blur-xs">
                  <Truck size={18} className="text-emerald-300 shrink-0" />
                  <span className="text-xs font-bold">Free Pickup &amp; Rider Tracking</span>
                </div>
                <div className="flex items-center gap-2.5 bg-white/10 border border-white/15 rounded-2xl px-4 py-3 backdrop-blur-xs">
                  <ShieldCheck size={18} className="text-emerald-300 shrink-0" />
                  <span className="text-xs font-bold">Instant Wallet Settlements</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 lg:items-end justify-center">
              <Link
                href="/become-partner"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-2xl bg-gradient-to-r from-emerald-400 to-lime-400 hover:from-emerald-300 hover:to-lime-300 text-slate-950 font-black text-sm shadow-xl transition-all hover:-translate-y-1"
              >
                <Sparkles size={16} />
                <span>Become SellMobix Partner</span>
                <ArrowRight size={16} />
              </Link>
              <Link
                href="/partner/login"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold text-xs transition-all"
              >
                <span>Existing Partner Login →</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
