import { computeLetterboxCropBounds } from './portfolioLogic';

function loadImageElement(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    if (!src.startsWith('data:') && !src.startsWith('/')) {
      img.crossOrigin = 'anonymous';
    }
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('Failed to load image for framing'));
    img.src = src;
  });
}

export async function trimLetterboxFromImageSrc(
  src: string
): Promise<string | null> {
  if (!src) return null;

  try {
    const img = await loadImageElement(src);
    const natW = img.naturalWidth;
    const natH = img.naturalHeight;
    if (natW < 16 || natH < 16) return null;

    // Inspect at downscaled resolution for fast pixel scanning
    const maxSampleDim = 360;
    const scale = Math.min(1, maxSampleDim / Math.max(natW, natH));
    const sampleW = Math.max(16, Math.round(natW * scale));
    const sampleH = Math.max(16, Math.round(natH * scale));

    const inspectCanvas = document.createElement('canvas');
    inspectCanvas.width = sampleW;
    inspectCanvas.height = sampleH;
    const inspectCtx = inspectCanvas.getContext('2d', {
      willReadFrequently: true,
    });
    if (!inspectCtx) return null;

    inspectCtx.drawImage(img, 0, 0, sampleW, sampleH);
    const imageData = inspectCtx.getImageData(0, 0, sampleW, sampleH);
    const sampleCrop = computeLetterboxCropBounds(
      imageData.data,
      sampleW,
      sampleH
    );

    if (!sampleCrop) {
      return null;
    }

    const cropX = Math.max(0, Math.round((sampleCrop.x / sampleW) * natW));
    const cropY = Math.max(0, Math.round((sampleCrop.y / sampleH) * natH));
    const cropW = Math.min(
      natW - cropX,
      Math.max(16, Math.round((sampleCrop.width / sampleW) * natW))
    );
    const cropH = Math.min(
      natH - cropY,
      Math.max(16, Math.round((sampleCrop.height / sampleH) * natH))
    );

    const maxOutputDim = 1080;
    const outScale = Math.min(1, maxOutputDim / Math.max(cropW, cropH));
    const outW = Math.max(16, Math.round(cropW * outScale));
    const outH = Math.max(16, Math.round(cropH * outScale));

    const outCanvas = document.createElement('canvas');
    outCanvas.width = outW;
    outCanvas.height = outH;
    const outCtx = outCanvas.getContext('2d');
    if (!outCtx) return null;

    outCtx.drawImage(img, cropX, cropY, cropW, cropH, 0, 0, outW, outH);
    return outCanvas.toDataURL('image/jpeg', 0.92);
  } catch {
    // Gracefully skip if external CORS prevents canvas pixel access
    return null;
  }
}

export async function readAndTrimUploadedPhoto(file: File): Promise<string> {
  const rawDataUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result);
      } else {
        reject(new Error('Could not read uploaded file'));
      }
    };
    reader.onerror = () => reject(new Error('Failed to read uploaded file'));
    reader.readAsDataURL(file);
  });

  const trimmed = await trimLetterboxFromImageSrc(rawDataUrl);
  return trimmed ?? rawDataUrl;
}
