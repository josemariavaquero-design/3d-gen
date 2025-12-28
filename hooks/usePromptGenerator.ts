
import { useState, useCallback, useEffect, useMemo } from 'react';
import { AppState, SavedPrompt, OptionItem } from '../types';
import * as C from '../constants';

const generateCode = () => {
  const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const l = () => letters[Math.floor(Math.random() * letters.length)];
  const n = () => Math.floor(Math.random() * 10);
  return `${l()}${l()}${l()}${n()}${n()}`;
};

const DEFAULT_STATE: AppState = {
  promptCode: generateCode(),
  genMode: 'image',
  gBase: C.GBase[0].id,
  gPerfil: C.GPerfil[0].id,
  gSim: C.GSim[0].id,
  gDef: C.GDef[0].id,
  gEje: C.GEje[0].id,
  gRep: 'none',
  gFusion: 'separate',
  gBalance: 'rest',
  gBool: 'none',
  gBoolPrim: 'sphere',
  gCount: 1,
  mTipo: C.MTipo[0].id,
  mBrillo: C.MBrillo[0].id,
  mTex: C.MTex[0].id,
  mDisp: 'none',
  mSSS: 'none',
  lEsquema: C.LEsquema[0].id,
  lHDRI: 'none',
  luzContraste: C.LContraste[1].id,
  luzKeyPos: C.LKeyLightPos[0].id,
  luzFillInt: C.LFillLightInt[0].id,
  luzBackType: C.LBackLightType[0].id,
  luzColor: 'none',
  camShotType: C.CShotType[1].id,
  camMove: C.CCameraMove[0].id,
  camPersp: C.CPersp[0].id,
  camDOF: C.CDOF[1].id,
  camLente: C.CLente[0].id,
  camComp: C.CComp[0].id,
  animType: C.AType[0].id,
  animPath: C.APath[0].id,
  animSpeed: C.ASpeed[0].id,
  animDur: 'loop',
  animStyle: C.AStyle[0].id,
  envFondo: C.EFondo[2].id,
  envPlano: C.EPlano[2].id,
  envEfx: C.EEfx[0].id,
  res: C.Resoluciones[0].id,
  renderStyle: C.RenderStyle[0].id,
  showWireframes: false,
  customPromptEn: ''
};

const findOpt = (arr: OptionItem[], id: string) => arr.find(x => x.id === id);
const pick = (arr: OptionItem[]) => arr[Math.floor(Math.random() * arr.length)];

