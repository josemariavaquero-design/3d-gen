
import React from 'react';
import { Card, Button, Select, ColorPicker } from './UI_Components';
import { AppState, Language } from '../types';
import * as C from '../constants';

interface ConfigTabProps {
  state: AppState;
  onUpdate: (key: keyof AppState, value: any) => void;
  onRandom: () => void;
  onReset: () => void;
  lang: Language;
}

const ConfigTab: React.FC<ConfigTabProps> = ({ state, onUpdate, onRandom, onReset, lang }) => {
  const t = (key: string) => C.UI_LANG[key]?.[lang] || key;

  return (
    <div className="animate-fadeIn space-y-4">
      <Card title={t('output_mode')}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Select 
            label={t('gen_engine')}
            value={state.genMode}
            options={[
              {id:'image',es:'🖼️ Imagen (Gemini 2.5 Flash)',en:'🖼️ Image (Gemini 2.5 Flash)'},
              {id:'video',es:'🎬 Vídeo 5s (Veo 3.1 Fast)',en:'🎬 Video 5s (Veo 3.1 Fast)'}
            ]}
            onChange={(v) => onUpdate('genMode', v)}
          />
          <div className="flex items-end gap-2">
            <Button variant="primary" onClick={onRandom} className="flex-1 uppercase text-[10px] font-black tracking-widest">{t('random')}</Button>
            <Button variant="secondary" onClick={onReset} className="flex-1 uppercase text-[10px] font-black tracking-widest">{t('clear')}</Button>
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="space-y-4">
          <Card title={t('geometry')}>
            <div className="grid grid-cols-2 gap-3">
              <Select label={lang === 'es' ? 'Forma' : 'Shape'} value={state.gBase} options={C.GBase} onChange={(v) => onUpdate('gBase', v)} />
              <Select label={lang === 'es' ? 'Perfil' : 'Profile'} value={state.gPerfil} options={C.GPerfil} onChange={(v) => onUpdate('gPerfil', v)} />
              <Select label={lang === 'es' ? 'Deformación' : 'Deformation'} value={state.gDef} options={C.GDef} onChange={(v) => onUpdate('gDef', v)} />
              <Select label={lang === 'es' ? 'Orientación' : 'Orientation'} value={state.gEje} options={C.GEje} onChange={(v) => onUpdate('gEje', v)} />
            </div>
            
            {/* Toggle de Wireframes */}
            <div className="mt-4 p-3 bg-emerald-500/5 border border-emerald-500/10 rounded-xl flex items-center justify-between">
              <label className="text-[10px] text-emerald-200/60 font-black uppercase tracking-widest">{t('wireframe_toggle')}</label>
              <input 
                type="checkbox" 
                checked={state.showWireframes}
                onChange={(e) => onUpdate('showWireframes', e.target.checked)}
                className="w-4 h-4 accent-emerald-500 cursor-pointer"
              />
            </div>

            <div className="mt-3 grid grid-cols-2 gap-3">
              <Select label={lang === 'es' ? 'Repetición' : 'Repetition'} value={state.gRep} options={C.GRep} onChange={(v) => onUpdate('gRep', v)} />
              <Select label={lang === 'es' ? 'Cantidad' : 'Count'} value={state.gCount} type="number" min={1} max={7} onChange={(v) => onUpdate('gCount', parseInt(v))} />
            </div>
          </Card>

          <Card title={t('materials')}>
            <div className="grid grid-cols-2 gap-3">
              <Select label={lang === 'es' ? 'Material' : 'Material'} value={state.mTipo} options={C.MTipo} onChange={(v) => onUpdate('mTipo', v)} />
              <Select label={lang === 'es' ? 'Reflexión' : 'Glossiness'} value={state.mBrillo} options={C.MBrillo} onChange={(v) => onUpdate('mBrillo', v)} />
              <Select label={lang === 'es' ? 'Textura' : 'Texture'} value={state.mTex} options={C.MTex} onChange={(v) => onUpdate('mTex', v)} />
              <Select label={lang === 'es' ? 'Volumen (SSS)' : 'Subsurface'} value={state.mSSS} options={C.MSSS} onChange={(v) => onUpdate('mSSS', v)} />
            </div>
          </Card>
        </div>

        <div className="space-y-4">
          <Card title={t('lighting')}>
            <div className="grid grid-cols-2 gap-3">
              <Select label={lang === 'es' ? 'Esquema' : 'Setup'} value={state.lEsquema} options={C.LEsquema} onChange={(v) => onUpdate('lEsquema', v)} />
              <Select label={lang === 'es' ? 'Key Light' : 'Key Light'} value={state.luzKeyPos} options={C.LKeyLightPos} onChange={(v) => onUpdate('luzKeyPos', v)} />
            </div>
            <div className="mt-4">
              <label className="text-[10px] text-emerald-200/40 font-bold uppercase tracking-widest mb-2 block">
                {lang === 'es' ? 'Cromatismo de Luz' : 'Light Gel Color'}
              </label>
              <ColorPicker colors={C.COLOR_PALETTE} selected={state.luzColor} onChange={(v) => onUpdate('luzColor', v)} />
            </div>
          </Card>

          {state.genMode === 'image' ? (
            <Card title={t('camera')}>
              <div className="grid grid-cols-2 gap-3">
                <Select label={lang === 'es' ? 'Encuadre' : 'Shot'} value={state.camShotType} options={C.CShotType} onChange={(v) => onUpdate('camShotType', v)} />
                <Select label={lang === 'es' ? 'Lente' : 'Lens'} value={state.camLente} options={C.CLente} onChange={(v) => onUpdate('camLente', v)} />
                <Select label={lang === 'es' ? 'Profundidad' : 'DOF'} value={state.camDOF} options={C.CDOF} onChange={(v) => onUpdate('camDOF', v)} />
                <Select label={lang === 'es' ? 'Composición' : 'Composition'} value={state.camComp} options={C.CComp} onChange={(v) => onUpdate('camComp', v)} />
              </div>
            </Card>
          ) : (
            <Card title={t('video_dynamics')}>
              <div className="grid grid-cols-2 gap-3">
                <Select label={lang === 'es' ? 'Movimiento' : 'Motion'} value={state.animType} options={C.AType} onChange={(v) => onUpdate('animType', v)} />
                <Select label={lang === 'es' ? 'Trayectoria' : 'Path'} value={state.animPath} options={C.APath} onChange={(v) => onUpdate('animPath', v)} />
                <Select label={lang === 'es' ? 'Velocidad' : 'Speed'} value={state.animSpeed} options={C.ASpeed} onChange={(v) => onUpdate('animSpeed', v)} />
                <Select label={lang === 'es' ? 'Looping' : 'Looping'} value={state.animStyle} options={C.AStyle} onChange={(v) => onUpdate('animStyle', v)} />
              </div>
            </Card>
          )}

          <Card title={t('render_env')}>
            <div className="grid grid-cols-2 gap-3">
                <Select label={lang === 'es' ? 'Estilo' : 'Style'} value={state.renderStyle} options={C.RenderStyle} onChange={(v) => onUpdate('renderStyle', v)} />
                <Select label={lang === 'es' ? 'Fondo' : 'Backdrop'} value={state.envFondo} options={C.EFondo} onChange={(v) => onUpdate('envFondo', v)} />
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default ConfigTab;
