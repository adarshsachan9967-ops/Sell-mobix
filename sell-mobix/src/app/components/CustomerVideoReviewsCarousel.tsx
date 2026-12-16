'use client';
import React from 'react';
import { Quote, Sparkles } from 'lucide-react';

interface CustomerTestimonial {
  id: string;
  name: string;
  photo: string;
  feedback: string;
}

const testimonials: CustomerTestimonial[] = [
  {
    id: 't-1',
    name: 'Prateek Sharma',
    photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=300&auto=format&fit=crop',
    feedback:
      'Sold my iPhone 15 Pro Max in just 2 hours! The technician tested the OLED display and battery at my doorstep and transferred ₹88,000 via UPI on the spot.',
  },
  {
    id: 't-2',
    name: 'Megha Singhal',
    photo: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=300&auto=format&fit=crop',
    feedback:
      'Bought a certified refurbished MacBook Pro M3. It arrived looking brand new with 100% battery health, original accessories, and a 12-month SellMobix warranty.',
  },
  {
    id: 't-3',
    name: 'Ananya Roy',
    photo: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=300&auto=format&fit=crop',
    feedback:
      'Booked a doorstep screen replacement for my iPhone 14 Pro. The technician replaced the display right in front of me in 40 minutes with a 6-month warranty.',
  },
  {
    id: 't-4',
    name: 'Vikramaditya Joshi',
    photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=300&auto=format&fit=crop',
    feedback:
      'Sold my work laptop and iPad together. The executive performed a certified DoD data wipe in front of me and sent the IMPS payout before leaving.',
  },
  {
    id: 't-5',
    name: 'Rohan Kulkarni',
    photo: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=300&auto=format&fit=crop',
    feedback:
      'Got the highest resale quote for my Galaxy S24 Ultra compared to every local shop. Zero hidden deductions and super polite doorstep pickup.',
  },
  {
    id: 't-6',
    name: 'Sneha Verma',
    photo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=300&auto=format&fit=crop',
    feedback:
      'Ordered a refurbished iPad Air for my design work—looks untouched, battery lasts all day, and customer support answered every question promptly.',
  },
];

export default function CustomerVideoReviewsCarousel() {
  return (
    <section id="testimonials" className="py-12 lg:py-16 bg-gradient-to-b from-white to-slate-50 border-b border-slate-200/70">
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-green-50 border border-green-200 text-xs font-black uppercase tracking-wider text-[#c2410c] mb-3">
            <Sparkles size={13} className="text-[#ea580c]" />
            <span>Customer Testimonials</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#0B2545] tracking-tight">
            Loved by{' '}
            <span className="bg-gradient-to-r from-[#c2410c] to-[#f97316] bg-clip-text text-transparent">
              Happy Customers
            </span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-2">
            Real feedback from users who bought, sold, and repaired their devices with SellMobix.
          </p>
        </div>

        {/* Clean Photo + Name + Feedback Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 perspective-1000">
          {testimonials.map((item) => (
            <div
              key={item.id}
              className="card-3d rounded-3xl bg-white border border-slate-200/90 hover:border-[#ea580c] p-6 sm:p-7 shadow-sm hover:shadow-xl hover:shadow-green-900/10 flex flex-col justify-between gap-5"
            >
              <div className="space-y-4">
                <div className="w-9 h-9 rounded-xl bg-green-50 border border-green-200/80 flex items-center justify-center text-[#c2410c]">
                  <Quote size={18} />
                </div>
                <p className="text-sm sm:text-[15px] text-slate-700 leading-relaxed font-medium">
                  &ldquo;{item.feedback}&rdquo;
                </p>
              </div>

              <div className="flex items-center gap-3.5 pt-4 border-t border-slate-100">
                <img
                  src={item.photo}
                  alt={item.name}
                  className="w-12 h-12 rounded-full object-cover border-2 border-[#ea580c]/30 shrink-0"
                />
                <h3 className="font-black text-base text-[#0B2545]">{item.name}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
