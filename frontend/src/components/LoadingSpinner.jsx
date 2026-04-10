import React from 'react';
import { ClipLoader } from 'react-spinners';

const LoadingSpinner = () => {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-white bg-opacity-75 z-50">
      <div role="status" aria-label="Loading" className="text-center">
        <ClipLoader color="#3b82f6" size={50} />
        <p className="mt-3 text-gray-600 font-medium">Memuat...</p>
      </div>
    </div>
  );
};

export default LoadingSpinner;