import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Camera, Sparkles, Download, RefreshCw, Wand2, Send, Loader2 } from 'lucide-react';
import { ImageUpload } from './components/ImageUpload';
import { StyleSelector } from './components/StyleSelector';
import { generateHeadshot, editHeadshot } from './services/gemini';
import { HeadshotStyle, GenerationState } from './types';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export default function App() {
  const [state, setState] = useState<GenerationState>({
    status: 'idle',
  });
  const [selectedStyle, setSelectedStyle] = useState<HeadshotStyle | null>(null);
  const [editPrompt, setEditPrompt] = useState('');

  const handleUpload = (base64: string) => {
    setState({ status: 'idle', originalImage: base64 });
  };

  const handleClear = () => {
    setState({ status: 'idle' });
    setSelectedStyle(null);
  };

  const handleGenerate = async () => {
    if (!state.originalImage || !selectedStyle) return;

    setState(prev => ({ ...prev, status: 'generating', error: undefined }));
    try {
      const result = await generateHeadshot(state.originalImage, selectedStyle.prompt);
      setState(prev => ({ ...prev, status: 'success', generatedImage: result }));
    } catch (err) {
      setState(prev => ({ ...prev, status: 'error', error: err instanceof Error ? err.message : 'Failed to generate headshot' }));
    }
  };

  const handleEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!state.generatedImage || !editPrompt.trim()) return;

    const prompt = editPrompt;
    setEditPrompt('');
    setState(prev => ({ ...prev, status: 'editing', error: undefined }));
    try {
      const result = await editHeadshot(state.generatedImage, prompt);
      setState(prev => ({ ...prev, status: 'success', generatedImage: result }));
    } catch (err) {
      setState(prev => ({ ...prev, status: 'error', error: err instanceof Error ? err.message : 'Failed to edit image' }));
    }
  };

  const downloadImage = () => {
    if (!state.generatedImage) return;
    const link = document.createElement('a');
    link.href = state.generatedImage;
    link.download = 'ai-headshot.png';
    link.click();
  };

  return (
    <div className="min-h-screen bg-[#f5f5f5] text-gray-900 font-sans selection:bg-emerald-100 selection:text-emerald-900">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-bottom border-black/5">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center shadow-sm shadow-emerald-200">
              <Camera className="w-5 h-5 text-white" />
            </div>
            <h1 className="font-semibold text-lg tracking-tight">AI Headshot Studio</h1>
          </div>
          <div className="hidden sm:flex items-center gap-4 text-sm font-medium text-gray-500">
            <span>Upload</span>
            <div className="w-1 h-1 rounded-full bg-gray-300" />
            <span>Style</span>
            <div className="w-1 h-1 rounded-full bg-gray-300" />
            <span>Refine</span>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-12">
        <div className="grid lg:grid-cols-[1fr,400px] gap-12 items-start">
          
          {/* Left Column: Interactive Area */}
          <div className="space-y-12">
            <section id="step-1" className="space-y-6">
              <div className="flex items-center gap-3">
                <span className="flex items-center justify-center w-6 h-6 rounded-full bg-gray-900 text-white text-xs font-bold">1</span>
                <h2 className="text-xl font-semibold">Upload your selfie</h2>
              </div>
              <ImageUpload 
                onUpload={handleUpload} 
                currentImage={state.originalImage} 
                onClear={handleClear} 
              />
            </section>

            <AnimatePresence>
              {state.originalImage && (
                <motion.section
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  id="step-2"
                  className="space-y-6"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex items-center justify-center w-6 h-6 rounded-full bg-gray-900 text-white text-xs font-bold">2</span>
                    <h2 className="text-xl font-semibold">Choose your style</h2>
                  </div>
                  <StyleSelector 
                    selectedId={selectedStyle?.id} 
                    onSelect={setSelectedStyle}
                    disabled={state.status === 'generating' || state.status === 'editing'}
                  />
                  
                  <div className="pt-4">
                    <button
                      onClick={handleGenerate}
                      disabled={!selectedStyle || state.status === 'generating' || state.status === 'editing'}
                      className={cn(
                        "w-full py-4 rounded-2xl font-semibold flex items-center justify-center gap-2 transition-all shadow-lg shadow-emerald-200/50",
                        !selectedStyle || state.status === 'generating' || state.status === 'editing'
                          ? "bg-gray-200 text-gray-400 cursor-not-allowed shadow-none"
                          : "bg-emerald-600 text-white hover:bg-emerald-700 active:scale-[0.98]"
                      )}
                      id="generate-btn"
                    >
                      {state.status === 'generating' ? (
                        <>
                          <Loader2 className="w-5 h-5 animate-spin" />
                          Generating Headshot...
                        </>
                      ) : (
                        <>
                          <Sparkles className="w-5 h-5" />
                          Generate Professional Headshot
                        </>
                      )}
                    </button>
                  </div>
                </motion.section>
              )}
            </AnimatePresence>
          </div>

          {/* Right Column: Results & Edits */}
          <div className="lg:sticky lg:top-28 space-y-8">
            <div className={cn(
              "bg-white rounded-3xl p-6 border border-black/5 shadow-xl transition-all",
              (state.status === 'success' || state.status === 'editing') ? "opacity-100" : "opacity-50 grayscale pointer-events-none"
            )}>
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-semibold text-gray-900">Result</h3>
                {(state.status === 'success' || state.status === 'editing') && (
                  <button 
                    onClick={downloadImage}
                    className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                    title="Download"
                    id="download-btn"
                  >
                    <Download className="w-5 h-5 text-gray-600" />
                  </button>
                )}
              </div>

              <div className="relative aspect-[4/5] bg-gray-100 rounded-2xl overflow-hidden mb-6">
                {state.generatedImage ? (
                  <img src={state.generatedImage} alt="Generated Headshot" className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center text-gray-400 gap-3">
                    <Wand2 className="w-10 h-10 opacity-20" />
                    <p className="text-sm font-medium">Your headshot will appear here</p>
                  </div>
                )}
                
                {(state.status === 'generating' || state.status === 'editing') && (
                  <div className="absolute inset-0 bg-white/60 backdrop-blur-sm flex items-center justify-center">
                    <div className="flex flex-col items-center gap-3">
                      <Loader2 className="w-8 h-8 text-emerald-600 animate-spin" />
                      <p className="text-sm font-semibold text-emerald-900">
                        {state.status === 'generating' ? 'Crafting your look...' : 'Applying edits...'}
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {(state.status === 'success' || state.status === 'editing') && (
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-xs font-semibold text-gray-400 uppercase tracking-wider">
                    <Sparkles className="w-3 h-3" />
                    Refine with AI
                  </div>
                  <form onSubmit={handleEdit} className="relative">
                    <input
                      type="text"
                      value={editPrompt}
                      onChange={(e) => setEditPrompt(e.target.value)}
                      placeholder="e.g., 'Make the background darker' or 'Add glasses'"
                      className="w-full pl-4 pr-12 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
                      id="edit-input"
                    />
                    <button
                      type="submit"
                      disabled={!editPrompt.trim() || state.status === 'editing'}
                      className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 disabled:bg-gray-200 disabled:text-gray-400 transition-colors"
                      id="edit-submit-btn"
                    >
                      <Send className="w-4 h-4" />
                    </button>
                  </form>
                </div>
              )}
            </div>

            {state.error && (
              <div className="p-4 bg-red-50 border border-red-100 rounded-2xl text-red-600 text-sm flex items-start gap-3">
                <div className="mt-0.5">⚠️</div>
                <p>{state.error}</p>
              </div>
            )}
            
            <div className="p-6 bg-emerald-50 rounded-3xl border border-emerald-100">
              <h4 className="text-sm font-bold text-emerald-900 mb-2">Pro Tip</h4>
              <p className="text-xs text-emerald-700 leading-relaxed">
                For best results, use a well-lit selfie where your face is clearly visible and facing the camera.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
