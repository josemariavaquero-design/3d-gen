
import { OptionItem, Dictionary } from './types';

export const UI_LANG: Dictionary = {
  config: { es: 'Configuración', en: 'Configuration' },
  visuals: { es: 'Visuales', en: 'Visuals' },
  library: { es: 'Librería', en: 'Library' },
  output_mode: { es: 'Modo de Salida', en: 'Output Mode' },
  gen_engine: { es: 'Motor de Generación', en: 'Gen Engine' },
  random: { es: 'Aleatorio', en: 'Random' },
  clear: { es: 'Limpiar', en: 'Clear' },
  geometry: { es: 'Geometría y Estructura', en: 'Geometry & Structure' },
  materials: { es: 'Materiales y Superficie', en: 'Materials & Surface' },
  lighting: { es: 'Iluminación y Color', en: 'Lighting & Color' },
  camera: { es: 'Configuración de Cámara', en: 'Camera Config' },
  video_dynamics: { es: 'Dinámicas de Vídeo', en: 'Video Dynamics' },
  render_env: { es: 'Render y Entorno', en: 'Render & Environment' },
  wireframe_toggle: { es: 'Líneas de Construcción (Wireframe)', en: 'Construction Lines (Wireframe)' },
  edit_prompt: { es: 'Modificar Prompt Manualmente', en: 'Edit Prompt Manually' },
  generate: { es: 'Renderizar', en: 'Render' },
  session_id: { es: 'Hash de Sesión', en: 'Session Hash' },
  pro_engine: { es: 'Motor Profesional', en: 'Pro Engine' }
};

