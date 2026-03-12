"use client";
import { useState, useEffect } from "react";
import Image from "next/image";

export default function ListConfig({ isOpen, onClose, onSave, currentConfig = {} }) {
  const initialContentType = currentConfig.contentType === 'default' ? 'all' : (currentConfig.contentType || 'all');
  const [contentType, setContentType] = useState(initialContentType);
  const [paginationType, setPaginationType] = useState(currentConfig.paginationType || 'sin-paginador');
  const [itemsPerPage, setItemsPerPage] = useState(currentConfig.itemsPerPage || 5);
  const [isAutomatic, setIsAutomatic] = useState(currentConfig.isAutomatic || false);
  const [loading, setLoading] = useState(false);
  const [contentTypes, setContentTypes] = useState([]);

  useEffect(() => {
    if (isOpen) {
      fetch('/api/content-types')
        .then(res => res.json())
        .then(data => setContentTypes(Array.isArray(data) ? data : []))
        .catch(err => console.error('Error loading content types:', err));
    }
  }, [isOpen]);

  const handleSave = async () => {
    const config = {
      contentType,
      paginationType,
      itemsPerPage,
      isAutomatic
    };
    
    if (isAutomatic) {
      setLoading(true);
      try {
        const response = await fetch(`/api/contents?type=${contentType}&limit=${itemsPerPage}`);
        const data = await response.json();
        const contents = data.items || data;
        
        console.log('API URL:', `/api/contents?type=${contentType}`);
        console.log('Contents from API:', contents);
        
        if (!Array.isArray(contents)) {
          console.error('Contents is not an array:', contents);
          config.autoItems = [];
        } else {
          const items = contents.slice(0, itemsPerPage).map(item => ({
            id: item.id,
            text: item.title || 'Sin título',
            image: item.image || '/placeholder.jpg',
            author: item.author || '',
            section: item.section || ''
          }));
          
          console.log('Mapped items:', items);
          config.autoItems = items;
        }
      } catch (error) {
        console.error('Error fetching contents:', error);
        config.autoItems = [];
      } finally {
        setLoading(false);
      }
    }
    
    console.log('Final config:', config);
    onSave(config);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0" style={{ background: 'rgba(0,0,0,0.5)' }} onClick={onClose} />
      <div className="relative bg-white rounded-lg shadow-xl max-w-md w-full" onClick={(e) => e.stopPropagation()}>
          <div className="p-4 border-b border-gray-200">
            <h3 className="text-xl font-bold text-gray-800">Listado</h3>
          </div>

          <div className="p-4 space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Tipo de contenido
              </label>
              <select
                value={contentType}
                onChange={(e) => setContentType(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="all">Todos</option>
                {contentTypes.map(type => (
                  <option key={type.id} value={type.id}>{type.name}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Tipo de paginación
              </label>
              <div className="flex gap-4">
                <label className="flex items-center gap-2">
                  <input
                    type="radio"
                    value="sin-paginador"
                    checked={paginationType === 'sin-paginador'}
                    onChange={(e) => setPaginationType(e.target.value)}
                    className="text-blue-600"
                  />
                  <span className="text-sm">Sin paginador</span>
                </label>
                <label className="flex items-center gap-2">
                  <input
                    type="radio"
                    value="numerico"
                    checked={paginationType === 'numerico'}
                    onChange={(e) => setPaginationType(e.target.value)}
                    className="text-blue-600"
                  />
                  <span className="text-sm">Numérico</span>
                </label>
                <label className="flex items-center gap-2">
                  <input
                    type="radio"
                    value="ver-mas"
                    checked={paginationType === 'ver-mas'}
                    onChange={(e) => setPaginationType(e.target.value)}
                    className="text-blue-600"
                  />
                  <span className="text-sm">Ver más</span>
                </label>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Contenido por página
              </label>
              <input
                type="number"
                min="1"
                max="50"
                value={itemsPerPage}
                onChange={(e) => setItemsPerPage(parseInt(e.target.value) || 1)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={isAutomatic}
                  onChange={(e) => setIsAutomatic(e.target.checked)}
                  className="text-blue-600"
                />
                <span className="text-sm font-medium text-gray-700">Automático</span>
              </label>
            </div>
          </div>

          <div className="p-4 border-t border-gray-200 flex justify-end gap-2">
            <button
              onClick={onClose}
              className="px-4 py-2 text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200"
              disabled={loading}
            >
              Cancelar
            </button>
            <button
              onClick={handleSave}
              className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:bg-gray-400"
              disabled={loading}
            >
              {loading ? 'Cargando...' : 'Guardar'}
            </button>
          </div>
      </div>
    </div>
  );
}
