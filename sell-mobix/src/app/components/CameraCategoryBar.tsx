'use client';
import React from 'react';
import Link from 'next/link';
import { categories } from '@/lib/sellMobixData';

export default function CameraCategoryBar() {
  const activeCategories = categories.filter((c) => c.active);

  return (
    <section className="py-4 sm:py-6 bg-white border-b border-slate-100">
      <div className="max-w-screen-2xl mx-auto px-3 sm:px-6 lg:px-8 xl:px-10">
        <div className="flex items-center justify-between mb-3 sm:mb-4">
          <h2 className="text-base sm:text-xl font-black text-[#0B2545] tracking-tight">
            Sell Your Old Device Now
          </h2>
          <Link
            href="/sell-device-get-quote"
            className="text-xs font-bold text-[#15803d] hover:text-[#0B2545]"
          >
            Sell More →
          </Link>
        </div>

        {/* Clean Cashify-style 4-col mobile / 8-col desktop row */}
        <div className="grid grid-cols-4 lg:grid-cols-8 gap-2.5 sm:gap-4">
          {activeCategories.map((cat) => (
            <Link
              key={cat.id}
              href={`/sell-device-get-quote?cat=${cat.id}`}
              className="group flex flex-col items-center text-center"
            >
              <div className="card-3d w-full h-20 sm:h-24 rounded-xl sm:rounded-2xl bg-[#f0fdf4] group-hover:bg-[#dcfce7] border border-[#dcfce7] group-hover:border-[#16a34a] flex items-center justify-center p-2.5 overflow-hidden transition-all duration-300 group-hover:-translate-y-1.5 group-hover:shadow-md">
                <img
                  src={cat.image}
                  alt={cat.alt}
                  className="max-w-full max-h-full w-auto h-auto object-contain group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <span className="mt-1.5 text-[11px] sm:text-xs font-semibold text-[#0B2545] group-hover:text-[#15803d] leading-tight line-clamp-2">
                {cat.name}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
