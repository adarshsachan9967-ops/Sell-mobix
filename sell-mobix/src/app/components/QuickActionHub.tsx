'use client';
import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { getCurrentUser } from '@/lib/auth';

const serviceTiles = [
  { label: 'Buy Gadgets', href: '/buy-refurbished', img: '/assets/images/services/buy-gadgets.png' },
  { label: 'Buy Phone', href: '/buy-refurbished?category=Smartphones', img: '/assets/images/services/buy-phone.png' },
  { label: 'Buy Laptops', href: '/buy-refurbished?category=Laptops', img: '/assets/images/services/buy-laptops.png' },
  { label: 'Buy Tablets', href: '/buy-refurbished?category=Tablets', img: '/assets/images/services/buy-tablets.png' },
  { label: 'Buy Smartwatch', href: '/buy-refurbished?category=Smartwatches', img: '/assets/images/categories/smartwatch.png' },
  { label: 'Buy Gaming Consoles', href: '/buy-refurbished?category=Gaming%20Consoles', img: '/assets/images/categories/gaming-console.png' },
  { label: 'Repair Phone', href: '/repair-device', img: '/assets/images/services/repair-phone.png' },
  { label: 'Repair Laptop', href: '/repair-device', img: '/assets/images/services/repair-laptop.png' },
  { label: 'Free Pickup & Drop', href: '/sell-device-get-quote', img: '/assets/images/services/track-order.png' },
  { label: 'Become Partner', href: '/become-partner', img: '/assets/images/services/nearby-store.png' },
  { label: 'Nearby Stores', href: '#exclusive-stores', img: '/assets/images/services/nearby-store.png' },
  { label: 'Track Order', href: '/track-order', img: '/assets/images/services/track-order.png' },
];

export default function QuickActionHub() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    setIsLoggedIn(!!getCurrentUser());
    const onAuthChange = () => setIsLoggedIn(!!getCurrentUser());
    window.addEventListener('sellmobix_auth_changed', onAuthChange);
    return () => window.removeEventListener('sellmobix_auth_changed', onAuthChange);
  }, []);

  const visibleTiles = isLoggedIn
    ? serviceTiles
    : serviceTiles.filter((t) => t.href !== '/track-order');

  return (
    <section className="w-full bg-white py-4 sm:py-6">
      <div className="max-w-screen-2xl mx-auto px-3 sm:px-6 lg:px-8 xl:px-10">
      <div className="flex items-center justify-between mb-3 sm:mb-4">
        <h2 className="text-base sm:text-xl font-black text-[#0B2545] tracking-tight">
          Our Services
        </h2>
        <Link
          href="/sell-device-get-quote"
          className="text-xs font-bold text-[#15803d] hover:text-[#0B2545] flex items-center gap-1"
        >
          View All <ArrowRight size={13} />
        </Link>
      </div>

      {/* Exact Cashify-style 4-col mobile / 6-8-col desktop square-tile grid */}
      <div className="grid grid-cols-4 sm:grid-cols-6 lg:grid-cols-8 gap-2.5 sm:gap-4">
        {visibleTiles.map((tile) => (
          <Link
            key={tile.label}
            href={tile.href}
            className="group flex flex-col items-center text-center"
          >
            <div className="card-3d w-full h-20 sm:h-24 rounded-xl sm:rounded-2xl bg-[#f0fdf4] group-hover:bg-[#dcfce7] border border-[#dcfce7] group-hover:border-[#16a34a] flex items-center justify-center p-2.5 overflow-hidden transition-all duration-300 group-hover:-translate-y-1.5 group-hover:shadow-md">
              <img
                src={tile.img}
                alt={tile.label}
                className="max-h-full max-w-full w-auto h-auto object-contain group-hover:scale-110 transition-transform duration-300"
              />
            </div>
            <span className="mt-1.5 text-[11px] sm:text-xs font-semibold text-[#0B2545] group-hover:text-[#15803d] leading-tight line-clamp-2">
              {tile.label}
            </span>
          </Link>
        ))}
      </div>
      </div>
    </section>
  );
}
