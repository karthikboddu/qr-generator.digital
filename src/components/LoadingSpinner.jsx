import React from 'react';

function LoadingSpinner() {
  return (
    <div className="flex min-h-[60vh] flex-1 items-center justify-center" role="status" aria-label="Loading">
      <div className="h-5 w-5 animate-spin rounded-full border-2 border-line border-t-fg" />
    </div>
  );
}

export default LoadingSpinner;
