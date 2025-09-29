import React from 'react';

export function Logo() {
  return (
    <div className="mb-4">
      <img
        src="https://storage.googleapis.com/aai-web-samples/logo.png"
        alt="Kens AI Logo"
        className="w-24 h-24 object-contain rounded-full"
        aria-label="Kens AI Logo"
        role="img"
      />
    </div>
  );
}