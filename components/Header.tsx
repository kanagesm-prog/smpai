import React from 'react';

export function Header() {
  return (
    <header className="text-center flex flex-col items-center">
      <p className="text-sm font-semibold tracking-widest text-indigo-400 uppercase mb-2">
        KENNY SSTAR
      </p>
      <h1 className="text-5xl md:text-6xl font-extrabold">
        <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-purple-500">
          Social Poster AI
        </span>
      </h1>
      <p className="mt-4 text-lg text-gray-400 max-w-2xl mx-auto">
        Turn your images and ideas into a campaign of stunning social media posters. Powered by Gemini.
      </p>
    </header>
  );
}