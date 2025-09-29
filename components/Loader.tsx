
import React from 'react';

interface LoaderProps {
  message: string;
}

export function Loader({ message }: LoaderProps) {
  return (
    <div className="fixed inset-0 bg-gray-900 bg-opacity-80 flex flex-col justify-center items-center z-50 backdrop-blur-sm">
      <div className="w-16 h-16 border-4 border-dashed rounded-full animate-spin border-indigo-400"></div>
      <p className="mt-4 text-lg text-white">{message || 'Processing...'}</p>
    </div>
  );
}
