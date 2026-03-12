/**
 * Utilidades para generar URLs de Thumbor desde datos de recorte
 */

/**
 * Genera URL de Thumbor desde cropData
 * @param {string} imageUrl - URL de la imagen original
 * @param {Object} cropData - Datos de recorte {x, y, width, height, zoom}
 * @param {number} outputWidth - Ancho de salida deseado
 * @param {number} outputHeight - Alto de salida deseado
 * @param {string} thumborServer - URL del servidor Thumbor
 * @returns {string} URL de Thumbor
 */
export function generateThumborUrl(imageUrl, cropData, outputWidth, outputHeight, thumborServer = 'http://thumbor-server.com') {
  if (!cropData) return imageUrl;
  
  const { x, y, width, height } = cropData;
  
  // Formato Thumbor: /crop/{left}x{top}:{right}x{bottom}/WIDTHxHEIGHT/image-url
  const left = Math.round(x);
  const top = Math.round(y);
  const right = Math.round(x + width);
  const bottom = Math.round(y + height);
  
  const thumborUrl = `${thumborServer}/unsafe/crop/${left}x${top}:${right}x${bottom}/${outputWidth}x${outputHeight}/${encodeURIComponent(imageUrl)}`;
  
  return thumborUrl;
}

/**
 * Convierte cropData a formato para API
 * @param {Object} property - Propiedad de imagen con cropData
 * @returns {Object} Datos formateados para API
 */
export function formatCropDataForAPI(property) {
  const result = {
    originalUrl: property.originalUrl,
    desktop: null,
    mobile: null
  };
  
  // Desktop crop
  if (property.cropData) {
    result.desktop = {
      // Coordenadas del recorte en la imagen original
      x: Math.round(property.cropData.x),
      y: Math.round(property.cropData.y),
      width: Math.round(property.cropData.width),
      height: Math.round(property.cropData.height),
      
      // Dimensiones de salida
      outputWidth: property.cropWidth || 800,
      outputHeight: property.cropHeight || 400,
      
      // Zoom aplicado (opcional, para referencia)
      zoom: property.cropData.zoom,
      
      // Formato Thumbor
      thumbor: {
        left: Math.round(property.cropData.x),
        top: Math.round(property.cropData.y),
        right: Math.round(property.cropData.x + property.cropData.width),
        bottom: Math.round(property.cropData.y + property.cropData.height)
      }
    };
  }
  
  // Mobile crop (si existe)
  if (property.cropDataMobile) {
    result.mobile = {
      x: Math.round(property.cropDataMobile.x),
      y: Math.round(property.cropDataMobile.y),
      width: Math.round(property.cropDataMobile.width),
      height: Math.round(property.cropDataMobile.height),
      
      outputWidth: property.cropWidthMobile || 400,
      outputHeight: property.cropHeightMobile || 600,
      
      zoom: property.cropDataMobile.zoom,
      
      thumbor: {
        left: Math.round(property.cropDataMobile.x),
        top: Math.round(property.cropDataMobile.y),
        right: Math.round(property.cropDataMobile.x + property.cropDataMobile.width),
        bottom: Math.round(property.cropDataMobile.y + property.cropDataMobile.height)
      }
    };
  }
  
  return result;
}

/**
 * Ejemplo de uso con los datos del JSON
 */
export function exampleUsage() {
  const property = {
    originalUrl: "https://w.wallhaven.cc/full/e8/wallhaven-e83pdl.jpg",
    cropWidth: 800,
    cropHeight: 400,
    cropData: {
      x: 533,
      y: 327,
      width: 853,
      height: 427,
      zoom: 3
    },
    cropWidthMobile: 400,
    cropHeightMobile: 600,
    cropDataMobile: {
      x: 747,
      y: 220,
      width: 427,
      height: 640,
      zoom: 3
    }
  };
  
  const apiData = formatCropDataForAPI(property);
  console.log('Datos para API:', JSON.stringify(apiData, null, 2));
  
  // Generar URLs de Thumbor
  const desktopUrl = generateThumborUrl(
    property.originalUrl,
    property.cropData,
    property.cropWidth,
    property.cropHeight
  );
  
  const mobileUrl = generateThumborUrl(
    property.originalUrl,
    property.cropDataMobile,
    property.cropWidthMobile,
    property.cropHeightMobile
  );
  
  console.log('Desktop Thumbor URL:', desktopUrl);
  console.log('Mobile Thumbor URL:', mobileUrl);
}
