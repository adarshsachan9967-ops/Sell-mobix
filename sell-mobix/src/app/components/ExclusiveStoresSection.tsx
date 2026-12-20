'use client';
import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, MapPin, Search, Star } from 'lucide-react';

interface StoreLocation {
  id: string;
  city: string;
  pincode: string;
  title: string;
  address: string;
  timings: string;
}

const stores: StoreLocation[] = [
  {
    id: 'st-1',
    city: 'MUMBAI',
    pincode: '401107',
    title: 'SellMobix Buy, Sell & Repair Store Mira Road',
    address: 'A-315, Shanti Shopping Center, Near Mira Road Station, Mumbai',
    timings: '10:00 AM - 09:30 PM',
  },
  {
    id: 'st-2',
    city: 'DELHI NCR',
    pincode: '122001',
    title: 'SellMobix Mobile & Tech Hub Gurgaon',
    address: 'Ground Floor, Iris Broadway, Sector 85, Gurugram, Haryana',
    timings: '10:30 AM - 09:00 PM',
  },
  {
    id: 'st-3',
    city: 'BENGALURU',
    pincode: '560038',
    title: 'SellMobix Experience Centre Indiranagar',
    address: '100 Feet Road, HAL 2nd Stage, Indiranagar, Bengaluru',
    timings: '10:00 AM - 09:00 PM',
  },
  {
    id: 'st-4',
    city: 'HYDERABAD',
    pincode: '500081',
    title: 'SellMobix Buy, Sell & Repair Hitec City',
    address: 'Cyber Towers Link Road, Madhapur, Hitec City, Hyderabad',
    timings: '10:00 AM - 09:00 PM',
  },
  {
    id: 'st-5',
    city: 'PUNE',
    pincode: '411038',
    title: 'SellMobix Store & Service Hub Kothrud',
    address: 'Paud Road, Near Karve Statue, Kothrud, Pune, Maharashtra',
    timings: '10:00 AM - 09:00 PM',
  },
];

export default function ExclusiveStoresSection() {
  const [pincodeQuery, setPincodeQuery] = useState('');

  const visibleStores = useMemo(() => {
    const q = pincodeQuery.trim().toLowerCase();
    if (!q) return stores;
    return stores.filter(
      (s) =>
        s.pincode.includes(q) ||
        s.city.toLowerCase().includes(q) ||
        s.title.toLowerCase().includes(q) ||
        s.address.toLowerCase().includes(q)
    );
  }, [pincodeQuery]);

  return (
    <section id="exclusive-stores" className="py-10 lg:py-12 bg-white border-b border-slate-100">
      <div className="max-w-screen-2xl mx-auto px-3 sm:px-6 lg:px-8 xl:px-10">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
          <h2 className="text-xl sm:text-2xl font-black text-[#0B2545] tracking-tight">
            Our Exclusive Stores
          </h2>
          <Link
            href="/contact-us"
            className="text-xs font-bold text-[#15803d] hover:text-[#0B2545]"
          >
            View all stores →
          </Link>
        </div>

        {/* Badges */}
        <div className="flex flex-wrap items-center gap-5 mb-5 text-xs font-bold text-slate-700">
          <span className="inline-flex items-center gap-1.5">
            <MapPin size={15} className="text-[#16a34a]" /> 200+ Experience Centres
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Star size={15} className="text-amber-500 fill-amber-500" /> 4.8+ Star Ratings
          </span>
        </div>

        {/* Light Gray Store Container */}
        <div className="rounded-2xl bg-slate-50 border border-slate-200/80 p-4 sm:p-6 space-y-5">
          {/* Pincode / City Input */}
          <div className="relative max-w-xs">
            <input
              type="text"
              value={pincodeQuery}
              onChange={(e) => setPincodeQuery(e.target.value)}
              placeholder="Enter Pincode or City"
              className="w-full pl-4 pr-10 py-2.5 rounded-xl bg-white border border-slate-200 text-xs sm:text-sm text-[#0B2545] focus:outline-none focus:border-[#16a34a]"
            />
            <Search size={15} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#0B2545]" />
          </div>

          {/* Horizontal/Grid Store Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {visibleStores.map((store) => (
              <div
                key={store.id}
                className="card-3d rounded-2xl bg-white border border-slate-200/90 hover:border-[#16a34a] p-4 shadow-xs hover:shadow-lg transition-all flex flex-col justify-between gap-3"
              >
                <div className="space-y-2">
                  <span className="inline-block px-2.5 py-0.5 rounded-md bg-[#0B2545] text-white text-[10px] font-black tracking-wider">
                    {store.city}
                  </span>
                  <h3 className="font-extrabold text-sm text-[#0B2545] leading-snug line-clamp-2">
                    {store.title}
                  </h3>
                  <p className="text-[11px] text-slate-500 line-clamp-2">{store.address}</p>
                </div>

                <div className="pt-2 border-t border-slate-100 space-y-2">
                  <p className="text-[11px] font-semibold text-slate-600">
                    Timings : {store.timings}
                  </p>
                  <Link
                    href="/contact-us"
                    className="inline-flex items-center gap-1 text-xs font-extrabold text-[#15803d] hover:text-[#0B2545]"
                  >
                    <span>View Details</span>
                    <ArrowRight size={12} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
