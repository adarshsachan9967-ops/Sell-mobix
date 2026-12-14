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
  paymentMode = 'UPI / IMPS',
  utrNumber = '',
  deviceImages = [],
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
      <div className="w-full max-w-3xl space-y-4 my-4">
        {/* Top Action Bar (hidden when printing) */}
        <div className="flex items-center justify-between bg-white rounded-2xl px-4 py-3 shadow-lg print:hidden">
          <span className="text-sm font-black text-[#0B2545]">
            SellMobix Purchase Receipt &amp; Device Transfer Certificate
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#15803D] hover:bg-[#166534] text-white text-xs font-bold shadow-sm transition-colors"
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

        {/* PAGE 1: PURCHASE RECEIPT */}
        <div className="bg-white rounded-2xl shadow-2xl p-6 sm:p-10 text-slate-900 relative overflow-hidden border border-slate-200">
          {/* Center Circular Watermark Stamp */}
          <div className="pointer-events-none select-none absolute top-10 left-1/2 -translate-x-1/2 w-40 h-40 rounded-full border-4 border-dashed border-[#15803D]/20 flex items-center justify-center rotate-[-12deg]">
            <div className="text-center">
              <div className="text-[10px] font-black tracking-widest text-[#15803D]/30 uppercase">
                DEVICE TRANSFER
              </div>
              <div className="text-base font-black tracking-wider text-[#15803D]/35 uppercase">
                CERTIFICATE
              </div>
              <div className="text-[9px] font-bold text-[#15803D]/25 uppercase">
                SELL MOBIX VERIFIED
              </div>
            </div>
          </div>

          {/* Header Row */}
          <div className="flex flex-col sm:flex-row justify-between gap-6 pb-6 relative z-10">
            <div className="space-y-3">
              <h1 className="text-2xl font-black text-[#0B2545]">Purchase Receipt.</h1>
              <div className="text-xs space-y-1">
                <div className="flex gap-4">
                  <span className="font-bold text-slate-700 w-28">Order created on :</span>
                  <span className="text-slate-900">{formattedDate}</span>
                </div>
                <div className="flex gap-4">
                  <span className="font-bold text-slate-700 w-28">Service Number :</span>
                  <span className="font-mono font-bold text-[#0B2545]">{orderNumber}</span>
                </div>
              </div>
            </div>

            <div className="sm:text-right space-y-1">
              <img
                src="/assets/images/app_logo.png"
                alt="SellMobix"
                className="h-10 w-auto object-contain sm:ml-auto"
              />
              <p className="text-[11px] font-bold text-[#15803D]">www.sellmobix.in</p>
              <p className="text-[11px] font-extrabold text-[#0B2545]">
                SellMobix Electronics Pvt. Ltd.
              </p>
              <p className="text-[10px] text-slate-600">CIN: U52900MH2024PTC401107</p>
              <p className="text-[10px] text-slate-600">GST: 27AABCS1429B1Z5</p>
            </div>
          </div>

          {/* Purchaser & Seller Boxes */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
            <div className="rounded-xl bg-slate-100 p-4 text-xs space-y-1.5 border border-slate-200">
              <div className="flex gap-2">
                <span className="font-bold text-slate-700 w-24 shrink-0">Purchaser :</span>
                <span className="font-extrabold text-[#0B2545]">SELL MOBIX ELECTRONICS PVT. LTD.</span>
              </div>
              <div className="flex gap-2">
                <span className="font-bold text-slate-700 w-24 shrink-0">Address :</span>
                <span className="text-slate-700">
                  A-315, Shanti Shopping Center, Near Mira Road Station, Mumbai - 401107
                </span>
              </div>
              <div className="flex gap-2">
                <span className="font-bold text-slate-700 w-24 shrink-0">GST Number :</span>
                <span className="font-mono text-slate-800">27AABCS1429B1Z5</span>
              </div>
            </div>

            <div className="rounded-xl bg-[#15803D] text-white p-4 text-xs space-y-1.5 shadow-sm">
              <div className="flex gap-2">
                <span className="font-bold text-green-100 w-20 shrink-0">Seller :</span>
                <span className="font-extrabold">{sellerName || 'Verified Customer'}</span>
              </div>
              <div className="flex gap-2">
                <span className="font-bold text-green-100 w-20 shrink-0">Email :</span>
                <span className="truncate">{sellerEmail || 'customer@sellmobix.in'}</span>
              </div>
              <div className="flex gap-2">
                <span className="font-bold text-green-100 w-20 shrink-0">Phone :</span>
                <span>{maskedPhone || 'Verified'}</span>
              </div>
              <div className="flex gap-2">
                <span className="font-bold text-green-100 w-20 shrink-0">Address :</span>
                <span>{sellerAddress || 'India'}</span>
              </div>
            </div>
          </div>

          {/* Itemized Table */}
          <div className="rounded-xl border border-slate-300 overflow-hidden">
            <div className="p-4 space-y-3 text-xs">
              <div className="flex justify-between items-start font-bold text-[#0B2545] pb-2 border-b border-slate-200">
                <span>Product Name &amp; Description</span>
                <span>Amount</span>
              </div>

              <div className="flex justify-between items-start">
                <div>
                  <p className="font-extrabold text-sm text-[#0B2545]">
                    {deviceName} {storage ? `(${storage})` : ''}
                  </p>
                  {imei && (
                    <p className="text-[11px] text-slate-500 font-mono mt-0.5">IMEI No: {imei}</p>
                  )}
                </div>
                <span className="font-bold text-slate-900">₹{amount.toLocaleString('en-IN')}.0</span>
              </div>

              <div className="pt-2 border-t border-slate-100 space-y-1.5">
                <div className="flex justify-between text-slate-600">
                  <span>Coupon</span>
                  <span>{coupon.toFixed(1)}</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Processing Fee</span>
                  <span>{processingFee > 0 ? `-${processingFee.toFixed(1)}` : '0.0'}</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>IMEI Validation Fee</span>
                  <span>{imeiFee > 0 ? `-${imeiFee.toFixed(1)}` : '0.0'}</span>
                </div>
                <div className="flex justify-between font-black text-sm text-[#0B2545] pt-2 border-t border-slate-200">
                  <span>Total Amount</span>
                  <span>₹{totalAmount.toLocaleString('en-IN')}</span>
                </div>
              </div>
            </div>

            <div className="bg-slate-100 p-4 border-t border-slate-200 text-xs space-y-1.5">
              <div className="flex justify-between">
                <span className="font-bold text-slate-700">Amount Payable (In words)</span>
                <span className="font-semibold text-[#0B2545]">
                  Rs. {numberToIndianWords(totalAmount)} Only
                </span>
              </div>
              <div className="flex justify-between">
                <span className="font-bold text-slate-700">Payment Mode :</span>
                <span className="font-semibold text-slate-900">{paymentMode}</span>
              </div>
              {utrNumber && (
                <div className="flex justify-between">
                  <span className="font-bold text-slate-700">UTR No. :</span>
                  <span className="font-mono text-slate-900">{utrNumber}</span>
                </div>
              )}
            </div>
          </div>

          <div className="text-right text-[10px] text-slate-400 mt-4">Page 1 of 2</div>
        </div>

        {/* PAGE 2: DEVICE IMAGES & SELF-DECLARATION */}
        <div className="bg-white rounded-2xl shadow-2xl p-6 sm:p-10 text-slate-900 border border-slate-200 space-y-6">
          <div>
            <h3 className="text-xs font-extrabold text-[#0B2545] mb-3">Device Images :</h3>
            <div className="rounded-xl border border-slate-200 p-4 bg-slate-50 min-h-[110px] flex flex-wrap gap-3 items-center justify-center">
              {deviceImages.length > 0 ? (
                deviceImages.map((src, idx) => (
                  <img
                    key={idx}
                    src={src}
                    alt={`Device ${idx + 1}`}
                    className="w-24 h-28 object-cover rounded-lg border border-slate-300"
                  />
                ))
              ) : (
                <p className="text-xs text-slate-500">
                  Device inspection photos will be attached by the SellMobix doorstep executive upon verification.
                </p>
              )}
            </div>
          </div>

          <div className="space-y-2 pt-2 border-t border-slate-200">
            <h4 className="text-xs font-black uppercase tracking-wide text-[#0B2545]">
              SELF-DECLARATION FOR SALE OF USED MOBILE/DEVICE:
            </h4>
            <p className="text-[11px] text-slate-600 leading-relaxed">
              &ldquo;The seller, hereby solemnly affirms and declares that I am the rightful and legal owner of the
              used/pre-owned electronic Gadget/Device/Mobile Phone, hereinafter referred to as the &lsquo;Mobile/Device&rsquo;.
              I assert that I possess full authority and legal entitlement to sell the Mobile/Device, and subsequent to the
              transfer of ownership, I hereby release any and all liabilities pertaining to the said Mobile/Device. I confirm
              that the Mobile/Device is devoid of any encumbrances, liens, or legal claims, and I have submitted genuine
              documents of my identity. I have removed all personal data and information from the Mobile/Device to ensure no
              access post-transfer of ownership. I indemnify and hold harmless SellMobix Electronics Pvt. Ltd. from any
              third-party claims arising from the transaction.&rdquo;
            </p>
          </div>

          <div className="text-right text-[10px] text-slate-400">Page 2 of 2</div>
        </div>
      </div>
    </div>
  );
}
