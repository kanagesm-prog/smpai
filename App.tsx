
import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { ImageUploader } from './components/ImageUploader';
import { PosterGrid } from './components/PosterGrid';
import { Loader } from './components/Loader';
import type { UploadedFile, Poster } from './types';
import { generatePosters } from './services/geminiService';

const POSTER_COUNT = 12;

export default function App() {
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([]);
  const [prompt, setPrompt] = useState('');
  const [generatedPosters, setGeneratedPosters] = useState<Poster[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [loadingMessage, setLoadingMessage] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleGenerateClick = useCallback(async () => {
    if (uploadedFiles.length === 0 || !prompt) {
      setError('Please upload at least one image and provide a prompt.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setGeneratedPosters([]);

    try {
      const posters = await generatePosters(
        prompt,
        uploadedFiles.map(uf => uf.file),
        POSTER_COUNT,
        (message) => setLoadingMessage(message)
      );
      setGeneratedPosters(posters);
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : 'An unknown error occurred during poster generation.');
    } finally {
      setIsLoading(false);
      setLoadingMessage('');
    }
  }, [uploadedFiles, prompt]);

  const canGenerate = uploadedFiles.length > 0 && uploadedFiles.length <= 5 && prompt.trim().length > 0;

  return (
    <div className="min-h-screen bg-gray-900 text-gray-200 font-sans">
      {isLoading && <Loader message={loadingMessage} />}
      <div className="container mx-auto px-4 py-8">
        <Header />

        <main className="mt-12">
          <div className="max-w-4xl mx-auto bg-gray-800/50 rounded-2xl shadow-2xl shadow-indigo-500/10 p-8 border border-gray-700">
            <h2 className="text-2xl font-bold text-indigo-400 mb-2">1. Upload Your Images</h2>
            <p className="text-gray-400 mb-6">Add 1 to 5 base images for your posters.</p>
            <ImageUploader files={uploadedFiles} setFiles={setUploadedFiles} />

            <h2 className="text-2xl font-bold text-indigo-400 mt-10 mb-2">2. Describe Your Vision</h2>
            <p className="text-gray-400 mb-6">What's the theme? What text should be on the posters?</p>
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="e.g., 'A summer sale for a futuristic sneaker brand called 'Nova'. Emphasize speed and style.'"
              className="w-full h-32 p-4 bg-gray-900 border border-gray-600 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-300 resize-none"
            />

            <div className="mt-10 text-center">
              <button
                onClick={handleGenerateClick}
                disabled={!canGenerate || isLoading}
                className="px-12 py-4 bg-indigo-600 text-white font-bold text-lg rounded-full hover:bg-indigo-500 disabled:bg-gray-600 disabled:cursor-not-allowed transform hover:scale-105 transition-all duration-300 shadow-lg shadow-indigo-600/30 disabled:shadow-none"
              >
                {isLoading ? 'Generating...' : `Generate ${POSTER_COUNT} Posters`}
              </button>
            </div>
          </div>
          
          {error && (
            <div className="mt-10 max-w-4xl mx-auto p-4 bg-red-900/50 border border-red-700 text-red-300 rounded-lg text-center">
              <p><strong>Oops!</strong> {error}</p>
            </div>
          )}

          {generatedPosters.length > 0 && (
            <div className="mt-16">
              <h2 className="text-3xl font-bold text-center mb-8 text-indigo-400">Your Generated Posters</h2>
              <PosterGrid posters={generatedPosters} />
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
