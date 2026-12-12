'use client';
import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { ChevronDown, HelpCircle, PhoneCall, Search, ShieldCheck, Sparkles, ArrowRight } from 'lucide-react';

interface FAQ {
  id: string;
  category: 'Selling & Valuation' | 'Buying Refurbished' | 'Doorstep Repair' | 'Privacy & Payouts';
  question: string;
  answer: string;
}

const faqs: FAQ[] = [
  {
    id: 'faq-1',
    category: 'Selling & Valuation',
    question: 'How is the resale price of my smartphone or laptop calculated on SellMobix?',
    answer:
      'Our AI pricing engine evaluates live market demand, storage variant, physical condition, battery health, and display quality to offer the highest guaranteed instant quote.',
  },
  {
    id: 'faq-2',
    category: 'Selling & Valuation',
    question: 'Do I need the original box and bill to sell my device?',
    answer:
      'No! Original box and bill are optional. You can sell your smartphone, laptop, or tablet with just a valid government photo ID for standard KYC compliance.',
  },
  {
    id: 'faq-3',
    category: 'Buying Refurbished',
    question: 'What quality checks do certified refurbished devices go through?',
    answer:
      'Every refurbished device passes a 45-point hardware and software diagnostic covering display, battery health (85%+), biometrics, speakers, and charging ports.',
  },
  {
    id: 'faq-4',
    category: 'Buying Refurbished',
    question: 'What warranty and return policy is included on refurbished purchases?',
    answer:
      'All certified refurbished smartphones and laptops include 6 to 12 months of SellMobix warranty plus a 7-day hassle-free replacement guarantee.',
  },
  {
    id: 'faq-5',
    category: 'Doorstep Repair',
    question: 'How does SellMobix doorstep device repair work?',
    answer:
      'Select your brand, model, and issue on our Repair page to see upfront pricing. A certified technician visits your home or office and completes most repairs in 30–60 minutes.',
  },
  {
    id: 'faq-6',
    category: 'Doorstep Repair',
    question: 'Do repaired parts come with a warranty?',
    answer:
      'Yes! Screen, battery, charging port, and speaker replacements include up to 6 months warranty and you pay only after testing your repaired device.',
  },
  {
    id: 'faq-7',
    category: 'Privacy & Payouts',
    question: 'How is my personal data protected before device pickup?',
    answer:
      'Our technician performs a certified DoD 5220.22-M data wipe right in front of you and issues a digital invoice and liability indemnity certificate.',
  },
  {
    id: 'faq-8',
    category: 'Privacy & Payouts',
    question: 'When and how do I receive payment when selling my device?',
    answer:
      'Payment is transferred via Instant UPI or IMPS bank transfer immediately on the spot before you hand over your device.',
  },
];

const CATEGORIES = ['All', 'Selling & Valuation', 'Buying Refurbished', 'Doorstep Repair', 'Privacy & Payouts'] as const;

export default function SellMobixFaqSection() {
  const [activeCategory, setActiveCategory] = useState<(typeof CATEGORIES)[number]>('All');
  const [search, setSearch] = useState('');
  const [openId, setOpenId] = useState<string>('faq-1');

  const filtered = useMemo(() => {
    return faqs.filter((f) => {
      const catMatch = activeCategory === 'All' || f.category === activeCategory;
      const qMatch =
        !search.trim() ||
        f.question.toLowerCase().includes(search.toLowerCase()) ||
        f.answer.toLowerCase().includes(search.toLowerCase());
      return catMatch && qMatch;
    });
  }, [activeCategory, search]);

  return (
    <section className="py-12 lg:py-16 bg-slate-50 border-t border-slate-200/80">
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Sticky Info & Filter Column */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-6">
            <div className="rounded-3xl bg-gradient-to-br from-[#0B2545] via-[#0F3460] to-[#14532D] text-white p-7 sm:p-8 shadow-xl relative overflow-hidden">
              <div className="absolute -top-12 -right-12 w-40 h-40 bg-green-400/15 rounded-full blur-2xl pointer-events-none" />
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-bold text-green-300 mb-4">
                <HelpCircle size={13} />
                <span>FREQUENTLY ASKED QUESTIONS</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black leading-tight mb-3">
                Got Questions? We&apos;ve Got Clear Answers.
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-6">
                Everything you need to know about selling devices for instant cash, buying 45-point certified refurbished tech, and booking 60-minute doorstep repairs.
              </p>

              {/* Search inside FAQ */}
              <div className="relative mb-5">
                <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-300" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search a question..."
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-sm text-white placeholder:text-slate-300 focus:outline-none focus:border-[#4ADE80]"
                />
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-white/15">
                <Link
                  href="/contact-us"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#15803D] to-[#65A30D] text-white text-xs font-extrabold shadow-md hover:opacity-95 transition-opacity"
                >
                  <PhoneCall size={14} /> Contact Support
                </Link>
                <span className="inline-flex items-center gap-1.5 text-xs text-green-300 font-semibold">
                  <ShieldCheck size={14} /> 9 AM – 9 PM Daily
                </span>
              </div>
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                    activeCategory === cat
                      ? 'bg-[#0B2545] text-white shadow-md'
                      : 'bg-white border border-slate-200 text-slate-700 hover:border-[#16A34A]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Right Accordion List */}
          <div className="lg:col-span-7 space-y-3">
            {filtered.map((faq) => {
              const isOpen = openId === faq.id;
              return (
                <div
                  key={faq.id}
                  className={`rounded-2xl border transition-all duration-200 bg-white ${
                    isOpen
                      ? 'border-[#16A34A] shadow-lg shadow-green-900/5'
                      : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? '' : faq.id)}
                    className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4"
                  >
                    <div>
                      <span className="inline-flex items-center gap-1 text-[10px] font-black uppercase tracking-wider text-[#15803D] mb-1">
                        <Sparkles size={10} /> {faq.category}
                      </span>
                      <h3 className="font-extrabold text-sm sm:text-base text-[#0B2545]">
                        {faq.question}
                      </h3>
                    </div>
                    <span
                      className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-transform duration-200 ${
                        isOpen
                          ? 'bg-[#16A34A] text-white rotate-180'
                          : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      <ChevronDown size={16} />
                    </span>
                  </button>
                  {isOpen && (
                    <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-0 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 mt-1 pt-4">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}

            <div className="pt-3 text-right">
              <Link
                href="/faq"
                className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#15803D] hover:text-[#0B2545]"
              >
                <span>View All FAQs</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
