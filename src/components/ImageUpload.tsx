import React, { useCallback, useState } from 'react';
import { Upload, Image as ImageIcon, X } from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface ImageUploadProps {
  onUpload: (base64: string) => void;
  currentImage?: string;
  onClear: () => void;
}

export const ImageUpload: React.FC<ImageUploadProps> = ({ onUpload, currentImage, onClear }) => {
  const [isDragging, setIsDragging] = useState(false);

  const handleFile = useCallback((file: File) => {
    if (!file.type.startsWith('image/')) {
      alert('Please upload an image file.');
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target?.result as string;
      onUpload(result);
    };
    reader.readAsDataURL(file);
  }, [onUpload]);

  const onDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  }, [handleFile]);

  const onChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
  }, [handleFile]);

  if (currentImage) {
    return (
      <div className="relative w-full aspect-square max-w-md mx-auto rounded-2xl overflow-hidden border border-black/5 shadow-md">
        <img src={currentImage} alt="Uploaded" className="w-full h-full object-cover" />
        <button
          onClick={onClear}
          className="absolute top-4 right-4 p-2 bg-white/90 backdrop-blur rounded-full shadow-sm hover:bg-white transition-colors"
          id="clear-image-btn"
        >
          <X className="w-5 h-5 text-gray-600" />
        </button>
      </div>
    );
  }

  return (
    <div
      onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={onDrop}
      className={cn(
        "relative w-full aspect-square max-w-md mx-auto rounded-2xl border-2 border-dashed transition-all flex flex-col items-center justify-center gap-4 cursor-pointer",
        isDragging ? "border-emerald-500 bg-emerald-50/50" : "border-gray-300 hover:border-gray-400 bg-gray-50/50"
      )}
      onClick={() => document.getElementById('file-upload')?.click()}
      id="upload-container"
    >
      <input
        type="file"
        id="file-upload"
        className="hidden"
        accept="image/*"
        onChange={onChange}
      />
      <div className="p-4 bg-white rounded-full shadow-sm">
        <Upload className="w-8 h-8 text-gray-400" />
      </div>
      <div className="text-center">
        <p className="text-sm font-medium text-gray-900">Click or drag to upload selfie</p>
        <p className="text-xs text-gray-500 mt-1">PNG, JPG up to 10MB</p>
      </div>
    </div>
  );
};
