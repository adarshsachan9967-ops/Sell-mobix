'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  BatteryCharging,
  Calendar,
  Camera,
  CheckCircle2,
  Clock,
  Cpu,
  Droplets,
  HardDrive,
  Laptop,
  MapPin,
  Monitor,
  Phone,
  PlugZap,
  Search,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Tablet,
  User,
  Volume2,
  Wrench,
} from 'lucide-react';
import { brands, categories, deviceModels } from '@/lib/sellMobixData';
import { getCurrentUser } from '@/lib/auth';

export interface RepairIssue {
  id: string;
  title: string;
  subtitle: string;
  price: number;
  duration: string;
  warranty: string;
  popular?: boolean;
  image?: string;
  icon: React.ComponentType<{ className?: string; size?: number }>;
  accent: string;
}

const REPAIR_SHOWCASE_PARTS = [
  { label: 'SCREEN', img: '/assets/images/repair/screen.png' },
  { label: 'BATTERY', img: '/assets/images/repair/battery.png' },
  { label: 'CAMERA MODULE', img: '/assets/images/repair/camera-module.png' },
  { label: 'CHARGING JACK', img: '/assets/images/repair/charging-jack.png' },
  { label: 'SPEAKER', img: '/assets/images/repair/speaker.png' },
  { label: 'MIC', img: '/assets/images/repair/mic.png' },
  { label: 'BACK PANEL', img: '/assets/images/repair/back-panel.png' },
  { label: 'MOTHERBOARD', img: '/assets/images/repair/motherboard.png' },
];

