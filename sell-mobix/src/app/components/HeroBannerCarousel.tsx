'use client';
import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import {
  ChevronLeft,
  ChevronRight,
  Sparkles,
  ShieldCheck,
  Zap,
  Truck,
  Camera,
  ArrowRight,
  Search,
  CheckCircle,
  TrendingUp,
} from 'lucide-react';
import { deviceModels, brands } from '@/lib/sellMobixData';

interface HeroSlide {
  id: string;
  badge: string;
  titlePrefix: string;
  titleHighlight: string;
  titleSuffix?: string;
  description: string;
  ctaText: string;
  ctaLink: string;
  categoryFilter: string;
  bgGradient: string;
  accentColor: string;
  image: string;
  imageAlt: string;
  stats: { label: string; value: string }[];
}

const slides: HeroSlide[] = [
  {
    id: 'slide-smartphone',
    badge: '📱 #1 SMARTPHONE & IPHONE BUYBACK',
    titlePrefix: 'Sell Used ',
    titleHighlight: 'Smartphones & iPhones',
    titleSuffix: ' for Peak Cash',
    description:
      'Get guaranteed highest resale payout for Apple iPhone 16/15 Pro, Samsung Galaxy S24, Google Pixel & OnePlus. AI instant quote, free doorstep pickup & spot UPI payment within 15 minutes.',
    ctaText: 'Check Phone Price',
    ctaLink: '/sell-device-get-quote?cat=cat-smartphone',
    categoryFilter: 'cat-smartphone',
    bgGradient: 'from-[#0B2545] via-[#0F3460] to-[#134E4A]',
    accentColor: '#16A34A',
    image: '/assets/images/categories/smartphone-banner.png',
    imageAlt: 'Sell Used Smartphones and iPhones on Sell Mobix',
    stats: [
      { label: 'Smartphones Sold', value: '3,20,000+' },
      { label: 'Payment Speed', value: 'Instant UPI / Bank' },
      { label: 'Data Wipe', value: '100% Certified' },
    ],
  },
  {
    id: 'slide-laptop',
    badge: '💻 MAX VALUE FOR LAPTOPS & MACBOOKS',
    titlePrefix: 'Turn Old ',
    titleHighlight: 'MacBook & Laptops',
    titleSuffix: ' Into Big Money',
    description:
      'Selling Apple MacBook Pro / Air M3, Dell XPS, HP Spectre, Lenovo ThinkPad or gaming laptops? Fair evaluation, zero hidden deductions & free doorstep inspection.',
    ctaText: 'Sell Old Laptop',
    ctaLink: '/sell-device-get-quote?cat=cat-laptop',
    categoryFilter: 'cat-laptop',
    bgGradient: 'from-[#0B2545] via-[#0F3460] to-[#14532D]',
    accentColor: '#16A34A',
    image: '/assets/images/refurbished/macbook-pro-14.png',
    imageAlt: 'Sell Laptops and MacBooks on Sell Mobix',
    stats: [
      { label: 'Laptops Liquidated', value: '95,000+' },
      { label: 'Doorstep Pickup', value: '100% Free' },
      { label: 'Turnaround Time', value: '15 Minutes' },
    ],
  },
  {
    id: 'slide-tablet',
    badge: '📟 INSTANT CASH FOR IPADS & TABLETS',
    titlePrefix: 'Upgrade Your ',
    titleHighlight: 'iPads & Tablets',
    titleSuffix: ' Today',
    description:
      'Instant AI-driven valuation for Apple iPad Pro M4, iPad Air, Samsung Galaxy Tab S9 & Lenovo tablets. Doorstep testing, hassle-free handover and instant bank transfer.',
    ctaText: 'Sell iPad / Tablet',
    ctaLink: '/sell-device-get-quote?cat=cat-tablet',
    categoryFilter: 'cat-tablet',
    bgGradient: 'from-[#0B2545] via-[#134E4A] to-[#15803D]',
    accentColor: '#22C55E',
    image: '/assets/images/refurbished/ipad-pro-m2.jpg',
    imageAlt: 'Sell Apple iPad and Android Tablets on Sell Mobix',
    stats: [
      { label: 'Tablets Purchased', value: '62,000+' },
      { label: 'Best Price Match', value: 'Guaranteed' },
      { label: 'Happy Customers', value: '99.4%' },
    ],
  },
  {
    id: 'slide-repair',
    badge: '🛠️ DOORSTEP SMARTPHONE & LAPTOP REPAIR',
    titlePrefix: 'Fast Doorstep ',
    titleHighlight: 'Device Repair',
    titleSuffix: ' in 60 Mins',
    description:
      'Cracked screen, fast-draining battery, or charging port fault? Certified SellMobix technicians repair your device at your doorstep with genuine OEM parts & 6-month warranty.',
    ctaText: 'Book Doorstep Repair',
    ctaLink: '/repair-device',
    categoryFilter: 'cat-smartphone',
    bgGradient: 'from-[#0B2545] via-[#0E3B2E] to-[#15803D]',
    accentColor: '#16A34A',
    image: '/assets/images/refurbished/galaxy-s24-ultra.png',
    imageAlt: 'Doorstep Smartphone and Laptop Repair on SellMobix',
    stats: [
      { label: 'Repair Time', value: '30–60 Mins' },
      { label: 'Parts Warranty', value: '6 Months' },
      { label: 'Doorstep Visit', value: '100% Free' },
    ],
  },
];

