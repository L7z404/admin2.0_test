"use client";
import { useState, useEffect } from "react";
import Module from "./Module";
import ModuleSelector, { MODULE_TEMPLATES } from "./ModuleSelector";
import { savePage, loadPageFromJSON } from "../services/pageService";

/**
 * Componente principal del constructor de páginas
 * Gestiona módulos padres e hijos con sistema de drag-and-drop y vistas responsive
 */
import AdConfig from "./AdConfig";

export default function PageBuilder() {
  const [modules, setModules] = useState([]);
  const [showSelector, setShowSelector] = useState(false);
  const [insertContext, setInsertContext] = useState(null);
  const [viewMode, setViewMode] = useState('desktop');
  const [pageId] = useState(crypto.randomUUID());
  const [hasChanges, setHasChanges] = useState(false);
  const [showSkyscrapers, setShowSkyscrapers] = useState(true);
  const [showAdConfigLeft, setShowAdConfigLeft] = useState(false);
  const [showAdConfigRight, setShowAdConfigRight] = useState(false);
  const [adConfigLeft, setAdConfigLeft] = useState({});
  const [adConfigRight, setAdConfigRight] = useState({});

  useEffect(() => {
    loadInitialData();
  }, []);

  /**
   * Carga datos iniciales desde JSON y restaura templates a los módulos
   */
  const loadInitialData = async () => {
    const result = await loadPageFromJSON();
    if (result.success && result.page.modules) {
      // Restaurar templates a los módulos cargados
      const modulesWithTemplates = result.page.modules.map(parent => ({
        ...parent,
        children: parent.children?.map(child => ({
          ...child,
          template: MODULE_TEMPLATES[child.type] || null
        })) || []
      }));
      setModules(modulesWithTemplates);
      if (result.page.skyscrapers) {
        setAdConfigLeft(result.page.skyscrapers.left || {});
        setAdConfigRight(result.page.skyscrapers.right || {});
      }
      console.log('Módulos cargados desde JSON:', modulesWithTemplates);
    }
  };

  /**
   * Agrega un módulo padre vacío
   */
  const addEmptyParent = () => {
    const newModule = {
      id: crypto.randomUUID(),
      type: "Contenedor",
      content: '',
      children: [],
    };
    setModules([...modules, newModule]);
    setHasChanges(true);
  };

  /**
   * Agrega un módulo hijo al contexto especificado
   * @param {Object} moduleData - Datos del módulo a agregar
   */
  const addModule = (moduleData) => {
    const newModule = {
      id: crypto.randomUUID(),
      type: moduleData.name,
      content: moduleData.content,
      properties: moduleData.properties || {},
      template: moduleData.template,
      children: [],
    };

    if (insertContext) {
      if (insertContext.position === 'after') {
        const emptyParent = {
          id: crypto.randomUUID(),
          type: "Contenedor",
          content: '',
          children: [],
        };
        setModules(insertAfterModule(modules, insertContext.parentId, emptyParent));
      } else if (insertContext.position === 'child') {
        if (insertContext.targetChildId) {
          setModules(addSiblingToChild(modules, insertContext.parentId, insertContext.targetChildId, newModule, insertContext.siblingPosition));
        } else {
          setModules(addChildToModule(modules, insertContext.parentId, newModule));
        }
      }
      setInsertContext(null);
      setHasChanges(true);
    }
  };

  /**
   * Inserta un módulo después de otro módulo específico
   * @param {Array} moduleList - Lista de módulos
   * @param {string} targetId - ID del módulo objetivo
   * @param {Object} newModule - Nuevo módulo a insertar
   * @returns {Array} Lista actualizada de módulos
   */
  const insertAfterModule = (moduleList, targetId, newModule) => {
    const index = moduleList.findIndex((m) => m.id === targetId);
    if (index !== -1) {
      const newList = [...moduleList];
      newList.splice(index + 1, 0, newModule);
      return newList;
    }
    return moduleList;
  };

  /**
   * Agrega un hijo a un módulo padre
   * @param {Array} moduleList - Lista de módulos
   * @param {string} parentId - ID del módulo padre
   * @param {Object} newChild - Módulo hijo a agregar
   * @returns {Array} Lista actualizada de módulos
   */
  const addChildToModule = (moduleList, parentId, newChild) => {
    return moduleList.map((m) => {
      if (m.id === parentId) {
        return { ...m, children: [...m.children, newChild] };
      }
      return m;
    });
  };

  /**
   * Agrega un hermano a un módulo hijo existente
   * @param {Array} moduleList - Lista de módulos
   * @param {string} parentId - ID del módulo padre
   * @param {string} targetChildId - ID del hijo objetivo
   * @param {Object} newChild - Nuevo hijo a agregar
   * @param {string} position - Posición ('left' o 'right')
   * @returns {Array} Lista actualizada de módulos
   */
  const addSiblingToChild = (moduleList, parentId, targetChildId, newChild, position) => {
    return moduleList.map((m) => {
      if (m.id === parentId) {
        const childIndex = m.children.findIndex(c => c.id === targetChildId);
        if (childIndex !== -1) {
          const newChildren = [...m.children];
          const insertIndex = position === 'left' ? childIndex : childIndex + 1;
          newChildren.splice(insertIndex, 0, newChild);
          return { ...m, children: newChildren };
        }
      }
      return m;
    });
  };

  /**
   * Actualiza el contenido de un módulo y marca cambios pendientes
   * @param {string} id - ID del módulo
   * @param {string} value - Nuevo contenido HTML
   * @param {Array} newChildren - Nuevos hijos (opcional)
   * @param {Object} newProperties - Nuevas propiedades (opcional)
   */
  const updateContent = (id, value, newChildren, newProperties) => {
    const updated = updateModuleContent(modules, id, value, newChildren, newProperties);
    setModules(updated);
    setHasChanges(true);
  };

  /**
   * Actualiza recursivamente el contenido de un módulo en la lista
   * Busca tanto en padres como en hijos
   * @param {Array} moduleList - Lista de módulos
   * @param {string} id - ID del módulo a actualizar
   * @param {string} value - Nuevo contenido
   * @param {Array} newChildren - Nuevos hijos
   * @param {Object} newProperties - Nuevas propiedades
   * @returns {Array} Lista actualizada de módulos
   */
  const updateModuleContent = (moduleList, id, value, newChildren, newProperties) => {
    return moduleList.map((m) => {
      if (m.id === id) {
        if (newChildren !== undefined) {
          return { ...m, children: newChildren };
        }
        if (newProperties !== undefined) {
          return { ...m, content: value, properties: newProperties };
        }
        return { ...m, content: value };
      }
      // Buscar en los hijos si no se encontró en el nivel actual
      if (m.children && m.children.length > 0) {
        const hasChanges = m.children.some(child => child.id === id);
        if (hasChanges) {
          const updatedChildren = m.children.map(child => {
            if (child.id === id) {
              // Preservar todas las propiedades del hijo incluyendo template
              return { 
                ...child, 
                content: value, 
                properties: newProperties !== undefined ? newProperties : child.properties 
              };
            }
            return child;
          });
          return { ...m, children: updatedChildren };
        }
      }
      return m;
    });
  };

  /**
   * Elimina un módulo y auto-guarda los cambios
   * @param {string} id - ID del módulo a eliminar
   */
  const deleteModule = async (id) => {
    const newModules = removeModule(modules, id);
    setModules(newModules);
    setHasChanges(true);
    
    // Auto-guardar después de eliminar
    const validModules = newModules.filter(m => m.children && m.children.length > 0);
    const pageData = {
      id: pageId,
      title: 'Mi Página',
      modules: validModules,
      skyscrapers: { left: adConfigLeft, right: adConfigRight },
    };
    await savePage(pageData);
    setHasChanges(false);
  };

  /**
   * Remueve recursivamente un módulo de la lista
   * @param {Array} moduleList - Lista de módulos
   * @param {string} id - ID del módulo a remover
   * @returns {Array} Lista sin el módulo eliminado
   */
  const removeModule = (moduleList, id) => {
    if (!moduleList || !Array.isArray(moduleList)) return [];
    return moduleList.filter((m) => m.id !== id).map((m) => ({
      ...m,
      children: m.children ? removeModule(m.children, id) : [],
    }));
  };

  /**
   * Mueve un módulo arriba o abajo en la lista
   * @param {string} id - ID del módulo
   * @param {string} direction - Dirección ('up' o 'down')
   */
  const moveModule = (id, direction) => {
    setModules(moveModuleInList(modules, id, direction));
    setHasChanges(true);
  };

  /**
   * Mueve un módulo en la lista según la dirección
   * @param {Array} moduleList - Lista de módulos
   * @param {string} id - ID del módulo
   * @param {string} direction - Dirección del movimiento
   * @returns {Array} Lista con módulos reordenados
   */
  const moveModuleInList = (moduleList, id, direction) => {
    const index = moduleList.findIndex((m) => m.id === id);
    if (index === -1) return moduleList;

    if (
      (direction === "up" && index === 0) ||
      (direction === "down" && index === moduleList.length - 1)
    )
      return moduleList;

    const newList = [...moduleList];
    const newIndex = direction === "up" ? index - 1 : index + 1;
    [newList[index], newList[newIndex]] = [newList[newIndex], newList[index]];
    return newList;
  };

  /**
   * Abre el selector de módulos con el contexto apropiado
   * @param {string} parentId - ID del padre
   * @param {string} position - Posición ('after' o 'child')
   * @param {string} targetChildId - ID del hijo objetivo (opcional)
   * @param {string} siblingPosition - Posición del hermano (opcional)
   */
  const openSelectorForChild = (parentId, position, targetChildId, siblingPosition) => {
    if (position === 'after') {
      const emptyParent = {
        id: crypto.randomUUID(),
        type: "Contenedor",
        content: '',
        children: [],
      };
      setModules(insertAfterModule(modules, parentId, emptyParent));
    } else {
      setInsertContext({ parentId, position, targetChildId, siblingPosition });
      setShowSelector(true);
    }
  };

  /**
   * Renderiza la lista de módulos
   * @param {Array} moduleList - Lista de módulos a renderizar
   * @returns {Array} Componentes Module renderizados
   */
  const renderModules = (moduleList) => {
    return moduleList.map((module, index) => (
      <Module
        key={module.id}
        module={module}
        onUpdate={updateContent}
        onDelete={deleteModule}
        onMove={moveModule}
        onAddChild={openSelectorForChild}
        isFirst={index === 0}
        isLast={index === moduleList.length - 1}
        viewMode={viewMode}
      />
    ));
  };

  /**
   * Obtiene el ancho del contenedor según el modo de vista
   * @returns {string} Clase CSS de ancho máximo
   */
  const getContainerWidth = () => {
    switch(viewMode) {
      case 'mobile': return 'max-w-sm';
      case 'tablet': return 'max-w-2xl';
      default: return 'max-w-6xl';
    }
  };

  /**
   * Publica la página guardando módulos válidos
   * Filtra módulos padres vacíos y valida cambios pendientes
   * Genera apiPayload y thumborData para propiedades de imagen
   */
  const handlePublish = async () => {
    // Filtrar módulos padres vacíos
    const validModules = modules.filter(m => m.children && m.children.length > 0);
    
    if (validModules.length === 0) {
      alert('⚠️ No hay módulos con contenido para publicar');
      return;
    }

    if (!hasChanges) {
      alert('ℹ️ No hay cambios para guardar');
      return;
    }

    // Generar apiPayload y thumborData para todas las propiedades de imagen
    const modulesWithApiData = validModules.map(parent => ({
      ...parent,
      children: parent.children.map(child => {
        if (!child.properties) return child;
        
        const updatedProperties = { ...child.properties };
        
        // Procesar cada propiedad de tipo imagen
        Object.keys(updatedProperties).forEach(key => {
          const prop = updatedProperties[key];
          
          if (prop.type === 'image' && prop.cropData) {
            // Generar apiPayload
            const apiPayload = {
              originalImageUrl: prop.originalUrl,
              desktop: {
                cropX: Math.round(prop.cropData.x),
                cropY: Math.round(prop.cropData.y),
                cropWidth: Math.round(prop.cropData.width),
                cropHeight: Math.round(prop.cropData.height),
                outputWidth: prop.cropWidth,
                outputHeight: prop.cropHeight
              }
            };
            
            // Generar thumborData
            const thumborData = {
              desktop: {
                left: Math.round(prop.cropData.x),
                top: Math.round(prop.cropData.y),
                right: Math.round(prop.cropData.x + prop.cropData.width),
                bottom: Math.round(prop.cropData.y + prop.cropData.height),
                width: prop.cropWidth,
                height: prop.cropHeight
              }
            };
            
            // Agregar datos mobile si existen
            if (prop.cropDataMobile) {
              apiPayload.mobile = {
                cropX: Math.round(prop.cropDataMobile.x),
                cropY: Math.round(prop.cropDataMobile.y),
                cropWidth: Math.round(prop.cropDataMobile.width),
                cropHeight: Math.round(prop.cropDataMobile.height),
                outputWidth: prop.cropWidthMobile,
                outputHeight: prop.cropHeightMobile
              };
              
              thumborData.mobile = {
                left: Math.round(prop.cropDataMobile.x),
                top: Math.round(prop.cropDataMobile.y),
                right: Math.round(prop.cropDataMobile.x + prop.cropDataMobile.width),
                bottom: Math.round(prop.cropDataMobile.y + prop.cropDataMobile.height),
                width: prop.cropWidthMobile,
                height: prop.cropHeightMobile
              };
            }
            
            updatedProperties[key] = {
              ...prop,
              apiPayload,
              thumborData
            };
          }
        });
        
        return { ...child, properties: updatedProperties };
      })
    }));

    const pageData = {
      id: pageId,
      title: 'Mi Página',
      modules: modulesWithApiData,
      skyscrapers: { left: adConfigLeft, right: adConfigRight },
    };

    const result = await savePage(pageData);
    
    if (result.success) {
      setHasChanges(false);
      setModules(modulesWithApiData);
      alert('✅ Página guardada exitosamente!');
    } else {
      alert('❌ Error al publicar: ' + result.error);
    }
  };

  return (
    <div className="w-full p-6 bg-gray-100 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="sticky top-0 z-30 mb-6 bg-white p-4 rounded-lg shadow-sm">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <h2 className="text-2xl font-bold text-gray-800">Constructor de Páginas</h2>
            
            <div className="flex gap-2 flex-wrap">
              {/* Botones de Vista */}
              <div className="flex gap-1 bg-gray-100 p-1 rounded-md">
                <button
                  onClick={() => setViewMode('desktop')}
                  className={`px-3 py-1 rounded text-sm font-medium transition-colors ${
                    viewMode === 'desktop'
                      ? 'bg-white text-blue-600 shadow-sm'
                      : 'text-gray-600 hover:text-gray-800'
                  }`}
                  title="Vista Desktop"
                >
                  🖥️ Desktop
                </button>
                <button
                  onClick={() => setViewMode('tablet')}
                  className={`px-3 py-1 rounded text-sm font-medium transition-colors ${
                    viewMode === 'tablet'
                      ? 'bg-white text-blue-600 shadow-sm'
                      : 'text-gray-600 hover:text-gray-800'
                  }`}
                  title="Vista Tablet"
                >
                  📱 Tablet
                </button>
                <button
                  onClick={() => setViewMode('mobile')}
                  className={`px-3 py-1 rounded text-sm font-medium transition-colors ${
                    viewMode === 'mobile'
                      ? 'bg-white text-blue-600 shadow-sm'
                      : 'text-gray-600 hover:text-gray-800'
                  }`}
                  title="Vista Móvil"
                >
                  📱 Móvil
                </button>
              </div>

              <button
                onClick={addEmptyParent}
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md font-medium transition-colors"
              >
                + Agregar Módulo
              </button>

              <button
                onClick={() => setShowSkyscrapers(v => !v)}
                className={`px-4 py-2 rounded-md font-medium transition-colors ${
                  showSkyscrapers ? 'bg-gray-700 text-white' : 'bg-gray-200 text-gray-600 hover:bg-gray-300'
                }`}
                title="Mostrar/ocultar skyscrapers"
              >
                📢
              </button>

              <button
                onClick={handlePublish}
                disabled={!hasChanges}
                className={`px-4 py-2 rounded-md font-medium transition-colors ${
                  hasChanges
                    ? 'bg-green-600 hover:bg-green-700 text-white'
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }`}
              >
                📤 Publicar {hasChanges && '(•)'}
              </button>
            </div>
          </div>
        </div>

        {/* Layout con skyscrapers laterales */}
        <div className="flex gap-4 justify-center">
          {/* Skyscraper izquierdo */}
          {showSkyscrapers && (
            <div className="hidden xl:flex flex-col flex-shrink-0" style={{ width: '120px' }}>
              <div className="rounded-lg flex flex-col items-center justify-center text-gray-400 text-xs text-center relative" style={{ width: '120px', height: '600px', border: '2px dashed #9ca3af', background: adConfigLeft.codes?.web ? '#fef9c3' : '#e5e7eb' }}>
                <div className="text-2xl mb-1">📢</div>
                <div className="font-medium" style={{ color: adConfigLeft.codes?.web ? '#92400e' : undefined, wordBreak: 'break-all' }}>
                  {adConfigLeft.codes?.web || 'Skyscraper'}
                </div>
                {adConfigLeft.width && <div style={{ color: '#a16207' }}>{adConfigLeft.width}×{adConfigLeft.height}</div>}
                <button
                  onClick={() => setShowAdConfigLeft(true)}
                  className="mt-2 px-2 py-1 bg-yellow-400 hover:bg-yellow-500 text-yellow-900 text-xs font-medium rounded cursor-pointer"
                >
                  ⚙️ Config
                </button>
              </div>
            </div>
          )}

          {/* Contenido principal */}
          <div className={`${getContainerWidth()} w-full transition-all duration-300`}>
            <div className="space-y-4">
              {modules.length === 0 ? (
                <div className="text-center py-12 bg-white rounded-lg border-2 border-dashed border-gray-300">
                  <p className="text-gray-500">No hay módulos. Agrega uno para comenzar.</p>
                </div>
              ) : (
                renderModules(modules)
              )}
            </div>
          </div>

          {/* Skyscraper derecho */}
          {showSkyscrapers && (
            <div className="hidden xl:flex flex-col flex-shrink-0" style={{ width: '120px' }}>
              <div className="rounded-lg flex flex-col items-center justify-center text-gray-400 text-xs text-center relative" style={{ width: '120px', height: '600px', border: '2px dashed #9ca3af', background: adConfigRight.codes?.web ? '#fef9c3' : '#e5e7eb' }}>
                <div className="text-2xl mb-1">📢</div>
                <div className="font-medium" style={{ color: adConfigRight.codes?.web ? '#92400e' : undefined, wordBreak: 'break-all' }}>
                  {adConfigRight.codes?.web || 'Skyscraper'}
                </div>
                {adConfigRight.width && <div style={{ color: '#a16207' }}>{adConfigRight.width}×{adConfigRight.height}</div>}
                <button
                  onClick={() => setShowAdConfigRight(true)}
                  className="mt-2 px-2 py-1 bg-yellow-400 hover:bg-yellow-500 text-yellow-900 text-xs font-medium rounded cursor-pointer"
                >
                  ⚙️ Config
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      <ModuleSelector
        isOpen={showSelector}
        onClose={() => {
          setShowSelector(false);
          setInsertContext(null);
        }}
        onSelect={addModule}
      />

      <AdConfig
        isOpen={showAdConfigLeft}
        onClose={() => setShowAdConfigLeft(false)}
        onSave={(cfg) => { setAdConfigLeft(cfg); setHasChanges(true); }}
        currentConfig={adConfigLeft}
      />
      <AdConfig
        isOpen={showAdConfigRight}
        onClose={() => setShowAdConfigRight(false)}
        onSave={(cfg) => { setAdConfigRight(cfg); setHasChanges(true); }}
        currentConfig={adConfigRight}
      />
    </div>
  );
}