const REPAIR_ISSUES_BY_GROUP: Record<string, RepairIssue[]> = {
  smartphone: [
    {
      id: 'screen',
      title: 'Display / Screen Replacement',
      subtitle: 'Cracked glass, dead pixels, touch not responding, or green line issue',
      price: 3499,
      duration: '45 mins',
      warranty: '6 Months Warranty',
      popular: true,
      image: '/assets/images/repair/screen.png',
      icon: Monitor,
      accent: 'text-emerald-600 bg-emerald-50 border-emerald-200',
    },
    {
      id: 'battery',
      title: 'Battery Replacement',
      subtitle: 'Fast battery drain, swollen cell, or battery health below 80%',
      price: 1799,
      duration: '30 mins',
      warranty: '6 Months Warranty',
      popular: true,
      image: '/assets/images/repair/battery.png',
      icon: BatteryCharging,
      accent: 'text-amber-600 bg-amber-50 border-amber-200',
    },
    {
      id: 'charging-port',
      title: 'Charging Port / Type-C Flex',
      subtitle: 'Loose charging cable, slow charging, or no power detection',
      price: 1199,
      duration: '30 mins',
      warranty: '6 Months Warranty',
      image: '/assets/images/repair/charging-jack.png',
      icon: PlugZap,
      accent: 'text-blue-600 bg-blue-50 border-blue-200',
    },
    {
      id: 'camera-module',
      title: 'Rear / Front Camera Module',
      subtitle: 'Blurry focus, black camera screen, OIS shake, or cracked lens glass',
      price: 2499,
      duration: '45 mins',
      warranty: '6 Months Warranty',
      image: '/assets/images/repair/camera-module.png',
      icon: Camera,
      accent: 'text-purple-600 bg-purple-50 border-purple-200',
    },
    {
      id: 'speaker-mic',
      title: 'Speaker / Ear-Piece / Mic',
      subtitle: 'Low call volume, crackling audio, or voice not audible on calls',
      price: 999,
      duration: '30 mins',
      warranty: '6 Months Warranty',
      image: '/assets/images/repair/speaker.png',
      icon: Volume2,
      accent: 'text-indigo-600 bg-indigo-50 border-indigo-200',
    },
    {
      id: 'back-glass',
      title: 'Back Glass & Frame Panel',
      subtitle: 'Shattered rear glass or bent mid-frame housing replacement',
      price: 1999,
      duration: '60 mins',
      warranty: '3 Months Warranty',
      image: '/assets/images/repair/back-panel.png',
      icon: Smartphone,
      accent: 'text-teal-600 bg-teal-50 border-teal-200',
    },
    {
      id: 'water-damage',
      title: 'Liquid / Water Damage Recovery',
      subtitle: 'Ultrasonic PCB cleaning, corrosion removal & short-circuit fix',
      price: 2299,
      duration: '24 hrs',
      warranty: '3 Months Warranty',
      image: '/assets/images/repair/motherboard.png',
      icon: Droplets,
      accent: 'text-cyan-600 bg-cyan-50 border-cyan-200',
    },
    {
      id: 'motherboard',
      title: 'Motherboard / Dead Device IC',
      subtitle: 'No power, bootloop, network IC, or Face ID / Touch IC repair',
      price: 3999,
      duration: '24–48 hrs',
      warranty: '3 Months Warranty',
      image: '/assets/images/repair/motherboard.png',
      icon: Cpu,
      accent: 'text-rose-600 bg-rose-50 border-rose-200',
    },
    {
      id: 'faceid-biometric',
      title: 'Face ID / Fingerprint Sensor',
      subtitle: 'Biometric unlock failed, Touch ID button not responding',
      price: 2199,
      duration: '60 mins',
      warranty: '3 Months Warranty',
      icon: ShieldCheck,
      accent: 'text-violet-600 bg-violet-50 border-violet-200',
    },
    {
      id: 'buttons-sim',
      title: 'Power / Volume Button & SIM Tray',
      subtitle: 'Stuck power/volume keys or damaged SIM card reader slot',
      price: 899,
      duration: '30 mins',
      warranty: '6 Months Warranty',
      icon: Wrench,
      accent: 'text-slate-700 bg-slate-100 border-slate-300',
    },
    {
      id: 'software-os',
      title: 'OS / Bootloop & Data Recovery',
      subtitle: 'Stuck on Apple/Android logo, firmware flash, or crash fix',
      price: 799,
      duration: '45 mins',
      warranty: '30 Days Warranty',
      icon: Sparkles,
      accent: 'text-emerald-700 bg-emerald-50 border-emerald-200',
    },
  ],
  laptop: [
    {
      id: 'laptop-screen',
      title: 'Laptop Display / Retina Panel',
      subtitle: 'Broken LCD/OLED, backlight bleed, flicker, or hinge display cable',
      price: 6499,
      duration: '60 mins',
      warranty: '6 Months Warranty',
      popular: true,
      image: '/assets/images/repair/screen.png',
      icon: Monitor,
      accent: 'text-emerald-600 bg-emerald-50 border-emerald-200',
    },
    {
      id: 'laptop-battery',
      title: 'Laptop Battery Replacement',
      subtitle: 'Service battery alert, rapid discharge, or trackpad lift',
      price: 3499,
      duration: '45 mins',
      warranty: '6 Months Warranty',
      popular: true,
      image: '/assets/images/repair/battery.png',
      icon: BatteryCharging,
      accent: 'text-amber-600 bg-amber-50 border-amber-200',
    },
    {
      id: 'keyboard-trackpad',
      title: 'Keyboard & Trackpad Fix',
      subtitle: 'Unresponsive keys, sticky switches, or cracked Force Touch pad',
      price: 2999,
      duration: '60 mins',
      warranty: '6 Months Warranty',
      icon: Laptop,
      accent: 'text-indigo-600 bg-indigo-50 border-indigo-200',
    },
    {
      id: 'ssd-ram-upgrade',
      title: 'SSD / RAM & Thermal Service',
      subtitle: 'Thermal paste repasting, fan cleanup, or NVMe storage upgrade',
      price: 1899,
      duration: '45 mins',
      warranty: '6 Months Warranty',
      icon: HardDrive,
      accent: 'text-blue-600 bg-blue-50 border-blue-200',
    },
    {
      id: 'laptop-charging',
      title: 'USB-C / MagSafe Charging Port',
      subtitle: 'No charging, burnt power IC, or loose DC-in jack',
      price: 2499,
      duration: '60 mins',
      warranty: '6 Months Warranty',
      image: '/assets/images/repair/charging-jack.png',
      icon: PlugZap,
      accent: 'text-purple-600 bg-purple-50 border-purple-200',
    },
    {
      id: 'laptop-board',
      title: 'Logic Board & Liquid Spill',
      subtitle: 'No power, fan spin only, or liquid spill ultrasonic recovery',
      price: 4999,
      duration: '24–48 hrs',
      warranty: '3 Months Warranty',
      image: '/assets/images/repair/motherboard.png',
      icon: Cpu,
      accent: 'text-rose-600 bg-rose-50 border-rose-200',
    },
    {
      id: 'laptop-hinge-fan',
      title: 'Cooling Fan & Hinge Repair',
      subtitle: 'Loud fan noise, overheating shutdown, or broken display hinge',
      price: 2299,
      duration: '60 mins',
      warranty: '6 Months Warranty',
      icon: Wrench,
      accent: 'text-teal-600 bg-teal-50 border-teal-200',
    },
    {
      id: 'laptop-speaker-cam',
      title: 'Speaker & Webcam Module',
      subtitle: 'Distorted laptop audio or webcam not detected in calls',
      price: 1699,
      duration: '45 mins',
      warranty: '6 Months Warranty',
      image: '/assets/images/repair/speaker.png',
      icon: Volume2,
      accent: 'text-cyan-600 bg-cyan-50 border-cyan-200',
    },
  ],
  tablet: [
    {
      id: 'tablet-screen',
      title: 'iPad / Tablet Glass & Display',
      subtitle: 'Shattered digitizer glass, dead touch zones, or LCD damage',
      price: 4499,
      duration: '60 mins',
      warranty: '6 Months Warranty',
      popular: true,
      icon: Tablet,
      accent: 'text-emerald-600 bg-emerald-50 border-emerald-200',
    },
    {
      id: 'tablet-battery',
      title: 'Tablet Battery Replacement',
      subtitle: 'Swollen battery, sudden shutdowns, or poor standby backup',
      price: 2499,
      duration: '45 mins',
      warranty: '6 Months Warranty',
      popular: true,
      image: '/assets/images/repair/battery.png',
      icon: BatteryCharging,
      accent: 'text-amber-600 bg-amber-50 border-amber-200',
    },
    {
      id: 'tablet-port',
      title: 'Charging Port & Audio Jack',
      subtitle: 'Type-C / Lightning port failure or bent charging pins',
      price: 1499,
      duration: '45 mins',
      warranty: '6 Months Warranty',
      image: '/assets/images/repair/charging-jack.png',
      icon: PlugZap,
      accent: 'text-blue-600 bg-blue-50 border-blue-200',
    },
    {
      id: 'tablet-board',
      title: 'Motherboard & Power IC',
      subtitle: 'Dead tablet, bootloop, or Wi-Fi / Bluetooth IC repair',
      price: 3499,
      duration: '24 hrs',
      warranty: '3 Months Warranty',
      image: '/assets/images/repair/motherboard.png',
      icon: Cpu,
      accent: 'text-rose-600 bg-rose-50 border-rose-200',
    },
  ],
  camera: [
    {
      id: 'sensor-clean',
      title: 'Sensor Cleaning & Calibration',
      subtitle: 'Dust spots, fungus removal, and AF micro-calibration',
      price: 1499,
      duration: '45 mins',
      warranty: '3 Months Warranty',
      popular: true,
      icon: Camera,
      accent: 'text-emerald-600 bg-emerald-50 border-emerald-200',
    },
    {
      id: 'shutter-unit',
      title: 'Shutter Unit / Mirror Box Fix',
      subtitle: 'Err 20 / Err 30 shutter error, stuck curtain, or mirror lockup',
      price: 4999,
      duration: '24–48 hrs',
      warranty: '6 Months Warranty',
      popular: true,
      icon: Cpu,
      accent: 'text-purple-600 bg-purple-50 border-purple-200',
    },
    {
      id: 'camera-lcd',
      title: 'Flip LCD / EVF Viewfinder',
      subtitle: 'Cracked articulating screen, flex ribbon tear, or blank EVF',
      price: 3499,
      duration: '60 mins',
      warranty: '6 Months Warranty',
      icon: Monitor,
      accent: 'text-blue-600 bg-blue-50 border-blue-200',
    },
    {
      id: 'lens-af',
      title: 'Lens AF Motor & Aperture Flex',
      subtitle: 'Stiff zoom ring, Error 01 communication fault, or fungus clean',
      price: 2799,
      duration: '24 hrs',
      warranty: '6 Months Warranty',
      icon: Wrench,
      accent: 'text-amber-600 bg-amber-50 border-amber-200',
    },
  ],
};

