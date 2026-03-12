"use client";
import { useState } from "react";

// Simulación de imágenes de BD
const MOCK_IMAGES = [
  { id: 1, url: 'https://via.placeholder.com/400x300/FF6B6B/FFFFFF?text=Imagen+1', name: 'Imagen 1' },
  { id: 2, url: 'https://via.placeholder.com/400x300/4ECDC4/FFFFFF?text=Imagen+2', name: 'Imagen 2' },
  { id: 3, url: 'https://via.placeholder.com/400x300/45B7D1/FFFFFF?text=Imagen+3', name: 'Imagen 3' },
  { id: 4, url: 'https://via.placeholder.com/400x300/FFA07A/FFFFFF?text=Imagen+4', name: 'Imagen 4' },
];

export default function PropertyEditor({ module, onUpdate, onClose }) {
  const [properties, setProperties] = useState(module.properties || {});
  const [showImageSelector, setShowImageSelector] = useState(null);

  const handlePropertyChange = (key, value) => {
    setProperties(prev => ({
      ...prev,
      [key]: { ...prev[key], value }
    }));
  };

  const handleSave = () => {
    if (module.template) {
      const propsValues = Object.fromEntries(
        Object.entries(properties).map(([key, prop]) => [key, prop.value])
      );
      const newContent = module.template(propsValues);
      onUpdate(module.id, newContent, properties);
    } else {
      onUpdate(module.id, '', properties);
    }
    onClose();
  };

  if (!module.properties) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0" style={{ background: 'rgba(0,0,0,0.5)' }} onClick={onClose} />
      <div className="relative bg-white rounded-lg shadow-xl max-w-md w-full">
          <div className="p-4 border-b border-gray-200 flex justify-between items-center">
            <h3 className="text-lg font-bold text-gray-800">Editar Propiedades</h3>
            <button onClick={onClose} className="text-gray-500 hover:text-gray-700 text-2xl">×</button>
          </div>

          <div className="p-4 space-y-4 max-h-[60vh] overflow-y-auto">
            {Object.entries(properties).map(([key, prop]) => {
              // Solo mostrar campos de texto y textarea, no imágenes
              if (prop.type === 'image' || prop.type === 'slides' || prop.type === 'list' || prop.type === 'link' || prop.type === 'adConfig') return null;
              
              return (
                <div key={key}>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    {prop.label}
                  </label>
                  
                  {prop.type === 'text' && (
                    <input
                      type="text"
                      value={prop.value}
                      onChange={(e) => handlePropertyChange(key, e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  )}

                  {prop.type === 'textarea' && (
                    <textarea
                      value={prop.value}
                      onChange={(e) => handlePropertyChange(key, e.target.value)}
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  )}
                </div>
              );
            })}
          </div>

          <div className="p-4 border-t border-gray-200 flex justify-end gap-2">
            <button
              onClick={onClose}
              className="px-4 py-2 text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200 transition-colors"
            >
              Cancelar
            </button>
            <button
              onClick={handleSave}
              className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
            >
              Guardar
            </button>
          </div>
      </div>
    </div>
  );
}
