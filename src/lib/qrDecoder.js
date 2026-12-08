/**
 * QR decoding that works in every browser.
 *
 * Uses the native BarcodeDetector where it exists (Safari, Chrome on macOS,
 * Android and ChromeOS). Elsewhere (Chrome on Windows and Linux, Firefox)
 * it falls back to jsQR, loaded on demand so it costs nothing until needed.
 */

let nativeDetectorPromise = null;

async function getNativeDetector() {
  if (typeof window === 'undefined' || !('BarcodeDetector' in window)) return null;
  if (!nativeDetectorPromise) {
    nativeDetectorPromise = (async () => {
      try {
        const formats = await window.BarcodeDetector.getSupportedFormats?.();
        if (formats && !formats.includes('qr_code')) return null;
        return new window.BarcodeDetector({ formats: ['qr_code'] });
      } catch {
        return null;
      }
    })();
  }
  return nativeDetectorPromise;
}

let canvas = null;

/** Draw an image or video frame to a canvas (downscaled to max 1280px). */
function toImageData(source) {
  const width = source.videoWidth || source.naturalWidth || source.width;
  const height = source.videoHeight || source.naturalHeight || source.height;
  if (!width || !height) return null;
  const scale = Math.min(1, 1280 / Math.max(width, height));
  canvas = canvas || document.createElement('canvas');
  canvas.width = Math.round(width * scale);
  canvas.height = Math.round(height * scale);
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  ctx.drawImage(source, 0, 0, canvas.width, canvas.height);
  return ctx.getImageData(0, 0, canvas.width, canvas.height);
}

/**
 * Decode the first QR code in an <img>, <video> or <canvas>.
 * Resolves to the text, or null when no code is found.
 */
export async function decodeQr(source) {
  const native = await getNativeDetector();
  if (native) {
    try {
      const codes = await native.detect(source);
      if (codes[0]?.rawValue) return codes[0].rawValue;
      // Fall through: jsQR sometimes reads codes the native detector misses.
    } catch {
      // Fall through to jsQR
    }
  }
  const imageData = toImageData(source);
  if (!imageData) return null;
  const { default: jsQR } = await import('jsqr');
  const result = jsQR(imageData.data, imageData.width, imageData.height, { inversionAttempts: 'attemptBoth' });
  return result?.data || null;
}

/** Load an image file (from an <input type=file>) into an <img>. */
export function loadImageFile(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = reject;
    reader.onload = () => {
      const img = new Image();
      img.onload = () => resolve({ img, dataUrl: reader.result });
      img.onerror = reject;
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}
