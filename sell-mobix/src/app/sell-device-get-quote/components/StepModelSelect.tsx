'use client';
import React, { useState } from 'react';
import { ChevronLeft, Search } from 'lucide-react';
import { deviceModels } from '@/lib/sellMobixData';

interface Props {
  brand: string;
  brandId: string | null;
  categoryId?: string | null;
  selectedModel: string | null;
  selectedStorage: string | null;
  selectedColor: string | null;
  selectedLenses?: { id: string; name: string; price: number }[];
  onSelect: (modelId: string, modelName: string, storage: string, color: string, basePrice: number, lenses?: { id: string; name: string; price: number }[]) => void;
  onBack: () => void;
}

const COMMON_LENSES = [
  { id: 'lens-kit', name: '18-55mm / 16-50mm Standard Kit Lens', type: 'Kit Lens', price: 4500, icon: '📷' },
  { id: 'lens-prime', name: '50mm f/1.8 Prime Portrait Lens', type: 'Prime Lens', price: 7500, icon: '🔍' },
  { id: 'lens-telephoto', name: '55-250mm / 70-300mm Telephoto Zoom', type: 'Telephoto Zoom', price: 9500, icon: '🔭' },
  { id: 'lens-pro-zoom', name: '24-70mm f/2.8 Pro Standard Zoom', type: 'Professional Zoom', price: 26000, icon: '💎' },
  { id: 'lens-wide', name: '10-18mm / 16-35mm Ultra-Wide Angle', type: 'Wide Angle', price: 14000, icon: '🌄' },
  { id: 'lens-flagship-tele', name: '70-200mm f/2.8 Flagship Telephoto', type: 'Pro Telephoto', price: 36000, icon: '⚡' },
];

const LENS_MOUNTS = [
  { id: 'all', name: 'All Mounts', keywords: [] },
  { id: 'sony-e', name: 'Sony E / FE Mount', keywords: ['sony e', 'fe', 'e-mount', 'e mount'] },
  { id: 'canon-rf', name: 'Canon RF Mount', keywords: ['canon rf', 'rf mount', 'rf'] },
  { id: 'canon-ef', name: 'Canon EF / EF-S', keywords: ['canon ef', 'ef-s', 'ef mount', 'ef'] },
  { id: 'nikon-z', name: 'Nikon Z Mount', keywords: ['nikon z', 'z mount', 'nikkor z', 'z '] },
  { id: 'nikon-f', name: 'Nikon F Mount', keywords: ['nikon f', 'f mount', 'af-s', 'af-p'] },
  { id: 'fuji-x', name: 'Fujifilm X Mount', keywords: ['fuji x', 'xf', 'xc', 'x-mount', 'fujinon x'] },
  { id: 'mft', name: 'Micro Four Thirds (MFT)', keywords: ['micro four thirds', 'mft', 'm4/3', 'lumix g', 'zuiko'] },
  { id: 'l-mount', name: 'L-Mount (Leica/Panasonic/Sigma)', keywords: ['l-mount', 'lumix s', 'leica l', 'dg dn'] },
  { id: 'pl-mount', name: 'Cinema PL Mount', keywords: ['pl mount', 'cine', 'cinema'] },
];