export const usePromptGenerator = () => {
  const [state, setState] = useState<AppState>(DEFAULT_STATE);
  const [savedPrompts, setSavedPrompts] = useState<SavedPrompt[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem('3dPromptGeneratorPromptsV9');
    if (stored) {
      try {
        setSavedPrompts(JSON.parse(stored));
      } catch (e) {
        console.error("Failed to load prompts", e);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('3dPromptGeneratorPromptsV9', JSON.stringify(savedPrompts));
  }, [savedPrompts]);

  const updateState = (key: keyof AppState, value: any) => {
    setState(prev => ({ ...prev, [key]: value }));
  };

  const resetState = useCallback(() => setState({ ...DEFAULT_STATE, promptCode: generateCode() }), []);

  const randomizeState = useCallback(() => {
    const newState = { ...DEFAULT_STATE, genMode: state.genMode, promptCode: generateCode() };
    const r = (arr: OptionItem[]) => pick(arr).id;

    newState.gBase = r(C.GBase);
    newState.gPerfil = r(C.GPerfil);
    newState.gSim = r(C.GSim);
    newState.gDef = r(C.GDef);
    newState.gEje = r(C.GEje);
    newState.gRep = r(C.GRep);
    newState.gFusion = r(C.GFusion);
    newState.gBalance = r(C.GBalance);
    newState.gBool = r(C.GBool);
    newState.gBoolPrim = r(C.GBoolPrim);
    newState.gCount = Math.floor(Math.random() * 7) + 1;
    newState.mTipo = r(C.MTipo);
    newState.mBrillo = r(C.MBrillo);
    newState.mTex = r(C.MTex);
    newState.mDisp = r(C.MDisp);
    newState.mSSS = r(C.MSSS);
    newState.lEsquema = r(C.LEsquema);
    newState.lHDRI = r(C.LHDRI);
    newState.luzContraste = r(C.LContraste);
    newState.luzKeyPos = r(C.LKeyLightPos);
    newState.luzFillInt = r(C.LFillLightInt);
    newState.luzBackType = r(C.LBackLightType);
    newState.luzColor = r(C.COLOR_PALETTE);
    newState.envFondo = r(C.EFondo);
    newState.envPlano = r(C.EPlano);
    newState.envEfx = r(C.EEfx);
    newState.res = r(C.Resoluciones);
    newState.renderStyle = r(C.RenderStyle);

    setState(newState);
  }, [state.genMode]);

  const buildPrompt = useCallback((lang: 'es' | 'en') => {
    const l = lang;
    const S = state;
    
    // Geometry logic
    const gBase = findOpt(C.GBase, S.gBase)?.[l] || '';
    const gPerfil = findOpt(C.GPerfil, S.gPerfil)?.[l] || '';
    const gSim = findOpt(C.GSim, S.gSim)?.[l] || '';
    const gDef = findOpt(C.GDef, S.gDef)?.[l] || '';
    const gEje = findOpt(C.GEje, S.gEje)?.[l] || '';
    const gBalance = findOpt(C.GBalance, S.gBalance)?.[l] || '';

    let geoParts = [`${gPerfil} ${gBase}`];
    if (S.gDef !== 'none') geoParts.push(gDef);
    if (S.gSim !== 'sym') geoParts.push(gSim);
    if (S.gEje !== 'vertical') geoParts.push(gEje);
    if (S.gBalance !== 'rest') geoParts.push(gBalance);

    if (S.gRep !== 'none') {
        const gRep = findOpt(C.GRep, S.gRep)?.[l];
        const gFusion = findOpt(C.GFusion, S.gFusion)?.[l];
        geoParts = [lang === 'es' ? `${gRep} de ${S.gCount} ${gFusion} ${geoParts[0]}` : `${gRep} of ${S.gCount} ${gFusion} ${geoParts[0]}`];
    }

    // Material logic
    const mTipo = findOpt(C.MTipo, S.mTipo)?.[l];
    const mBrillo = findOpt(C.MBrillo, S.mBrillo)?.[l];
    const mTex = findOpt(C.MTex, S.mTex)?.[l];
    let matParts = [mTipo, mBrillo];
    if (S.mTex !== 'smooth') matParts.push(mTex);

    // Style and Anti-Wireframe logic
    let wireframeInstructions = "";
    if (S.showWireframes) {
      wireframeInstructions = lang === 'es' 
        ? "Muestra malla de alambre técnica, wireframe 3D visible, líneas de subdivisión." 
        : "Show technical wireframe mesh, visible 3D mesh lines, subdivision grid.";
    } else {
      wireframeInstructions = lang === 'es'
        ? "SIN líneas de construcción, SIN wireframe, superficies sólidas continuas, acabado pulido final, sin mallas visibles."
        : "NO construction lines, NO wireframe, solid continuous surfaces, final polished product, no visible mesh or vertices.";
    }

    const renderStyle = findOpt(C.RenderStyle, S.renderStyle)?.[l];
    const envFondo = findOpt(C.EFondo, S.envFondo)?.[l];
    const res = findOpt(C.Resoluciones, S.res)?.[l];

    const final = [
      `[MODEL: ${geoParts.join(', ')}]`,
      `[SURFACE: ${matParts.join(', ')}]`,
      `[OUTPUT: ${renderStyle}, ${res}]`,
      `[SCENE: ${envFondo}]`,
      wireframeInstructions
    ].join(' | ');

    return final;
  }, [state.gBase, state.gPerfil, state.gSim, state.gDef, state.gEje, state.gRep, state.gFusion, state.gBalance, state.gBool, state.gBoolPrim, state.gCount, state.mTipo, state.mBrillo, state.mTex, state.mDisp, state.mSSS, state.lEsquema, state.lHDRI, state.luzContraste, state.luzKeyPos, state.luzFillInt, state.luzBackType, state.luzColor, state.genMode, state.camShotType, state.camMove, state.camPersp, state.camDOF, state.camLente, state.camComp, state.animType, state.animPath, state.animSpeed, state.animDur, state.animStyle, state.envFondo, state.envPlano, state.envEfx, state.res, state.renderStyle, state.showWireframes]);

  const prompts = useMemo(() => ({
    es: buildPrompt('es'),
    en: buildPrompt('en')
  }), [buildPrompt]);

  useEffect(() => {
    updateState('customPromptEn', prompts.en);
  }, [prompts.en]);

  const saveCurrentPrompt = (name: string) => {
    const newPrompt: SavedPrompt = {
      id: Date.now(),
      code: state.promptCode,
      name: name || state.promptCode,
      state: { ...state },
      timestamp: new Date().toLocaleString(),
    };
    setSavedPrompts(prev => [newPrompt, ...prev].slice(0, 50));
  };

  const loadPrompt = (id: number) => {
    const p = savedPrompts.find(x => x.id === id);
    if (p) setState(p.state);
  };

  const deletePrompt = (id: number) => {
    setSavedPrompts(prev => prev.filter(x => x.id !== id));
  };

  const importPrompts = (file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const imported = JSON.parse(e.target?.result as string);
        if (Array.isArray(imported)) {
           setSavedPrompts(prev => [...imported.filter(p => p.state), ...prev]);
        }
      } catch (err) {
        console.error("Import failed", err);
      }
    };
    reader.readAsText(file);
  };

  return {
    state,
    updateState,
    resetState,
    randomizeState,
    prompts,
    savedPrompts,
    saveCurrentPrompt,
    loadPrompt,
    deletePrompt,
    importPrompts
  };
};
