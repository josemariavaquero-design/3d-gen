

import React, { useState, useEffect, useRef } from 'react';
import { GoogleGenAI } from '@google/genai';
import { Card, Button } from './UI_Components';
import { Download, Sparkles, RefreshCcw, Video, Clock, CheckCircle2, Edit3, Maximize2, X } from 'lucide-react';
import { AppState, Language } from '../types';
import * as C from '../constants';

interface VisualsTabProps {
  state: AppState;
  onUpdate: (key: keyof AppState, value: any) => void;
  lang: Language;
}

const VisualsTab: React.FC<VisualsTabProps> = ({ state, onUpdate, lang }) => {
  const [media, setMedia] = useState<[string | null, string | null]>([null, null]);
  const [loading, setLoading] = useState<[boolean, boolean]>([false, false]);
  const [pollingStatus, setPollingStatus] = useState<[string, string]>(['', '']);
  const [progress, setProgress] = useState<[number, number]>([0, 0]);
  const [elapsed, setElapsed] = useState<[number, number]>([0, 0]);
  const [hasApiKey, setHasApiKey] = useState<boolean>(false);
  const [fullscreenMedia, setFullscreenMedia] = useState<string | null>(null);
  
  const timerRefs = useRef<[ReturnType<typeof setInterval> | null, Number | null]>([null, null]);

  const t = (key: string) => C.UI_LANG[key]?.[lang] || key;

  useEffect(() => {
    const checkKey = async () => {
      if (window.aistudio?.hasSelectedApiKey) {
        const selected = await window.aistudio.hasSelectedApiKey();
        setHasApiKey(selected);
      }
    };
    checkKey();

    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setFullscreenMedia(null);
    };
    window.addEventListener('keydown', handleEsc);

    return () => {
      timerRefs.current.forEach(t => t && clearInterval(t as any));
      window.removeEventListener('keydown', handleEsc);
    };
  }, []);

  const handleSelectKey = async () => {
    if (window.aistudio?.openSelectKey) {
      await window.aistudio.openSelectKey();
      setHasApiKey(true);
      return new Promise(resolve => setTimeout(resolve, 1000));
    }
  };

  const startTimer = (index: number) => {
    setElapsed(prev => {
      const next = [...prev] as [number, number];
      next[index] = 0;
      return next;
    });
    timerRefs.current[index] = setInterval(() => {
      setElapsed(prev => {
        const next = [...prev] as [number, number];
        next[index] += 1;
        return next;
      });
      setProgress(prev => {
        const next = [...prev] as [number, number];
        if (next[index] < 98) {
          const increment = next[index] < 20 ? 1.5 : 0.1;
          next[index] = Math.min(98, next[index] + increment);
        }
        return next;
      });
    }, 1000) as any;
  };

  const stopTimer = (index: number) => {
    if (timerRefs.current[index]) {
      clearInterval(timerRefs.current[index] as any);
      timerRefs.current[index] = null;
    }
  };

  const generateMedia = async (index: number) => {
    if (loading[index]) return;

    setLoading(prev => {
      const next = [...prev] as [boolean, boolean];
      next[index] = true;
      return next;
    });
    setMedia(prev => {
      const next = [...prev] as [string | null, string | null];
      next[index] = null;
      return next;
    });
    startTimer(index);

    try {
      if (state.genMode === 'video' && !hasApiKey) {
        await handleSelectKey();
      }

      // Initialize GoogleGenAI directly with the API_KEY from process.env as per guidelines
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const currentPrompt = state.customPromptEn;

      if (state.genMode === 'image') {
        setPollingStatus(prev => {
          const next = [...prev] as [string, string];
          next[index] = lang === 'es' ? 'Renderizando...' : 'Rendering...';
          return next;
        });

        const response = await ai.models.generateContent({
          model: 'gemini-2.5-flash-image',
          contents: { parts: [{ text: currentPrompt }] },
          config: { 
            // @ts-ignore - The imageConfig exists in runtime but might be missing in older typings
            imageConfig: { aspectRatio: "1:1" } 
          }
        });

        const candidate = response.candidates?.[0];
        const part = candidate?.content?.parts.find(p => p.inlineData);
        if (part?.inlineData) {
          const base64Data = `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
          setMedia(prev => {
            const next = [...prev] as [string | null, string | null];
            next[index] = base64Data;
            return next;
          });
          setProgress(prev => {
            const next = [...prev] as [number, number];
            next[index] = 100;
            return next;
          });
        }
      } else {
        setPollingStatus(prev => {
          const next = [...prev] as [string, string];
          next[index] = lang === 'es' ? 'Iniciando...' : 'Initializing...';
          return next;
        });

        // @ts-ignore - generateVideos is a valid method for Veo models
        let operation = await ai.models.generateVideos({
          model: 'veo-3.1-fast-generate-preview',
          prompt: currentPrompt,
          config: { numberOfVideos: 1, resolution: '720p', aspectRatio: '16:9' }
        });

        while (!operation.done) {
          setPollingStatus(prev => {
            const next = [...prev] as [string, string];
            next[index] = lang === 'es' ? 'Render Nube...' : 'Cloud Render...';
            return next;
          });
          await new Promise(resolve => setTimeout(resolve, 10000));
          const pollAi = new GoogleGenAI({ apiKey: process.env.API_KEY });
          // @ts-ignore - getVideosOperation is valid for polled operations
          operation = await pollAi.operations.getVideosOperation({ operation: operation });
          
          // Fixed: Cast error message to string to avoid "unknown" assignment error
          if (operation.error) throw new Error(String(operation.error.message));
        }

        const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;
        if (downloadLink) {
          const separator = downloadLink.includes('?') ? '&' : '?';
          // Using process.env.API_KEY directly for fetch
          const response = await fetch(`${downloadLink}${separator}key=${process.env.API_KEY}`);
          if (!response.ok) throw new Error("Download failed");
          const blob = await response.blob();
          const videoUrl = URL.createObjectURL(blob);
          setMedia(prev => {
            const next = [...prev] as [string | null, string | null];
            next[index] = videoUrl;
            return next;
          });
          setProgress(prev => {
            const next = [...prev] as [number, number];
            next[index] = 100;
            return next;
          });
        }
      }
    } catch (error: any) {
      console.error("Render core error:", error);
      alert(lang === 'es' ? "Error en el render. Verifica la clave y reintenta." : "Render error. Check key and retry.");
    } finally {
      stopTimer(index);
      setLoading(prev => {
        const next = [...prev] as [boolean, boolean];
        next[index] = false;
        return next;
      });
      setPollingStatus(prev => {
        const next = [...prev] as [string, string];
        next[index] = '';
        return next;
      });
    }
  };

  const downloadMedia = (url: string, index: number) => {
    const link = document.createElement('a');
    link.href = url;
    link.download = `${state.promptCode}_${index + 1}.${state.genMode === 'image' ? 'png' : 'mp4'}`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="animate-fadeIn space-y-10">
      {/* Lightbox / Fullscreen Modal */}
      {fullscreenMedia && (
        <div 
          className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-3xl animate-fadeIn flex flex-col items-center justify-center p-4 md:p-12"
          onClick={() => setFullscreenMedia(null)}
        >
          <div className="absolute top-8 right-8 flex gap-4">
            <button 
              onClick={(e) => { e.stopPropagation(); downloadMedia(fullscreenMedia, 99); }}
              className="p-4 rounded-full bg-white/5 border border-white/10 text-emerald-400 hover:bg-white/10 transition-all shadow-2xl"
            >
              <Download className="w-6 h-6" />
            </button>
            <button 
              onClick={() => setFullscreenMedia(null)}
              className="p-4 rounded-full bg-white/5 border border-white/10 text-white/60 hover:text-white transition-all shadow-2xl"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
          
          <div className="w-full h-full flex items-center justify-center pointer-events-none">
            {state.genMode === 'image' ? (
              <img 
                src={fullscreenMedia} 
                className="max-w-full max-h-full object-contain shadow-[0_0_100px_rgba(0,0,0,0.5)] pointer-events-auto" 
                alt="Fullscreen inspection"
              />
            ) : (
              <video 
                src={fullscreenMedia} 
                className="max-w-full max-h-full object-contain shadow-[0_0_100px_rgba(0,0,0,0.5)] pointer-events-auto" 
                autoPlay loop controls 
              />
            )}
          </div>
          
          <div className="absolute bottom-10 text-center px-6 pointer-events-none">
            <p className="text-[12px] font-bold text-white/30 uppercase tracking-[0.5em] mb-2">Technical Viewport</p>
            <p className="text-[14px] font-mono text-emerald-400/60">{state.promptCode} // Render Node Inspection</p>
          </div>
        </div>
      )}

      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 px-4">
        <div>
          <h3 className="text-2xl font-bold text-white flex items-center gap-4">
            {state.genMode === 'image' ? <Sparkles className="w-6 h-6 text-emerald-400" /> : <Video className="w-6 h-6 text-emerald-400" />}
            <span className="tracking-tight">{t('pro_engine')}: {state.genMode === 'image' ? 'FLASH RENDER' : 'VEO 3.1 CINEMATIC'}</span>
          </h3>
          <p className="text-[12px] text-white/40 uppercase tracking-[0.45em] mt-2 font-medium">
            {t('session_id')}: <span className="text-emerald-400/80 font-mono font-bold">{state.promptCode}</span>
          </p>
        </div>
        
        {state.genMode === 'video' && (
          <div className="flex items-center gap-3 text-[11px] text-emerald-400 font-bold bg-emerald-400/10 px-6 py-3 rounded-full border border-emerald-400/20 backdrop-blur-xl uppercase tracking-widest shadow-xl">
            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_12px_#10b981]" />
            Engine Ready
          </div>
        )}
      </header>

      <Card title={t('edit_prompt')} className="!p-0 border-white/5 bg-black/40 overflow-hidden shadow-2xl">
        <div className="relative group">
          <textarea
            value={state.customPromptEn}
            onChange={(e) => onUpdate('customPromptEn', e.target.value)}
            className="w-full h-40 bg-transparent p-8 text-[15px] font-mono text-white/60 focus:outline-none transition-all resize-none leading-[1.8] focus:text-emerald-50"
            placeholder="Edit parameters..."
          />
          <div className="absolute top-6 right-6 opacity-20 group-hover:opacity-100 transition-opacity">
            <Edit3 className="w-5 h-5 text-emerald-400" />
          </div>
          <div className="absolute bottom-6 right-8 text-[9px] text-emerald-500/20 uppercase font-bold tracking-[0.6em]">
            Precision Override Active
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 px-2">
        {[0, 1].map((idx) => (
          <Card key={idx} title={lang === 'es' ? `NODO 0${idx + 1}` : `NODE 0${idx + 1}`} className="!p-0 group relative shadow-2xl">
            <div className={`flex items-center justify-center relative bg-black/60 overflow-hidden cursor-zoom-in ${state.genMode === 'image' ? 'aspect-square' : 'aspect-video'}`}>
              {media[idx] ? (
                <div className="relative w-full h-full animate-fadeIn group/node" onClick={() => setFullscreenMedia(media[idx])}>
                  {state.genMode === 'image' ? (
                    <img src={media[idx]!} className="w-full h-full object-cover transition-transform duration-700 group-hover/node:scale-105" />
                  ) : (
                    <video src={media[idx]!} className="w-full h-full object-cover" autoPlay loop muted playsInline />
                  )}
                  
                  {/* Overlay on hover */}
                  <div className="absolute inset-0 bg-emerald-500/0 group-hover/node:bg-emerald-500/10 transition-colors flex items-center justify-center">
                    <Maximize2 className="w-10 h-10 text-white opacity-0 group-hover/node:opacity-100 transform translate-y-4 group-hover/node:translate-y-0 transition-all duration-300" />
                  </div>

                  <div className="absolute top-8 right-8 bg-emerald-500 text-slate-950 p-2.5 rounded-full shadow-2xl scale-125 backdrop-blur-md">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                </div>
              ) : (
                <div className="text-center p-16 w-full flex flex-col items-center gap-8">
                  {loading[idx] ? (
                    <div className="w-full max-w-[320px] space-y-8">
                      <div className="relative mx-auto w-20 h-20">
                        <RefreshCcw className="w-20 h-20 text-emerald-500/20 animate-spin" />
                        <div className="absolute inset-0 flex items-center justify-center">
                           <Clock className="w-6 h-6 text-emerald-400/30" />
                        </div>
                      </div>
                      <div className="space-y-5">
                        <div className="flex justify-between text-[11px] font-bold text-emerald-400/70 uppercase tracking-[0.25em]">
                          <span className="animate-pulse">{pollingStatus[idx]}</span>
                          <span className="bg-emerald-500/15 px-3 py-1 rounded-lg border border-emerald-500/20">{elapsed[idx]}s</span>
                        </div>
                        <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden border border-white/5">
                          <div 
                            className="h-full bg-gradient-to-r from-blue-600 via-cyan-400 to-blue-500 shadow-[0_0_20px_rgba(59,130,246,0.6)] transition-all duration-700 ease-out" 
                            style={{ width: `${progress[idx]}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center gap-6 opacity-5 group-hover:opacity-15 transition-all duration-700 transform group-hover:scale-110">
                      {state.genMode === 'image' ? <Sparkles className="w-20 h-20" /> : <Video className="w-20 h-20" />}
                      <p className="text-[12px] uppercase font-bold tracking-[0.5em]">Initialize Render</p>
                    </div>
                  )}
                </div>
              )}
            </div>
            
            <div className="p-6 bg-white/[0.03] border-t border-white/5 flex gap-4">
              <Button 
                className={`flex-1 !py-5 font-bold uppercase text-[12px] tracking-[0.4em] transition-all duration-500 overflow-hidden relative border-white/10`} 
                style={{
                  background: loading[idx] 
                    ? `linear-gradient(90deg, rgba(59,130,246,0.7) ${progress[idx]}%, rgba(255,255,255,0.03) ${progress[idx]}%)` 
                    : 'rgba(52,211,153,0.12)',
                  borderColor: loading[idx] ? 'rgba(59,130,246,0.4)' : 'rgba(52,211,153,0.3)',
                  color: loading[idx] ? 'white' : '#34d399'
                }}
                onClick={() => generateMedia(idx)}
                disabled={loading[idx]}
              >
                {loading[idx] ? (lang === 'es' ? 'RENDERIZANDO...' : 'RENDERING...') : (lang === 'es' ? 'RENDERIZAR' : 'RENDER')}
              </Button>
              {media[idx] && (
                <Button variant="secondary" onClick={() => downloadMedia(media[idx]!, idx)} className="!px-6 !bg-black/30 hover:!bg-black/50 border-white/10 transition-colors">
                  <Download className="w-5 h-5" />
                </Button>
              )}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default VisualsTab;