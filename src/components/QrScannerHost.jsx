import React, { Suspense, lazy, useEffect, useState } from 'react';

const QrScannerModal = lazy(() => import('./QrScannerModal'));

/**
 * Keeps the scanner modal (camera handling, decoder) out of the initial
 * bundle. It loads the first time something calls openQrScanner().
 */
function QrScannerHost() {
  const [requested, setRequested] = useState(false);

  useEffect(() => {
    const handleOpen = () => setRequested(true);
    window.addEventListener('open-qr-scanner', handleOpen);
    return () => window.removeEventListener('open-qr-scanner', handleOpen);
  }, []);

  if (!requested) return null;
  return (
    <Suspense fallback={null}>
      <QrScannerModal defaultOpen />
    </Suspense>
  );
}

export default QrScannerHost;
