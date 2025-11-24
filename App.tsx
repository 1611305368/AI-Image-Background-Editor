import React, { useState, useCallback } from 'react';
import { ImageUploader } from './components/ImageUploader';
import { ImageViewer } from './components/ImageViewer';
import { PromptInput } from './components/PromptInput';
import { Header } from './components/Header';
import { editImage } from './services/gemini';
import { LoadingOverlay } from './components/LoadingOverlay';
import { ErrorMessage } from './components/ErrorMessage';
import { Upload, Download, RefreshCw } from 'lucide-react';

const App: React.FC = () => {
  const [file, setFile] = useState<File | null>(null);
  const [originalPreview, setOriginalPreview] = useState<string | null>(null);
  const [resultImage, setResultImage] = useState<string | null>(null);
  const [prompt, setPrompt] = useState<string>('将背景改成白色'); // Default to user's request
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleFileSelect = useCallback((selectedFile: File) => {
    setFile(selectedFile);
    setResultImage(null);
    setError(null);
    
    const reader = new FileReader();
    reader.onloadend = () => {
      setOriginalPreview(reader.result as string);
    };
    reader.readAsDataURL(selectedFile);
  }, []);

  const handleGenerate = useCallback(async () => {
    if (!file || !prompt) return;

    setLoading(true);
    setError(null);

    try {
      // Convert file to base64
      const reader = new FileReader();
      reader.readAsDataURL(file);
      
      reader.onloadend = async () => {
        const base64String = (reader.result as string).split(',')[1];
        const mimeType = file.type;

        try {
          const generatedImageBase64 = await editImage(base64String, mimeType, prompt);
          setResultImage(`data:image/png;base64,${generatedImageBase64}`);
        } catch (err: any) {
          setError(err.message || "Failed to generate image");
        } finally {
          setLoading(false);
        }
      };
    } catch (err: any) {
      setError("Error processing file");
      setLoading(false);
    }
  }, [file, prompt]);

  const handleDownload = () => {
    if (resultImage) {
      const link = document.createElement('a');
      link.href = resultImage;
      link.download = 'edited-image.png';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  const handleReset = () => {
    setFile(null);
    setOriginalPreview(null);
    setResultImage(null);
    setError(null);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-grow container mx-auto px-4 py-8 max-w-6xl">
        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6 md:p-8 min-h-[600px] flex flex-col">
          
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Image Editor</h2>
            <p className="text-gray-500">Upload an image and describe how you want to change it. Perfect for removing backgrounds or style transfers.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 flex-grow">
            {/* Left Column: Input */}
            <div className="flex flex-col space-y-6">
              <div className="flex-grow flex flex-col">
                <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-3">Original</h3>
                {originalPreview ? (
                  <div className="relative group flex-grow bg-gray-100 rounded-xl overflow-hidden border-2 border-dashed border-gray-300 flex items-center justify-center">
                    <ImageViewer src={originalPreview} alt="Original" />
                    <button 
                      onClick={handleReset}
                      className="absolute top-4 right-4 p-2 bg-white/90 hover:bg-white text-gray-700 rounded-full shadow-sm opacity-0 group-hover:opacity-100 transition-opacity"
                      title="Remove image"
                    >
                      <RefreshCw className="w-5 h-5" />
                    </button>
                  </div>
                ) : (
                  <ImageUploader onFileSelect={handleFileSelect} />
                )}
              </div>

              <div>
                 <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-3">Instructions</h3>
                 <PromptInput 
                    value={prompt} 
                    onChange={setPrompt} 
                    onSubmit={handleGenerate}
                    disabled={loading || !file}
                  />
                  <div className="mt-2 flex items-start gap-2">
                     <div className="bg-blue-50 text-blue-700 text-xs px-2 py-1 rounded">Tip</div>
                     <p className="text-xs text-gray-500">Try "Change background to white" or "Remove the background".</p>
                  </div>
              </div>
            </div>

            {/* Right Column: Output */}
            <div className="flex flex-col">
              <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-3">Result</h3>
              <div className="flex-grow bg-gray-100 rounded-xl border-2 border-dashed border-gray-300 flex items-center justify-center relative overflow-hidden min-h-[300px]">
                {loading && <LoadingOverlay />}
                
                {resultImage ? (
                  <ImageViewer src={resultImage} alt="Generated Result" />
                ) : (
                  !loading && (
                    <div className="text-center p-8">
                       <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
                          <Upload className="w-8 h-8 text-gray-400" />
                       </div>
                       <p className="text-gray-500 font-medium">No result yet</p>
                       <p className="text-gray-400 text-sm mt-1">Upload an image and click Generate</p>
                    </div>
                  )
                )}
              </div>
              
              <div className="mt-6 flex justify-end">
                <button
                  onClick={handleDownload}
                  disabled={!resultImage}
                  className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all shadow-md
                    ${resultImage 
                      ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-blue-200' 
                      : 'bg-gray-200 text-gray-400 cursor-not-allowed'}`}
                >
                  <Download className="w-5 h-5" />
                  Download Result
                </button>
              </div>
            </div>
          </div>

          {error && (
            <div className="mt-6">
              <ErrorMessage message={error} onDismiss={() => setError(null)} />
            </div>
          )}

        </div>
      </main>
    </div>
  );
};

export default App;