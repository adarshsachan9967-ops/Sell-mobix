'use client';

import React from 'react';
import Link from 'next/link';
import CustomerHeader from '@/components/CustomerHeader';
import CustomerFooter from '@/components/CustomerFooter';
import HeroBannerCarousel from '@/app/components/HeroBannerCarousel';
import QuickActionHub from '@/app/components/QuickActionHub';
import CameraCategoryBar from '@/app/components/CameraCategoryBar';
import TopDealsShowcase from '@/app/components/TopDealsShowcase';
import DeviceEcosystemShowcase from '@/app/components/DeviceEcosystemShowcase';
import ExclusiveStoresSection from '@/app/components/ExclusiveStoresSection';
import SellMobixTrustScore from '@/app/components/SellMobixTrustScore';
import WhySellMobix from '@/app/components/WhySellMobix';
import HowItWorks from '@/app/components/HowItWorks';
import CustomerVideoReviewsCarousel from '@/app/components/CustomerVideoReviewsCarousel';
import SafeAndReliableSection from '@/app/components/SafeAndReliableSection';
import CameraBrandsCarousel from '@/app/components/CameraBrandsCarousel';
import CompetitiveComparisonTable from '@/app/components/CompetitiveComparisonTable';
import SellMobixFaqSection from '@/app/components/SellMobixFaqSection';
import AppDownloadCTA from '@/app/components/AppDownloadCTA';
import { Zap, ShoppingBag, Truck, Headphones, Wrench } from 'lucide-react';

export default function UserWebHomePage() {
  return (
    <main className="min-h-screen bg-background flex flex-col overflow-x-hidden w-full max-w-full">
      {/* Main Customer Header */}
      <CustomerHeader />

      {/* Quick Jump Bar to User Web Pages */}
      <nav className="bg-slate-900 text-slate-300 text-xs py-2 px-4 border-b border-slate-800 hidden md:block">
        <div className="max-w-7xl mx-auto flex items-center justify-center gap-6 font-medium overflow-x-auto">
          <Link href="/user/sell-device" className="hover:text-emerald-400 flex items-center gap-1 transition-colors">
            <Zap size={13} className="text-emerald-400" /> Sell Device (Instant Quote)
          </Link>
          <Link href="/user/buy-refurbished" className="hover:text-blue-400 flex items-center gap-1 transition-colors">
            <ShoppingBag size={13} className="text-blue-400" /> Buy Refurbished Tech
          </Link>
          <Link href="/user/repair" className="hover:text-purple-400 flex items-center gap-1 transition-colors text-purple-400 font-bold">
            <Wrench size={13} className="text-purple-400" /> Repair Device
          </Link>
          <Link href="/user/my-orders" className="hover:text-purple-400 flex items-center gap-1 transition-colors">
            <Truck size={13} className="text-purple-400" /> Track Orders
          </Link>
          <Link href="/user/how-it-works" className="hover:text-white transition-colors">
            How It Works
          </Link>
          <Link href="/user/about-us" className="hover:text-white transition-colors">
            Why Sell Mobix
          </Link>
          <Link href="/user/faq" className="hover:text-white transition-colors">
            FAQs
          </Link>
          <Link href="/user/contact-us" className="hover:text-white flex items-center gap-1 transition-colors">
            <Headphones size={13} /> Support
          </Link>
        </div>
      </nav>

      {/* 1. Hero Banner Promo Carousel with search & live navigation */}
      <HeroBannerCarousel />

      {/* 2. Three Action Hub: Sell, Buy, Repair */}
      <QuickActionHub />

      {/* 3. Explore All Device Categories Bar */}
      <CameraCategoryBar />

      {/* 4. Top Deals Showcase: Top Selling & Top Buying */}
      <TopDealsShowcase />

      {/* 4.5. Our Exclusive Stores */}
      <ExclusiveStoresSection />

      {/* 5. Complete Device Ecosystem */}
      <DeviceEcosystemShowcase />

      {/* 6. Live Trust & ReCommerce Stats */}
      <SellMobixTrustScore />

      {/* 7. 3-Step Process for Selling, Buying Refurbished & Doorstep Exchange */}
      <HowItWorks />

      {/* 8. Why Sell Mobix: 9 Value Propositions */}
      <WhySellMobix />

      {/* 9. Customer Video Reviews & Stories */}
      <CustomerVideoReviewsCarousel />

      {/* 10. Safe & Reliable Section: 4 Pillars of Protection */}
      <SafeAndReliableSection />

      {/* 11. Top Tech Brands Carousel */}
      <CameraBrandsCarousel />

      {/* 12. Market Comparison Table */}
      <CompetitiveComparisonTable />

      {/* 13. Comprehensive FAQs */}
      <SellMobixFaqSection />

      {/* 14. Official Sell Mobix App CTA */}
      <AppDownloadCTA />

      {/* Footer */}
      <CustomerFooter />
    </main>
  );
}
