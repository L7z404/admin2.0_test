"use client";

const AVAILABLE_MODULES = [
  {
    id: "hero",
    name: "Hero Banner",
    preview: (
      <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white p-8 rounded-lg text-center">
        <h1 className="text-3xl font-bold mb-2">Título Principal</h1>
        <p className="text-lg">Subtítulo descriptivo</p>
      </div>
    ),
    properties: {
      title: { type: 'text', label: 'Título', value: 'Título Principal', editable: true },
      subtitle: { type: 'text', label: 'Subtítulo', value: 'Subtítulo descriptivo', editable: true },
      section: { type: 'text', label: 'Sección', value: '', editable: true },
      author: { type: 'text', label: 'Autor', value: '', editable: true },
    },
    template: (props) => `<div class="bg-gradient-to-r from-blue-500 to-purple-600 text-white p-8 rounded-lg text-center"><h1 class="text-3xl font-bold mb-2">${props.title}</h1><p class="text-lg">${props.subtitle}</p>${props.author ? `<p class="text-xs mt-3" style="font-family: Arial, sans-serif;">Autor: ${props.author}</p>` : ''}${props.section ? `<p class="text-xs" style="font-family: Arial, sans-serif;">Sección: ${props.section}</p>` : ''}</div>`,
  },
  {
    id: "profile-card",
    name: "Tarjeta de Perfil",
    preview: (
      <div className="relative bg-white rounded-lg shadow-lg overflow-hidden max-w-xs mx-auto">
        <div className="h-32 bg-gradient-to-r from-blue-400 to-purple-500"></div>
        <div className="absolute top-20 left-1/2 transform -translate-x-1/2">
          <div className="w-20 h-20 rounded-full border-4 border-white bg-gray-300 flex items-center justify-center text-2xl">
            👤
          </div>
        </div>
        <div className="pt-12 pb-6 px-6 text-center">
          <h3 className="text-xl font-bold text-gray-800 mb-1">Nombre</h3>
          <p className="text-gray-600 text-sm">Descripción del perfil</p>
        </div>
      </div>
    ),
    properties: {
      name: { type: 'text', label: 'Nombre', value: 'Nombre', editable: true },
      description: { type: 'textarea', label: 'Descripción', value: 'Descripción del perfil', editable: true },
      section: { type: 'text', label: 'Sección', value: '', editable: true },
      author: { type: 'text', label: 'Autor', value: '', editable: true },
      sponsor1: { type: 'text', label: 'Sponsor', value: '', editable: true },
      backgroundImage: { type: 'image', label: 'Imagen de fondo', value: 'https://via.placeholder.com/400x200/667eea/ffffff', editable: true, cropWidth: 400, cropHeight: 200 },
      avatarImage: { type: 'image', label: 'Foto de perfil', value: 'https://via.placeholder.com/150/4299e1/ffffff?text=Avatar', editable: true, cropWidth: 150, cropHeight: 150 },
    },
    template: (props) => `
      <div class="relative bg-white rounded-lg shadow-lg overflow-hidden max-w-xs mx-auto">
        <div class="h-32 bg-cover bg-center" style="background-image: url('${props.backgroundImage}')"></div>
        <div class="absolute top-20 left-1/2 transform -translate-x-1/2">
          <img src="${props.avatarImage}" alt="${props.name}" class="w-20 h-20 rounded-full border-4 border-white object-cover" />
        </div>
        <div class="pt-12 pb-6 px-6 text-center">
          <h3 class="text-xl font-bold text-gray-800 mb-1">${props.name}</h3>
          <p class="text-gray-600 text-sm">${props.description}</p>
          ${props.author ? `<p class="text-xs text-gray-500 mt-2" style="font-family: Arial, sans-serif;">Autor: ${props.author}</p>` : ''}
          ${props.section ? `<p class="text-xs text-gray-500" style="font-family: Arial, sans-serif;">Sección: ${props.section}</p>` : ''}
        </div>
      </div>
    `,
  },
  {
    id: "banner-image",
    name: "Banner con Imagen",
    preview: (
      <div className="relative rounded-lg overflow-hidden h-64" style={{ background: 'linear-gradient(to right, #9ca3af, #4b5563)' }}>
        <div className="absolute inset-0" style={{ background: 'rgba(0,0,0,0.3)' }}></div>
        <div className="absolute top-4 left-4 right-4">
          <h2 className="text-2xl font-bold text-white">Título sobre Imagen</h2>
        </div>
      </div>
    ),
    properties: {
      title: { type: 'text', label: 'Título', value: 'Título sobre Imagen', editable: true },
      backgroundImage: { 
        type: 'image', 
        label: 'Imagen de fondo', 
        value: 'http://stage2-admin.milenio.com/bundles/appcamusassets/images/logo-Milenio-2.jpg', 
        editable: true, 
        cropWidth: 800, 
        cropHeight: 400,
        cropWidthMobile: 400,
        cropHeightMobile: 600
      },
      section: { type: 'text', label: 'Sección', value: '', editable: true },
      author: { type: 'text', label: 'Autor', value: '', editable: true },
    },
    template: (props) => `<div style="position:relative; border-radius:0.5rem; overflow:hidden; height:16rem; background-image: url('${props.backgroundImage}'); background-size: cover; background-position: center;"><div style="position:absolute; inset:0; background:rgba(0,0,0,0.3);"></div><div style="position:absolute; top:1rem; left:1rem; right:1rem;"><h2 style="font-size:1.5rem; font-weight:700; color:white;">${props.title}</h2>${props.author ? `<p style="font-size:0.75rem; color:white; margin-top:0.5rem; font-family: Arial, sans-serif;">Autor: ${props.author}</p>` : ''}${props.section ? `<p style="font-size:0.75rem; color:white; font-family: Arial, sans-serif;">Sección: ${props.section}</p>` : ''}</div></div>`,
  },
  {
    id: "card",
    name: "Tarjeta",
    preview: (
      <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
        <h3 className="text-xl font-semibold mb-2">Título de Tarjeta</h3>
        <p className="text-gray-600">Contenido de la tarjeta</p>
      </div>
    ),
    properties: {
      title: { type: 'text', label: 'Título', value: 'Título de Tarjeta', editable: true },
      content: { type: 'textarea', label: 'Contenido', value: 'Contenido de la tarjeta', editable: true },
      section: { type: 'text', label: 'Sección', value: '', editable: true },
      author: { type: 'text', label: 'Autor', value: '', editable: true },
    },
    template: (props) => `<div class="bg-white border border-gray-200 rounded-lg p-6 shadow-sm"><h3 class="text-xl font-semibold mb-2">${props.title}</h3><p class="text-gray-600">${props.content}</p>${props.author ? `<p class="text-xs text-gray-500 mt-3" style="font-family: Arial, sans-serif;">Autor: ${props.author}</p>` : ''}${props.section ? `<p class="text-xs text-gray-500" style="font-family: Arial, sans-serif;">Sección: ${props.section}</p>` : ''}</div>`,
  },
  {
    id: "image",
    name: "Imagen",
    preview: (
      <div className="bg-gray-200 rounded-lg p-8 text-center">
        <span className="text-4xl">🖼️</span>
        <p className="text-sm text-gray-600 mt-2">Imagen placeholder</p>
      </div>
    ),
    properties: {
      src: { type: 'image', label: 'Imagen', value: 'https://via.placeholder.com/800x400', editable: true, cropWidth: 800, cropHeight: 400 },
      alt: { type: 'text', label: 'Texto alternativo', value: 'Imagen', editable: true },
      section: { type: 'text', label: 'Sección', value: '', editable: true },
      author: { type: 'text', label: 'Autor', value: '', editable: true },
    },
    template: (props) => `<div class="bg-gray-200 rounded-lg p-8 text-center"><img src="${props.src}" alt="${props.alt}" class="w-full rounded" />${props.author ? `<p class="text-xs text-gray-600 mt-2" style="font-family: Arial, sans-serif;">Autor: ${props.author}</p>` : ''}${props.section ? `<p class="text-xs text-gray-600" style="font-family: Arial, sans-serif;">Sección: ${props.section}</p>` : ''}</div>`,
  },
  {
    id: "cta",
    name: "Call to Action",
    preview: (
      <div className="bg-blue-50 border-l-4 border-blue-500 p-6 rounded">
        <h3 className="text-xl font-bold text-blue-900 mb-2">¡Actúa ahora!</h3>
        <button className="bg-blue-600 text-white px-6 py-2 rounded-md">Comenzar</button>
      </div>
    ),
    properties: {
      title: { type: 'text', label: 'Título', value: '¡Actúa ahora!', editable: true },
      buttonText: { type: 'text', label: 'Texto del botón', value: 'Comenzar', editable: true },
      buttonLink: { type: 'text', label: 'Enlace', value: '#', editable: true },
      section: { type: 'text', label: 'Sección', value: '', editable: true },
      author: { type: 'text', label: 'Autor', value: '', editable: true },
    },
    template: (props) => `<div class="bg-blue-50 border-l-4 border-blue-500 p-6 rounded"><h3 class="text-xl font-bold text-blue-900 mb-2">${props.title}</h3><a href="${props.buttonLink}" class="inline-block bg-blue-600 text-white px-6 py-2 rounded-md">${props.buttonText}</a>${props.author ? `<p class="text-xs text-gray-600 mt-3" style="font-family: Arial, sans-serif;">Autor: ${props.author}</p>` : ''}${props.section ? `<p class="text-xs text-gray-600" style="font-family: Arial, sans-serif;">Sección: ${props.section}</p>` : ''}</div>`,
  },
  {
    id: "list",
    name: "Listado",
    preview: (
      <div className="bg-white rounded-lg p-4">
        <h3 className="text-lg font-bold mb-3">Título del Listado</h3>
        <ul className="space-y-2">
          <li className="flex items-start gap-2">
            <span className="text-blue-600 mt-1">•</span>
            <span className="text-gray-700">Elemento 1</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-blue-600 mt-1">•</span>
            <span className="text-gray-700">Elemento 2</span>
          </li>
        </ul>
      </div>
    ),
    properties: {
      title: { type: 'text', label: 'Título', value: 'Título del Listado', editable: true },
      listType: { type: 'text', label: 'Tipo de lista (ul/ol)', value: 'ul', editable: true },
      items: { type: 'list', label: 'Items del listado', value: [
        { id: 1, text: 'Elemento 1'},
        { id: 2, text: 'Elemento 2'},
        { id: 3, text: 'Elemento 3'}
      ] },
      // section: { type: 'text', label: 'Sección', value: '', editable: true },
      
    },
    template: (props) => {
      const items = props.items || [];
      const listItems = items.map(item => `<li class="flex items-start gap-2"><span class="text-blue-600 mt-1">${props.listType === 'ol' ? '' : '•'}</span><span class="text-gray-700">${item.text || ''}</span></li>`).join('');
      return `<div class="bg-white rounded-lg p-4"><h3 class="text-lg font-bold mb-3">${props.title}</h3><${props.listType} class="space-y-2 ${props.listType === 'ol' ? 'list-decimal list-inside' : ''}">${listItems}</${props.listType}>${props.author ? `<p class="text-xs text-gray-500 mt-3" style="font-family: Arial, sans-serif;">Autor: ${props.author}</p>` : ''}${props.section ? `<p class="text-xs text-gray-500" style="font-family: Arial, sans-serif;">Sección: ${props.section}</p>` : ''}</div>`;
    },
  },
  {
    id: "club-slider",
    name: "Slider de Logos",
    preview: (
      <div style={{ overflowX: 'auto', display: 'flex', gap: '8px', padding: '8px', background: '#f3f4f6', borderRadius: '8px' }}>
        {[1,2,3,4,5].map(i => (
          <div key={i} style={{ flexShrink: 0, width: '48px', height: '48px', background: '#d1d5db', borderRadius: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <span style={{ fontSize: '20px' }}>🏷️</span>
          </div>
        ))}
      </div>
    ),
    properties: {
      title: { type: 'text', label: 'Título (opcional)', value: '', editable: true },
      imageSize: { type: 'text', label: 'Tamaño imagen (px)', value: '48', editable: true },
      slides: { type: 'slides', label: 'Logos', value: [
        { id: 1, url: '', alt: 'Logo 1', link: '' },
        { id: 2, url: '', alt: 'Logo 2', link: '' },
        { id: 3, url: '', alt: 'Logo 3', link: '' },
      ]},
    },
    template: (props) => {
      const slides = props.slides || [];
      const size = props.imageSize || '48';
      const items = slides.map(s => s.url
        ? `<a href="${s.link || '#'}" style="flex-shrink:0; display:block;"><img src="${s.url}" alt="${s.alt || ''}" style="width:${size}px; height:${size}px; object-fit:contain; border-radius:4px; background:#fff;" /></a>`
        : `<div style="flex-shrink:0; width:${size}px; height:${size}px; background:#d1d5db; border-radius:4px; display:flex; align-items:center; justify-content:center; font-size:20px;">🏷️</div>`
      ).join('');
      return `<div style="width:100%; overflow-x:auto; background:#f3f4f6; border-radius:8px; padding:8px 0;">${props.title ? `<p style="font-size:0.75rem; font-weight:600; color:#374151; padding:0 8px 4px; font-family:Arial,sans-serif;">${props.title}</p>` : ''}<div style="display:flex; gap:8px; padding:0 8px;">${items}</div></div>`;
    },
  },
  {
    id: "ad",
    name: "Anuncio",
    isAd: true,
    preview: (
      <div style={{ background: '#fef9c3', border: '2px dashed #ca8a04', borderRadius: '8px', padding: '16px', textAlign: 'center' }}>
        <span style={{ fontSize: '24px' }}>📢</span>
        <p style={{ fontSize: '12px', color: '#92400e', fontWeight: 600, marginTop: '4px' }}>Espacio publicitario</p>
        <p style={{ fontSize: '11px', color: '#a16207' }}>728×90</p>
      </div>
    ),
    properties: {
      adConfig: { type: 'adConfig', label: 'Configuración del anuncio', value: { target: '', adCode: '', network: 'dfp', sizeLabel: 'Leaderboard (728×90)', width: 728, height: 90 } },
    },
    template: (props) => {
      const cfg = props.adConfig || {};
      return `<div style="background:#fef9c3; border:2px dashed #ca8a04; border-radius:8px; display:flex; align-items:center; justify-content:center; width:100%; height:${cfg.height || 90}px; max-width:${cfg.width || 728}px; margin:0 auto;"><div style="text-align:center;"><p style="font-size:11px; color:#92400e; font-weight:600; font-family:Arial,sans-serif;">📢 AD — ${cfg.target || 'Sin configurar'}</p><p style="font-size:10px; color:#a16207; font-family:Arial,sans-serif;">${cfg.width || 728}×${cfg.height || 90}</p></div></div>`;
    },
  },
];

// Mapa de templates por tipo de módulo
export const MODULE_TEMPLATES = {
  "Hero Banner": (props) => `<div class="bg-gradient-to-r from-blue-500 to-purple-600 text-white p-8 rounded-lg text-center"><h1 class="text-3xl font-bold mb-2">${props.title}</h1><p class="text-lg">${props.subtitle}</p>${props.author ? `<p class="text-xs mt-3" style="font-family: Arial, sans-serif;">Autor: ${props.author}</p>` : ''}${props.section ? `<p class="text-xs" style="font-family: Arial, sans-serif;">Sección: ${props.section}</p>` : ''}</div>`,
  "Tarjeta de Perfil": (props) => `<div class="relative bg-white rounded-lg shadow-lg overflow-hidden max-w-xs mx-auto"><div class="h-32 bg-cover bg-center" style="background-image: url('${props.backgroundImage}')"></div><div class="absolute top-20 left-1/2 transform -translate-x-1/2"><img src="${props.avatarImage}" alt="${props.name}" class="w-20 h-20 rounded-full border-4 border-white object-cover" /></div><div class="pt-12 pb-6 px-6 text-center"><h3 class="text-xl font-bold text-gray-800 mb-1">${props.name}</h3><p class="text-gray-600 text-sm">${props.description}</p>${props.author ? `<p class="text-xs text-gray-500 mt-2" style="font-family: Arial, sans-serif;">Autor: ${props.author}</p>` : ''}${props.section ? `<p class="text-xs text-gray-500" style="font-family: Arial, sans-serif;">Sección: ${props.section}</p>` : ''}</div></div>`,
  "Banner con Imagen": (props) => `<div style="position:relative; border-radius:0.5rem; overflow:hidden; height:16rem; background-image: url('${props.backgroundImage}'); background-size: cover; background-position: center;"><div style="position:absolute; inset:0; background:rgba(0,0,0,0.3);"></div><div style="position:absolute; top:1rem; left:1rem; right:1rem;"><h2 style="font-size:1.5rem; font-weight:700; color:white;">${props.title}</h2>${props.author ? `<p style="font-size:0.75rem; color:white; margin-top:0.5rem; font-family: Arial, sans-serif;">Autor: ${props.author}</p>` : ''}${props.section ? `<p style="font-size:0.75rem; color:white; font-family: Arial, sans-serif;">Sección: ${props.section}</p>` : ''}</div></div>`,
  "Tarjeta": (props) => `<div class="bg-white border border-gray-200 rounded-lg p-6 shadow-sm"><h3 class="text-xl font-semibold mb-2">${props.title}</h3><p class="text-gray-600">${props.content}</p>${props.author ? `<p class="text-xs text-gray-500 mt-3" style="font-family: Arial, sans-serif;">Autor: ${props.author}</p>` : ''}${props.section ? `<p class="text-xs text-gray-500" style="font-family: Arial, sans-serif;">Sección: ${props.section}</p>` : ''}</div>`,
  "Imagen": (props) => `<div class="bg-gray-200 rounded-lg p-8 text-center"><img src="${props.src}" alt="${props.alt}" class="w-full rounded" />${props.author ? `<p class="text-xs text-gray-600 mt-2" style="font-family: Arial, sans-serif;">Autor: ${props.author}</p>` : ''}${props.section ? `<p class="text-xs text-gray-600" style="font-family: Arial, sans-serif;">Sección: ${props.section}</p>` : ''}</div>`,
  "Call to Action": (props) => `<div class="bg-blue-50 border-l-4 border-blue-500 p-6 rounded"><h3 class="text-xl font-bold text-blue-900 mb-2">${props.title}</h3><a href="${props.buttonLink}" class="inline-block bg-blue-600 text-white px-6 py-2 rounded-md">${props.buttonText}</a>${props.author ? `<p class="text-xs text-gray-600 mt-3" style="font-family: Arial, sans-serif;">Autor: ${props.author}</p>` : ''}${props.section ? `<p class="text-xs text-gray-600" style="font-family: Arial, sans-serif;">Sección: ${props.section}</p>` : ''}</div>`,
  "Listado": (props) => {
    const items = props.items || [];
    const listItems = items.map(item => `<li class="flex items-start gap-2"><span class="text-blue-600 mt-1">${props.listType === 'ol' ? '' : '•'}</span><span class="text-gray-700">${item.text || ''}</span></li>`).join('');
    return `<div class="bg-white rounded-lg p-4"><h3 class="text-lg font-bold mb-3">${props.title}</h3><${props.listType} class="space-y-2 ${props.listType === 'ol' ? 'list-decimal list-inside' : ''}">${listItems}</${props.listType}>${props.author ? `<p class="text-xs text-gray-500 mt-3" style="font-family: Arial, sans-serif;">Autor: ${props.author}</p>` : ''}${props.section ? `<p class="text-xs text-gray-500" style="font-family: Arial, sans-serif;">Sección: ${props.section}</p>` : ''}</div>`;
  },
  "Slider de Logos": (props) => {
    const slides = props.slides || [];
    const size = props.imageSize || '48';
    const items = slides.map(s => s.url
      ? `<a href="${s.link || '#'}" style="flex-shrink:0; display:block;"><img src="${s.url}" alt="${s.alt || ''}" style="width:${size}px; height:${size}px; object-fit:contain; border-radius:4px; background:#fff;" /></a>`
      : `<div style="flex-shrink:0; width:${size}px; height:${size}px; background:#d1d5db; border-radius:4px; display:flex; align-items:center; justify-content:center; font-size:20px;">🏷️</div>`
    ).join('');
    return `<div style="width:100%; overflow-x:auto; background:#f3f4f6; border-radius:8px; padding:8px 0;">${props.title ? `<p style="font-size:0.75rem; font-weight:600; color:#374151; padding:0 8px 4px; font-family:Arial,sans-serif;">${props.title}</p>` : ''}<div style="display:flex; gap:8px; padding:0 8px;">${items}</div></div>`;
  },
  "Anuncio": (props) => {
    const cfg = props.adConfig || {};
    return `<div style="background:#fef9c3; border:2px dashed #ca8a04; border-radius:8px; display:flex; align-items:center; justify-content:center; width:100%; height:${cfg.height || 90}px; max-width:${cfg.width || 728}px; margin:0 auto;"><div style="text-align:center;"><p style="font-size:11px; color:#92400e; font-weight:600; font-family:Arial,sans-serif;">📢 AD — ${cfg.target || 'Sin configurar'}</p><p style="font-size:10px; color:#a16207; font-family:Arial,sans-serif;">${cfg.width || 728}×${cfg.height || 90}</p></div></div>`;
  },
};

export default function ModuleSelector({ isOpen, onClose, onSelect }) {
  if (!isOpen) return null;

  const handleSelect = (module) => {
    const moduleData = {
      ...module,
      content: module.template ? module.template(Object.fromEntries(
        Object.entries(module.properties).map(([key, prop]) => [key, prop.value])
      )) : module.content,
    };
    onSelect(moduleData);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0"
        style={{ background: 'rgba(0,0,0,0.5)' }}
        onClick={onClose}
      />
      <div className="relative bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[80vh] overflow-hidden">
          <div className="p-6 border-b border-gray-200 flex justify-between items-center">
            <h3 className="text-xl font-bold text-gray-800">Selecciona un Módulo</h3>
            <button
              onClick={onClose}
              className="text-gray-500 hover:text-gray-700 text-2xl"
            >
              ×
            </button>
          </div>

          <div className="p-6 overflow-y-auto max-h-[calc(80vh-80px)] grid grid-cols-1 md:grid-cols-2 gap-4">
            {AVAILABLE_MODULES.map((module) => (
              <div
                key={module.id}
                onClick={() => handleSelect(module)}
                className={`text-left bg-white border-2 rounded-lg p-4 hover:shadow-md transition-all cursor-pointer ${
                  module.isAd ? 'border-yellow-400 hover:border-yellow-500' : 'border-gray-200 hover:border-blue-500'
                }`}
              >
                <div className="flex items-center gap-2 mb-3">
                  <h4 className="font-semibold text-gray-800">{module.name}</h4>
                  {module.isAd && (
                    <span className="bg-yellow-400 text-yellow-900 text-xs font-bold px-1.5 py-0.5 rounded">AD</span>
                  )}
                </div>
                <div className="pointer-events-none scale-90 origin-top-left">
                  {module.preview}
                </div>
              </div>
            ))}
          </div>
      </div>
    </div>
  );
}
