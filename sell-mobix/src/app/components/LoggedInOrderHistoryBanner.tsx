'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Package, MapPin, ArrowRight, History, Sparkles } from 'lucide-react';
import { getCurrentUser, CustomerUser } from '@/lib/auth';

export default function LoggedInOrderHistoryBanner() {
  const [user, setUser] = useState<CustomerUser | null>(null);

  useEffect(() => {
    setUser(getCurrentUser());
    const onAuthChange = () => setUser(getCurrentUser());
    window.addEventListener('sellmobix_auth_changed', onAuthChange);
    return () => window.removeEventListener('sellmobix_auth_changed', onAuthChange);
  }, []);

  if (!user) return null;

  return (
    <section className="w-full bg-gradient-to-r from-[#0B2545] via-[#0f315c] to-[#15803d] text-white py-3.5 border-b border-emerald-500/30 fade-in">
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-white/15 border border-white/20 flex items-center justify-center text-emerald-300 shrink-0 float-3d">
            <History size={20} />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <p className="text-sm font-black tracking-tight">
                Welcome back, {user.name || user.phone}!
              </p>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/25 text-emerald-200 text-[10px] font-bold">
                <Sparkles size={10} /> Verified Account
              </span>
            </div>
            <p className="text-xs text-slate-200">
              Access your Sell, Buy, and Repair order history, download receipts, or track your rider live.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5 w-full sm:w-auto">
          <Link
            href="/my-orders"
            className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs shadow-lg transition-all hover:-translate-y-0.5"
          >
            <Package size={14} />
            <span>Customer Order History</span>
            <ArrowRight size={13} />
          </Link>
          <Link
            href="/track-order"
            className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold text-xs transition-all"
          >
            <MapPin size={14} className="text-emerald-300" />
            <span>Track Live</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