function getIssueGroup(categoryId: string): string {
  if (categoryId === 'cat-smartphone') return 'smartphone';
  if (categoryId === 'cat-laptop') return 'laptop';
  if (categoryId === 'cat-tablet') return 'tablet';
  return 'camera';
}

const STEPS = [
  { id: 1, label: 'Category' },
  { id: 2, label: 'Brand' },
  { id: 3, label: 'Model' },
  { id: 4, label: 'Issues' },
  { id: 5, label: 'Book Repair' },
];

export default function RepairWorkflow() {
  const [step, setStep] = useState<number>(1);
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>('cat-smartphone');
  const [selectedBrandId, setSelectedBrandId] = useState<string>('');
  const [selectedModelId, setSelectedModelId] = useState<string>('');
  const [modelSearch, setModelSearch] = useState<string>('');
  const [selectedIssueIds, setSelectedIssueIds] = useState<string[]>([]);

  // Booking form
  const currentUser = typeof window !== 'undefined' ? getCurrentUser() : null;
  const [customerName, setCustomerName] = useState<string>(currentUser?.name || '');
  const [customerPhone, setCustomerPhone] = useState<string>(currentUser?.phone || '');
  const [address, setAddress] = useState<string>('');
  const [pincode, setPincode] = useState<string>('');
  const [preferredDate, setPreferredDate] = useState<string>(
    new Date(Date.now() + 86400000).toISOString().slice(0, 10)
  );
  const [timeSlot, setTimeSlot] = useState<string>('10:00 AM - 01:00 PM');
  const [notes, setNotes] = useState<string>('');
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [bookingId, setBookingId] = useState<string>('');

  const repairCategories = useMemo(() => categories.filter((c) => c.active), []);

  const selectedCategory = useMemo(
    () => repairCategories.find((c) => c.id === selectedCategoryId) || repairCategories[0],
    [repairCategories, selectedCategoryId]
  );

  const filteredBrands = useMemo(
    () => brands.filter((b) => b.categoryId === selectedCategoryId),
    [selectedCategoryId]
  );

  const selectedBrand = useMemo(
    () => filteredBrands.find((b) => b.id === selectedBrandId) || null,
    [filteredBrands, selectedBrandId]
  );

  const filteredModels = useMemo(() => {
    return deviceModels.filter((m) => {
      const matchCat = m.categoryId === selectedCategoryId;
      const matchBrand = selectedBrandId ? m.brandId === selectedBrandId : true;
      const matchSearch = modelSearch.trim()
        ? m.name.toLowerCase().includes(modelSearch.trim().toLowerCase())
        : true;
      return matchCat && matchBrand && matchSearch;
    });
  }, [selectedCategoryId, selectedBrandId, modelSearch]);

  const selectedModel = useMemo(
    () => deviceModels.find((m) => m.id === selectedModelId) || null,
    [selectedModelId]
  );

  const availableIssues = useMemo(
    () => REPAIR_ISSUES_BY_GROUP[getIssueGroup(selectedCategoryId)] || REPAIR_ISSUES_BY_GROUP.smartphone,
    [selectedCategoryId]
  );

  const selectedIssues = useMemo(
    () => availableIssues.filter((issue) => selectedIssueIds.includes(issue.id)),
    [availableIssues, selectedIssueIds]
  );

  const subtotal = useMemo(
    () => selectedIssues.reduce((sum, item) => sum + item.price, 0),
    [selectedIssues]
  );

  const comboDiscount = selectedIssues.length >= 2 ? Math.round(subtotal * 0.1) : 0;
  const totalEstimate = Math.max(0, subtotal - comboDiscount);

  const toggleIssue = (id: string) => {
    setSelectedIssueIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSelectCategory = (catId: string) => {
    setSelectedCategoryId(catId);
    setSelectedBrandId('');
    setSelectedModelId('');
    setSelectedIssueIds([]);
    setModelSearch('');
    setStep(2);
  };

  const handleSelectBrand = (brandId: string) => {
    setSelectedBrandId(brandId);
    setSelectedModelId('');
    setModelSearch('');
    setStep(3);
  };

  const handleSelectModel = (modelId: string) => {
    setSelectedModelId(modelId);
    setStep(4);
  };

  const handleSubmitBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !customerPhone.trim() || !address.trim() || selectedIssues.length === 0) {
      return;
    }

    setSubmitting(true);
    const generatedId = `REP-${Date.now().toString().slice(-6)}`;

    const orderPayload = {
      id: generatedId,
      orderType: 'Repair',
      status: 'Confirmed',
      customerName: customerName.trim(),
      customerPhone: customerPhone.trim(),
      address: `${address.trim()}${pincode ? ` - ${pincode.trim()}` : ''}`,
      deviceName: `${selectedBrand?.name || ''} ${selectedModel?.name || selectedCategory?.name || 'Device'}`.trim(),
      category: selectedCategory?.name || 'Smartphones',
      issues: selectedIssues.map((i) => ({ id: i.id, title: i.title, price: i.price })),
      estimatedPrice: totalEstimate,
      preferredDate,
      timeSlot,
      notes: notes.trim(),
      createdAt: new Date().toISOString(),
    };

    try {
      await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderPayload),
      });
    } catch {
      // Fallback to local storage persistence below
    }

    try {
      const existingRaw = localStorage.getItem('sellmobix_orders_v1');
      const existing = existingRaw ? JSON.parse(existingRaw) : [];
      if (Array.isArray(existing)) {
        localStorage.setItem('sellmobix_orders_v1', JSON.stringify([orderPayload, ...existing]));
        window.dispatchEvent(new Event('sellmobix_orders_updated'));
      }
    } catch {
      // Ignore storage errors
    }

    setBookingId(generatedId);
    setSubmitting(false);
  };

  if (bookingId) {
    return (
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-3xl mx-auto w-full">
        <div className="bg-white rounded-3xl border border-emerald-200 shadow-xl p-8 sm:p-10 text-center space-y-6">
          <div className="w-20 h-20 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
            <CheckCircle2 size={42} />
          </div>

          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-extrabold uppercase tracking-wider mb-3">
              <Sparkles size={13} /> Repair Booking Confirmed
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
              Your Technician Visit is Scheduled!
            </h2>
            <p className="text-sm text-slate-600 mt-2">
              Booking ID <span className="font-black text-slate-900">{bookingId}</span> for{' '}
              <span className="font-bold text-slate-900">
                {selectedBrand?.name} {selectedModel?.name}
              </span>
            </p>
          </div>

          <div className="bg-slate-50 rounded-2xl border border-slate-200 p-5 text-left space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-slate-500">Selected Issues</span>
              <span className="font-bold text-slate-900 text-right">
                {selectedIssues.map((i) => i.title).join(', ')}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Visit Slot</span>
              <span className="font-bold text-slate-900">
                {preferredDate} · {timeSlot}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Doorstep Address</span>
              <span className="font-bold text-slate-900 text-right max-w-xs">{address}</span>
            </div>
            <div className="pt-3 border-t border-slate-200 flex justify-between items-center">
              <span className="font-bold text-slate-700">Estimated Total</span>
              <span className="text-xl font-black text-emerald-600">
                ₹{totalEstimate.toLocaleString('en-IN')}
              </span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
            <Link
              href="/my-orders"
              className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-bold text-sm shadow-md hover:shadow-lg transition-all"
            >
              View My Orders
            </Link>
            <button
              type="button"
              onClick={() => {
                setBookingId('');
                setSelectedIssueIds([]);
                setStep(1);
              }}
              className="px-6 py-3.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-sm transition-all"
            >
              Book Another Repair
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <div className="w-full">
      {/* Hero Banner */}
      <section className="bg-gradient-to-br from-slate-950 via-slate-900 to-emerald-950 text-white py-10 sm:py-12 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div className="max-w-2xl space-y-2.5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold border border-emerald-500/30">
                <Wrench size={13} /> SELL MOBIX DOORSTEP REPAIR
              </div>
              <h1 className="text-3xl sm:text-4xl font-black tracking-tight">
                Fast Doorstep Device Repair
              </h1>
              <p className="text-slate-300 text-sm sm:text-base">
                Select your device brand, model, and issue for transparent upfront pricing, genuine OEM-grade parts, and a 6-month warranty.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 text-xs font-bold">
              <div className="px-4 py-2.5 rounded-xl bg-white/10 border border-white/10 flex items-center gap-2">
                <Clock size={15} className="text-emerald-400" /> 30–60 Min Repair
              </div>
              <div className="px-4 py-2.5 rounded-xl bg-white/10 border border-white/10 flex items-center gap-2">
                <ShieldCheck size={15} className="text-emerald-400" /> 6-Month Warranty
              </div>
            </div>
          </div>

          {/* Step Progress Bar */}
          <div className="mt-8 flex items-center gap-2 sm:gap-4 overflow-x-auto pb-1">
            {STEPS.map((s, idx) => {
              const isActive = step === s.id;
              const isDone = step > s.id;
              return (
                <React.Fragment key={s.id}>
                  <button
                    type="button"
                    onClick={() => {
                      if (isDone) setStep(s.id);
                    }}
                    disabled={!isDone && !isActive}
                    className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                      isActive
                        ? 'bg-emerald-500 text-slate-950 shadow-lg shadow-emerald-500/25'
                        : isDone
                        ? 'bg-emerald-500/20 text-emerald-300 hover:bg-emerald-500/30 cursor-pointer'
                        : 'bg-white/5 text-slate-400 cursor-not-allowed'
                    }`}
                  >
                    <span className="w-5 h-5 rounded-full bg-black/20 flex items-center justify-center text-[11px] font-black">
                      {isDone ? '✓' : s.id}
                    </span>
                    <span>{s.label}</span>
                  </button>
                  {idx < STEPS.length - 1 && (
                    <div className={`h-0.5 w-6 sm:w-10 shrink-0 ${isDone ? 'bg-emerald-500' : 'bg-white/15'}`} />
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <section className="py-8 sm:py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        {/* STEP 1: CATEGORY */}
        {step === 1 && (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-black text-slate-900">1. Select Device Category</h2>
              <p className="text-sm text-slate-500 mt-1">
                Choose the type of device you want repaired at your doorstep.
              </p>
            </div>

            {/* Phnzo-style Realistic 3D Repair Parts Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
              {REPAIR_SHOWCASE_PARTS.map((part) => (
                <button
                  key={part.label}
                  type="button"
                  onClick={() => handleSelectCategory('cat-smartphone')}
                  className="group rounded-2xl bg-white border border-slate-200/90 hover:border-[#16A34A] p-4 shadow-xs hover:shadow-lg transition-all flex flex-col items-center justify-center gap-3 hover:-translate-y-1"
                >
                  <div className="w-16 h-16 flex items-center justify-center">
                    <img
                      src={part.img}
                      alt={part.label}
                      className="max-w-full max-h-full object-contain group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                  <span className="text-[11px] font-black tracking-wide text-[#0B2545] uppercase text-center">
                    {part.label}
                  </span>
                </button>
              ))}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {repairCategories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleSelectCategory(cat.id)}
                  className={`group p-5 rounded-2xl border text-left transition-all hover:-translate-y-1 hover:shadow-lg ${
                    selectedCategoryId === cat.id
                      ? 'bg-emerald-50/70 border-emerald-500 shadow-md'
                      : 'bg-white border-slate-200 hover:border-emerald-400'
                  }`}
                >
                  <div className="w-14 h-14 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center mb-4 p-2">
                    <img src={cat.image} alt={cat.name} className="w-full h-full object-contain" />
                  </div>
                  <h3 className="font-extrabold text-sm sm:text-base text-slate-900 group-hover:text-emerald-700">
                    {cat.name.replace(/^Sell\s+/i, 'Repair ')}
                  </h3>
                  <p className="text-xs text-slate-500 mt-1 line-clamp-2">{cat.description}</p>
                  <div className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-emerald-700">
                    <span>Select</span>
                    <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* STEP 2: BRAND */}
        {step === 2 && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-2xl font-black text-slate-900">2. Select Brand</h2>
                <p className="text-sm text-slate-500 mt-1">
                  Category: <span className="font-bold text-slate-800">{selectedCategory?.name.replace(/^Sell\s+/i, '')}</span>
                </p>
              </div>
              <button
                type="button"
                onClick={() => setStep(1)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-200 bg-white text-xs font-bold text-slate-700 hover:bg-slate-50"
              >
                <ArrowLeft size={14} /> Change Category
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {filteredBrands.map((b) => (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => handleSelectBrand(b.id)}
                  className={`group p-5 rounded-2xl border bg-white flex flex-col items-center justify-center gap-3 transition-all hover:-translate-y-1 hover:shadow-lg ${
                    selectedBrandId === b.id
                      ? 'border-emerald-500 bg-emerald-50/40 shadow-md'
                      : 'border-slate-200 hover:border-emerald-400'
                  }`}
                >
                  <div className="w-16 h-16 flex items-center justify-center p-2">
                    <img src={b.logo} alt={b.name} className="max-w-full max-h-full object-contain" />
                  </div>
                  <span className="font-extrabold text-sm text-slate-900 group-hover:text-emerald-700">
                    {b.name}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* STEP 3: MODEL */}
        {step === 3 && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-2xl font-black text-slate-900">3. Select {selectedBrand?.name} Model</h2>
                <p className="text-sm text-slate-500 mt-1">
                  Pick your exact model to see accurate part availability and repair pricing.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setStep(2)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-200 bg-white text-xs font-bold text-slate-700 hover:bg-slate-50"
              >
                <ArrowLeft size={14} /> Change Brand
              </button>
            </div>

            <div className="relative max-w-md">
              <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={modelSearch}
                onChange={(e) => setModelSearch(e.target.value)}
                placeholder={`Search ${selectedBrand?.name || ''} model...`}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {filteredModels.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => handleSelectModel(m.id)}
                  className={`group p-4 rounded-2xl border bg-white text-center transition-all hover:-translate-y-1 hover:shadow-lg flex flex-col items-center ${
                    selectedModelId === m.id
                      ? 'border-emerald-500 bg-emerald-50/40 shadow-md'
                      : 'border-slate-200 hover:border-emerald-400'
                  }`}
                >
                  <div className="w-24 h-24 flex items-center justify-center mb-3">
                    <img src={m.image} alt={m.name} className="max-w-full max-h-full object-contain" />
                  </div>
                  <h3 className="font-bold text-xs sm:text-sm text-slate-900 group-hover:text-emerald-700 line-clamp-2">
                    {m.name}
                  </h3>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* STEP 4: ISSUES */}
        {step === 4 && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            <div className="lg:col-span-2 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-2xl font-black text-slate-900">4. Select Device Issues</h2>
                  <p className="text-sm text-slate-500 mt-1">
                    Device: <span className="font-bold text-slate-900">{selectedBrand?.name} {selectedModel?.name}</span> · Select one or more issues (10% combo discount on 2+ repairs).
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setStep(3)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-200 bg-white text-xs font-bold text-slate-700 hover:bg-slate-50"
                >
                  <ArrowLeft size={14} /> Change Model
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {availableIssues.map((issue) => {
                  const Icon = issue.icon;
                  const isSelected = selectedIssueIds.includes(issue.id);
                  return (
                    <button
                      key={issue.id}
                      type="button"
                      onClick={() => toggleIssue(issue.id)}
                      className={`relative p-5 rounded-2xl border-2 text-left transition-all flex flex-col justify-between gap-4 ${
                        isSelected
                          ? 'border-emerald-600 bg-emerald-50/50 shadow-md'
                          : 'border-slate-200 bg-white hover:border-emerald-300 hover:shadow-sm'
                      }`}
                    >
                      {issue.popular && (
                        <span className="absolute top-3 right-3 px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[10px] font-black uppercase">
                          Most Common
                        </span>
                      )}

                      <div className="flex items-start gap-3.5">
                        {issue.image ? (
                          <div className="w-16 h-16 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-center justify-center p-1.5 shrink-0">
                            <img
                              src={issue.image}
                              alt={issue.title}
                              className="max-w-full max-h-full object-contain"
                            />
                          </div>
                        ) : (
                          <div className={`w-12 h-12 rounded-xl border flex items-center justify-center shrink-0 ${issue.accent}`}>
                            <Icon size={22} />
                          </div>
                        )}
                        <div className="pr-14">
                          <h3 className="font-extrabold text-sm sm:text-base text-slate-900">
                            {issue.title}
                          </h3>
                          <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                            {issue.subtitle}
                          </p>
                        </div>
                      </div>

                      <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                        <div>
                          <div className="text-lg font-black text-slate-900">
                            ₹{issue.price.toLocaleString('en-IN')}
                          </div>
                          <div className="flex items-center gap-2 text-[11px] font-semibold text-slate-500">
                            <span className="inline-flex items-center gap-1">
                              <Clock size={11} /> {issue.duration}
                            </span>
                            <span>•</span>
                            <span className="text-emerald-700">{issue.warranty}</span>
                          </div>
                        </div>

                        <div
                          className={`w-7 h-7 rounded-full flex items-center justify-center border transition-colors ${
                            isSelected
                              ? 'bg-emerald-600 border-emerald-600 text-white'
                              : 'bg-slate-50 border-slate-300 text-transparent'
                          }`}
                        >
                          <CheckCircle2 size={16} />
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Sticky Repair Estimate Summary */}
            <div className="bg-white rounded-3xl border border-slate-200 shadow-lg p-6 space-y-5 sticky top-24">
              <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
                {selectedModel?.image && (
                  <img
                    src={selectedModel.image}
                    alt={selectedModel.name}
                    className="w-12 h-12 object-contain rounded-lg bg-slate-50 p-1"
                  />
                )}
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-600">
                    Repair Summary
                  </div>
                  <h3 className="font-black text-base text-slate-900">
                    {selectedBrand?.name} {selectedModel?.name}
                  </h3>
                </div>
              </div>

              {selectedIssues.length === 0 ? (
                <div className="py-6 text-center text-xs text-slate-500">
                  Select one or more issues from the left to see your instant repair estimate.
                </div>
              ) : (
                <div className="space-y-2.5">
                  {selectedIssues.map((item) => (
                    <div key={item.id} className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-slate-700">{item.title}</span>
                      <span className="font-bold text-slate-900">₹{item.price.toLocaleString('en-IN')}</span>
                    </div>
                  ))}
                  {comboDiscount > 0 && (
                    <div className="flex items-center justify-between text-xs text-emerald-700 font-bold pt-2 border-t border-slate-100">
                      <span>Multi-Issue Combo Discount (10%)</span>
                      <span>-₹{comboDiscount.toLocaleString('en-IN')}</span>
                    </div>
                  )}
                  <div className="flex items-center justify-between pt-3 border-t border-slate-200">
                    <span className="font-bold text-sm text-slate-900">Total Estimate</span>
                    <span className="text-2xl font-black text-emerald-600">
                      ₹{totalEstimate.toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>
              )}

              <button
                type="button"
                disabled={selectedIssues.length === 0}
                onClick={() => setStep(5)}
                className="w-full py-3.5 px-5 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 disabled:opacity-40 disabled:cursor-not-allowed text-white font-extrabold text-sm shadow-md flex items-center justify-center gap-2 transition-all"
              >
                <span>Continue to Doorstep Booking</span>
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        )}

        {/* STEP 5: DOORSTEP BOOKING */}
        {step === 5 && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            <form
              onSubmit={handleSubmitBooking}
              className="lg:col-span-2 bg-white rounded-3xl border border-slate-200 shadow-lg p-6 sm:p-8 space-y-5"
            >
              <div className="flex items-center justify-between gap-3 pb-4 border-b border-slate-100">
                <div>
                  <h2 className="text-2xl font-black text-slate-900">5. Doorstep Technician Visit</h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Pay only after your device is repaired and tested in front of you.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setStep(4)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50"
                >
                  <ArrowLeft size={14} /> Edit Issues
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">Full Name *</label>
                  <div className="relative">
                    <User size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Enter your name"
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-emerald-500"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">Mobile Number *</label>
                  <div className="relative">
                    <Phone size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="tel"
                      required
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="10-digit mobile number"
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-emerald-500"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">Doorstep Address *</label>
                  <div className="relative">
                    <MapPin size={15} className="absolute left-3.5 top-3 text-slate-400" />
                    <input
                      type="text"
                      required
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="House/Flat No, Building, Street, Area"
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-emerald-500"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">Pincode</label>
                  <input
                    type="text"
                    value={pincode}
                    onChange={(e) => setPincode(e.target.value)}
                    placeholder="e.g. 560034"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-emerald-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">Preferred Date</label>
                  <div className="relative">
                    <Calendar size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="date"
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-emerald-500"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">Preferred Time Slot</label>
                  <select
                    value={timeSlot}
                    onChange={(e) => setTimeSlot(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:border-emerald-500"
                  >
                    <option value="10:00 AM - 01:00 PM">10:00 AM - 01:00 PM</option>
                    <option value="01:00 PM - 04:00 PM">01:00 PM - 04:00 PM</option>
                    <option value="04:00 PM - 07:00 PM">04:00 PM - 07:00 PM</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">Additional Notes (Optional)</label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Any color preference, passcode info, or landmark..."
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-emerald-500"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-extrabold text-sm shadow-lg flex items-center justify-center gap-2 transition-all"
              >
                <Wrench size={16} />
                <span>{submitting ? 'Confirming Booking...' : `Confirm Repair Booking (₹${totalEstimate.toLocaleString('en-IN')})`}</span>
              </button>
            </form>

            {/* Summary Card */}
            <div className="bg-white rounded-3xl border border-slate-200 shadow-lg p-6 space-y-4">
              <h3 className="font-black text-base text-slate-900">Order Summary</h3>
              <div className="text-xs text-slate-600 space-y-1">
                <div className="font-bold text-slate-900">
                  {selectedBrand?.name} {selectedModel?.name}
                </div>
                <div>{selectedCategory?.name.replace(/^Sell\s+/i, '')}</div>
              </div>
              <div className="border-t border-slate-100 pt-3 space-y-2 text-xs">
                {selectedIssues.map((item) => (
                  <div key={item.id} className="flex justify-between">
                    <span className="text-slate-600">{item.title}</span>
                    <span className="font-bold text-slate-900">₹{item.price.toLocaleString('en-IN')}</span>
                  </div>
                ))}
                {comboDiscount > 0 && (
                  <div className="flex justify-between text-emerald-700 font-bold">
                    <span>Combo Discount (10%)</span>
                    <span>-₹{comboDiscount.toLocaleString('en-IN')}</span>
                  </div>
                )}
              </div>
              <div className="border-t border-slate-200 pt-3 flex justify-between items-center">
                <span className="font-bold text-sm text-slate-900">Pay After Repair</span>
                <span className="text-2xl font-black text-emerald-600">
                  ₹{totalEstimate.toLocaleString('en-IN')}
                </span>
              </div>
              <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200/70 text-[11px] font-semibold text-emerald-800 flex items-center gap-2">
                <ShieldCheck size={15} className="shrink-0" />
                <span>Includes free doorstep visit &amp; 6-month replacement warranty.</span>
              </div>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
