import React from 'react';
import CustomerHeader from '@/components/CustomerHeader';
import CustomerFooter from '@/components/CustomerFooter';
import HeroBannerCarousel from '@/app/components/HeroBannerCarousel';
import LoggedInOrderHistoryBanner from '@/app/components/LoggedInOrderHistoryBanner';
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
import BecomePartnerSection from '@/app/components/BecomePartnerSection';
import AppDownloadCTA from '@/app/components/AppDownloadCTA';

export default function CustomerHomePage() {
  return (
    <main className="min-h-screen bg-background flex flex-col overflow-x-clip w-full max-w-full">
      <CustomerHeader />
      
      {/* 1. Hero Banner Promo Carousel with search & live navigation */}
      <HeroBannerCarousel />

      {/* 1.5. Logged-in Customer Order History Bar */}
      <LoggedInOrderHistoryBanner />

      {/* 2. Three Action Hub: Sell, Buy, Repair */}
      <QuickActionHub />

      {/* 3. Explore All 8 Device Categories Bar (Phones, Laptops, Tablets, Cameras, etc.) */}
      <CameraCategoryBar />

      {/* 4. Top Deals Showcase: Top Selling & Top Buying (Refurbished) with Category Filters */}
      <TopDealsShowcase />

      {/* 4.5. Our Exclusive Stores */}
      <ExclusiveStoresSection />

      {/* 5. Complete Device Ecosystem (Smartphones, MacBooks, DSLRs, iPads) */}
      <DeviceEcosystemShowcase />

      {/* 6. Live Trust & ReCommerce Stats (₹18,400+ Cr disbursed, 3.4L+ devices handled) */}
      <SellMobixTrustScore />

      {/* 7. 3-Step Process for Selling, Buying Refurbished & 1-Step Doorstep Exchange */}
      <HowItWorks />

      {/* 8. Why Sell Mobix: 9 Value Propositions covering all tech (DoD data wipe, 45-pt QA, instant payout) */}
      <WhySellMobix />

      {/* 9. Customer Video Reviews & Stories (iPhones, MacBooks, DSLRs, Tablets & Exchange) */}
      <CustomerVideoReviewsCarousel />

      {/* 10. Safe & Reliable Section: 4 Pillars of Protection (Diagnostics, DoD wipe, Indemnity, Payout) */}
      <SafeAndReliableSection />

      {/* 11. Top Tech & Camera Brands Carousel (Apple, Samsung, Dell, HP, Sony, Canon, DJI) */}
      <CameraBrandsCarousel />

      {/* 12. Market Comparison Table: Sell Mobix vs Offline Shops vs Classifieds */}
      <CompetitiveComparisonTable />

      {/* 13. Comprehensive FAQs on Selling, Refurbished Warranties & Exchange */}
      <SellMobixFaqSection />

      {/* 13.5. Become a SellMobix Partner CTA */}
      <BecomePartnerSection />

      {/* 14. Official Sell Mobix App Download Banner */}
      <AppDownloadCTA />

      <CustomerFooter />
    </main>
  );
}