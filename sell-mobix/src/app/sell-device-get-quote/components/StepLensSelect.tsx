'use client';
import React, { useState, useEffect } from 'react';
import { ChevronLeft, ArrowRight } from 'lucide-react';

const COMMON_LENSES = [
  { id: 'lens-kit', name: '18-55mm / 16-50mm Standard Kit Lens', type: 'Kit Lens', price: 4500, icon: '📷' },
  { id: 'lens-prime', name: '50mm f/1.8 Prime Portrait Lens', type: 'Prime Lens', price: 7500, icon: '🔍' },
  { id: 'lens-telephoto', name: '55-250mm / 70-300mm Telephoto Zoom', type: 'Telephoto Zoom', price: 9500, icon: '🔭' },
  { id: 'lens-pro-zoom', name: '24-70mm f/2.8 Pro Standard Zoom', type: 'Professional Zoom', price: 26000, icon: '✨' },
  { id: 'lens-wide', name: '10-18mm / 16-35mm Ultra-Wide Angle', type: 'Wide Angle', price: 14000, icon: '🏔️' },
  { id: 'lens-flagship-tele', name: '70-200mm f/2.8 Flagship Telephoto', type: 'Pro Telephoto', price: 36000, icon: '🚀' },
];

interface Props {
  modelName: string;
  basePrice: number;
  selectedLenses?: { id: string; name: string; price: number }[];
  onContinue: (lenses: { id: string; name: string; price: number }[]) => void;
  onBack: () => void;
}

