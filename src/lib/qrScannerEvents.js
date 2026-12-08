/** Opens the global QR scanner modal (loaded on first use by QrScannerHost). */
export function openQrScanner() {
  window.dispatchEvent(new CustomEvent('open-qr-scanner'));
}
