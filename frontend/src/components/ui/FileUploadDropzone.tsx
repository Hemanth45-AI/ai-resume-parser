'use client';

import { useState, useCallback } from 'react';
import { UploadCloud, File, X, CheckCircle2 } from 'lucide-react';

interface FileUploadDropzoneProps {
  onFileSelect: (file: File) => void;
  isUploading?: boolean;
}

export function FileUploadDropzone({ onFileSelect, isUploading = false }: FileUploadDropzoneProps) {
  const [dragActive, setDragActive] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      setSelectedFile(file);
      onFileSelect(file);
    }
  }, [onFileSelect]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setSelectedFile(file);
      onFileSelect(file);
    }
  };

  const removeFile = () => {
    setSelectedFile(null);
  };

  return (
    <div 
      className={`relative w-full h-64 border-2 border-dashed rounded-xl flex flex-col items-center justify-center transition-all ${dragActive ? 'border-violet-500 bg-violet-500/10' : 'border-white/10 bg-white/5'} ${isUploading ? 'opacity-50 pointer-events-none' : ''}`}
      onDragEnter={handleDrag}
      onDragLeave={handleDrag}
      onDragOver={handleDrag}
      onDrop={handleDrop}
    >
      <input 
        type="file" 
        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
        onChange={handleChange}
        accept=".pdf,.docx,.txt"
      />
      
      {!selectedFile ? (
        <>
          <UploadCloud className="w-12 h-12 text-gray-400 mb-4" />
          <p className="text-lg font-medium text-white mb-2">Drag & Drop your resume here</p>
          <p className="text-sm text-gray-400">or click to browse (PDF, DOCX, TXT)</p>
        </>
      ) : (
        <div className="flex flex-col items-center z-10 relative pointer-events-auto">
          <div className="flex items-center gap-3 bg-white/10 p-4 rounded-lg backdrop-blur-md border border-white/20">
            <File className="w-8 h-8 text-cyan-400" />
            <div>
              <p className="text-white font-medium">{selectedFile.name}</p>
              <p className="text-xs text-gray-400">{(selectedFile.size / 1024 / 1024).toFixed(2)} MB</p>
            </div>
            <button onClick={(e) => { e.stopPropagation(); removeFile(); }} className="ml-4 p-1 hover:bg-white/10 rounded-full transition-colors">
              <X className="w-5 h-5 text-gray-400 hover:text-white" />
            </button>
          </div>
          {isUploading && (
            <div className="mt-6 flex items-center gap-2 text-violet-400">
              <div className="w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin"></div>
              <span className="font-medium">Parsing resume with AI...</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