export default function StepLensSelect({
  modelName,
  basePrice,
  selectedLenses = [],
  onContinue,
  onBack,
}: Props) {
  const [addedLenses, setAddedLenses] = useState<{ id: string; name: string; price: number }[]>(selectedLenses);
  const [customLensName, setCustomLensName] = useState('');
  const [showCustomInput, setShowCustomInput] = useState(false);
  const [availableLenses, setAvailableLenses] = useState(COMMON_LENSES);

  useEffect(() => {
    fetch('/api/lenses')
      .then((res) => res.json())
      .then((data) => {
        if (data.success && Array.isArray(data.lenses) && data.lenses.length > 0) {
          setAvailableLenses(data.lenses.filter((l: any) => l.active !== false));
        }
      })
      .catch(() => {});
  }, []);

  const toggleLens = (lens: { id: string; name: string; price: number }) => {
    setAddedLenses((prev) => {
      const exists = prev.find((l) => l.id === lens.id);
      if (exists) return prev.filter((l) => l.id !== lens.id);
      return [...prev, lens];
    });
  };

  const handleAddCustomLens = () => {
    if (!customLensName.trim()) return;
    const newLens = {
      id: `custom-lens-${Date.now()}`,
      name: customLensName.trim(),
      price: 5500,
    };
    setAddedLenses((prev) => [...prev, newLens]);
    setCustomLensName('');
    setShowCustomInput(false);
  };

  return (
    <div className="bg-white rounded-2xl border border-border shadow-sm p-6 fade-in space-y-5">
      <button
        type="button"
        onClick={onBack}
        className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
      >
        <ChevronLeft size={16} /> Back to Model
      </button>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xl">🔍</span>
            <h2 className="text-xl font-bold text-foreground">
              Select Camera Lenses for {modelName} (Optional)
            </h2>
          </div>
          <p className="text-sm text-muted-foreground mt-0.5">
            Bundle your lenses with this camera to dramatically increase your final payout, or skip if selling body only.
          </p>
        </div>
        {addedLenses.length > 0 && (
          <div className="px-3 py-1.5 bg-emerald-100 border border-emerald-300 text-emerald-900 text-xs font-black rounded-lg self-start sm:self-auto flex items-center gap-1.5 shadow-sm">
            <span>✓</span>
            <span>+{addedLenses.length} Lens Added (+ ₹ * * * *)</span>
          </div>
        )}
      </div>

      {/* Review Guarantee Banner */}
      <div className="bg-emerald-50/90 border border-emerald-200 rounded-xl p-3.5 flex items-start gap-2.5 text-xs text-emerald-900 shadow-sm">
        <span className="text-base leading-none mt-0.5">⭐</span>
        <div>
          <p className="font-extrabold text-emerald-950">
            You will get the best price after review from our team.
          </p>
          <p className="text-[11px] text-emerald-800 mt-0.5 leading-relaxed">
            Select your lenses below without any guesswork. Our certified camera specialists will inspect and evaluate each lens to grant you the maximum market valuation.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {availableLenses.map((lens) => {
          const isSelected = !!addedLenses.find((l) => l.id === lens.id);
          return (
            <button
              key={lens.id}
              type="button"
              onClick={() => toggleLens(lens)}
              className={`flex items-start gap-3 p-3.5 rounded-xl border-2 text-left transition-all ${
                isSelected
                  ? 'border-emerald-600 bg-emerald-50/70 shadow-sm ring-1 ring-emerald-500/20'
                  : 'border-slate-200 bg-white hover:border-emerald-300'
              }`}
            >
              <span className="text-lg mt-0.5">{lens.icon}</span>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-bold text-slate-900 truncate">{lens.name}</p>
                  <span
                    className={`text-xs font-black ml-2 tracking-widest ${
                      isSelected ? 'text-emerald-700' : 'text-slate-500'
                    }`}
                  >
                    + ₹ * * * *
                  </span>
                </div>
                <div className="flex items-center justify-between mt-0.5">
                  <p className="text-[11px] text-slate-500">{lens.type}</p>
                  <span className="text-[10px] font-bold text-emerald-700">Best price on review</span>
                </div>
              </div>
              <div
                className={`w-4 h-4 rounded-md border flex items-center justify-center flex-shrink-0 mt-0.5 ${
                  isSelected ? 'bg-emerald-600 border-emerald-600 text-white' : 'border-slate-300 bg-white'
                }`}
              >
                {isSelected && <span className="text-[10px] font-bold">✓</span>}
              </div>
            </button>
          );
        })}
      </div>

      {/* Custom lens option */}
      {!showCustomInput ? (
        <button
          type="button"
          onClick={() => setShowCustomInput(true)}
          className="text-xs font-bold text-primary hover:underline flex items-center gap-1 pt-1"
        >
          + Have another lens? Add custom lens
        </button>
      ) : (
        <div className="space-y-1.5 pt-1">
          <div className="flex gap-2">
            <input
              type="text"
              value={customLensName}
              onChange={(e) => setCustomLensName(e.target.value)}
              placeholder="e.g. Sigma 30mm f/1.4 DC DN Contemporary"
              className="flex-1 px-3 py-2 rounded-xl border border-slate-300 text-xs focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
            <button
              type="button"
              onClick={handleAddCustomLens}
              className="px-3.5 py-2 bg-primary text-white text-xs font-bold rounded-xl hover:bg-primary-dark transition-colors whitespace-nowrap"
            >
              Add Lens (+ ₹ * * * *)
            </button>
            <button
              type="button"
              onClick={() => setShowCustomInput(false)}
              className="px-2.5 py-2 text-slate-400 hover:text-slate-600 text-xs"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {addedLenses.length > 0 && (
        <div className="flex flex-col gap-1 text-xs px-3.5 py-2.5 bg-emerald-50 text-emerald-900 rounded-xl font-semibold border border-emerald-200">
          <div className="flex justify-between items-center">
            <span>Camera Base Quote:</span>
            <span className="font-black text-sm">₹{basePrice.toLocaleString('en-IN')}</span>
          </div>
          <div className="flex justify-between items-center text-[11px] text-emerald-800 font-bold">
            <span>+ {addedLenses.length} Lens Included:</span>
            <span className="tracking-widest font-black">+ ₹ * * * *</span>
          </div>
        </div>
      )}

      <div className="flex flex-col sm:flex-row gap-3 pt-2">
        <button
          type="button"
          onClick={() => onContinue(addedLenses)}
          className="flex-1 py-3.5 gradient-green text-white rounded-xl font-bold text-sm shadow-green btn-press flex items-center justify-center gap-2"
        >
          <span>
            {addedLenses.length > 0
              ? `Continue with ${addedLenses.length} Lens(es) to Condition`
              : 'Skip Lenses & Continue to Condition'}
          </span>
          <ArrowRight size={16} />
        </button>
      </div>
    </div>
  );
}
