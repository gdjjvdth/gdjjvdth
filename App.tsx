import React, { useState } from 'react';
import Header from './components/Header';
import ImageUploader from './components/ImageUploader';
import ResultViewer from './components/ResultViewer';
import { AppStatus, ImageData } from './types';
import { processImageRequest } from './services/geminiService';
import { Code2, SendHorizontal, TerminalSquare } from 'lucide-react';

const App: React.FC = () => {
  const [prompt, setPrompt] = useState<string>('');
  const [sourceImage, setSourceImage] = useState<ImageData | null>(null);
  const [resultImage, setResultImage] = useState<ImageData | null>(null);
  const [status, setStatus] = useState<AppStatus>(AppStatus.IDLE);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!prompt.trim()) return;

    setStatus(AppStatus.PROCESSING);
    setErrorMsg(null);

    try {
      const result = await processImageRequest(prompt, sourceImage || undefined);
      
      if (result.image) {
        setResultImage(result.image);
        setStatus(AppStatus.SUCCESS);
      } else if (result.text) {
        setErrorMsg(`MODEL_RESPONSE_TEXT: "${result.text}"`);
        setStatus(AppStatus.ERROR);
      } else {
        setErrorMsg("NULL_OUTPUT_RECEIVED");
        setStatus(AppStatus.ERROR);
      }
    } catch (error: any) {
      setErrorMsg(error.message || "CRITICAL_SYSTEM_FAILURE");
      setStatus(AppStatus.ERROR);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleGenerate();
    }
  };

  const isProcessing = status === AppStatus.PROCESSING;

  return (
    <div className="min-h-screen bg-[#050505] text-green-500 flex flex-col font-mono selection:bg-green-900 selection:text-green-100">
      <Header />

      <main className="flex-1 container mx-auto px-4 py-8 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 h-full">
          
          {/* Left Panel: Controls */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            
            <div className="bg-black border border-green-800 rounded-sm p-6 shadow-[0_0_15px_rgba(0,0,0,0.8)] relative">
              {/* Decorative corner markers */}
              <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-green-500"></div>
              <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-green-500"></div>
              <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-green-500"></div>
              <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-green-500"></div>

              <div className="mb-6">
                <h2 className="text-lg font-bold text-green-500 flex items-center gap-2 mb-2 uppercase tracking-wider">
                  <TerminalSquare className="w-5 h-5 text-green-600" />
                  {sourceImage ? 'Operation: MODIFY' : 'Operation: GENERATE'}
                </h2>
                <p className="text-xs text-green-800 font-mono">
                  {sourceImage 
                    ? '> Inject text prompt to alter source entity.' 
                    : '> Initialize new visual construct via text command.'}
                </p>
              </div>

              {/* Image Uploader */}
              <div className="mb-6">
                <ImageUploader 
                  onImageSelected={setSourceImage} 
                  selectedImage={sourceImage} 
                  disabled={isProcessing}
                />
              </div>

              {/* Prompt Input */}
              <div className="space-y-3">
                <label className="text-xs font-bold text-green-600 uppercase tracking-widest border-l-2 border-green-700 pl-2">
                  Command_Line_Input
                </label>
                <div className="relative group">
                  <textarea
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder={sourceImage ? "root@jihed:~# add_cybernetic_implants --style=retro" : "root@jihed:~# generate_city --style=cyberpunk --lighting=neon"}
                    className="w-full h-32 bg-black border border-green-800 rounded-sm p-4 text-green-400 placeholder-green-900 focus:ring-1 focus:ring-green-500 focus:border-green-500 outline-none resize-none transition-all font-mono text-sm leading-relaxed"
                    disabled={isProcessing}
                  />
                  <div className="absolute bottom-3 right-3 text-[10px] text-green-800 pointer-events-none font-mono">
                    BYTES: {prompt.length}
                  </div>
                </div>

                <button
                  onClick={handleGenerate}
                  disabled={!prompt.trim() || isProcessing}
                  className={`
                    w-full py-4 px-6 rounded-sm font-bold text-sm flex items-center justify-center gap-3 transition-all uppercase tracking-widest border
                    ${!prompt.trim() || isProcessing 
                      ? 'bg-black border-green-900 text-green-900 cursor-not-allowed' 
                      : 'bg-green-900/20 border-green-500 text-green-400 hover:bg-green-500 hover:text-black hover:shadow-[0_0_15px_rgba(34,197,94,0.5)] active:scale-[0.99]'
                    }
                  `}
                >
                  {isProcessing ? (
                    <span className="animate-pulse">> PROCESSING_REQUEST...</span>
                  ) : (
                    <>
                      <SendHorizontal className="w-4 h-4" />
                      [EXECUTE_COMMAND]
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="bg-black border border-green-900/50 rounded-sm p-4 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-1">
                <Code2 className="w-12 h-12 text-green-900/20" />
              </div>
              <h3 className="text-xs font-bold text-green-700 mb-3 uppercase tracking-wider flex items-center gap-2">
                <span className="w-2 h-2 bg-green-700 rounded-full animate-pulse"></span>
                System_Protocols
              </h3>
              <ul className="space-y-2 text-[10px] text-green-600 font-mono">
                <li className="flex gap-2">
                  <span>></span>
                  For MODIFICATION: Define specific alterations to the subject.
                </li>
                <li className="flex gap-2">
                  <span>></span>
                  For CREATION: Specify resolution, style parameters, and lighting.
                </li>
                <li className="flex gap-2">
                  <span>></span>
                  WARN: Complex entities may require multiple iterations.
                </li>
              </ul>
            </div>

          </div>

          {/* Right Panel: Result */}
          <div className="lg:col-span-7 h-full min-h-[500px]">
             <ResultViewer 
               status={status} 
               resultImage={resultImage} 
               errorMsg={errorMsg} 
             />
          </div>

        </div>
      </main>
      
      <footer className="w-full py-4 border-t border-green-900/30 bg-black text-center">
        <p className="text-[10px] text-green-900 font-mono uppercase tracking-widest">
          jihed_ai_img // version 2.5.0 // secure_connection_active
        </p>
      </footer>
    </div>
  );
};

export default App;