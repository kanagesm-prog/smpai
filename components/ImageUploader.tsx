
import React, { useCallback } from 'react';
import type { UploadedFile } from '../types';

const MAX_FILES = 5;

interface ImageUploaderProps {
  files: UploadedFile[];
  setFiles: React.Dispatch<React.SetStateAction<UploadedFile[]>>;
}

const UploadIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
    </svg>
);

const TrashIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
    </svg>
);


export function ImageUploader({ files, setFiles }: ImageUploaderProps) {
  const handleFileChange = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files) {
      const newFiles = Array.from(event.target.files).slice(0, MAX_FILES - files.length);
      // FIX: Explicitly type `file` as `File` to resolve type inference issue.
      const newUploadedFiles: UploadedFile[] = newFiles.map((file: File) => ({
        id: `${file.name}-${Date.now()}`,
        file,
        preview: URL.createObjectURL(file),
      }));
      setFiles(prev => [...prev, ...newUploadedFiles]);
    }
  }, [files.length, setFiles]);

  const removeFile = useCallback((id: string) => {
    setFiles(prev => prev.filter(file => file.id !== id));
  }, [setFiles]);

  return (
    <div>
      <div className="flex justify-center items-center w-full">
        <label htmlFor="dropzone-file" className="flex flex-col justify-center items-center w-full h-48 bg-gray-900 rounded-lg border-2 border-gray-600 border-dashed cursor-pointer hover:bg-gray-800 transition-colors">
          <div className="flex flex-col justify-center items-center pt-5 pb-6">
            <UploadIcon />
            <p className="mb-2 text-sm text-gray-400"><span className="font-semibold">Click to upload</span> or drag and drop</p>
            <p className="text-xs text-gray-500">PNG, JPG, GIF up to 10MB</p>
          </div>
          <input id="dropzone-file" type="file" className="hidden" multiple accept="image/*" onChange={handleFileChange} disabled={files.length >= MAX_FILES} />
        </label>
      </div>
      {files.length > 0 && (
        <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          {files.map(file => (
            <div key={file.id} className="relative group aspect-square">
              <img src={file.preview} alt={file.file.name} className="w-full h-full object-cover rounded-lg" />
              <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-all duration-300 flex justify-center items-center rounded-lg">
                <button
                  onClick={() => removeFile(file.id)}
                  className="absolute top-2 right-2 p-1.5 bg-red-600 rounded-full text-white opacity-0 group-hover:opacity-100 transform scale-75 group-hover:scale-100 transition-all duration-300"
                  aria-label="Remove image"
                >
                  <TrashIcon />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}