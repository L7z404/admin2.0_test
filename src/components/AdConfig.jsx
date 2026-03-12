"use client";
import { useState, useEffect, useRef } from "react";

const AD_SIZES = [
  { label: 'Leaderboard (728×90)', width: 728, height: 90 },
  { label: 'Medium Rectangle (300×250)', width: 300, height: 250 },
  { label: 'Skyscraper (120×600)', width: 120, height: 600 },
  { label: 'Wide Skyscraper (160×600)', width: 160, height: 600 },
  { label: 'Half Page (300×600)', width: 300, height: 600 },
  { label: 'Billboard (970×250)', width: 970, height: 250 },
  { label: 'Personalizado', width: null, height: null },
];

export default function AdConfig({ isOpen, onClose, onSave, currentConfig = {} }) {
  const [adName, setAdName] = useState(currentConfig.adName || '');
  const [adType, setAdType] = useState(currentConfig.adType || '');
  const [target, setTarget] = useState(currentConfig.target || '');
  const [codes, setCodes] = useState(currentConfig.codes || {});
  const [network, setNetwork] = useState(currentConfig.network || 'dfp');
  const [sizeLabel, setSizeLabel] = useState(currentConfig.sizeLabel || AD_SIZES[0].label);
  const [customWidth, setCustomWidth] = useState(currentConfig.customWidth || '');
  const [customHeight, setCustomHeight] = useState(currentConfig.customHeight || '');
  const [colspan, setColspan] = useState(currentConfig.colspan || 1);

  const [search, setSearch] = useState('');
  const [results, setResults] = useState([]);
  const [searching, setSearching] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const [targets, setTargets] = useState([]);
  const debounceRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;
    setAdName(currentConfig.adName || '');
    setAdType(currentConfig.adType || '');
    setTarget(currentConfig.target || '');
    setCodes(currentConfig.codes || {});
    setNetwork(currentConfig.network || 'dfp');
    setSizeLabel(currentConfig.sizeLabel || AD_SIZES[0].label);
    setCustomWidth(currentConfig.customWidth || '');
    setCustomHeight(currentConfig.customHeight || '');
    setColspan(currentConfig.colspan || 1);
    setSearch('');
    setResults([]);
    setShowDropdown(false);
    // Cargar targets
    fetch('/targets.json').then(r => r.json()).then(d => setTargets(d.targets || [])).catch(() => setTargets([]));
  }, [isOpen]);

  const fetchAds = async (q = '') => {
    setSearching(true);
    try {
      const res = await fetch(`/api/ads?search=${encodeURIComponent(q)}`);
      const data = await res.json();
      setResults(data.items || []);
    } catch { setResults([]); }
    setSearching(false);
  };

  const handleSearchChange = (e) => {
    const val = e.target.value;
    setSearch(val);
    setShowDropdown(true);
    clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => fetchAds(val), 300);
  };

  const handleSelectAd = (ad) => {
    setAdName(ad.name);
    setAdType(ad.ad_type || '');
    setCodes(ad.codes || {});
    setSearch('');
    setShowDropdown(false);
  };

  const clearSelection = () => {
    setAdName('');
    setAdType('');
    setCodes({});
    setSearch('');
    setResults([]);
  };

  if (!isOpen) return null;

  const selectedSize = AD_SIZES.find(s => s.label === sizeLabel) || AD_SIZES[0];
  const isCustom = selectedSize.width === null;

  const handleSave = () => {
    const width = isCustom ? parseInt(customWidth) || 0 : selectedSize.width;
    const height = isCustom ? parseInt(customHeight) || 0 : selectedSize.height;
    onSave({ target, adName, adType, codes, network, sizeLabel, width, height, customWidth, customHeight, colspan });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0" style={{ background: 'rgba(0,0,0,0.5)' }} onClick={onClose} />
      <div className="relative bg-white rounded-lg shadow-xl w-full max-w-md" style={{ maxHeight: '90vh', overflowY: 'auto' }}>
        <div className="p-4 border-b border-gray-200 flex justify-between items-center">
          <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2">
            <span className="bg-yellow-400 text-yellow-900 text-xs font-bold px-2 py-0.5 rounded">AD</span>
            Configurar Anuncio
          </h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 text-2xl cursor-pointer">×</button>
        </div>

        <div className="p-4 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Red publicitaria</label>
            <select value={network} onChange={e => setNetwork(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400">
              <option value="dfp">Google DFP / GAM</option>
              <option value="adsense">Google AdSense</option>
              <option value="custom">Código personalizado</option>
            </select>
          </div>

          {/* Buscador de Ad Unit */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Ad Unit</label>
            {adName ? (
              <div className="p-2 bg-yellow-50 border border-yellow-200 rounded-md">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-medium text-yellow-900">{adName}</span>
                  <button onClick={clearSelection}
                    className="text-yellow-600 hover:text-red-600 text-lg leading-none cursor-pointer">×</button>
                </div>
                {adType && <div className="text-xs text-yellow-700 mb-2 font-mono">{adType}</div>}
                {/* Códigos por plataforma */}
                <div className="space-y-1">
                  {Object.entries(codes).map(([env, code]) => (
                    <div key={env} className="flex gap-2 text-xs">
                      <span className="text-yellow-800 font-medium w-24 flex-shrink-0 capitalize">{env}:</span>
                      <span className="text-gray-600 font-mono truncate">{code}</span>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="relative">
                <input
                  type="text"
                  value={search}
                  onChange={handleSearchChange}
                  onFocus={() => { setShowDropdown(true); if (results.length === 0) fetchAds(''); }}
                  onBlur={() => setTimeout(() => setShowDropdown(false), 150)}
                  placeholder="Buscar ad unit..."
                  className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400"
                />
                {searching && (
                  <span className="absolute right-3 top-2 text-xs text-gray-400">Buscando...</span>
                )}
                {showDropdown && results.length > 0 && (
                  <div className="absolute z-10 w-full bg-white border border-gray-200 rounded-md shadow-lg mt-1" style={{ maxHeight: '220px', overflowY: 'auto' }}>
                    {results.map(ad => (
                      <button key={ad.id} onMouseDown={() => handleSelectAd(ad)}
                        className="w-full text-left px-3 py-2 hover:bg-yellow-50 border-b border-gray-100 last:border-0 cursor-pointer">
                        <div className="text-sm font-medium text-gray-800">{ad.name}</div>
                        <div className="flex gap-2 items-center">
                          <span className="text-xs text-gray-500 font-mono">{ad.name_code}</span>
                          {ad.ad_type && <span className="text-xs text-yellow-700 bg-yellow-100 px-1 rounded">{ad.ad_type}</span>}
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Target</label>
            <select value={target} onChange={e => setTarget(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400">
              <option value="">— Sin target —</option>
              {targets.map(t => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Tamaño</label>
            <select value={sizeLabel} onChange={e => setSizeLabel(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400">
              {AD_SIZES.map(s => <option key={s.label} value={s.label}>{s.label}</option>)}
            </select>
            {isCustom && (
              <div className="grid grid-cols-2 gap-2 mt-2">
                <div>
                  <label className="block text-xs text-gray-500 mb-1">Ancho (px)</label>
                  <input type="number" value={customWidth} onChange={e => setCustomWidth(e.target.value)}
                    placeholder="ej. 300"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400" />
                </div>
                <div>
                  <label className="block text-xs text-gray-500 mb-1">Alto (px)</label>
                  <input type="number" value={customHeight} onChange={e => setCustomHeight(e.target.value)}
                    placeholder="ej. 250"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400" />
                </div>
              </div>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Columnas que ocupa</label>
            <select value={colspan} onChange={e => setColspan(Number(e.target.value))}
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400">
              <option value={1}>1 columna</option>
              <option value={2}>2 columnas</option>
              <option value={3}>3 columnas (ancho completo)</option>
            </select>
          </div>
        </div>

        <div className="p-4 border-t border-gray-200 flex justify-end gap-2">
          <button onClick={onClose}
            className="px-4 py-2 text-sm text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200 cursor-pointer">
            Cancelar
          </button>
          <button onClick={handleSave}
            className="px-4 py-2 text-sm bg-yellow-400 hover:bg-yellow-500 text-yellow-900 font-medium rounded-md cursor-pointer">
            Guardar
          </button>
        </div>
      </div>
    </div>
  );
}
