"use client";
import { useState, useRef, useEffect, useCallback } from "react";

export default function ImageCropper({ isOpen, onClose, onCrop, imageUrl, cropWidth = 400, cropHeight = 400, cropWidthMobile = null, cropHeightMobile = null }) {
  const [imagePosDesktop, setImagePosDesktop] = useState({ x: 0, y: 0 });
  const [imagePosMobile, setImagePosMobile] = useState({ x: 0, y: 0 });
  const [zoomDesktop, setZoomDesktop] = useState(1);
  const [zoomMobile, setZoomMobile] = useState(1);
  const [minZoomDesktop, setMinZoomDesktop] = useState(1);
  const [minZoomMobile, setMinZoomMobile] = useState(1);
  const [isDraggingDesktop, setIsDraggingDesktop] = useState(false);
  const [isDraggingMobile, setIsDraggingMobile] = useState(false);
  const [dragStartDesktop, setDragStartDesktop] = useState({ x: 0, y: 0 });
  const [dragStartMobile, setDragStartMobile] = useState({ x: 0, y: 0 });
  const [imageScale, setImageScale] = useState(1);
  const desktopContainerRef = useRef(null);
  const mobileContainerRef = useRef(null);
  const canvasRefDesktop = useRef(null);
  const canvasRefMobile = useRef(null);
  const imageRef = useRef(null);
  
  const hasMobileCrop = cropWidthMobile && cropHeightMobile;

  useEffect(() => {
    if (isOpen && imageUrl) {
      loadImage();
    }
  }, [isOpen, imageUrl, cropWidth, cropHeight, cropWidthMobile, cropHeightMobile]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (desktopContainerRef.current && !desktopContainerRef.current.contains(e.target) &&
          (!hasMobileCrop || (mobileContainerRef.current && !mobileContainerRef.current.contains(e.target)))) {
        handleCrop();
      }
    };
    
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [isOpen, imagePosDesktop, imagePosMobile, zoomDesktop, zoomMobile]);

  const loadImage = () => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    
    // Usar proxy para imágenes externas
    const isExternalImage = imageUrl.startsWith('http://') || imageUrl.startsWith('https://');
    const proxiedUrl = isExternalImage ? `/api/proxy-image?url=${encodeURIComponent(imageUrl)}` : imageUrl;
    
    img.src = proxiedUrl;
    img.onload = () => {
      imageRef.current = img;
      
      const canvasDesktop = canvasRefDesktop.current;
      const scaleX = canvasDesktop.width / img.width;
      const scaleY = canvasDesktop.height / img.height;
      const scale = Math.min(scaleX, scaleY);
      setImageScale(scale);
      
      const scaledWidth = img.width * scale;
      const scaledHeight = img.height * scale;
      
      const minZoomXDesktop = cropWidth / scaledWidth;
      const minZoomYDesktop = cropHeight / scaledHeight;
      const calculatedMinZoomDesktop = Math.max(minZoomXDesktop, minZoomYDesktop, 1);
      setMinZoomDesktop(calculatedMinZoomDesktop);
      setZoomDesktop(calculatedMinZoomDesktop);
      
      const finalScaleDesktop = scale * calculatedMinZoomDesktop;
      const finalWidthDesktop = img.width * finalScaleDesktop;
      const finalHeightDesktop = img.height * finalScaleDesktop;
      setImagePosDesktop({
        x: (canvasDesktop.width - finalWidthDesktop) / 2,
        y: (canvasDesktop.height - finalHeightDesktop) / 2
      });
      
      if (hasMobileCrop) {
        const minZoomXMobile = cropWidthMobile / scaledWidth;
        const minZoomYMobile = cropHeightMobile / scaledHeight;
        const calculatedMinZoomMobile = Math.max(minZoomXMobile, minZoomYMobile, 1);
        setMinZoomMobile(calculatedMinZoomMobile);
        setZoomMobile(calculatedMinZoomMobile);
        
        const finalScaleMobile = scale * calculatedMinZoomMobile;
        const finalWidthMobile = img.width * finalScaleMobile;
        const finalHeightMobile = img.height * finalScaleMobile;
        setImagePosMobile({
          x: (canvasDesktop.width - finalWidthMobile) / 2,
          y: (canvasDesktop.height - finalHeightMobile) / 2
        });
      }
      
      drawCanvas();
    };
  };

  const drawCanvas = () => {
    const img = imageRef.current;
    if (!img) return;

    const canvasDesktop = canvasRefDesktop.current;
    if (canvasDesktop) {
      const ctx = canvasDesktop.getContext('2d');
      ctx.clearRect(0, 0, canvasDesktop.width, canvasDesktop.height);
      
      const finalScale = imageScale * zoomDesktop;
      const scaledWidth = img.width * finalScale;
      const scaledHeight = img.height * finalScale;
      
      ctx.drawImage(img, imagePosDesktop.x, imagePosDesktop.y, scaledWidth, scaledHeight);
      
      ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
      ctx.fillRect(0, 0, canvasDesktop.width, canvasDesktop.height);
      
      ctx.clearRect(0, 0, cropWidth, cropHeight);
      ctx.drawImage(img, imagePosDesktop.x, imagePosDesktop.y, scaledWidth, scaledHeight);
      
      ctx.strokeStyle = '#3b82f6';
      ctx.lineWidth = 3;
      ctx.strokeRect(0, 0, cropWidth, cropHeight);
    }

    if (hasMobileCrop) {
      const canvasMobile = canvasRefMobile.current;
      if (canvasMobile) {
        const ctx = canvasMobile.getContext('2d');
        ctx.clearRect(0, 0, canvasMobile.width, canvasMobile.height);
        
        const finalScale = imageScale * zoomMobile;
        const scaledWidth = img.width * finalScale;
        const scaledHeight = img.height * finalScale;
        
        ctx.drawImage(img, imagePosMobile.x, imagePosMobile.y, scaledWidth, scaledHeight);
        
        ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
        ctx.fillRect(0, 0, canvasMobile.width, canvasMobile.height);
        
        ctx.clearRect(0, 0, cropWidthMobile, cropHeightMobile);
        ctx.drawImage(img, imagePosMobile.x, imagePosMobile.y, scaledWidth, scaledHeight);
        
        ctx.strokeStyle = '#3b82f6';
        ctx.lineWidth = 3;
        ctx.strokeRect(0, 0, cropWidthMobile, cropHeightMobile);
      }
    }
  };

  useEffect(() => {
    if (imageRef.current) {
      drawCanvas();
    }
  }, [imagePosDesktop, imagePosMobile, zoomDesktop, zoomMobile]);

  const handleMouseDownDesktop = (e) => {
    e.preventDefault();
    const canvas = canvasRefDesktop.current;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    setIsDraggingDesktop(true);
    setDragStartDesktop({ x: x - imagePosDesktop.x, y: y - imagePosDesktop.y });
  };

  const handleMouseMoveDesktop = (e) => {
    if (!isDraggingDesktop || !imageRef.current) return;
    e.preventDefault();
    
    const canvas = canvasRefDesktop.current;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left - dragStartDesktop.x;
    const y = e.clientY - rect.top - dragStartDesktop.y;
    
    const finalScale = imageScale * zoomDesktop;
    const scaledWidth = imageRef.current.width * finalScale;
    const scaledHeight = imageRef.current.height * finalScale;
    
    const minX = cropWidth - scaledWidth;
    const maxX = 0;
    const minY = cropHeight - scaledHeight;
    const maxY = 0;
    
    setImagePosDesktop({
      x: Math.max(minX, Math.min(x, maxX)),
      y: Math.max(minY, Math.min(y, maxY))
    });
  };

  const handleMouseUpDesktop = () => {
    setIsDraggingDesktop(false);
  };

  const handleMouseDownMobile = (e) => {
    e.preventDefault();
    const canvas = canvasRefMobile.current;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    setIsDraggingMobile(true);
    setDragStartMobile({ x: x - imagePosMobile.x, y: y - imagePosMobile.y });
  };

  const handleMouseMoveMobile = (e) => {
    if (!isDraggingMobile || !imageRef.current) return;
    e.preventDefault();
    
    const canvas = canvasRefMobile.current;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left - dragStartMobile.x;
    const y = e.clientY - rect.top - dragStartMobile.y;
    
    const finalScale = imageScale * zoomMobile;
    const scaledWidth = imageRef.current.width * finalScale;
    const scaledHeight = imageRef.current.height * finalScale;
    
    const minX = cropWidthMobile - scaledWidth;
    const maxX = 0;
    const minY = cropHeightMobile - scaledHeight;
    const maxY = 0;
    
    setImagePosMobile({
      x: Math.max(minX, Math.min(x, maxX)),
      y: Math.max(minY, Math.min(y, maxY))
    });
  };

  const handleMouseUpMobile = () => {
    setIsDraggingMobile(false);
  };

  useEffect(() => {
    if (isDraggingDesktop) {
      window.addEventListener('mousemove', handleMouseMoveDesktop);
      window.addEventListener('mouseup', handleMouseUpDesktop);
      return () => {
        window.removeEventListener('mousemove', handleMouseMoveDesktop);
        window.removeEventListener('mouseup', handleMouseUpDesktop);
      };
    }
  }, [isDraggingDesktop, dragStartDesktop, zoomDesktop, imagePosDesktop]);

  useEffect(() => {
    if (isDraggingMobile) {
      window.addEventListener('mousemove', handleMouseMoveMobile);
      window.addEventListener('mouseup', handleMouseUpMobile);
      return () => {
        window.removeEventListener('mousemove', handleMouseMoveMobile);
        window.removeEventListener('mouseup', handleMouseUpMobile);
      };
    }
  }, [isDraggingMobile, dragStartMobile, zoomMobile, imagePosMobile]);

  const handleWheelDesktop = useCallback((e) => {
    if (!imageRef.current) return;
    e.preventDefault();
    const delta = e.deltaY > 0 ? -0.1 : 0.1;
    const newZoom = Math.max(minZoomDesktop, Math.min(3, zoomDesktop + delta));
    
    const finalScale = imageScale * zoomDesktop;
    const scaledWidth = imageRef.current.width * finalScale;
    const scaledHeight = imageRef.current.height * finalScale;
    const centerX = imagePosDesktop.x + scaledWidth / 2;
    const centerY = imagePosDesktop.y + scaledHeight / 2;
    
    const newFinalScale = imageScale * newZoom;
    const newScaledWidth = imageRef.current.width * newFinalScale;
    const newScaledHeight = imageRef.current.height * newFinalScale;
    
    const newX = centerX - newScaledWidth / 2;
    const newY = centerY - newScaledHeight / 2;
    
    const minX = cropWidth - newScaledWidth;
    const maxX = 0;
    const minY = cropHeight - newScaledHeight;
    const maxY = 0;
    
    setZoomDesktop(newZoom);
    setImagePosDesktop({
      x: Math.max(minX, Math.min(newX, maxX)),
      y: Math.max(minY, Math.min(newY, maxY))
    });
  }, [minZoomDesktop, zoomDesktop, imageScale, imagePosDesktop, cropWidth, cropHeight]);

  const handleWheelMobile = useCallback((e) => {
    if (!imageRef.current) return;
    e.preventDefault();
    const delta = e.deltaY > 0 ? -0.1 : 0.1;
    const newZoom = Math.max(minZoomMobile, Math.min(3, zoomMobile + delta));
    
    const finalScale = imageScale * zoomMobile;
    const scaledWidth = imageRef.current.width * finalScale;
    const scaledHeight = imageRef.current.height * finalScale;
    const centerX = imagePosMobile.x + scaledWidth / 2;
    const centerY = imagePosMobile.y + scaledHeight / 2;
    
    const newFinalScale = imageScale * newZoom;
    const newScaledWidth = imageRef.current.width * newFinalScale;
    const newScaledHeight = imageRef.current.height * newFinalScale;
    
    const newX = centerX - newScaledWidth / 2;
    const newY = centerY - newScaledHeight / 2;
    
    const minX = cropWidthMobile - newScaledWidth;
    const maxX = 0;
    const minY = cropHeightMobile - newScaledHeight;
    const maxY = 0;
    
    setZoomMobile(newZoom);
    setImagePosMobile({
      x: Math.max(minX, Math.min(newX, maxX)),
      y: Math.max(minY, Math.min(newY, maxY))
    });
  }, [minZoomMobile, zoomMobile, imageScale, imagePosMobile, cropWidthMobile, cropHeightMobile]);

  useEffect(() => {
    const canvasDesktop = canvasRefDesktop.current;
    const canvasMobile = canvasRefMobile.current;
    if (canvasDesktop) canvasDesktop.addEventListener('wheel', handleWheelDesktop, { passive: false });
    if (canvasMobile) canvasMobile.addEventListener('wheel', handleWheelMobile, { passive: false });
    return () => {
      if (canvasDesktop) canvasDesktop.removeEventListener('wheel', handleWheelDesktop);
      if (canvasMobile) canvasMobile.removeEventListener('wheel', handleWheelMobile);
    };
  }, [handleWheelDesktop, handleWheelMobile]);

  const handleCrop = async () => {
    const createCrop = (width, height, pos, zoomLevel, outputWidth, outputHeight) => {
      return new Promise((resolve) => {
        const cropCanvas = document.createElement('canvas');
        const ctx = cropCanvas.getContext('2d');
        const img = imageRef.current;
        
        cropCanvas.width = width;
        cropCanvas.height = height;
        
        const finalScale = imageScale * zoomLevel;
        const srcX = -pos.x / finalScale;
        const srcY = -pos.y / finalScale;
        const srcWidth = width / finalScale;
        const srcHeight = height / finalScale;
        
        ctx.drawImage(img,
          srcX, srcY, srcWidth, srcHeight,
          0, 0, width, height
        );
        
        const url = cropCanvas.toDataURL('image/png');
        cropCanvas.toBlob((blob) => {
          resolve({ 
            url, 
            blob,
            cropData: {
              x: Math.round(srcX),
              y: Math.round(srcY),
              width: Math.round(srcWidth),
              height: Math.round(srcHeight),
              zoom: zoomLevel
            },
            apiData: {
              cropX: Math.round(srcX),
              cropY: Math.round(srcY),
              cropWidth: Math.round(srcWidth),
              cropHeight: Math.round(srcHeight),
              outputWidth: outputWidth,
              outputHeight: outputHeight,
              zoom: zoomLevel
            },
            thumborData: {
              left: Math.round(srcX),
              top: Math.round(srcY),
              right: Math.round(srcX + srcWidth),
              bottom: Math.round(srcY + srcHeight),
              width: outputWidth,
              height: outputHeight
            }
          });
        }, 'image/png');
      });
    };
    
    const desktopCrop = await createCrop(cropWidth, cropHeight, imagePosDesktop, zoomDesktop, cropWidth, cropHeight);
    
    if (hasMobileCrop) {
      const mobileCrop = await createCrop(cropWidthMobile, cropHeightMobile, imagePosMobile, zoomMobile, cropWidthMobile, cropHeightMobile);
      onCrop({ 
        url: desktopCrop.url, 
        blob: desktopCrop.blob,
        cropData: desktopCrop.cropData,
        urlMobile: mobileCrop.url,
        blobMobile: mobileCrop.blob,
        cropDataMobile: mobileCrop.cropData,
        apiPayload: {
          originalImageUrl: imageUrl,
          desktop: desktopCrop.apiData,
          mobile: mobileCrop.apiData
        },
        thumborData: {
          originalImageUrl: imageUrl,
          desktop: desktopCrop.thumborData,
          mobile: mobileCrop.thumborData
        }
      });
    } else {
      onCrop({
        ...desktopCrop,
        apiPayload: {
          originalImageUrl: imageUrl,
          desktop: desktopCrop.apiData
        },
        thumborData: {
          originalImageUrl: imageUrl,
          desktop: desktopCrop.thumborData
        }
      });
    }
    
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center gap-8 p-4">
      <div className="absolute inset-0" style={{ background: 'rgba(0,0,0,0.5)' }} />
      <div ref={desktopContainerRef} className="relative bg-white rounded-lg shadow-xl p-4 pointer-events-auto">
          <p className="text-sm font-medium text-gray-700 mb-2 text-center">🖥️ Desktop ({cropWidth}x{cropHeight})</p>
          <div className="border-2 border-gray-300 rounded-lg overflow-hidden bg-gray-100">
            <canvas
              ref={canvasRefDesktop}
              width={cropWidth}
              height={cropHeight}
              onMouseDown={handleMouseDownDesktop}
              className="cursor-move"
            />
          </div>
          <p className="text-xs text-gray-500 mt-2 text-center">Arrastra | Rueda zoom</p>
        </div>

        {hasMobileCrop && (
          <div ref={mobileContainerRef} className="relative bg-white rounded-lg shadow-xl p-4 pointer-events-auto">
            <p className="text-sm font-medium text-gray-700 mb-2 text-center">📱 Móvil ({cropWidthMobile}x{cropHeightMobile})</p>
            <div className="border-2 border-gray-300 rounded-lg overflow-hidden bg-gray-100">
              <canvas
                ref={canvasRefMobile}
                width={cropWidthMobile}
                height={cropHeightMobile}
                onMouseDown={handleMouseDownMobile}
                className="cursor-move"
              />
            </div>
            <p className="text-xs text-gray-500 mt-2 text-center">Arrastra | Rueda zoom</p>
          </div>
        )}
      </div>
    
  );
}

export async function uploadCroppedImage(blob, filename = 'cropped-image.png') {
  return new Promise((resolve) => {
    setTimeout(() => {
      const url = URL.createObjectURL(blob);
      resolve({ success: true, url });
    }, 500);
  });
}
