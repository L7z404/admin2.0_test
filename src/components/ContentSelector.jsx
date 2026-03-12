"use client";
import { useState, useEffect, useRef } from "react";

const PAGE_SIZE = 50;

async function fetchContents(search = '', type = 'all', offset = 0) {
  const params = new URLSearchParams({ type, offset });
  if (search) params.set('search', search);
  const response = await fetch(`/api/contents?${params}`);
  return response.json();
}

export default function ContentSelector({ isOpen, onClose, onSelect }) {
  const [contents, setContents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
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
      const data = await fetchContents(searchVal, typeVal, offsetVal);
      setContents(data.items || []);
      setHasMore(data.hasMore || false);
    } catch (error) {
      setContents([]);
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

  const handleSelect = (content) => {
    setPendingItem(content);
    setLinkUrl('');
    setLinkNewTab(false);
    setLinkExternal(false);
    setLinkSponsored(false);
  };

  const handleConfirm = () => {
    onSelect({
      id: pendingItem.id,
      title: pendingItem.title,
      image: pendingItem.image,
      description: `${pendingItem.type} - ${pendingItem.date}`,
      type: pendingItem.type,
      date: pendingItem.date,
      author: pendingItem.author,
      section: pendingItem.section,
      link: { url: linkUrl, newTab: linkNewTab, external: linkExternal, sponsored: linkSponsored },
    });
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
            {pendingItem ? 'Configurar link (opcional)' : 'Seleccionar Contenido'}
          </h3>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700 text-2xl cursor-pointer">×</button>
        </div>

        {/* Filtros — solo en vista de grid */}
        {!pendingItem && (
          <div className="p-4 border-b border-gray-200 bg-gray-50 flex-shrink-0">
            <div className="flex gap-3 flex-wrap">
              <input type="text" placeholder="Buscar por título..." value={search} onChange={handleSearchChange}
                className="flex-1 min-w-[200px] px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" />
              <select value={typeFilter} onChange={handleTypeChange}
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option value="all">Todos los tipos</option>
                <option value="noticia">Noticias</option>
                <option value="articulo">Artículos</option>
                <option value="evento">Eventos</option>
              </select>
            </div>
          </div>
        )}

        {/* Contenido principal */}
        {pendingItem ? (
          <div className="p-6 overflow-y-auto flex-1">
            <div className="flex items-center gap-3 mb-5 p-3 bg-gray-100 rounded-lg">
              <img src={pendingItem.image} alt={pendingItem.title} className="w-16 h-16 object-cover rounded border border-gray-200 flex-shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-800 truncate">{pendingItem.title}</p>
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
              {!loading && contents.length === 0 ? (
                <div className="text-center py-8 text-gray-500">No se encontraron contenidos</div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {contents.map((content) => (
                    <button key={content.id} onClick={() => handleSelect(content)}
                      className="text-left border-2 border-gray-200 rounded-lg overflow-hidden hover:border-blue-500 hover:shadow-md transition-all cursor-pointer">
                      <img src={content.image} alt={content.title} className="w-full h-32 object-cover" />
                      <div className="p-3">
                        <span className="text-xs text-blue-600 font-semibold uppercase">{content.type}</span>
                        <h4 className="font-semibold text-gray-800 mt-1 text-sm line-clamp-2">{content.title}</h4>
                        <p className="text-xs text-gray-500 mt-1">{content.date}</p>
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
