'use client';
import React, { useRef } from 'react';
import Link from 'next/link';
import { ChevronLeft, ChevronRight, Sparkles, ArrowUpRight, Smartphone } from 'lucide-react';
import AppImage from '@/components/ui/AppImage';

interface TechBrand {
  id: string;
  name: string;
  logo: string;
  tagline: string;
  popularModels: string;
  category: string;
}

const techBrands: TechBrand[] = [
  {
    id: 'apple',
    name: 'Apple',
    logo: '/assets/images/brands/apple.svg',
    tagline: 'iPhone, MacBook & iPad Series',
    popularModels: '60+ Devices Supported',
    category: 'cat-smartphone',
  },
  {
    id: 'samsung',
    name: 'Samsung',
    logo: '/assets/images/brands/samsung.svg',
    tagline: 'Galaxy S, Z-Fold & Tab Series',
    popularModels: '50+ Devices Supported',
    category: 'cat-smartphone',
  },
  {
    id: 'google',
    name: 'Google Pixel',
    logo: '/assets/images/brands/google.svg',
    tagline: 'Pixel Pro & Fold Series',
    popularModels: '20+ Devices Supported',
    category: 'cat-smartphone',
  },
  {
    id: 'oneplus',
    name: 'OnePlus',
    logo: '/assets/images/brands/oneplus.svg',
    tagline: 'Flagship, R & Nord Series',
    popularModels: '35+ Devices Supported',
    category: 'cat-smartphone',
  },
  {
    id: 'xiaomi',
    name: 'Xiaomi',
    logo: '/assets/images/brands/xiaomi.svg',
    tagline: 'Xiaomi Ultra & Redmi Note',
    popularModels: '45+ Devices Supported',
    category: 'cat-smartphone',
  },
  {
    id: 'dell',
    name: 'Dell',
    logo: '/assets/images/brands/dell.svg',
    tagline: 'XPS, Alienware & Inspiron',
    popularModels: '30+ Laptops Supported',
    category: 'cat-laptop',
  },
  {
    id: 'hp',
    name: 'HP',
    logo: '/assets/images/brands/hp.svg',
    tagline: 'Spectre, Envy & Omen Series',
    popularModels: '28+ Laptops Supported',
    category: 'cat-laptop',
  },
  {
    id: 'lenovo',
    name: 'Lenovo',
    logo: '/assets/images/brands/lenovo.svg',
    tagline: 'ThinkPad, Legion & Yoga Series',
    popularModels: '35+ Devices Supported',
    category: 'cat-laptop',
  },
  {
    id: 'asus',
    name: 'ASUS',
    logo: '/assets/images/brands/asus.svg',
    tagline: 'ROG, ZenBook & VivoBook',
    popularModels: '25+ Laptops Supported',
    category: 'cat-laptop',
  },
];

export default function CameraBrandsCarousel() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: 'left' | 'right') => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({
      left: dir === 'left' ? -320 : 320,
      behavior: 'smooth',
    });
  };

  return (
    <section className="py-10 lg:py-14 bg-gradient-to-b from-slate-50 to-white border-y border-slate-200/70">
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-green-50 border border-green-200 text-[11px] font-black uppercase tracking-wider text-[#c2410c] mb-2.5">
              <Sparkles size={12} className="text-[#ea580c]" />
              <span>SUPPORTED MANUFACTURERS</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-[#0B2545] tracking-tight">
              Top Tech Brands We{' '}
              <span className="bg-gradient-to-r from-[#c2410c] to-[#f97316] bg-clip-text text-transparent">
                Buy, Sell &amp; Repair
              </span>
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              Guaranteed peak valuations, certified refurbished inventory, and OEM-grade repairs across Apple, Samsung, Google, OnePlus, Dell, HP, Lenovo &amp; more.
            </p>
          </div>

          <div className="flex items-center gap-2 self-end sm:self-auto">
            <button
              type="button"
              onClick={() => scroll('left')}
              aria-label="Scroll brands left"
              className="w-10 h-10 rounded-full border border-slate-200 bg-white hover:border-[#ea580c] hover:text-[#c2410c] flex items-center justify-center shadow-sm transition-colors"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              onClick={() => scroll('right')}
              aria-label="Scroll brands right"
              className="w-10 h-10 rounded-full border border-slate-200 bg-white hover:border-[#ea580c] hover:text-[#c2410c] flex items-center justify-center shadow-sm transition-colors"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        {/* 3D Interactive Brand Cards */}
        <div
          ref={scrollRef}
          className="flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide perspective-1000"
        >
          {techBrands.map((brand) => (
            <Link
              key={brand.id}
              href={`/sell-device-get-quote?cat=${brand.category}`}
              className="card-3d snap-start shrink-0 w-64 sm:w-72 rounded-2xl bg-white border border-slate-200/90 hover:border-[#ea580c] p-5 shadow-sm hover:shadow-xl hover:shadow-green-900/10 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-14 h-14 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center p-2.5 group-hover:bg-green-50/70 transition-colors">
                    <AppImage
                      src={brand.logo}
                      alt={brand.name}
                      width={40}
                      height={40}
                      className="max-w-full max-h-full object-contain"
                    />
                  </div>
                  <div className="w-8 h-8 rounded-full bg-slate-100 group-hover:bg-[#0B2545] text-slate-500 group-hover:text-white flex items-center justify-center transition-colors">
                    <ArrowUpRight size={15} />
                  </div>
                </div>

                <h3 className="font-black text-lg text-[#0B2545] group-hover:text-[#c2410c] transition-colors">
                  {brand.name}
                </h3>
                <p className="text-xs font-medium text-slate-500 mt-0.5">{brand.tagline}</p>
              </div>

              <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                <span className="inline-flex items-center gap-1.5 font-semibold text-slate-600">
                  <Smartphone size={13} className="text-[#ea580c]" />
                  {brand.popularModels}
                </span>
                <span className="font-extrabold text-[#c2410c] group-hover:translate-x-0.5 transition-transform">
                  Quote →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
