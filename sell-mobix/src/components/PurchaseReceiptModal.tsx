'use client';

import React from 'react';
import { Printer, X } from 'lucide-react';

export interface PurchaseReceiptProps {
  isOpen: boolean;
  onClose: () => void;
  orderNumber: string;
  orderDate?: string;
  deviceName: string;
  storage?: string | null;
  imei?: string | null;
  sellerName: string;
  sellerEmail?: string;
  sellerPhone: string;
  sellerAddress: string;
  amount: number;
  coupon?: number;
  processingFee?: number;
  imeiFee?: number;
  paymentMode?: string;
  utrNumber?: string;
  deviceImages?: string[];
}

function numberToIndianWords(num: number): string {
  const n = Math.max(0, Math.round(num));
  if (n === 0) return 'Zero';
  const ones = [
    '', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine',
    'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen',
    'Seventeen', 'Eighteen', 'Nineteen',
  ];
  const tens = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];

  const twoDigits = (x: number) => {
    if (x < 20) return ones[x];
    return `${tens[Math.floor(x / 10)]}${x % 10 ? ' ' + ones[x % 10] : ''}`;
  };
  const threeDigits = (x: number) => {
    const h = Math.floor(x / 100);
    const rem = x % 100;
    return `${h ? ones[h] + ' Hundred' + (rem ? ' ' : '') : ''}${rem ? twoDigits(rem) : ''}`;
  };

  let res = '';
  const crore = Math.floor(n / 10000000);
  const lakh = Math.floor((n % 10000000) / 100000);
  const thousand = Math.floor((n % 100000) / 1000);
  const rest = n % 1000;

  if (crore) res += `${twoDigits(crore)} Crore `;
  if (lakh) res += `${twoDigits(lakh)} Lakh `;
  if (thousand) res += `${twoDigits(thousand)} Thousand `;
  if (rest) res += threeDigits(rest);
  return res.trim();
}

