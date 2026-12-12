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
      className="bg-white py-2.5 sm:py-4 select-none w-full max-w-full"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="max-w-screen-2xl mx-auto px-3 sm:px-6 lg:px-8 xl:px-10">
      {/* Compact Rounded Cashify-style Promo Banner Canvas */}
      <div className={`relative rounded-2xl sm:rounded-3xl min-h-[155px] sm:min-h-[245px] lg:min-h-[285px] bg-gradient-to-br ${activeSlide.bgGradient} transition-all duration-700 flex items-center overflow-hidden shadow-lg`}>
        {/* Subtle Decorative Glows */}
        <div className="absolute -top-24 -left-24 w-72 h-72 bg-teal-500/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-72 h-72 bg-emerald-500/15 rounded-full blur-3xl pointer-events-none" />

        <div className="px-4 sm:px-8 lg:px-12 py-4 sm:py-6 w-full relative z-10">
          <div className="grid grid-cols-12 gap-3 sm:gap-8 items-center">
            {/* Left Content Column */}
            <div className="col-span-8 sm:col-span-7 space-y-1.5 sm:space-y-3 animate-in fade-in slide-in-from-left-4 duration-500" key={activeSlide.id}>
              {/* Badge */}
              <div className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-[11px] font-bold tracking-wide text-green-300">
                <Sparkles size={12} className="text-yellow-400" />
                <span>{activeSlide.badge}</span>
              </div>

              {/* Title */}
              <h1 className="text-base sm:text-3xl lg:text-4xl font-black text-white leading-tight tracking-tight text-balance">
                {activeSlide.titlePrefix}
                <span className="bg-gradient-to-r from-[#4ADE80] via-[#84CC16] to-[#22C55E] bg-clip-text text-transparent">
                  {activeSlide.titleHighlight}
                </span>
                {activeSlide.titleSuffix}
              </h1>

              {/* Description */}
              <p className="hidden sm:block text-xs sm:text-sm text-slate-200 max-w-xl leading-relaxed line-clamp-2">
                {activeSlide.description}
              </p>

              {/* Compact Cashify-style CTA */}
              <div className="pt-1">
                <Link
                  href={activeSlide.ctaLink}
                  className="inline-flex items-center gap-1.5 px-3.5 sm:px-6 py-1.5 sm:py-2.5 rounded-xl bg-white hover:bg-green-50 text-[#0B2545] text-[11px] sm:text-sm font-extrabold shadow-md transition-all"
                >
                  <span>{activeSlide.ctaText}</span>
                  <ArrowRight size={13} />
                </Link>
              </div>
            </div>

            {/* Right Visual — Compact 3D Floating Device */}
            <div className="col-span-4 sm:col-span-5 flex justify-center items-center relative animate-in fade-in zoom-in-95 duration-500">
              <div className="relative w-full max-w-[110px] sm:max-w-[230px] lg:max-w-[260px] aspect-square flex items-center justify-center mx-auto">
                <div className="absolute inset-0 rounded-full border border-green-500/20 animate-spin [animation-duration:30s] pointer-events-none" />
                <div className="absolute inset-4 rounded-full bg-gradient-to-tr from-green-600/20 to-emerald-500/10 blur-xl pointer-events-none" />

                <div className="relative z-10 float-3d w-full h-full flex items-center justify-center p-1 sm:p-2">
                  <img
                    src={activeSlide.image}
                    alt={activeSlide.imageAlt}
                    className="max-w-full max-h-full object-contain filter drop-shadow-[0_14px_24px_rgba(0,0,0,0.55)]"
                  />
                </div>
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