export default function HeroBannerCarousel() {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchDropdown, setSearchDropdown] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (isPaused) return;
    timerRef.current = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 4500);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPaused]);

  const nextSlide = () => setCurrent((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrent((prev) => (prev - 1 + slides.length) % slides.length);

  const activeSlide = slides[current];

  // Quick suggestions for search
  const filteredModels = searchQuery.trim()
    ? deviceModels.filter((m) => m.name.toLowerCase().includes(searchQuery.toLowerCase())).slice(0, 5)
    : [];

  return (
    <section
      className="bg-white py-3 sm:py-5 select-none w-full max-w-full"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="max-w-screen-2xl mx-auto px-3 sm:px-6 lg:px-8 xl:px-10">
      {/* Rounded Promo Banner Canvas */}
      <div className={`relative rounded-2xl sm:rounded-3xl min-h-[420px] sm:min-h-[460px] lg:min-h-[500px] bg-gradient-to-br ${activeSlide.bgGradient} transition-all duration-700 flex items-center overflow-hidden shadow-xl`}>
        {/* Subtle Decorative Glows */}
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-teal-500/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-emerald-500/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff0a_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />

        <div className="px-5 sm:px-8 lg:px-12 py-8 sm:py-10 w-full relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Content Column */}
            <div className="lg:col-span-7 xl:col-span-7 space-y-6 animate-in fade-in slide-in-from-left-4 duration-500 key={activeSlide.id}">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-xs font-bold tracking-wide text-purple-200">
                <Sparkles size={13} className="text-yellow-400" />
                <span>{activeSlide.badge}</span>
              </div>

              {/* Title */}
              <h1 className="text-2xl sm:text-4xl lg:text-5xl xl:text-6xl font-black text-white leading-tight tracking-tight text-balance">
                {activeSlide.titlePrefix}
                <span className="bg-gradient-to-r from-[#4ADE80] via-[#84CC16] to-[#22C55E] bg-clip-text text-transparent">
                  {activeSlide.titleHighlight}
                </span>
                {activeSlide.titleSuffix}
              </h1>

              {/* Description */}
              <p className="text-xs sm:text-base lg:text-lg text-slate-300 max-w-xl leading-relaxed">
                {activeSlide.description}
              </p>

              {/* Search & Instant CTA Row */}
              <div className="space-y-4 pt-2 max-w-xl">
                {/* Search Bar on Hero */}
                <div className="relative">
                  <div className="flex flex-col sm:flex-row sm:items-center bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-1.5 shadow-2xl focus-within:bg-white/20 focus-within:border-purple-400 transition-all gap-1.5 sm:gap-0">
                    <div className="flex items-center flex-1 min-w-0">
                      <Search className="w-5 h-5 text-purple-300 ml-2.5 sm:ml-3 flex-shrink-0" />
                      <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => {
                          setSearchQuery(e.target.value);
                          setSearchDropdown(true);
                        }}
                        onFocus={() => {
                          if (searchQuery) setSearchDropdown(true);
                        }}
                        placeholder="Search model (e.g. iPhone 16, MacBook, Sony A7...)"
                        className="w-full min-w-0 bg-transparent px-2.5 sm:px-3 py-2 text-sm text-white placeholder:text-slate-300 focus:outline-none"
                      />
                    </div>
                    <Link
                      href={activeSlide.ctaLink}
                      className="w-full sm:w-auto justify-center px-4 sm:px-5 py-2.5 sm:py-3 rounded-xl bg-gradient-to-r from-[#15803D] to-[#65A30D] hover:from-[#166534] hover:to-[#4D7C0F] text-white text-xs sm:text-sm font-bold shadow-lg shadow-green-700/30 whitespace-nowrap transition-all flex items-center gap-1.5 hover:gap-2.5"
                    >
                      <span>{activeSlide.ctaText}</span>
                      <ArrowRight size={15} />
                    </Link>
                  </div>

                  {/* Autocomplete Dropdown in Hero */}
                  {searchDropdown && filteredModels.length > 0 && (
                    <div className="absolute top-full left-0 right-0 mt-2 bg-slate-900/95 backdrop-blur-xl border border-white/20 rounded-2xl shadow-2xl overflow-hidden z-50 divide-y divide-white/10">
                      {filteredModels.map((m) => (
                        <Link
                          key={m.id}
                          href={`/sell-device-get-quote?model=${m.slug}`}
                          onClick={() => setSearchDropdown(false)}
                          className="flex items-center justify-between p-3 hover:bg-purple-600/20 transition-colors group"
                        >
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-lg bg-white/10 p-1 flex items-center justify-center">
                              <img src={m.image} alt={m.name} className="w-full h-full object-contain" />
                            </div>
                            <div>
                              <p className="text-sm font-bold text-white group-hover:text-purple-300">{m.name}</p>
                              <p className="text-xs text-slate-400">Get up to ₹{m.basePrice.toLocaleString('en-IN')}</p>
                            </div>
                          </div>
                          <span className="text-xs font-semibold text-purple-400 group-hover:translate-x-1 transition-transform">
                            Sell Now →
                          </span>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>

                {/* Popular Search Badges */}
                <div className="flex items-center gap-2 flex-wrap text-xs text-slate-300">
                  <span className="font-semibold text-slate-400">Popular:</span>
                  {['iPhone 16 Pro', 'MacBook Pro M3', 'iPad Pro M4', 'Galaxy S24 Ultra', 'Sony A7 III', 'Canon EOS RP'].map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => {
                        setSearchQuery(item);
                        setSearchDropdown(true);
                      }}
                      className="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-slate-200 border border-white/10 transition-colors"
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>

              {/* Stats Counters on Slide */}
              <div className="grid grid-cols-3 gap-2 sm:gap-4 pt-4 border-t border-white/10 max-w-xl">
                {activeSlide.stats.map((st) => (
                  <div key={st.label} className="min-w-0">
                    <p className="text-base sm:text-xl lg:text-2xl font-black text-white truncate">{st.value}</p>
                    <p className="text-[10px] sm:text-xs text-slate-400 mt-0.5 truncate">{st.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Visual / Camera Showcase */}
            <div className="lg:col-span-5 xl:col-span-5 flex justify-center items-center relative animate-in fade-in zoom-in-95 duration-500">
              <div
                className={`relative w-full ${
                  activeSlide.id === 'slide-smartphone'
                    ? 'max-w-[340px] sm:max-w-[480px] lg:max-w-[560px]'
                    : 'max-w-[280px] sm:max-w-[420px]'
                } aspect-[4/3] sm:aspect-square flex items-center justify-center mx-auto`}
              >
                {/* Glowing Orbit Rings */}
                <div className="absolute inset-0 rounded-full border border-green-500/20 animate-spin [animation-duration:30s] pointer-events-none" />
                <div className="absolute inset-6 rounded-full border border-dashed border-lime-400/30 animate-spin [animation-duration:20s] [animation-direction:reverse] pointer-events-none" />
                <div className="absolute inset-16 rounded-full bg-gradient-to-tr from-green-600/20 to-emerald-500/10 blur-2xl pointer-events-none" />

                {/* Main Hero Product Image with 3D Float */}
                <div
                  className={`relative z-10 float-3d ${
                    activeSlide.id === 'slide-smartphone' ? 'w-full h-full' : 'w-4/5 h-4/5'
                  } flex items-center justify-center p-2 sm:p-4`}
                >
                  <img
                    src={activeSlide.image}
                    alt={activeSlide.imageAlt}
                    className="max-w-full max-h-full object-contain filter drop-shadow-[0_20px_35px_rgba(0,0,0,0.6)] transform hover:scale-105 transition-transform duration-500"
                  />
                </div>

                {/* Floating Benefit Cards (rendered on slides without built-in badges) */}
                {activeSlide.id !== 'slide-smartphone' && (
                  <>
                    <div className="hidden sm:flex absolute top-4 left-0 bg-slate-900/90 backdrop-blur-md border border-white/15 rounded-2xl p-3 shadow-2xl items-center gap-3 animate-bounce [animation-duration:3s]">
                      <div className="w-9 h-9 rounded-xl bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                        <Zap size={18} />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-white">Instant Payment</p>
                        <p className="text-[10px] text-slate-400">UPI / Bank at Pickup</p>
                      </div>
                    </div>

                    <div className="hidden sm:flex absolute bottom-4 right-0 bg-slate-900/90 backdrop-blur-md border border-white/15 rounded-2xl p-3 shadow-2xl items-center gap-3 animate-bounce [animation-duration:4s]">
                      <div className="w-9 h-9 rounded-xl bg-green-500/20 border border-green-500/30 flex items-center justify-center text-green-400">
                        <Truck size={18} />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-white">Free Doorstep Pickup</p>
                        <p className="text-[10px] text-slate-400">200+ Cities in India</p>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Carousel Navigation Arrows - desktop only to prevent mobile overflow */}
        <button
          onClick={prevSlide}
          className="hidden sm:flex absolute left-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 backdrop-blur-md text-white items-center justify-center transition-all z-20 hover:scale-110"
          aria-label="Previous Slide"
        >
          <ChevronLeft size={22} />
        </button>
        <button
          onClick={nextSlide}
          className="hidden sm:flex absolute right-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 backdrop-blur-md text-white items-center justify-center transition-all z-20 hover:scale-110"
          aria-label="Next Slide"
        >
          <ChevronRight size={22} />
        </button>

        {/* Carousel Indicators / Slide Bar */}
        <div className="absolute bottom-4 left-0 right-0 flex items-center justify-center gap-2 z-20">
          {slides.map((s, index) => (
            <button
              key={s.id}
              onClick={() => setCurrent(index)}
              className={`h-2 rounded-full transition-all duration-300 ${
                index === current ? 'w-8 bg-[#16A34A]' : 'w-2.5 bg-white/30 hover:bg-white/50'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
      </div>
    </section>
  );
}
