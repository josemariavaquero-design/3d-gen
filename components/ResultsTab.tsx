
import React, { useState, useEffect } from 'react';
import { Card, Button } from './UI_Components';
import { SavedPrompt, Language, AppState } from '../types';
import { Copy, Trash2, ExternalLink, Download, Upload, FileText, ClipboardList, Box, Cpu, Code2 } from 'lucide-react';
import * as C from '../constants';

interface ResultsTabProps {
  state: AppState;
  prompts: { es: string; en: string };
  savedPrompts: SavedPrompt[];
  onSave: (name: string) => void;
  onLoad: (id: number) => void;
  onDelete: (id: number) => void;
  onExport: () => void;
  onImport: (file: File) => void;
  lang: Language;
}

const ResultsTab: React.FC<ResultsTabProps> = ({ state, prompts, savedPrompts, onSave, onLoad, onDelete, onExport, onImport, lang }) => {
  const [saveName, setSaveName] = useState('');
  const [isManualName, setIsManualName] = useState(false);
  const [copyStatus, setCopyStatus] = useState<string | null>(null);

  // Solo actualiza el nombre automáticamente si el usuario no ha empezado a escribir uno propio
  useEffect(() => {
    if (!isManualName) {
      setSaveName(state.promptCode);
    }
  }, [state.promptCode, isManualName]);

  const t = (key: string) => C.UI_LANG[key]?.[lang] || key;

  const handleCopy = (text: string, langLabel: string) => {
    navigator.clipboard.writeText(text);
    setCopyStatus(`${langLabel} ${lang === 'es' ? 'copiado!' : 'copied!'}`);
    setTimeout(() => setCopyStatus(null), 2000);
  };

  const handleSave = () => {
    if (saveName.trim()) {
      onSave(saveName);
    }
  };

  const exportFile = (content: string, filename: string, type: string) => {
    const blob = new Blob([content], { type });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleExportBlender = () => {
    const script = `
# Blender Scene Setup Script for 3D Analyst Gen
# Project: ${saveName}
# Session: ${state.promptCode}

import bpy

def setup_scene():
    print("--- 3D ANALYST GEN SETUP ---")
    print("Base Geometry: ${state.gBase}")
    print("Material: ${state.mTipo}")
    print("Lighting: ${state.lEsquema}")
    
    # Create proxy object
    bpy.ops.mesh.primitive_cube_add(size=2)
    obj = bpy.context.active_object
    obj.name = "ANALYST_${saveName}"
    
    print("Ready for procedural generation.")

if __name__ == "__main__":
    setup_scene()
    `;
    exportFile(script, `blender_setup_${saveName}.py`, 'text/x-python');
  };

  const handleExportHoudini = () => {
    const data = `
// Houdini VEX/Attributes for ${saveName}
s@analyst_id = "${state.promptCode}";
s@base_geo = "${state.gBase}";
s@material_type = "${state.mTipo}";
f@complexity_index = ${state.gCount / 7.0};
s@render_style = "${state.renderStyle}";
    `;
    exportFile(data, `houdini_attr_${saveName}.txt`, 'text/plain');
  };

  return (
    <div className="animate-fadeIn space-y-10">
      {copyStatus && (
        <div className="fixed top-8 right-8 bg-emerald-500 text-slate-950 px-8 py-4 rounded-2xl shadow-2xl z-50 animate-bounce font-bold text-sm uppercase tracking-widest">
          {copyStatus}
        </div>
      )}

      <Card title={lang === 'es' ? 'Resultados del Motor' : 'Engine Results'}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <div className="flex justify-between items-center px-1">
              <span className="text-[11px] font-bold text-emerald-500 tracking-widest uppercase">Castellano</span>
              <button onClick={() => handleCopy(prompts.es, 'ES')} className="text-emerald-400 hover:text-emerald-300 transition-colors">
                <Copy className="w-4 h-4" />
              </button>
            </div>
            <div className="bg-black/40 border border-white/5 rounded-2xl p-6 min-h-[160px] text-[15px] leading-relaxed text-emerald-50/70 hover:border-emerald-500/30 transition-all font-mono">
              {prompts.es || 'Generando...'}
            </div>
          </div>
          <div className="space-y-4">
             <div className="flex justify-between items-center px-1">
              <span className="text-[11px] font-bold text-emerald-500 tracking-widest uppercase">English Engine</span>
              <button onClick={() => handleCopy(prompts.en, 'EN')} className="text-emerald-400 hover:text-emerald-300 transition-colors">
                <Copy className="w-4 h-4" />
              </button>
            </div>
             <div className="bg-black/40 border border-white/5 rounded-2xl p-6 min-h-[160px] text-[15px] leading-relaxed text-emerald-50/70 hover:border-emerald-500/30 transition-all font-mono">
              {prompts.en || 'Analyzing...'}
            </div>
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        <div className="md:col-span-1 space-y-10">
          <Card title={lang === 'es' ? 'Registrar Prompt' : 'Log Prompt'}>
            <div className="space-y-6">
              <div>
                <label className="text-[11px] font-bold text-white/30 mb-3 block uppercase tracking-[0.2em] px-1">
                  {lang === 'es' ? 'Nombre del Proyecto' : 'Project Name'}
                </label>
                <input 
                  type="text" 
                  value={saveName}
                  onChange={(e) => {
                    setSaveName(e.target.value);
                    setIsManualName(true);
                  }}
                  placeholder={state.promptCode}
                  className="w-full px-5 py-4 rounded-2xl bg-black/40 border border-white/10 text-emerald-50 focus:outline-none focus:border-emerald-500/50 transition-all text-[14px] font-mono"
                />
              </div>
              <Button variant="primary" onClick={handleSave} className="w-full py-5 !rounded-2xl font-bold uppercase tracking-widest text-[12px]">
                {lang === 'es' ? 'Archivar en Local' : 'Archive Locally'}
              </Button>
            </div>
          </Card>

          <Card title={lang === 'es' ? 'Puente 3D Externo' : 'External 3D Bridge'}>
            <div className="grid grid-cols-1 gap-3">
              <Button variant="tertiary" onClick={handleExportBlender} className="!justify-start !px-6 !rounded-xl text-[11px]">
                <Box className="w-4 h-4 text-orange-400" /> Blender (.py)
              </Button>
              <Button variant="tertiary" onClick={handleExportHoudini} className="!justify-start !px-6 !rounded-xl text-[11px]">
                <Cpu className="w-4 h-4 text-blue-400" /> Houdini (.txt)
              </Button>
              <Button variant="tertiary" onClick={() => exportFile(JSON.stringify(state, null, 2), `cad_data_${saveName}.json`, 'application/json')} className="!justify-start !px-6 !rounded-xl text-[11px]">
                <Code2 className="w-4 h-4 text-emerald-400" /> JSON CAD DATA
              </Button>
            </div>
          </Card>
        </div>

        <div className="md:col-span-2">
          <Card title={t('library')}>
            {savedPrompts.length === 0 ? (
               <div className="text-center text-emerald-200/20 py-24 flex flex-col items-center gap-6">
                 <FileText className="w-20 h-20 opacity-5" />
                 <p className="text-[12px] font-bold uppercase tracking-[0.5em]">{lang === 'es' ? 'Repositorio Vacío' : 'Repository Empty'}</p>
               </div>
            ) : (
              <div className="space-y-4 max-h-[600px] overflow-y-auto pr-3 custom-scrollbar">
                {savedPrompts.map((p) => (
                  <div key={p.id} className="group bg-white/[0.02] border border-white/5 rounded-3xl p-6 flex justify-between items-center transition-all hover:bg-white/[0.05] hover:border-emerald-500/30">
                    <div className="flex flex-col gap-2">
                      <div className="flex items-center gap-4">
                        <span className="font-mono text-emerald-400 text-[11px] bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20 font-bold">{p.code}</span>
                        <span className="font-bold text-white/90 text-[15px] tracking-tight">{p.name}</span>
                      </div>
                      <span className="text-[11px] text-white/20 mt-1 uppercase font-bold tracking-widest">{p.timestamp}</span>
                    </div>
                    <div className="flex gap-3">
                      <button 
                        onClick={() => onLoad(p.id)}
                        className="p-3.5 rounded-2xl bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500 hover:text-slate-950 transition-all shadow-xl"
                      >
                        <ExternalLink className="w-5 h-5" />
                      </button>
                      <button 
                        onClick={() => onDelete(p.id)}
                        className="p-3.5 rounded-2xl bg-red-500/10 text-red-400 hover:bg-red-500 hover:text-white transition-all shadow-xl"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
            
            <div className="mt-10 flex gap-4 border-t border-white/5 pt-8">
               <Button variant="secondary" onClick={onExport} className="flex-1 !py-4 !text-[11px] uppercase font-bold tracking-[0.25em]">
                 <Download className="w-4 h-4" /> JSON BACKUP
               </Button>
               <label className="flex-1 cursor-pointer">
                 <input type="file" accept=".json" className="hidden" onChange={(e) => e.target.files && onImport(e.target.files[0])} />
                 <span className="h-full rounded-2xl px-6 py-4 text-[11px] uppercase tracking-[0.25em] font-bold transition-all transform active:scale-95 shadow-md flex items-center justify-center gap-3 bg-white/5 text-emerald-200/60 hover:bg-white/10 border border-white/10">
                   <Upload className="w-4 h-4" /> RESTORE
                 </span>
               </label>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default ResultsTab;
