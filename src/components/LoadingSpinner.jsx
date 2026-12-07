import React from 'react';

function LoadingSpinner() {
  return (
    <div className="min-h-screen bg-[#FAFAFA] dark:bg-[#09090B] flex items-center justify-center">
      <div className="w-9 h-9 border-2 border-[#09090B] dark:border-[#FAFAFA] border-t-transparent rounded-full animate-spin" />
    </div>
  );
}

export default LoadingSpinner;
