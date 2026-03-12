"use client";
import { useState } from "react";
import PropertyEditor from "./PropertyEditor";
import ContentSelector from "./ContentSelector";
import MediaSelector from "./MediaSelector";
import ImageCropper, { uploadCroppedImage } from "./ImageCropper";
import ListConfig from "./ListConfig";
import AdConfig from "./AdConfig";

function ChildModule({ child, onDelete, onMove, onAddSibling, onEdit, onAddContent, onAddMedia, onCropImage, onConfigList, onConfigAd, onUpdateListItems, onUpdateSlides, onPickSlideMedia, isFirst, isLast }) {
  const [showToolbar, setShowToolbar] = useState(false);
  
  const hasImageProperty = child.properties && Object.values(child.properties).some(prop => prop.type === 'image');
  const hasListProperty = child.properties && child.properties.items && child.properties.listType;
  const hasSlidesProperty = child.properties && child.properties.slides;
  const hasAdConfig = child.properties && child.properties.adConfig;
  const listItems = hasListProperty ? (child.properties.items.value || []) : [];
  const slides = hasSlidesProperty ? (child.properties.slides.value || []) : [];
  const isAutomatic = child.properties?.listConfig?.value?.isAutomatic || false;

  const handleAddListItem = () => {
    const newItems = [...listItems, { id: Date.now(), text: 'Nuevo elemento' }];
    onUpdateListItems(child.id, newItems);
  };

  const handleDeleteListItem = (itemId) => {
    const newItems = listItems.filter(item => item.id !== itemId);
    onUpdateListItems(child.id, newItems);
  };

  const handleAddContentToItem = (itemId) => {
    onAddContent(child.id, itemId);
  };

  const handleAddSlide = () => {
    const nextId = slides.length > 0 ? Math.max(...slides.map(s => typeof s.id === 'number' ? s.id : 0)) + 1 : 1;
    const newSlides = [...slides, { id: nextId, url: '', alt: `Logo ${nextId}`, link: '' }];
    onUpdateSlides(child.id, newSlides);
  };

  const handleDeleteSlide = (slideId) => {
    onUpdateSlides(child.id, slides.filter(s => s.id !== slideId));
  };

  // Regenerar contenido si tiene template y properties
  const getContent = () => {
    if (child.template && child.properties) {
      const propsValues = Object.fromEntries(
        Object.entries(child.properties).map(([key, prop]) => [key, prop.value ?? null])
      );
      return child.template(propsValues);
    }
    return child.content || '';
  };

  return (
    <div className="border border-blue-300 rounded-lg p-3 bg-blue-50/30 relative">
      <div className="flex justify-between items-center mb-2">
        {/* Botón de medios a la izquierda */}
        <div>
          {hasImageProperty && (
            <button
              onClick={() => onAddMedia(child)}
              className="px-1 text-xs text-green-600 hover:text-green-800 cursor-pointer"
              title="Seleccionar imagen/video"
            >
              🖼️
            </button>
          )}
        </div>
        
        {/* Botones de control a la derecha */}
        <div className="flex gap-1">
          {hasImageProperty && (
            <button
              onClick={() => onCropImage(child)}
              className="px-1 text-xs text-orange-600 hover:text-orange-800 cursor-pointer"
              title="Recortar imagen"
            >
              ✂️
            </button>
          )}
          {child.properties && Object.keys(child.properties).filter(k => !['adConfig','slides','items','listType','link'].includes(k) && child.properties[k].type !== 'image').length > 0 && (
            <button
              onClick={() => onEdit(child)}
              className="px-1 text-xs text-purple-600 hover:text-purple-800 cursor-pointer"
              title="Editar propiedades"
            >
              ✏️
            </button>
          )}
          <button
            onClick={() => onMove(child.id, 'left')}
            disabled={isFirst}
            className={`px-1 text-xs ${
              isFirst ? "text-gray-300 cursor-not-allowed" : "text-blue-600 hover:text-blue-800 cursor-pointer"
            }`}
          >
            ←
          </button>
          <button
            onClick={() => onMove(child.id, 'right')}
            disabled={isLast}
            className={`px-1 text-xs ${
              isLast ? "text-gray-300 cursor-not-allowed" : "text-blue-600 hover:text-blue-800 cursor-pointer"
            }`}
          >
            →
          </button>
          
          <div className="relative">
            <button
              onClick={() => setShowToolbar(!showToolbar)}
              className="px-1 text-xs text-gray-600 hover:text-gray-800 cursor-pointer"
              title="Toolbar Hijo"
            >
              ⚙️
            </button>
            
            {showToolbar && (
              <div className="absolute right-0 top-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-10 min-w-[180px]">
                {hasListProperty && (
                  <button
                    onClick={() => {
                      onConfigList(child);
                      setShowToolbar(false);
                    }}
                    className="w-full text-left px-3 py-2 hover:bg-gray-50 flex items-center gap-2 border-b border-gray-100 text-sm"
                  >
                    <span>⚙️</span>
                    <span>Configurar automático</span>
                  </button>
                )}
                {hasAdConfig && (
                  <button
                    onClick={() => {
                      onConfigAd(child);
                      setShowToolbar(false);
                    }}
                    className="w-full text-left px-3 py-2 hover:bg-yellow-50 flex items-center gap-2 border-b border-gray-100 text-sm text-yellow-800"
                  >
                    <span>📢</span>
                    <span>Configurar anuncio</span>
                  </button>
                )}
                {!hasAdConfig && (
                  <button
                    onClick={() => {
                      onAddContent();
                      setShowToolbar(false);
                    }}
                    className="w-full text-left px-3 py-2 hover:bg-gray-50 flex items-center gap-2 border-b border-gray-100 text-sm"
                  >
                    <span>📄</span>
                    <span>Agregar contenido</span>
                  </button>
                )}
                <button
                  onClick={() => {
                    onAddSibling(child.id, 'left');
                    setShowToolbar(false);
                  }}
                  className="w-full text-left px-3 py-2 hover:bg-gray-50 flex items-center gap-2 border-b border-gray-100 text-sm"
                >
                  <span>←</span>
                  <span>Agregar a izquierda</span>
                </button>
                <button
                  onClick={() => {
                    onAddSibling(child.id, 'right');
                    setShowToolbar(false);
                  }}
                  className="w-full text-left px-3 py-2 hover:bg-gray-50 flex items-center gap-2 border-b border-gray-100 text-sm"
                >
                  <span>→</span>
                  <span>Agregar a derecha</span>
                </button>
                <button
                  onClick={() => {
                    onDelete(child.id);
                    setShowToolbar(false);
                  }}
                  className="w-full text-left px-3 py-2 hover:bg-red-50 flex items-center gap-2 text-red-600 text-sm"
                >
                  <span>✕</span>
                  <span>Eliminar</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
      {!hasListProperty && !hasSlidesProperty && !hasAdConfig && <div dangerouslySetInnerHTML={{ __html: getContent() }} />}

      {hasAdConfig && (() => {
        const adVal = child.properties.adConfig?.value;
        const isConfigured = adVal?.target;
        return (
          <div style={{
            background: isConfigured ? '#fef9c3' : '#e5e7eb',
            border: `2px dashed ${isConfigured ? '#fbbf24' : '#9ca3af'}`,
            borderRadius: '6px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            width: isConfigured && adVal.width ? `${adVal.width}px` : '100%',
            height: isConfigured && adVal.height ? `${adVal.height}px` : '120px',
            maxWidth: '100%',
            padding: '12px',
            color: isConfigured ? '#92400e' : '#6b7280',
            fontSize: '12px',
            textAlign: 'center',
            gap: '4px',
          }}>
            <span style={{ fontSize: '20px' }}>📢</span>
            {isConfigured ? (
              <>
                <span style={{ fontWeight: 600, wordBreak: 'break-all' }}>{adVal.codes?.web || adVal.target}</span>
                {adVal.width ? <span>{adVal.width}×{adVal.height}</span> : null}
              </>
            ) : (
              <span style={{ fontWeight: 500 }}>AD — Sin configurar</span>
            )}
          </div>
        );
      })()}
      
      {hasListProperty && (
        <>
          {child.properties.title && (
            <h3 className="text-lg font-bold mb-3">{child.properties.title.value}</h3>
          )}
          {listItems.length > 0 && (
            <div className="space-y-2">
              {listItems.map((item) => (
                <div key={item.id} className={`flex items-center gap-3 p-2 rounded border ${
                  isAutomatic ? 'bg-gray-100 border-gray-300' : 'bg-white border-gray-200'
                }`}>
                  <img 
                    src={item.image || 'http://stage2-admin.milenio.com/bundles/appcamusassets/dist/images/placeholder/217x130.jpg'} 
                    alt={item.text} 
                    className="w-16 h-16 object-cover rounded flex-shrink-0"
                  />
                  <div className="flex-1">
                    <span className="text-sm block">{item.text}</span>
                    {item.author && (
                      <span className="text-xs text-gray-500 block" style={{ fontFamily: 'Arial, sans-serif' }}>
                        Autor: {item.author}
                      </span>
                    )}
                    {item.section && (
                      <span className="text-xs text-gray-500 block" style={{ fontFamily: 'Arial, sans-serif' }}>
                        Sección: {item.section}
                      </span>
                    )}
                  </div>
                  {!isAutomatic && (
                    <>
                      <button
                        onClick={() => handleAddContentToItem(item.id)}
                        className="px-2 py-1 text-xs text-green-600 hover:text-green-800 flex-shrink-0"
                        title="Agregar contenido"
                      >
                        📄
                      </button>
                      <button
                        onClick={() => handleDeleteListItem(item.id)}
                        className="px-2 py-1 text-xs text-red-600 hover:text-red-800 flex-shrink-0"
                        title="Eliminar"
                      >
                        ✕
                      </button>
                    </>
                  )}
                </div>
              ))}
            </div>
          )}
        </>
      )}

      {hasSlidesProperty && (
        <div className="mt-2" style={{ overflowX: 'auto' }}>
          <div style={{ display: 'flex', gap: '8px', alignItems: 'center', minWidth: 'max-content', padding: '4px 2px' }}>
            {slides.map((slide) => (
              <div key={slide.id} className="relative group" style={{ flexShrink: 0, width: '56px' }}>
                <div
                  onClick={() => onPickSlideMedia(child.id, slide.id)}
                  className="cursor-pointer border-2 border-dashed border-gray-300 rounded hover:border-blue-400 transition-colors"
                  style={{ width: '56px', height: '56px', overflow: 'hidden', background: '#f3f4f6', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                  title="Clic para cambiar imagen"
                >
                  {slide.url
                    ? <img src={slide.url} alt={slide.alt} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                    : <span style={{ fontSize: '20px' }}>🏷️</span>
                  }
                </div>
                <button
                  onClick={() => handleDeleteSlide(slide.id)}
                  className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full w-4 h-4 text-xs flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                >✕</button>
              </div>
            ))}
            <button
              onClick={handleAddSlide}
              className="border-2 border-dashed border-gray-300 rounded hover:border-blue-400 text-gray-400 hover:text-blue-500 transition-colors cursor-pointer flex items-center justify-center"
              style={{ flexShrink: 0, width: '56px', height: '56px', fontSize: '24px' }}
              title="Agregar logo"
            >+</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default function Module({ module, onUpdate, onDelete, onMove, onAddChild, isFirst, isLast, viewMode = 'desktop' }) {
  const [showParentToolbar, setShowParentToolbar] = useState(false);
  const [editingChild, setEditingChild] = useState(null);
  const [showContentSelector, setShowContentSelector] = useState(false);
  const [showMediaSelector, setShowMediaSelector] = useState(false);
  const [showImageCropper, setShowImageCropper] = useState(false);
  const [showListConfig, setShowListConfig] = useState(false);
  const [contentTargetChildId, setContentTargetChildId] = useState(null);
  const [mediaTargetChild, setMediaTargetChild] = useState(null);
  const [cropTargetChild, setCropTargetChild] = useState(null);
  const [listConfigChild, setListConfigChild] = useState(null);
  const [slideTargetChildId, setSlideTargetChildId] = useState(null);
  const [slideTargetSlideId, setSlideTargetSlideId] = useState(null);
  const [showAdConfig, setShowAdConfig] = useState(false);
  const [adConfigChild, setAdConfigChild] = useState(null);

  const deleteChild = (childId) => {
    const newChildren = module.children.filter(c => c.id !== childId);
    onUpdate(module.id, module.content, newChildren);
  };

  const moveChild = (childId, direction) => {
    const childIndex = module.children.findIndex(c => c.id === childId);
    if (
      (direction === 'left' && childIndex === 0) ||
      (direction === 'right' && childIndex === module.children.length - 1)
    ) return;

    const newChildren = [...module.children];
    const newIndex = direction === 'left' ? childIndex - 1 : childIndex + 1;
    [newChildren[childIndex], newChildren[newIndex]] = [newChildren[newIndex], newChildren[childIndex]];
    
    onUpdate(module.id, module.content, newChildren);
  };

  const addSiblingToChild = (childId, position) => {
    onAddChild(module.id, 'child', childId, position);
  };

  const addFirstChild = () => {
    onAddChild(module.id, 'child');
  };

  const handleEditChild = (child) => {
    setEditingChild(child);
  };

  const handleUpdateChild = (childId, newContent, newProperties) => {
    const newChildren = module.children.map(c => 
      c.id === childId ? { ...c, content: newContent, properties: newProperties } : c
    );
    onUpdate(module.id, module.content, newChildren);
  };

  const handleAddContent = (childId, itemId = null) => {
    setContentTargetChildId({ childId, itemId });
    setShowContentSelector(true);
  };

  const handleAddMedia = (child) => {
    setMediaTargetChild(child);
    setShowMediaSelector(true);
  };

  const handleCropImage = (child) => {
    setCropTargetChild(child);
    setShowImageCropper(true);
  };

  const handleConfigList = (child) => {
    setListConfigChild(child);
    setShowListConfig(true);
  };

  const handleConfigAd = (child) => {
    setAdConfigChild(child);
    setShowAdConfig(true);
  };

  const handleSaveAdConfig = (config) => {
    if (adConfigChild) {
      const newChildren = module.children.map(child => {
        if (child.id === adConfigChild.id) {
          const updatedProperties = {
            ...child.properties,
            adConfig: { type: 'adConfig', label: 'Configuración del anuncio', value: config },
          };
          let newContent = child.content;
          if (child.template) {
            const propsValues = Object.fromEntries(
              Object.entries(updatedProperties).map(([key, prop]) => [key, prop.value ?? null])
            );
            newContent = child.template(propsValues);
          }
          return { ...child, content: newContent, properties: updatedProperties };
        }
        return child;
      });
      onUpdate(module.id, module.content, newChildren);
    }
    setAdConfigChild(null);
  };

  const handleUpdateSlides = (childId, newSlides) => {
    const newChildren = module.children.map(child => {
      if (child.id === childId) {
        const updatedProperties = {
          ...child.properties,
          slides: { ...child.properties.slides, value: newSlides }
        };
        let newContent = child.content;
        if (child.template) {
          const propsValues = Object.fromEntries(
            Object.entries(updatedProperties).map(([key, prop]) => [key, prop.value ?? null])
          );
          newContent = child.template(propsValues);
        }
        return { ...child, content: newContent, properties: updatedProperties };
      }
      return child;
    });
    onUpdate(module.id, module.content, newChildren);
  };

  const handlePickSlideMedia = (childId, slideId) => {
    setSlideTargetChildId(childId);
    setSlideTargetSlideId(slideId);
    setShowMediaSelector(true);
  };

  const handleSaveListConfig = (config) => {
    console.log('handleSaveListConfig received:', config);
    if (listConfigChild) {
      const newChildren = module.children.map(child => {
        if (child.id === listConfigChild.id) {
          const updatedProperties = { 
            ...child.properties,
            listConfig: { type: 'object', value: config }
          };
          
          console.log('Config isAutomatic:', config.isAutomatic);
          console.log('Config autoItems:', config.autoItems);
          
          if (config.isAutomatic && config.autoItems) {
            console.log('Updating items with autoItems:', config.autoItems);
            updatedProperties.items = { 
              ...child.properties.items, 
              value: config.autoItems 
            };
            
            let newContent = child.content;
            if (child.template) {
              const propsValues = Object.fromEntries(
                Object.entries(updatedProperties).map(([key, prop]) => [key, prop.value])
              );
              newContent = child.template(propsValues);
            }
            
            console.log('Updated properties:', updatedProperties);
            return { ...child, content: newContent, properties: updatedProperties };
          }
          
          return { ...child, properties: updatedProperties };
        }
        return child;
      });
      console.log('New children:', newChildren);
      onUpdate(module.id, module.content, newChildren);
    }
    setListConfigChild(null);
  };

  const handleUpdateListItems = (childId, newItems) => {
    const newChildren = module.children.map(child => {
      if (child.id === childId) {
        const updatedProperties = {
          ...child.properties,
          items: { ...child.properties.items, value: newItems }
        };
        
        let newContent = child.content;
        if (child.template) {
          const propsValues = Object.fromEntries(
            Object.entries(updatedProperties).map(([key, prop]) => [key, prop.value])
          );
          newContent = child.template(propsValues);
        }
        
        return { ...child, content: newContent, properties: updatedProperties };
      }
      return child;
    });
    onUpdate(module.id, module.content, newChildren);
  };

  const handleCroppedImage = async (croppedData) => {
    if (cropTargetChild) {
      const newChildren = module.children.map(child => {
        if (child.id === cropTargetChild.id) {
          const updatedProperties = { ...child.properties };
          
          const imageKey = Object.keys(updatedProperties).find(key => 
            updatedProperties[key].type === 'image'
          );
          
          if (imageKey) {
            updatedProperties[imageKey] = { 
              ...updatedProperties[imageKey], 
              value: croppedData.url,
              cropData: croppedData.cropData,
              valueMobile: croppedData.urlMobile || croppedData.url,
              cropDataMobile: croppedData.cropDataMobile || null,
              apiPayload: croppedData.apiPayload || null,
              thumborData: croppedData.thumborData || null
            };
          }
          
          let newContent = child.content;
          if (child.template) {
            const propsValues = Object.fromEntries(
              Object.entries(updatedProperties).map(([key, prop]) => [key, prop.value ?? null])
            );
            newContent = child.template(propsValues);
          }
          
          return { ...child, content: newContent, properties: updatedProperties };
        }
        return child;
      });
      
      onUpdate(module.id, module.content, newChildren);
    }
    setCropTargetChild(null);
  };

  const handleSelectMedia = (mediaData) => {
    // Handle slide image pick
    if (slideTargetChildId && slideTargetSlideId) {
      const newChildren = module.children.map(child => {
        if (child.id === slideTargetChildId) {
          const newSlides = (child.properties.slides.value || []).map(s =>
            s.id === slideTargetSlideId ? { ...s, url: mediaData.url, link: mediaData.link?.url || s.link || '' } : s
          );
          const updatedProperties = { ...child.properties, slides: { ...child.properties.slides, value: newSlides } };
          let newContent = child.content;
          if (child.template) {
            const propsValues = Object.fromEntries(
              Object.entries(updatedProperties).map(([key, prop]) => [key, prop.value ?? null])
            );
            newContent = child.template(propsValues);
          }
          return { ...child, content: newContent, properties: updatedProperties };
        }
        return child;
      });
      onUpdate(module.id, module.content, newChildren);
      setSlideTargetChildId(null);
      setSlideTargetSlideId(null);
      setMediaTargetChild(null);
      return;
    }

    if (mediaTargetChild) {
      const newChildren = module.children.map(child => {
        if (child.id === mediaTargetChild.id) {
          const updatedProperties = { ...child.properties };
          
          if (mediaData.propertyKey) {
            if (updatedProperties[mediaData.propertyKey]) {
              updatedProperties[mediaData.propertyKey] = { 
                ...updatedProperties[mediaData.propertyKey], 
                originalUrl: mediaData.url,
                value: mediaData.url,
                valueMobile: mediaData.url,
                cropData: null,
                cropDataMobile: null
              };
            }
          } else {
            Object.keys(updatedProperties).forEach(key => {
              if (updatedProperties[key].type === 'image') {
                updatedProperties[key] = { 
                  ...updatedProperties[key], 
                  originalUrl: mediaData.url,
                  value: mediaData.url,
                  valueMobile: mediaData.url,
                  cropData: null,
                  cropDataMobile: null
                };
              }
            });
          }
          
          let newContent = child.content;
          if (child.template) {
            const propsValues = Object.fromEntries(
              Object.entries(updatedProperties).map(([key, prop]) => [key, prop.value])
            );
            newContent = child.template(propsValues);
          }
          
          return { ...child, content: newContent, properties: updatedProperties };
        }
        return child;
      });
      
      onUpdate(module.id, module.content, newChildren);
    }
    setMediaTargetChild(null);
  };

  const handleSelectContent = (contentData) => {
    if (contentTargetChildId) {
      const { childId, itemId } = contentTargetChildId;
      
      const newChildren = module.children.map(child => {
        if (child.id === childId) {
          if (itemId) {
            const items = child.properties.items.value || [];
            const newItems = items.map(item => 
              item.id === itemId ? { ...item, text: contentData.title || item.text } : item
            );
            
            const updatedProperties = {
              ...child.properties,
              items: { ...child.properties.items, value: newItems }
            };
            
            let newContent = child.content;
            if (child.template) {
              const propsValues = Object.fromEntries(
                Object.entries(updatedProperties).map(([key, prop]) => [key, prop.value])
              );
              newContent = child.template(propsValues);
            }
            
            return { ...child, content: newContent, properties: updatedProperties };
          } else {
            const updatedProperties = { ...child.properties };
            
            if (updatedProperties.title && contentData.title) {
              updatedProperties.title = { ...updatedProperties.title, value: contentData.title };
            }
            if (updatedProperties.image && contentData.image) {
              updatedProperties.image = { ...updatedProperties.image, value: contentData.image };
            }
            if (updatedProperties.src && contentData.image) {
              updatedProperties.src = { ...updatedProperties.src, value: contentData.image };
            }
            if (updatedProperties.backgroundImage && contentData.image) {
              updatedProperties.backgroundImage = { ...updatedProperties.backgroundImage, value: contentData.image };
            }
            if (updatedProperties.content && contentData.description) {
              updatedProperties.content = { ...updatedProperties.content, value: contentData.description };
            }
            if (updatedProperties.author && contentData.author) {
              updatedProperties.author = { ...updatedProperties.author, value: contentData.author };
            }
            if (updatedProperties.section && contentData.section) {
              updatedProperties.section = { ...updatedProperties.section, value: contentData.section };
            }
            // Guardar link si viene del ContentSelector
            if (contentData.link) {
              updatedProperties.link = { type: 'link', value: contentData.link };
            }
            
            let newContent = child.content;
            if (child.template) {
              const propsValues = Object.fromEntries(
                Object.entries(updatedProperties).map(([key, prop]) => [key, prop.value])
              );
              newContent = child.template(propsValues);
            }
            
            return { ...child, content: newContent, properties: updatedProperties };
          }
        }
        return child;
      });
      
      onUpdate(module.id, module.content, newChildren);
    }
    setContentTargetChildId(null);
  };

  const getGridCols = () => {
    switch(viewMode) {
      case 'mobile': return 'grid-cols-1';
      case 'tablet': return 'grid-cols-2';
      default: return 'grid-cols-3';
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border-2 border-gray-300 p-4 mb-4 relative">
      {/* Toolbar Padre */}
      <div className="flex justify-between items-center mb-3 pb-2 border-b border-gray-200">
        <span className="text-xs text-gray-500 font-medium">Módulo Padre</span>
        <div className="flex gap-2">
          <button
            onClick={() => onMove(module.id, "up")}
            disabled={isFirst}
            className={`px-2 py-1 text-sm ${
              isFirst ? "text-gray-300 cursor-not-allowed" : "text-blue-600 hover:text-blue-800 cursor-pointer"
            }`}
          >
            ↑
          </button>
          <button
            onClick={() => onMove(module.id, "down")}
            disabled={isLast}
            className={`px-2 py-1 text-sm ${
              isLast ? "text-gray-300 cursor-not-allowed" : "text-blue-600 hover:text-blue-800 cursor-pointer"
            }`}
          >
            ↓
          </button>
          
          <div className="relative">
            <button
              onClick={() => setShowParentToolbar(!showParentToolbar)}
              className="px-2 py-1 text-gray-600 hover:text-gray-800 text-lg cursor-pointer"
              title="Toolbar Padre"
            >
              ⚙️
            </button>
            
            {showParentToolbar && (
              <div className="absolute right-0 top-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-10 min-w-[200px]">
                <button
                  onClick={() => {
                    onAddChild(module.id, 'after');
                    setShowParentToolbar(false);
                  }}
                  className="w-full text-left px-4 py-2 hover:bg-gray-50 flex items-center gap-2 border-b border-gray-100"
                >
                  <span>+</span>
                  <span className="text-sm">Agregar módulo padre</span>
                </button>
                <button
                  onClick={() => {
                    onDelete(module.id);
                    setShowParentToolbar(false);
                  }}
                  className="w-full text-left px-4 py-2 hover:bg-red-50 flex items-center gap-2 text-red-600"
                >
                  <span>🗑️</span>
                  <span className="text-sm">Eliminar todo</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Contenido Padre */}
      {module.content && <div className="mb-4" dangerouslySetInnerHTML={{ __html: module.content }} />}

      {/* Hijos en Grid con columnas según viewMode */}
      {module.children.length > 0 ? (
        <div className={`grid ${getGridCols()} gap-4 pt-4 border-t border-gray-200`}>
          {module.children.map((child, index) => {
            const adColspan = child.properties?.adConfig?.value?.colspan || 1;
            const colClass = child.properties?.slides
              ? 'col-span-full'
              : adColspan === 3
              ? 'col-span-full'
              : adColspan === 2
              ? 'col-span-2'
              : '';
            return (
            <div key={child.id} className={colClass}>
            <ChildModule
              child={child}
              onDelete={deleteChild}
              onMove={moveChild}
              onAddSibling={addSiblingToChild}
              onEdit={handleEditChild}
              onAddContent={() => handleAddContent(child.id)}
              onAddMedia={handleAddMedia}
              onCropImage={handleCropImage}
              onConfigList={handleConfigList}
              onConfigAd={handleConfigAd}
              onUpdateListItems={handleUpdateListItems}
              onUpdateSlides={handleUpdateSlides}
              onPickSlideMedia={handlePickSlideMedia}
              isFirst={index === 0}
              isLast={index === module.children.length - 1}
            />
            </div>
            );
          })}
        </div>
      ) : (
        <div className="pt-4 border-t border-gray-200 text-center">
          <button
            onClick={addFirstChild}
            className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors"
          >
            + Agregar módulo
          </button>
        </div>
      )}

      {/* Editor de Propiedades */}
      {editingChild && (
        <PropertyEditor
          module={editingChild}
          onUpdate={handleUpdateChild}
          onClose={() => setEditingChild(null)}
        />
      )}

      {/* Selector de Contenidos */}
      {showContentSelector && (
        <ContentSelector
          isOpen={showContentSelector}
          onClose={() => {
            setShowContentSelector(false);
            setContentTargetChildId(null);
          }}
          onSelect={handleSelectContent}
        />
      )}

      {/* Selector de Medios */}
      {showMediaSelector && (mediaTargetChild || slideTargetChildId) && (
        <MediaSelector
          isOpen={showMediaSelector}
          showLinkPanel={!!slideTargetChildId}
          onClose={() => {
            setShowMediaSelector(false);
            setMediaTargetChild(null);
            setSlideTargetChildId(null);
            setSlideTargetSlideId(null);
          }}
          onSelect={handleSelectMedia}
          imageProperties={
            mediaTargetChild?.properties
              ? Object.entries(mediaTargetChild.properties)
                  .filter(([_, prop]) => prop.type === 'image')
                  .map(([key, prop]) => ({ key, label: prop.label }))
              : []
          }
        />
      )}

      {/* Recortador de Imagen */}
      {showImageCropper && cropTargetChild && (
        <ImageCropper
          isOpen={showImageCropper}
          onClose={() => {
            setShowImageCropper(false);
            setCropTargetChild(null);
          }}
          onCrop={handleCroppedImage}
          imageUrl={
            cropTargetChild.properties
              ? (Object.values(cropTargetChild.properties).find(prop => prop.type === 'image')?.originalUrl ||
                 Object.values(cropTargetChild.properties).find(prop => prop.type === 'image')?.value)
              : null
          }
          cropWidth={
            cropTargetChild.properties
              ? Object.values(cropTargetChild.properties).find(prop => prop.type === 'image')?.cropWidth
              : 400
          }
          cropHeight={
            cropTargetChild.properties
              ? Object.values(cropTargetChild.properties).find(prop => prop.type === 'image')?.cropHeight
              : 400
          }
          cropWidthMobile={
            cropTargetChild.properties
              ? Object.values(cropTargetChild.properties).find(prop => prop.type === 'image')?.cropWidthMobile
              : null
          }
          cropHeightMobile={
            cropTargetChild.properties
              ? Object.values(cropTargetChild.properties).find(prop => prop.type === 'image')?.cropHeightMobile
              : null
          }
        />
      )}

      {/* Configurador de Listado */}
      {showListConfig && listConfigChild && (
        <ListConfig
          isOpen={showListConfig}
          onClose={() => {
            setShowListConfig(false);
            setListConfigChild(null);
          }}
          onSave={handleSaveListConfig}
          currentConfig={listConfigChild.properties?.listConfig?.value || {}}
        />
      )}

      {/* Configurador de Anuncio */}
      {showAdConfig && adConfigChild && (
        <AdConfig
          isOpen={showAdConfig}
          onClose={() => {
            setShowAdConfig(false);
            setAdConfigChild(null);
          }}
          onSave={handleSaveAdConfig}
          currentConfig={adConfigChild.properties?.adConfig?.value || {}}
        />
      )}
    </div>
  );
}
