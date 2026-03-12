"use client";
import { useState, useEffect, useRef } from "react";

const PAGE_SIZE = 50;

async function fetchMedia(search = '', type = 'all', offset = 0) {
  const params = new URLSearchParams({ type, offset });
  if (search) params.set('search', search);
  const response = await fetch(`/api/medias?${params}`);
  return response.json();
}

export default function MediaSelector({ isOpen, onClose, onSelect, imageProperties, showLinkPanel = true }) {
  const [media, setMedia] = useState([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [selectedProperty, setSelectedProperty] = useState(null);
  const [offset, setOffset] = useState(0);
  const [hasMore, setHasMore] = useState(false);
  const debounceRef = useRef(null);
  const [pendingItem, setPendingItem] = useState(null);
  const [linkUrl, setLinkUrl] = useState('');
  const [linkNewTab, setLinkNewTab] = useState(false);
  const [linkExternal, setLinkExternal] = useState(false);
  const [linkSponsored, setLinkSponsored] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setSearch('');
      setTypeFilter('all');
      setOffset(0);
      setPendingItem(null);
      load('', 'all', 0);
    }
  }, [isOpen]);

  const load = async (searchVal, typeVal, offsetVal) => {
    setLoading(true);
    try {
      const data = await fetchMedia(searchVal, typeVal, offsetVal);
      setMedia(data.items || []);
      setHasMore(data.hasMore || false);
    } catch (error) {
      setMedia([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSearchChange = (e) => {
    const val = e.target.value;
    setSearch(val);
    clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => { setOffset(0); load(val, typeFilter, 0); }, 400);
  };

  const handleTypeChange = (e) => {
    const val = e.target.value;
    setTypeFilter(val);
    setOffset(0);
    load(search, val, 0);
  };

  const handleSelect = (item) => {
    if (!showLinkPanel) {
      // Para slides: confirmar directo sin panel de link
      onSelect({ url: item.url, type: item.type, name: item.name, propertyKey: selectedProperty });
      setSelectedProperty(null);
      onClose();
      return;
    }
    setPendingItem(item);
    setLinkUrl('');
    setLinkNewTab(false);
    setLinkExternal(false);
    setLinkSponsored(false);
  };

  const handleConfirm = () => {
    onSelect({
      url: pendingItem.url,
      type: pendingItem.type,
      name: pendingItem.name,
      propertyKey: selectedProperty,
      link: { url: linkUrl, newTab: linkNewTab, external: linkExternal, sponsored: linkSponsored },
    });
    setSelectedProperty(null);
    setPendingItem(null);
    onClose();
  };

  const page = Math.floor(offset / PAGE_SIZE) + 1;

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0" style={{ background: 'rgba(0,0,0,0.5)' }} onClick={onClose} />
      <div className="relative bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[80vh] flex flex-col overflow-hidden">

        {/* Header */}
        <div className="p-4 border-b border-gray-200 flex justify-between items-center flex-shrink-0">
          <h3 className="text-xl font-bold text-gray-800">
            {pendingItem ? '← Configurar link (opcional)' : 'Seleccionar Imagen/Video'}
          </h3>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700 text-2xl cursor-pointer">×</button>
        </div>

        {/* Selector de propiedad */}
        {!pendingItem && imageProperties && imageProperties.length > 1 && (
          <div className="p-4 border-b border-gray-200 bg-blue-50 flex-shrink-0">
            <label className="block text-sm font-medium text-gray-700 mb-2">Selecciona qué imagen cambiar:</label>
            <div className="flex gap-2 flex-wrap">
              {imageProperties.map(prop => (
                <button key={prop.key} onClick={() => setSelectedProperty(prop.key)}
                  className={`px-4 py-2 rounded-md text-sm font-medium transition-colors cursor-pointer ${selectedProperty === prop.key ? 'bg-blue-600 text-white' : 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50'}`}>
                  {prop.label}
                </button>
              ))}
            </div>
            {!selectedProperty && <p className="text-xs text-red-600 mt-2">⚠️ Selecciona una propiedad primero</p>}
          </div>
        )}

        {/* Filtros — solo en vista de grid */}
        {!pendingItem && (
          <div className="p-4 border-b border-gray-200 bg-gray-50 flex-shrink-0">
            <div className="flex gap-3 flex-wrap">
              <input type="text" placeholder="Buscar por nombre..." value={search} onChange={handleSearchChange}
                className="flex-1 min-w-[200px] px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" />
              <select value={typeFilter} onChange={handleTypeChange}
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option value="all">Todos</option>
                <option value="image">Imágenes</option>
                <option value="video">Videos</option>
              </select>
            </div>
          </div>
        )}

        {/* Contenido principal */}
        {pendingItem ? (
          <div className="p-6 overflow-y-auto flex-1">
            <div className="flex items-center gap-3 mb-5 p-3 bg-gray-100 rounded-lg">
              <img src={pendingItem.url} alt={pendingItem.name} className="w-16 h-16 object-cover rounded border border-gray-200 flex-shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-800 truncate">{pendingItem.name}</p>
                <button onClick={() => setPendingItem(null)} className="text-xs text-blue-600 hover:underline cursor-pointer mt-0.5">← Volver a la búsqueda</button>
              </div>
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">URL del link (opcional):</label>
              <input type="text" placeholder="https://..." value={linkUrl} onChange={(e) => setLinkUrl(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
            <div className="flex flex-col gap-3 mb-6">
              {[
                [linkNewTab, setLinkNewTab, 'Abrir en otra pestaña'],
                [linkExternal, setLinkExternal, 'Link de sitio externo'],
                [linkSponsored, setLinkSponsored, 'Link patrocinado'],
              ].map(([val, setter, label]) => (
                <label key={label} className="flex items-center gap-3 text-sm text-gray-700 cursor-pointer">
                  <input type="checkbox" checked={val} onChange={(e) => setter(e.target.checked)} className="w-4 h-4 cursor-pointer" />
                  {label}
                </label>
              ))}
            </div>
            <div className="flex justify-center">
              <button onClick={handleConfirm}
                className="px-8 py-2 bg-green-600 hover:bg-green-700 text-white text-sm font-medium rounded-lg cursor-pointer transition-colors">
                Guardar
              </button>
            </div>
          </div>
        ) : (
          <>
            <div className="p-4 overflow-y-auto flex-1" style={{ transition: 'opacity 0.15s', opacity: loading ? 0.4 : 1 }}>
              {!loading && media.length === 0 ? (
                <div className="text-center py-8 text-gray-500">No se encontraron medios</div>
              ) : (
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {media.map((item) => (
                    <button key={item.id} onClick={() => handleSelect(item)}
                      disabled={imageProperties && imageProperties.length > 1 && !selectedProperty}
                      className={`relative border-2 border-gray-200 rounded-lg overflow-hidden hover:border-blue-500 hover:shadow-md transition-all cursor-pointer ${imageProperties && imageProperties.length > 1 && !selectedProperty ? 'opacity-50 cursor-not-allowed' : ''}`}>
                      <img src={item.url} alt={item.name} className="w-full h-32 object-cover" />
                      {item.type === 'video' && (
                        <div className="absolute inset-0 flex items-center justify-center" style={{ background: 'rgba(0,0,0,0.3)' }}>
                          <span className="text-4xl">▶️</span>
                        </div>
                      )}
                      <div className="p-2 bg-white">
                        <p className="text-xs font-medium text-gray-800 truncate">{item.name}</p>
                        <div className="flex justify-between items-center">
                          <span className="text-xs text-gray-500 uppercase">{item.type}</span>
                          {item.provider_name && (
                            <span className="text-xs text-blue-600 truncate" title={item.provider_name}>{item.provider_name.split('.').pop()}</span>
                          )}
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
            <div className="p-3 border-t border-gray-200 flex items-center justify-between bg-gray-50 flex-shrink-0">
              <button onClick={() => { const n = Math.max(0, offset - PAGE_SIZE); setOffset(n); load(search, typeFilter, n); }}
                disabled={offset === 0 || loading}
                className="px-3 py-1 text-sm rounded border border-gray-300 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-gray-100 cursor-pointer">
                ← Anterior
              </button>
              <span className="text-xs text-gray-500">Página {page}</span>
              <button onClick={() => { const n = offset + PAGE_SIZE; setOffset(n); load(search, typeFilter, n); }}
                disabled={!hasMore || loading}
                className="px-3 py-1 text-sm rounded border border-gray-300 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-gray-100 cursor-pointer">
                Siguiente →
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
