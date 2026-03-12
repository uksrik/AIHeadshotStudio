export interface HeadshotStyle {
  id: string;
  name: string;
  description: string;
  prompt: string;
  previewUrl: string;
}

export interface GenerationState {
  status: 'idle' | 'uploading' | 'generating' | 'editing' | 'success' | 'error';
  error?: string;
  originalImage?: string;
  generatedImage?: string;
}
