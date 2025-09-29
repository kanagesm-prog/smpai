
import React from 'react';
import type { Poster } from '../types';

interface PosterCardProps {
  poster: Poster;
}

const DownloadIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
    </svg>
);

export function PosterCard({ poster }: PosterCardProps) {
    const handleDownload = () => {
        const link = document.createElement('a');
        link.href = poster.imageUrl;
        link.download = `${poster.text.slice(0, 30).replace(/\s/g, '_')}.png`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

  return (
    <div className="bg-gray-800 rounded-lg overflow-hidden shadow-lg border border-gray-700 hover:border-indigo-500 transition-all duration-300 transform hover:-translate-y-2">
      <div className="aspect-w-3 aspect-h-4">
        <img src={poster.imageUrl} alt={poster.text} className="object-cover w-full h-full" />
      </div>
      <div className="p-4">
        <p className="text-gray-300 text-sm mb-4 h-16 overflow-y-auto">{poster.text}</p>
        <button
          onClick={handleDownload}
          className="w-full flex items-center justify-center px-4 py-2 bg-indigo-600 text-white font-semibold rounded-md hover:bg-indigo-500 transition-colors duration-300"
        >
          <DownloadIcon />
          Download
        </button>
      </div>
    </div>
  );
}