export const GBase: OptionItem[] = [{id:'sphere',es:'Esfera / elipsoide',en:'Sphere / ellipsoid'},{id:'cube',es:'Cubo / caja',en:'Cube / box'},{id:'cylinder',es:'Cilindro / cápsula',en:'Cylinder / capsule'},{id:'cone',es:'Cono / pirámide',en:'Cone / pyramid'},{id:'torus',es:'Torus / donut',en:'Torus / donut'},{id:'blob',es:'Blob / metaball',en:'Blob / metaball'}];
export const GPerfil: OptionItem[] = [{id:'compact',es:'Compacta',en:'Compact'},{id:'elongated',es:'Alargada',en:'Elongated'},{id:'flattened',es:'Aplanada',en:'Flattened'},{id:'slender',es:'Esbelta',en:'Slender'},{id:'segmented',es:'Segmentada',en:'Segmented'},{id:'irregular',es:'Irregular',en:'Irregular'}];
export const GSim: OptionItem[] = [{id:'sym',es:'Simétrica',en:'Symmetrical'},{id:'asym',es:'Asimétrica leve',en:'Slightly asymmetric'},{id:'mirror',es:'Doble por espejo',en:'Mirrored duplicate'}];
export const GDef: OptionItem[] = [{id:'none',es:'Sin deformación',en:'No deformation'},{id:'stretch',es:'Estirar / escalar no uniforme',en:'Non-uniform stretch'},{id:'twist',es:'Torsión',en:'Twist'},{id:'bend',es:'Curvar',en:'Bend'},{id:'smoothNoise',es:'Ruido suave (perlin)',en:'Smooth noise (perlin)'},{id:'fractalNoise',es:'Ruido fractal',en:'Fractal noise'},{id:'inflate',es:'Hinchado / presión',en:'Inflated / pressure'},{id:'soften',es:'Suavizado / chamfer',en:'Soften / chamfer'}];
export const GEje: OptionItem[] = [{id:'vertical',es:'Vertical',en:'Vertical'},{id:'horizontal',es:'Horizontal',en:'Horizontal'},{id:'diagonal',es:'Diagonal',en:'Diagonal'},{id:'curved',es:'Curva / S-curve',en:'Curved / S-curve'}];
export const GBool: OptionItem[] = [{id:'none',es:'Ninguna',en:'None'},{id:'union',es:'Unión (fusión)',en:'Union (merge)'},{id:'intersect',es:'Intersección',en:'Intersection'},{id:'difference',es:'Diferencia / corte',en:'Difference / cut'}];
export const GBoolPrim: OptionItem[] = [{id:'sphere',es:'Esfera',en:'Sphere'},{id:'cube',es:'Cubo',en:'Cube'},{id:'cylinder',es:'Cilindro',en:'Cylinder'},{id:'torus',es:'Torus',en:'Torus'}];
export const GRep: OptionItem[] = [{id:'none',es:'Sin repetición',en:'No repetition'},{id:'array',es:'Array lineal',en:'Linear array'},{id:'radial',es:'Radial / circular',en:'Radial / circular'},{id:'stack',es:'Apilado',en:'Stacked'}];
export const GFusion: OptionItem[] = [{id:'separate',es:'Separadas',en:'Separated'},{id:'touching',es:'En contacto',en:'Touching'},{id:'fused',es:'Fusionadas (metaball)',en:'Fused (metaball)'}];
export const GBalance: OptionItem[] = [{id:'rest',es:'Apoyadas en superficie',en:'Resting on a surface'},{id:'floating',es:'Suspendidas / flotando',en:'Suspended / floating'},{id:'balanced',es:'Equilibrio precario',en:'Precariously balanced'}];
export const MTipo: OptionItem[] = [{id:'marble-white',es:'Mármol blanco',en:'White marble'},{id:'marble-black',es:'Mármol negro',en:'Black marble'},{id:'steel-brushed',es:'Acero cepillado',en:'Brushed steel'},{id:'steel-polished',es:'Acero pulido / cromo',en:'Polished steel / chrome'},{id:'aluminum-anodized',es:'Aluminio anodizado',en:'Anodized aluminum'},{id:'bronze',es:'Bronce',en:'Bronze'},{id:'copper',es:'Cobre',en:'Copper'},{id:'metallic-paint',es:'Pintura metálica',en:'Metallic paint'},{id:'plastic-matte',es:'Plástico mate',en:'Matte plastic'},{id:'plastic-satin',es:'Plástico satinado',en:'Satin plastic'},{id:'rubber',es:'Goma / silicona',en:'Rubber / silicone'},{id:'glass-frosted',es:'Vidrio esmerilado',en:'Frosted glass'},{id:'glass-clear',es:'Vidrio claro',en:'Clear glass'}];
export const MBrillo: OptionItem[] = [{id:'ultraMatte',es:'Ultramate',en:'Ultra-matte'},{id:'satin',es:'Satinado',en:'Satin'},{id:'semi',es:'Semibrillante',en:'Semi-gloss'},{id:'gloss',es:'Brillante',en:'Gloss'}];
export const MTex: OptionItem[] = [{id:'smooth',es:'Liso',en:'Smooth'},{id:'fineGrain',es:'Granulado fino',en:'Fine grain'},{id:'rough',es:'Rugoso',en:'Rough'},{id:'brushed',es:'Cepillado',en:'Brushed'},{id:'hammered',es:'Martillado',en:'Hammered'}];
export const MDisp: OptionItem[] = [{id:'none',es:'Sin desplazamiento',en:'No displacement'},{id:'micro',es:'Microrelieve',en:'Micro displacement'},{id:'mid',es:'Desplazamiento medio',en:'Mid displacement'},{id:'strong',es:'Desplazamiento fuerte',en:'Strong displacement'}];
export const MSSS: OptionItem[] = [{id:'none',es:'Sin SSS',en:'No SSS'},{id:'low',es:'SSS bajo',en:'Low SSS'},{id:'mid',es:'SSS medio',en:'Mid SSS'},{id:'high',es:'SSS alto',en:'High SSS'}];
export const LEsquema: OptionItem[] = [{id:'studio',es:'Estudio básico',en:'Studio basic'},{id:'three',es:'Tres puntos',en:'Three-point'},{id:'dramatic',es:'Dramática alto contraste',en:'Dramatic high contrast'},{id:'rim',es:'Rim / contraluz',en:'Rim / backlight'},{id:'rembrandt',es:'Iluminación Rembrandt',en:'Rembrandt lighting'},{id:'cinematic',es:'Cinemático (complementarios)',en:'Cinematic (complementary colors)'},{id:'softbox',es:'Softbox',en:'Softbox'},{id:'hard_sun',es:'Luz solar dura',en:'Hard sunlight'}];
export const LHDRI: OptionItem[] = [{id:'none',es:'Sin HDRI',en:'No HDRI'},{id:'soft',es:'HDRI suave',en:'Soft HDRI'},{id:'studio',es:'HDRI estudio',en:'Studio HDRI'}];
export const LContraste: OptionItem[] = [{id:'low',es:'Bajo',en:'Low'},{id:'mid',es:'Medio',en:'Medium'},{id:'high',es:'Alto',en:'High'}];
export const LKeyLightPos: OptionItem[] = [{id: '45_right', es: '45° Derecha', en: '45° Right'},{id: '45_left', es: '45° Izquierda', en: '45° Left'},{id: 'top', es: 'Cenital', en: 'Top Light'},{id: 'front', es: 'Frontal', en: 'Front Light'}];
export const LFillLightInt: OptionItem[] = [{id: 'low', es: 'Baja (0-20%)', en: 'Low (0-20%)'},{id: 'mid', es: 'Media (30-60%)', en: 'Medium (30-60%)'},{id: 'high', es: 'Alta (70-90%)', en: 'High (70-90%)'},{id: 'none', es: 'Ninguna (clave y rim)', en: 'None (key and rim only)'}];
export const LBackLightType: OptionItem[] = [{id: 'rim', es: 'Luz de borde (Rim)', en: 'Rim light'},{id: 'soft', es: 'Luz de relleno suave', en: 'Soft fill light'},{id: 'none', es: 'Ninguna', en: 'None'}];
export const COLOR_PALETTE: OptionItem[] = [{id:'none',es:'Blanco neutro',en:'Neutral white', hex: '#FFFFFF'},{id:'amber',es:'Ámbar',en:'Amber', hex: '#FFBF00'},{id:'warm_white',es:'Blanco cálido',en:'Warm white', hex: '#FFF4E0'},{id:'blue',es:'Azul frío',en:'Cool blue', hex: '#A3D5FF'},{id:'cyan',es:'Cian',en:'Cyan', hex: '#00FFFF'},{id:'magenta',es:'Magenta',en:'Magenta', hex: '#FF00FF'},{id:'red',es:'Rojo dramático',en:'Dramatic red', hex: '#E50000'},{id:'green',es:'Verde',en:'Green', hex: '#00FF00'}];
export const EFondo: OptionItem[] = [{id:'black',es:'Negro puro',en:'Pure black'},{id:'white',es:'Blanco puro',en:'Pure white'},{id:'grey',es:'Gris neutro',en:'Neutral grey'},{id:'grad',es:'Backdrop con gradiente',en:'Gradient backdrop'}];
export const EPlano: OptionItem[] = [{id:'none',es:'Sin plano (flotando)',en:'No plane (floating)'},{id:'matte',es:'Plano mate',en:'Matte plane'},{id:'reflect',es:'Plano reflectante',en:'Reflective plane'}];
export const EEfx: OptionItem[] = [{id:'none',es:'Sin efecto',en:'No effect'},{id:'haze',es:'Bruma volumétrica sutil',en:'Subtle volumetric haze'},{id:'vignette',es:'Viñeteo leve',en:'Light vignette'}];
export const CPersp: OptionItem[] = [{id:'real',es:'Perspectiva realista',en:'Perspective'},{id:'ortho',es:'Ortográfica',en:'Orthographic'}];
export const CDOF: OptionItem[] = [{id:'shallow',es:'DOF bajo (bokeh)',en:'Shallow DOF'},{id:'medium',es:'DOF medio',en:'Medium DOF'},{id:'deep',es:'DOF profundo',en:'Deep DOF'}];
export const CLente: OptionItem[] = [{id:'35',es:'35–50mm estándar',en:'35–50mm standard'},{id:'85',es:'85–105mm tele corto',en:'85–105mm short tele'},{id:'16',es:'16–24mm gran angular',en:'16–24mm wide'},{id:'macro',es:'Lente macro',en:'Macro lens'}];
export const CComp: OptionItem[] = [{id:'center',es:'Centrado minimal',en:'Centered minimal'},{id:'ruleOfThirds',es:'Regla de tercios',en:'Rule of thirds'},{id:'goldenRatio',es:'Espiral áurea',en:'Golden spiral'},{id:'negativeSpace',es:'Espacio negativo',en:'Negative space'}];
export const CShotType: OptionItem[] = [{id:'closeUp',es:'Primer plano (Close-up)',en:'Close-up shot'},{id:'medium',es:'Plano medio',en:'Medium shot'},{id:'full',es:'Plano completo (Full shot)',en:'Full shot'},{id:'wide',es:'Plano general (Wide shot)',en:'Wide shot'}];
export const CCameraMove: OptionItem[] = [{id: 'none', es: 'Fija', en: 'Still camera'},{id: 'dolly', es: 'Dolly / tracking', en: 'Dolly / tracking shot'},{id: 'crane', es: 'Grúa / boom', en: 'Crane / boom shot'},{id: 'steadicam', es: 'Steadicam', en: 'Steadicam'}];
export const Resoluciones: OptionItem[] = [{id:'4k', es:'Alta resolución (4K)', en:'High resolution (4K)'},{id:'6k', es:'Muy alta resolución (6K)', en:'Very high resolution (6K)'},{id:'8k', es:'Resolución extrema (8K)', en:'Extreme resolution (8K)'}];
export const RenderStyle: OptionItem[] = [{id:'photorealistic', es:'Fotorrealista (Render 3D)', en:'Photorealistic 3D render'},{id:'abstract', es:'Abstracto / conceptual', en:'Abstract / conceptual render'},{id:'stylized', es:'Estilizado (Toy/Clay)', en:'Stylized (Toy/Clay) render'},{id:'blueprint', es:'Blueprint / Wireframe', en:'Blueprint / Wireframe render'}];
export const AType: OptionItem[] = [{id:'dolly',es:'Dolly / Tracking',en:'Dolly / Tracking Shot'},{id:'pan',es:'Panorámica (Pan)',en:'Panning Shot'},{id:'zoom',es:'Zoom lento (Push/Pull)',en:'Slow Zoom (Push/Pull)'},{id:'orbit',es:'Orbital (360°)',en:'Orbital 360°'}];
export const APath: OptionItem[] = [{id:'linear',es:'Línea recta',en:'Linear path'},{id:'curve',es:'Trayectoria curva',en:'Curved path'},{id:'spiral',es:'Espiral',en:'Spiral path'}];
export const ASpeed: OptionItem[] = [{id:'slow',es:'Lento (2-4s)',en:'Slow speed'},{id:'mid',es:'Medio (5-7s)',en:'Medium speed'},{id:'fast',es:'Rápido (8-10s)',en:'Fast speed'}];
export const ADur: OptionItem[] = [{id:'loop',es:'Loopeo perfecto',en:'Perfect looping video'},{id:'short',es:'Vídeo corto (3-5s)',en:'Short video (3-5s)'},{id:'med',es:'Vídeo medio (6-10s)',en:'Medium video (6-10s)'}];
export const AStyle: OptionItem[] = [{id:'smooth',es:'Movimiento suave',en:'Smooth motion'},{id:'staccato',es:'Movimiento staccato',en:'Staccato / Jitter motion'},{id:'accelerate',es:'Aceleración suave',en:'Smooth acceleration'}];
