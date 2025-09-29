
import React from 'react';
import { PosterCard } from './PosterCard';
import type { Poster } from '../types';

interface PosterGridProps {
  posters: Poster[];
}

export function PosterGrid({ posters }: PosterGridProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
      {/* FIX: Wrapped PosterCard in a div and moved the key to the div to resolve a typing issue. */}
      {posters.map((poster) => (
        <div key={poster.id}>
          <PosterCard poster={poster} />
        </div>
      ))}
    </div>
  );
}