export default function PurchaseReceiptModal({
  isOpen,
  onClose,
  orderNumber,
  orderDate,
  deviceName,
  storage,
  imei,
  sellerName,
  sellerEmail,
  sellerPhone,
  sellerAddress,
  amount,
  coupon = 0,
  processingFee = 0,
  imeiFee = 0,
  paymentMode = 'ONLINE',
}: PurchaseReceiptProps) {
  if (!isOpen) return null;

  const formattedDate =
    orderDate ||
    new Date().toLocaleDateString('en-IN', {
      weekday: 'short',
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });

  const totalAmount = Math.max(0, amount + coupon - processingFee - imeiFee);
  const maskedPhone =
    sellerPhone.length >= 4
      ? `${'*'.repeat(Math.max(0, sellerPhone.length - 3))}${sellerPhone.slice(-3)}`
      : sellerPhone;

  return (
    <div className="fixed inset-0 z-[110] bg-slate-900/75 backdrop-blur-sm overflow-y-auto p-3 sm:p-6 flex justify-center items-start">
      <div className="w-full max-w-2xl space-y-4 my-4">
        {/* Top Action Bar (hidden when printing) */}
        <div className="flex items-center justify-between bg-white rounded-2xl px-4 py-3 shadow-lg print:hidden">
          <span className="text-sm font-black text-[#0B2545]">SellMobix Purchase Receipt</span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#15803d] hover:bg-[#166534] text-white text-xs font-bold shadow-sm transition-colors"
            >
              <Printer size={14} /> Print / Save PDF
            </button>
            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
              aria-label="Close receipt"
            >
              <X size={16} />
            </button>
          </div>
        </div>

        {/* Classic Cashify-Style Bordered Purchase Receipt under SellMobix */}
        <div className="bg-white rounded-xl shadow-2xl p-6 sm:p-8 text-slate-900 border border-slate-200">
          {/* Centered SellMobix Logo */}
          <div className="flex flex-col items-center justify-center pb-4">
            <img
              src="/assets/images/app_logo.png"
              alt="SellMobix"
              className="h-12 w-auto object-contain"
            />
            <div className="w-40 h-0.5 bg-[#0B2545]/30 mt-2" />
          </div>

          {/* Dashed Green/Teal Inner Frame */}
          <div className="border-2 border-dashed border-[#15803d] p-5 sm:p-7 space-y-5">
            <h1 className="text-center text-lg sm:text-xl font-black tracking-wide text-[#0B2545] uppercase">
              PURCHASE RECEIPT
            </h1>

            {/* Service No & Date Row */}
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs pb-2.5 border-b-2 border-[#0B2545]">
              <div>
                <span className="font-bold text-slate-800">Service No. </span>
                <span className="font-bold text-[#15803d]">{orderNumber}</span>
              </div>
              <div>
                <span className="font-bold text-slate-800">Date: </span>
                <span className="font-bold text-[#15803d]">{formattedDate}</span>
              </div>
            </div>

            {/* Purchaser & Seller Two-Column Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-center">
              <div>
                <div className="bg-slate-100 py-2 font-bold text-sm text-[#0B2545] uppercase tracking-wide mb-2.5">
                  PURCHASER
                </div>
                <div className="text-xs text-slate-800 space-y-1 leading-relaxed">
                  <p className="font-bold">SellMobix Electronics Pvt. Ltd.</p>
                  <p>Doorstep Pickup &amp; Experience Centre</p>
                  <p>A-315, Shanti Shopping Center, Mira Road,</p>
                  <p>Mumbai, Maharashtra - 401107, India</p>
                  <p className="font-semibold">GST No. : 27AABCS1429B1Z5</p>
                </div>
              </div>

              <div>
                <div className="bg-slate-100 py-2 font-bold text-sm text-[#0B2545] uppercase tracking-wide mb-2.5">
                  SELLER
                </div>
                <div className="text-xs text-slate-800 space-y-1 leading-relaxed">
                  <p className="font-bold">{sellerName || 'Verified Customer'}</p>
                  <p>{sellerAddress || 'India'}</p>
                  <p>Contact: {maskedPhone || 'Verified'}</p>
                  <p className="text-[#15803d] font-semibold">
                    Email: {sellerEmail || 'customer@sellmobix.in'}
                  </p>
                </div>
              </div>
            </div>

            <div className="border-t border-slate-200" />

            {/* Item & Price Bordered Table */}
            <div className="border border-slate-300 grid grid-cols-12 text-center text-xs">
              <div className="col-span-5 border-r border-slate-300 flex flex-col">
                <div className="py-2.5 font-bold text-slate-800 border-b border-slate-200">Item</div>
                <div className="p-4 flex-1 flex flex-col items-center justify-center space-y-1">
                  <p className="font-bold text-slate-900">
                    {deviceName} {storage ? `(${storage})` : ''}
                  </p>
                  {imei && (
                    <p className="text-[11px] text-slate-600">(IMEI No / Serial No: {imei})</p>
                  )}
                </div>
              </div>

              <div className="col-span-7 flex flex-col">
                <div className="py-2.5 font-bold text-slate-800 border-b border-slate-200">Price</div>
                <div className="p-4 flex-1 flex flex-col items-center justify-center space-y-4 font-semibold text-slate-900">
                  <p>{amount.toFixed(1)} - Amount</p>
                  <p>-{processingFee.toFixed(1)} - Processing Fee</p>
                  <p className="font-extrabold text-[#0B2545]">
                    {totalAmount} - Customer Payable Amount
                  </p>
                </div>
              </div>
            </div>

            {/* Amount in Words & Payment Mode */}
            <div className="space-y-3 text-xs pt-1">
              <div className="flex flex-wrap justify-between items-center gap-2 pb-2.5 border-b border-slate-200">
                <span className="font-extrabold text-slate-900">Amount Payable (in words)</span>
                <span className="font-bold text-[#15803d]">
                  Rs. {numberToIndianWords(totalAmount)} Only
                </span>
              </div>

              <div className="flex flex-wrap justify-between items-center gap-2 pb-2.5 border-b border-slate-200">
                <span className="font-extrabold text-slate-900">Payment Mode</span>
                <span className="font-bold text-[#15803d] uppercase">{paymentMode}</span>
              </div>
            </div>

            <p className="text-center text-[11px] text-slate-500 pt-1">
              *This is a computer generated receipt. Signature not required.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