export default function StepModelSelect({ brand, brandId, categoryId, selectedModel, selectedStorage, selectedColor, selectedLenses = [], onSelect, onBack }: Props) {
  const [selectedMount, setSelectedMount] = useState<string>('all');
  const isLensCategory = categoryId === 'cat-lens';

  const modelsForCat = deviceModels.filter(m => {
    const matchesBrand = brandId ? m.brandId === brandId : true;
    const matchesCat = categoryId ? m.categoryId === categoryId : true;
    return matchesBrand && matchesCat && m.active;
  });

  const models = modelsForCat.length > 0 
    ? modelsForCat 
    : deviceModels.filter(m => (brandId ? m.brandId === brandId : true) && m.active);

  const [query, setQuery] = useState('');
  const [selectedSeries, setSelectedSeries] = useState<string>('all');

  const availableSeries = React.useMemo(() => {
    const set = new Set<string>();
    models.forEach((m) => {
      const s = m.specs?.Series?.trim();
      if (s && s !== '--') set.add(s);
    });
    return Array.from(set).sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' }));
  }, [models]);
  
  const initialModel = models.find(m => m.id === selectedModel || m.slug === selectedModel) || null;
  const [chosenModel, setChosenModel] = useState<typeof models[0] | null>(initialModel);
  const [chosenStorage, setChosenStorage] = useState<string | null>(selectedStorage || initialModel?.storages[0] || null);
  const [chosenColor, setChosenColor] = useState<string | null>(selectedColor || initialModel?.colors[0] || null);
  const [addedLenses, setAddedLenses] = useState<{ id: string; name: string; price: number }[]>(selectedLenses);
  const [customLensName, setCustomLensName] = useState('');
  const [showCustomInput, setShowCustomInput] = useState(false);
  const [availableLenses, setAvailableLenses] = useState(COMMON_LENSES);

  React.useEffect(() => {
    fetch('/api/lenses')
      .then(res => res.json())
      .then(data => {
        if (data.success && Array.isArray(data.lenses) && data.lenses.length > 0) {
          setAvailableLenses(data.lenses.filter((l: any) => l.active !== false));
        }
      })
      .catch(() => {});
  }, []);

  React.useEffect(() => {
    if (selectedModel) {
      const found = models.find(m => m.id === selectedModel || m.slug === selectedModel);
      if (found) {
        setChosenModel(found);
        setChosenStorage(selectedStorage || found.storages[0] || null);
        setChosenColor(selectedColor || found.colors[0] || null);
      }
    }
  }, [selectedModel, selectedStorage, selectedColor, models]);

  const isCamera = categoryId === 'cat-dslr' || categoryId === 'cat-video-camera' || categoryId === 'cat-action-camera' ||
    (chosenModel?.name && /camera|dslr|mirrorless|eos|alpha|lumix|nikon|fuji/i.test(chosenModel.name));

  const filtered = React.useMemo(() => {
    const list = models.filter(m => {
      const matchesQuery = m.name.toLowerCase().includes(query.toLowerCase());
      if (!matchesQuery) return false;

      if (selectedSeries !== 'all') {
        const s = (m.specs?.Series || '').trim();
        if (s !== selectedSeries) return false;
      }

      if (isLensCategory && selectedMount !== 'all') {
        const mountObj = LENS_MOUNTS.find(x => x.id === selectedMount);
        if (mountObj) {
          const text = `${m.name} ${m.alt || ''} ${JSON.stringify(m.specs || '')} ${(m.storages || []).join(' ')}`.toLowerCase();
          const matchesMount = mountObj.keywords.some(k => text.includes(k.toLowerCase()));
          return matchesMount;
        }
      }
      return true;
    });

    return [...list].sort((a, b) => {
      const sa = (a.specs?.Series || '').trim();
      const sb = (b.specs?.Series || '').trim();
      const sCmp = sa.localeCompare(sb, undefined, { numeric: true, sensitivity: 'base' });
      if (sCmp !== 0) return sCmp;
      return a.name.localeCompare(b.name, undefined, { numeric: true, sensitivity: 'base' });
    });
  }, [models, query, selectedSeries, isLensCategory, selectedMount]);
  const canContinue = chosenModel && chosenStorage;

  const totalLensBonus = addedLenses.reduce((acc, l) => acc + l.price, 0);
  const totalEstimated = (chosenModel?.basePrice || 0) + totalLensBonus;

  const toggleLens = (lens: { id: string; name: string; price: number }) => {
    setAddedLenses(prev => {
      const exists = prev.find(l => l.id === lens.id);
      if (exists) {
        return prev.filter(l => l.id !== lens.id);
      } else {
        return [...prev, lens];
      }
    });
  };

  const handleAddCustomLens = () => {
    if (!customLensName.trim()) return;
    const newLens = {
      id: `custom-lens-${Date.now()}`,
      name: customLensName.trim(),
      price: 8000,
    };
    setAddedLenses(prev => [...prev, newLens]);
    setCustomLensName('');
    setShowCustomInput(false);
  };

  return (
    <div className="bg-white rounded-2xl border border-border shadow-sm p-6 fade-in">
      <button onClick={onBack} className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground mb-5 transition-colors">
        <ChevronLeft size={16} /> Back to Brand
      </button>
      <h2 className="text-xl font-bold text-foreground mb-1">
        {isLensCategory ? 'Select Lens Mount & Model' : 'Select Model'}
      </h2>
      <p className="text-sm text-muted-foreground mb-4">Showing models for <span className="font-semibold text-foreground">{brand}</span></p>

      {/* Mount Selector Bar for Camera Lenses */}
      {isLensCategory && (
        <div className="mb-5 p-3.5 bg-slate-50 border border-slate-200 rounded-xl">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
              <span>🔍</span> Select Lens Mount:
            </span>
            <span className="text-[11px] text-slate-500">
              {selectedMount === 'all' ? 'All mounts' : LENS_MOUNTS.find(m => m.id === selectedMount)?.name}
            </span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {LENS_MOUNTS.map((mount) => (
              <button
                key={mount.id}
                type="button"
                onClick={() => setSelectedMount(mount.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  selectedMount === mount.id
                    ? 'bg-purple-600 text-white shadow-sm'
                    : 'bg-white text-slate-700 border border-slate-200 hover:border-purple-300'
                }`}
              >
                {mount.name}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="relative mb-4">
        <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
        <input type="text" value={query} onChange={e => setQuery(e.target.value)} placeholder={isLensCategory ? "Search lens by focal length (e.g. 24-70mm, 50mm)..." : "Search model..."}
          className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary bg-surface transition-all" />
      </div>

      {/* Series-wise Filter Pills */}
      {availableSeries.length > 1 && (
        <div className="mb-4">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Select Series</span>
            <span className="text-[11px] font-bold text-primary">{filtered.length} models</span>
          </div>
          <div className="flex gap-1.5 overflow-x-auto scrollbar-hide pb-1">
            <button
              type="button"
              onClick={() => setSelectedSeries('all')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition-all ${
                selectedSeries === 'all'
                  ? 'bg-primary text-white shadow-sm'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              All Series ({models.length})
            </button>
            {availableSeries.map((ser) => (
              <button
                key={ser}
                type="button"
                onClick={() => setSelectedSeries(ser)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition-all ${
                  selectedSeries === ser
                    ? 'bg-primary text-white shadow-sm'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {ser}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 mb-5 max-h-[420px] overflow-y-auto scrollbar-hide">
        {filtered.length > 0 ? filtered.map((model) => (
          <button key={`model-btn-${model.id}`} onClick={() => { setChosenModel(model); setChosenStorage(model.storages[0] || null); setChosenColor(model.colors[0] || null); }}
            className={`flex items-center gap-3 p-3 rounded-xl border-2 text-left transition-all duration-150 btn-press ${chosenModel?.id === model.id ? 'border-primary bg-primary-50 shadow-sm ring-1 ring-primary/20' : 'border-border bg-white hover:border-primary/40 hover:bg-primary-50/30'}`}>
            <div className="w-12 h-12 rounded-lg overflow-hidden bg-slate-50 border border-slate-100 flex-shrink-0 p-1 flex items-center justify-center">
              <img
                src={model.image}
                alt={model.alt}
                className="max-w-full max-h-full object-contain"
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = '/assets/images/categories/smartphone.png';
                }}
              />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-foreground truncate">{model.name}</p>
              {model.specs?.Series && model.specs.Series !== '--' && (
                <p className="text-[10px] font-bold text-slate-400 truncate">{model.specs.Series}</p>
              )}
              <p className="text-xs font-bold text-primary">Up to ₹{model.basePrice.toLocaleString('en-IN')}</p>
            </div>
          </button>
        )) : (
          <div className="col-span-2 text-center py-8 text-muted-foreground text-sm">
            {query ? `No model found for "${query}"` : 'No models available for this brand'}
          </div>
        )}
      </div>

      {chosenModel && (
        <div className="space-y-5 fade-in border-t border-border pt-5">
          <div>
            <p className="text-sm font-semibold text-foreground mb-2">Select Variant / Storage</p>
            <div className="flex flex-wrap gap-2">
              {chosenModel.storages.map(s => (
                <button key={`storage-${s}`} onClick={() => setChosenStorage(s)}
                  className={`px-4 py-2 rounded-xl border-2 text-sm font-semibold transition-all btn-press ${chosenStorage === s ? 'border-primary bg-primary text-white' : 'border-border bg-white text-foreground hover:border-primary/40'}`}>
                  {s}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {canContinue && (
        <div className="mt-6 fade-in space-y-2">
          <button
            onClick={() => {
              const variantPrice =
                chosenModel?.variantPrices?.[chosenStorage!] ?? chosenModel!.basePrice;
              onSelect(
                chosenModel!.id,
                chosenModel!.name,
                chosenStorage!,
                chosenColor || 'Standard',
                variantPrice,
                addedLenses
              );
            }}
            className="w-full py-3.5 gradient-green text-white rounded-xl font-bold text-sm shadow-green btn-press flex items-center justify-center gap-2">
            <span>{isCamera ? 'Continue to Select Lenses →' : 'Continue to Condition Assessment →'}</span>
          </button>
        </div>
      )}
    </div>
  );
}
