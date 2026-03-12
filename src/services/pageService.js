// Servicio para guardar y cargar páginas
// TODO: Reemplazar simulación con API real

/**
 * Carga una página desde el archivo JSON local (simula API)
 * @returns {Promise<Object>} {success: boolean, page: Object} o {success: false, error: string}
 * TODO: Cambiar a fetch('/api/page') cuando API esté lista
 */
export async function loadPageFromJSON() {
  try {
    const response = await fetch('/api/page');
    if (!response.ok) throw new Error('Error cargando datos');
    const data = await response.json();
    return { success: true, page: data };
  } catch (error) {
    console.error('Error cargando desde API:', error);
    return { success: false, error: error.message };
  }
}

/**
 * Guarda una página en el servidor (simula con API local)
 * @param {Object} pageData - Datos de la página
 * @param {string} pageData.id - ID único de la página
 * @param {string} pageData.title - Título de la página
 * @param {Array} pageData.modules - Módulos de la página
 * @returns {Promise<Object>} {success: boolean, page: Object} o {success: false, error: string}
 * TODO: Cambiar URL cuando API real esté lista
 */
export async function savePage(pageData) {
  try {
    const response = await fetch('/api/page', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(pageData)
    });
    
    if (!response.ok) throw new Error('Error guardando datos');
    const result = await response.json();
    return result;
  } catch (error) {
    console.error('Error guardando página:', error);
    return { success: false, error: error.message };
  }
}

export async function loadPages() {
  try {
    // Simular llamada a API
    // const response = await fetch('/api/pages');
    // return response.json();

    // Simulación: cargar de localStorage
    const pages = JSON.parse(localStorage.getItem('pages') || '[]');
    return { success: true, pages };
  } catch (error) {
    console.error('Error cargando páginas:', error);
    return { success: false, error: error.message };
  }
}

/**
 * Carga una página específica por ID desde localStorage
 * @param {string} pageId - ID de la página
 * @returns {Promise<Object>} {success: boolean, page: Object}
 * TODO: Implementar cuando se necesite cargar páginas específicas
 */
export async function loadPage(pageId) {
  try {
    const pages = JSON.parse(localStorage.getItem('pages') || '[]');
    const page = pages.find(p => p.id === pageId);
    return { success: true, page };
  } catch (error) {
    console.error('Error cargando página:', error);
    return { success: false, error: error.message };
  }
}
