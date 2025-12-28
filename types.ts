

export interface OptionItem {
  id: string;
  es: string;
  en: string;
  hex?: string;
}

export type GenMode = 'image' | 'video';
export type Language = 'es' | 'en';

export interface AppState {
  promptCode: string;
  genMode: GenMode;
  gBase: string;
  gPerfil: string;
  gSim: string;
  gDef: string;
  gEje: string;
  gRep: string;
  gFusion: string;
  gBalance: string;
  gBool: string;
  gBoolPrim: string;
  gCount: number;
  mTipo: string;
  mBrillo: string;
  mTex: string;
  mDisp: string;
  mSSS: string;
  lEsquema: string;
  lHDRI: string;
  luzContraste: string;
  luzKeyPos: string;
  luzFillInt: string;
  luzBackType: string;
  luzColor: string;
  camShotType: string;
  camMove: string;
  camPersp: string;
  camDOF: string;
  camLente: string;
  camComp: string;
  animType: string;
  animPath: string;
  animSpeed: string;
  animDur: string;
  animStyle: string;
  envFondo: string;
  envPlano: string;
  envEfx: string;
  res: string;
  renderStyle: string;
  showWireframes: boolean;
  customPromptEn: string;
}

export interface SavedPrompt {
  id: number;
  code: string;
  name: string;
  state: AppState;
  timestamp: string;
}

export interface Dictionary {
  [key: string]: {
    es: string;
    en: string;
  };
}

// Define the AIStudio interface to match expected environment global types and avoid declaration conflicts
export interface AIStudio {
  hasSelectedApiKey: () => Promise<boolean>;
  openSelectKey: () => Promise<void>;
}

declare global {
  interface Window {
    aistudio: AIStudio;
  }
}