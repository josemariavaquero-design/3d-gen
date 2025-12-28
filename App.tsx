
import React, { useState } from 'react';
import { usePromptGenerator } from './hooks/usePromptGenerator';
import ConfigTab from './components/ConfigTab';
import ResultsTab from './components/ResultsTab';
import VisualsTab from './components/VisualsTab';
import { Settings, FileText, Image as ImageIcon, Languages, Globe } from 'lucide-react';
import { Language } from './types';
import { UI_LANG } from './constants';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'config' | 'results' | 'visuals'>('config');
  const [lang, setLang] = useState<Language>('es');
  const { 
    state, updateState, resetState, randomizeState, 
    prompts, savedPrompts, saveCurrentPrompt, loadPrompt, deletePrompt, importPrompts 
  } = usePromptGenerator();

  const t = (key: string) => UI_LANG[key]?.[lang] || key;

  const handleExport = () => {
    if (savedPrompts.length === 0) return;
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(savedPrompts, null, 2));
    const downloadAnchorNode = document.createElement('a');
    downloadAnchorNode.setAttribute("href", dataStr);
    downloadAnchorNode.setAttribute("download", `3d_prompts_backup_${new Date().toISOString().slice(0,10)}.json`);
    document.body.appendChild(downloadAnchorNode);
    downloadAnchorNode.click();
    downloadAnchorNode.remove();
  };

  const handleLoadAndSwitch = (id: number) => {
    loadPrompt(id);
    setActiveTab('config');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-emerald-50 font-sans selection:bg-emerald-500/30 overflow-x-hidden">
      {/* Background Gradients */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-10%] right-[-10%] w-[1200px] h-[600px] bg-emerald-500/10 rounded-full blur-[120px] mix-blend-screen" />
        <div className="absolute bottom-[20%] left-[-10%] w-[800px] h-[500px] bg-teal-600/10 rounded-full blur-[100px] mix-blend-screen" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_transparent_0%,_rgba(2,6,23,0.9)_100%)]" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 py-8 md:py-12">
        <header className="flex flex-col items-center mb-10">
          <div className="w-full flex justify-between items-center mb-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] font-bold tracking-widest uppercase">
              Pro Engine v7.0
            </div>
            
            <button 
              onClick={() => setLang(lang === 'es' ? 'en' : 'es')}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-emerald-100 text-xs font-bold hover:bg-white/10 transition-all"
            >
              <Globe className="w-4 h-4 text-emerald-400" />
              {lang === 'es' ? 'ESPAÑOL' : 'ENGLISH'}
              <Languages className="w-3 h-3 opacity-50" />
            </button>
          </div>

          <h1 className="text-4xl md:text-6xl font-black bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 via-teal-300 to-emerald-500 mb-4 tracking-tighter text-center">
            3D ANALYST GEN
          </h1>
          <p className="text-emerald-200/40 text-sm md:text-base font-medium uppercase tracking-[0.3em]">
            Professional Visual Systems • {lang === 'es' ? 'Analista de Sistemas' : 'Systems Analyst'}
          </p>
        </header>

        {/* Tab Navigation */}
        <div className="flex justify-center mb-10 overflow-x-auto no-scrollbar">
          <nav className="bg-white/5 backdrop-blur-xl p-1.5 rounded-2xl border border-white/10 flex gap-1 shadow-2xl min-w-max">
            <button
              onClick={() => setActiveTab('config')}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all duration-300 ${
                activeTab === 'config' 
                  ? 'bg-emerald-500 text-slate-950 shadow-[0_0_20px_rgba(16,185,129,0.4)]' 
                  : 'text-emerald-200/60 hover:text-emerald-50 hover:bg-white/5'
              }`}
            >
              <Settings className="w-4 h-4" />
              {t('config')}
            </button>
            <button
              onClick={() => setActiveTab('visuals')}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all duration-300 ${
                activeTab === 'visuals' 
                  ? 'bg-emerald-500 text-slate-950 shadow-[0_0_20px_rgba(16,185,129,0.4)]' 
                  : 'text-emerald-200/60 hover:text-emerald-50 hover:bg-white/5'
              }`}
            >
              <ImageIcon className="w-4 h-4" />
              {t('visuals')}
            </button>
            <button
              onClick={() => setActiveTab('results')}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all duration-300 ${
                activeTab === 'results' 
                  ? 'bg-emerald-500 text-slate-950 shadow-[0_0_20px_rgba(16,185,129,0.4)]' 
                  : 'text-emerald-200/60 hover:text-emerald-50 hover:bg-white/5'
              }`}
            >
              <FileText className="w-4 h-4" />
              {t('library')}
            </button>
          </nav>
        </div>

        {/* Content Area */}
        <main className="min-h-[60vh]">
          {activeTab === 'config' && (
            <ConfigTab 
              state={state} 
              onUpdate={updateState} 
              onRandom={randomizeState} 
              onReset={resetState} 
              lang={lang}
            />
          )}
          {activeTab === 'visuals' && (
            <VisualsTab 
              state={state}
              onUpdate={updateState}
              lang={lang}
            />
          )}
          {activeTab === 'results' && (
            <ResultsTab 
              state={state}
              prompts={prompts} 
              savedPrompts={savedPrompts}
              onSave={saveCurrentPrompt}
              onLoad={handleLoadAndSwitch}
              onDelete={deletePrompt}
              onExport={handleExport}
              onImport={importPrompts}
              lang={lang}
            />
          )}
        </main>
        
        <footer className="text-center mt-20 border-t border-white/5 pt-8">
          <p className="text-emerald-200/10 text-[10px] tracking-[0.5em] uppercase font-bold">
            PROMPT_ID: {state.promptCode} • {new Date().getFullYear()} Visualizer Core • Professional Workflow
          </p>
        </footer>
      </div>
    </div>
  );
};

export default App;
